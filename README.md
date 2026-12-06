# Personal Portfolio Website

A personal website built using Astro and the DevSpace design from Cruip (licensed for personal use). 
It includes features like in-memory search (Fuse.js), testing with Vite and Testcontainers, 
serverless Postgres via Drizzle (Neon), and secure newsletter management powered by AWS SES.

## Features
- ✅ [Astro](https://astro.build/) with MDX support
- ✅ [Tailwind CSS](https://tailwindcss.com/) for modern styling
- ✅ [Fuse.js](https://fusejs.io/) for in-memory search
- ✅ [Neon Database](https://neon.tech/) for serverless Postgres
- ✅ [Drizzle ORM](https://orm.drizzle.team/) data access
- ✅ [Date-fns](https://date-fns.org/) for date utilities
- ✅ Seamless React components courtesy of [React](https://react.dev/) and [React DOM](https://react.dev/)
- ✅ [Testcontainers](https://www.testcontainers.org/) and [Vite](https://vitejs.dev/) for testing
- ✅ [AWS SES](https://aws.amazon.com/ses/) triaged newsletter management
- ✅ [React Share](https://github.com/nygardk/react-share) for quick social integrations
- ✅ [Github Actions](https://github.com/features/actions) for CI/CD. A host's own build pipeline won't give you what you need (e.g. running testcontainers). GitHub Actions is the way to go for a deployment independent and powerful CI/CD pipeline.
- ✅ Protected Newsletter UI leveraging AWS SES for scalable and secure email management

## Getting Started
1. Clone this repo.
2. Install dependencies: `npm install`.
3. Run locally: `npm run dev`.
4. Build for production: `npm run build`.

### Image hosting

Public pages use Astro's build-time image optimization. Images are emitted as
content-hashed static files under `/_astro/`; no image is transformed when a
reader or crawler visits. Keep `imageService: 'compile'` in the Cloudflare
adapter. Local development and the normal build command are unchanged.

Newsletters that were sent while the site ran on Vercel link to
`/_vercel/image?url=...`. The route in `src/integrations/legacyImageUrls.mjs`
redirects these links to the image file. Do not use it for new image URLs.
The post-build check rejects runtime image URLs in generated public pages and
checks that their referenced optimized images exist.

### Hosting and deployment

The site runs on [Cloudflare Pages](https://pages.cloudflare.com/); `wrangler.jsonc`
holds the project name and runtime settings. GitHub Actions build and deploy it:
every push to a branch gets a preview, a push to `main` runs the database
migrations and deploys to production.

One-time setup:

1. Create the Pages project: `npx wrangler pages project create sebastiansigl-com --production-branch=main`.
2. In the project settings, add the secrets `DATABASE_URL`, `USER_SECRET_KEY`,
   `ADMIN_PASSWORD`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION` and
   `TURNSTILE_SECRET_KEY`
   for production (and for preview, if previews should reach a database).
   Store them with the type "Secret", not "Text": a deployment replaces text
   variables with the ones in `wrangler.jsonc`, and their values stay readable.
3. Add the custom domain `www.sebastiansigl.com` to the project. The DNS record
   is in `infrastructure/route53.tf`.
4. In GitHub, add the repository secrets `CLOUDFLARE_API_TOKEN` (permission
   "Cloudflare Pages: Edit"), `CLOUDFLARE_ACCOUNT_ID` and `DATABASE_URL_PROD`.

To run the production build locally, put the seven variables into `.dev.vars`
(ignored by git) and run `npm run build && npx wrangler pages dev`.

## Testing
- Run unit tests: `npm test`.
- Integration tests with Testcontainers.

### Env Variables
Astro comes with a built-in support for environment variables, which provides environment-specific resolultions on import. This comes with the caveat that tests fail when using `import.meta.env` in the test environment. To work around this, there is a `.env.test` which contains fake values for the test environment.

## License
The design is licensed for personal usage only, while the code is open for general use. 
Please respect the design license terms.

## Acknowledgments
If you find this project useful, a backlink to [https://www.sebastiansigl.com](https://www.sebastiansigl.com) 
or a small coffee donation (via my social links) is always appreciated.
