import { c as createAstro, a as createComponent, r as renderTemplate, b as renderComponent, m as maybeRenderHead } from '../../../chunks/astro/server_6_o1h4tw.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../../../chunks/Layout_ItGpXdaj.mjs';
import { N as NewsletterApplicationService } from '../../../chunks/NewsletterApplicationService_CUwErytJ.mjs';
export { renderers } from '../../../renderers.mjs';

const $$Astro = createAstro("https://www.sebastiansigl.com");
const prerender = false;
const $$unsubscribeKey = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$unsubscribeKey;
  const unsubscribeKey = Astro2.params.unsubscribeKey;
  const newsletterApplicationService = new NewsletterApplicationService();
  try {
    await newsletterApplicationService.removeFromNewsletter(unsubscribeKey);
  } catch (error) {
    console.error("Error while unsubscribing: \n", error);
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "active": undefined, "title": "Unsubscribe", "description": "You have successfully unsubscribed from the Sebastian Sigl newsletter." }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="ss-page ss-page--single"> <div class="ss-page__col"> <section class="ss-stack-6 ss-page__narrow"> <div class="ss-kicker">Newsletter</div> <h1 class="ss-h1">Unsubscribe successful</h1> <div class="ss-alert ss-alert--success" role="status">
You won't receive further emails.
</div> <div class="ss-muted ss-stack-4"> <p>
You have successfully unsubscribed from my newsletter. Thank you for
						your support so far! If you have any questions or feedback, feel free to
						reach out at <a href="mailto:feedback@sebastiansigl.com">feedback@sebastiansigl.com</a> or connect with me on my social media pages listed below.
</p> <p>I appreciate your time and hope to hear from you again.</p> </div> <div class="ss-row" style="gap:8px"> <a class="ss-btn ss-btn--secondary" href="/subscribe">Resubscribe</a> <a class="ss-btn ss-btn--ghost" href="/">Back to articles</a> </div> </section> </div> </div> ` })}`;
}, "/home/user/personal-website/src/pages/newsletter/unsubscribe/[unsubscribeKey].astro", undefined);

const $$file = "/home/user/personal-website/src/pages/newsletter/unsubscribe/[unsubscribeKey].astro";
const $$url = "/newsletter/unsubscribe/[unsubscribeKey]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$unsubscribeKey,
	file: $$file,
	prerender,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
