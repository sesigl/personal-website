import { ActionError, defineAction } from 'astro:actions';
import { z } from 'astro:schema';
import { subscribeToNewsletter } from './subscribeToNewsletter';
import { sendNewsletter } from './admin/sendNewsletter';
import { getNewsletterProgress } from './admin/getNewsletterProgress';
import { submitTrainingInquiry } from './submitTrainingInquiry';
import { InvalidTrainingInquiryError, TooManyInquiriesError } from '../lib/domain/inquiry/TrainingInquiry';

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

export const server = {
    subscribeToNewsletter: defineAction({
        input: z.object({
            email: z.string(),
        }),
        handler: async (input) => {
            try {
                await subscribeToNewsletter(input.email);

                // Actions must return serializable data. The domain Contact is a
                // class instance (non-POJO) and fails devalue serialization, so
                // return a plain object instead.
                return { success: true };
            } catch (error) {
                console.error(error);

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
        input: z.object({
            name: z.string(),
            email: z.string(),
            organization: z.string().optional(),
            audience: z.string(),
            format: z.string(),
            message: z.string(),
            locale: z.string(),
            // Honeypot: the field is hidden from people, so only bots fill it.
            website: z.string().optional(),
        }),
        handler: async ({ website, ...inquiry }) => {
            if (website) {
                console.log('Training inquiry dropped: honeypot field was filled');
                return { success: true };
            }

            try {
                await submitTrainingInquiry(inquiry);

                return { success: true };
            } catch (error) {
                if (error instanceof InvalidTrainingInquiryError) {
                    throw new ActionError({
                        code: 'BAD_REQUEST',
                        message: 'Please check your input and try again.',
                    });
                }

                if (error instanceof TooManyInquiriesError) {
                    console.warn('Training inquiry rejected: hourly limit reached');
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
            handler: async (input) => {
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
            handler: async (input) => {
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