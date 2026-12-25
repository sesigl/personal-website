import { ActionError, defineAction } from 'astro:actions';
import { z } from 'astro:schema';
import { subscribeToNewsletter } from './subscribeToNewsletter';
import { sendNewsletter } from './admin/sendNewsletter';
import { getNewsletterProgress } from './admin/getNewsletterProgress';
import { HumanCheckFailedError, submitTrainingInquiry } from './submitTrainingInquiry';
import { INQUIRY_LIMITS, InvalidTrainingInquiryError, TooManyInquiriesError } from '../lib/domain/inquiry/TrainingInquiry';
import { EMAIL_MAX_LENGTH } from '../lib/domain/emailAddress';
import { InvalidSubscriberEmailError, TooManySignupsError } from '../lib/application/NewsletterApplicationService';
import { hasAdminCredentials } from '../lib/infrastructure/http/adminAccess';
import { ADMIN_PASSWORD } from 'astro:env/server';

/**
 * The middleware already asks for the admin password by path. The admin
 * actions check it again, so their protection does not depend on how a URL is written.
 */
function requireAdmin(request: Request): void {
    if (!hasAdminCredentials(request.headers.get('authorization'), ADMIN_PASSWORD)) {
        throw new ActionError({ code: 'UNAUTHORIZED', message: 'Auth required' });
    }
}

/**
 * Reports whether the error, or any error in its cause chain, is a PostgreSQL
 * unique violation (SQLSTATE 23505) such as a duplicate email. Drizzle wraps
 * driver errors from 0.45 onwards, so a plain error.message check is not enough.
 */
function isDuplicateKeyError(error: unknown): boolean {
    let current: unknown = error;

    while (current instanceof Error) {
        if ((current as { code?: string }).code === '23505') {
            return true;
        }

        if (current.message.includes('duplicate key')) {
            return true;
        }

        current = current.cause;
    }

    return false;
}

/** The address of the visitor, when the host knows it. */
function clientAddressOf(context: { clientAddress: string }): string | undefined {
    try {
        return context.clientAddress;
    } catch {
        return undefined;
    }
}

export const server = {
    subscribeToNewsletter: defineAction({
        input: z.object({
            // The domain validates the address. The schema only bounds the size of the request.
            email: z.string().max(2 * EMAIL_MAX_LENGTH),
        }),
        handler: async (input) => {
            try {
                await subscribeToNewsletter(input.email);

                // Actions must return serializable data. The domain Contact is a
                // class instance (non-POJO) and fails devalue serialization, so
                // return a plain object instead.
                return { success: true };
            } catch (error) {
                if (error instanceof InvalidSubscriberEmailError) {
                    throw new ActionError({ code: 'BAD_REQUEST', message: 'The email address is not valid.' });
                }

                console.error(error);

                if (error instanceof TooManySignupsError) {
                    throw new ActionError({
                        code: 'TOO_MANY_REQUESTS',
                        message: 'Too many sign-ups right now. Please try again tomorrow.',
                    });
                }

                if (isDuplicateKeyError(error)) {
                    throw new ActionError({
                        code: 'CONFLICT',
                        message: "You're already subscribed.",
                    });
                }

                throw new ActionError({
                    code: 'INTERNAL_SERVER_ERROR',
                    message: 'Something went wrong. Please try again.',
                });
            }
        }
    }),

    submitTrainingInquiry: defineAction({
        // The domain validates the content. The schema only bounds the size of the
        // request; the limits leave room for whitespace that the domain trims.
        input: z.object({
            name: z.string().max(2 * INQUIRY_LIMITS.nameMaxLength),
            email: z.string().max(2 * INQUIRY_LIMITS.emailMaxLength),
            organization: z.string().max(2 * INQUIRY_LIMITS.organizationMaxLength).optional(),
            audience: z.string().max(40),
            format: z.string().max(40),
            message: z.string().max(2 * INQUIRY_LIMITS.messageMaxLength),
            locale: z.string().max(10),
            // Hidden from people, so only bots fill it. A bot gets the same answer as a person.
            honeypot: z.string().max(200).optional(),
            // Token of the Turnstile widget. It proves that a person sent the form.
            humanToken: z.string().max(2048).optional(),
        }),
        handler: async ({ humanToken, ...input }, context) => {
            try {
                await submitTrainingInquiry(input, {
                    humanToken,
                    hostname: context.url.hostname,
                    remoteIp: clientAddressOf(context),
                });

                return { success: true };
            } catch (error) {
                if (error instanceof InvalidTrainingInquiryError) {
                    // The message is the name of the field that is wrong. The form
                    // marks that field and shows its own text in the language of the page.
                    throw new ActionError({ code: 'BAD_REQUEST', message: error.field });
                }

                if (error instanceof HumanCheckFailedError) {
                    throw new ActionError({ code: 'FORBIDDEN', message: 'The human check was not passed.' });
                }

                if (error instanceof TooManyInquiriesError) {
                    console.warn(`Training inquiry not delivered: ${error.message}`);
                    throw new ActionError({
                        code: 'TOO_MANY_REQUESTS',
                        message: 'Too many inquiries right now. Please try again later.',
                    });
                }

                console.error(error);

                throw new ActionError({
                    code: 'INTERNAL_SERVER_ERROR',
                    message: 'Something went wrong. Please try again.',
                });
            }
        }
    }),

    admin: {
        sendNewsletter: defineAction({
            input: z.object({
                campaignTitle: z.string(),
                subject: z.string(),
                previewHeadline: z.string(),
                html: z.string(),
                test: z.boolean(),
            }),
            handler: async (input, context) => {
                requireAdmin(context.request);

                try {
                    console.log('Sending newsletter');
                    return await sendNewsletter(input.campaignTitle, input.subject, input.previewHeadline, input.html, input.test);
                } catch (error) {
                    console.error(error);
                }
            }
        }),
        
        getNewsletterProgress: defineAction({
            input: z.object({
                campaignTitle: z.string(),
            }),
            handler: async (input, context) => {
                requireAdmin(context.request);

                try {
                    return await getNewsletterProgress(input.campaignTitle);
                } catch (error) {
                    console.error('Error getting newsletter progress:', error);
                    throw new Error('Failed to get newsletter progress');
                }
            }
        })
    }
}