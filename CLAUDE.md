# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Basic Development
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Testing
- `npm test` - Run unit tests with Vitest in watch mode (interactive)
- `npm run test:ci` - Run tests in CI mode (non-interactive, single run)
- **Important**: Use `npm run test:ci` for verification steps in development to avoid watch mode
- Tests use Testcontainers for integration testing with PostgreSQL
- Tests run sequentially (threads: false) to avoid testcontainer conflicts
- Test setup includes database initialization via `src/test/setup/setupTestDatabase.ts`
- `npm run test:worker` - Run after a build: starts it in the Cloudflare runtime and requests a few pages. Both workflows run it before they deploy.

### Dependency Updates
- Dependabot opens the updates (`.github/dependabot.yml`). Minor and patch updates are merged and published on their own once all checks passed (job `Merge-Dependabot` in `.github/workflows/preview.yml`). Major updates and the database packages wait for a person.
- `dependabot.yml` lists the major updates that cannot be installed today, with the reason. Remove an entry when its reason is gone.

### Database
- `npx drizzle-kit generate` - Generate migrations
- `npx drizzle-kit migrate` - Run migrations
- Production: the deployment workflow (`.github/workflows/production.yml`) runs the migrations on every push to `main`, before it deploys. Keep migrations backward compatible, because the old code runs until the deployment is live.
- Database schema is in `src/lib/infrastructure/db/schema.ts`
- Uses Neon Database (serverless Postgres) via Drizzle ORM

## Architecture Overview

This is an Astro-based personal website with a clean domain-driven architecture:

### Core Stack
- **Astro** with MDX for static site generation
- **React** components for interactive elements
- **Tailwind CSS** for styling
- **Drizzle ORM** with PostgreSQL (Neon Database)
- **AWS SES** for newsletter functionality
- **Cloudflare Pages** for hosting (`@astrojs/cloudflare`, `wrangler.jsonc`). Server code runs in the Workers runtime, not in Node.js: Node APIs work only as far as the `nodejs_compat` flag covers them, and images must be optimized at build time.

### Domain Architecture
The codebase follows domain-driven design patterns:

```
src/lib/
├── domain/           # Core business logic
│   ├── article/      # Blog post management
│   ├── inquiry/      # Training and coaching inquiries from the contact form
│   ├── newsletter/   # Newsletter contacts and sending
│   └── user/         # User management
├── application/      # Application services
└── infrastructure/   # External integrations (DB, AWS SES)
```

### Key Components
- **Newsletter System**: Full-featured newsletter with AWS SES integration, contact management, and unsubscribe functionality
- **Blog**: MDX-based blog posts with search via Fuse.js. The article lists (home page and categories) are split into static pages (`/page/2`, `/de/tech/page/2`); the page size is `POSTS_PER_PAGE` in `src/lib/domain/article/postPagination.ts`.
- **AI Training & Coaching**: Offer page in English (`/ai-training`) and German (`/de/ki-training`). The copy for both languages is in `src/lib/content/training/trainingContent.ts`. The inquiry form stores each inquiry in `training_inquiries` and notifies the site owner via AWS SES. Cloudflare Turnstile checks on the server that a person sent it, before anything is stored. Keep the wording to teaching (training, workshops, coaching, talks): the offer must stay a freelance teaching activity, so no "consulting" and no done-for-you delivery.
- **Admin Interface**: Protected admin panel for newsletter management (password: ADMIN_PASSWORD env var)

### Environment Variables
Required environment variables (defined in `astro.config.mjs`; in production they are secrets of the Cloudflare Pages project, for `wrangler pages dev` they go into `.dev.vars`):
- `DATABASE_URL` - Neon database connection
- `USER_SECRET_KEY` - User data encryption
- `ADMIN_PASSWORD` - Admin panel access
- `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION` - AWS SES credentials
- `TURNSTILE_SECRET_KEY` - secret key of the Cloudflare Turnstile widget that protects the inquiry form (the site key is in `TurnstileHumanCheck.ts`; the dev server and the tests use Cloudflare's test keys)

### Testing Strategy
- Uses `.env.test` for test environment variables to work around Astro's `import.meta.env` limitations
- Testcontainers for PostgreSQL integration tests
- 120s timeout for tests due to container startup time

### Internationalization (i18n)
- The site is bilingual: English (default, no prefix) and German (under `/de`, with German slugs). Astro's `i18n` routing is configured in `astro.config.mjs`.
- **Rule**: every page and all UI text exists in both languages. Articles, study material (flashcards, quizzes), the newsletter and the admin panel are English only.
- `src/i18n/locales.ts` - supported locales; `toLocale(Astro.currentLocale)` gives the locale of the current page.
- `src/i18n/routes.ts` - the path of every page per locale. Link with `localizedPath("about", locale)`, never with a hard-coded path. A new bilingual page needs an entry here, an English page file and a German page file under `src/pages/de/`, and `paths={routePaths(...)}` on `<Layout>` (this renders the hreflang links and the language switch).
- `src/i18n/ui.ts` - texts of the site chrome and shared components (`useTranslations`). `de` has the type of `en`, so a missing translation fails `tsc`.
- `src/lib/content/<page>/` - longer page copy, one object per locale. Page markup lives once in `src/components/pages/` and is used by both route files.
- German copy addresses the reader with "du".

### Content Management
- Blog posts in `src/content/blog/` as MDX files
- Images organized in `src/images/` and `public/images/`
- Content config in `src/content.config.ts`

## Development Best Practices

### Domain-Driven Design (DDD) Principles
- **Reuse Existing Aggregate Roots**: Before creating new aggregates, enhance existing ones
- **Aggregate Boundaries**: Keep related data and behavior within the same aggregate
- **Sub-entities and Value Objects**: Use these for internal aggregate state rather than new aggregates
- **Repository Pattern**: Provide fine-grained updates at the aggregate level while maintaining encapsulation

### Testing Strategy
- **High-Level Integration Tests**: Focus on application service level for maximum refactoring flexibility
- **Fake External Dependencies**: Mock only external services (AWS SES, APIs), use real implementations for internal dependencies
- **Testcontainers for Database**: Use real PostgreSQL in tests via Docker for authentic integration testing
- **Essential Test Coverage**: Cover key use cases and edge cases, avoid over-testing low-level details
- **Test Isolation**: Ensure tests never send real emails or affect external systems

### TDD and Development Process
- **Test-Driven Development**: Write tests first, implement minimum code, then refactor
- **Verification Steps**: Each implementation phase must include explicit verification (running tests)
- **Git Workflow**: Commit after each completed step with conventional commit messages (feat:, test:, refactor:, docs:)
- **Phase-by-Phase Development**: Complete each phase fully before moving to the next
- **Interface Preservation**: Avoid changing existing application service interfaces unless absolutely necessary

### Git Workflow and Progress Tracking
- **Conventional Commits**: Use conventional commit messages to track implementation progress
- **Check Implementation Progress**: Before starting work, check git history to determine progress:
  ```bash
  git log --oneline --grep="feat:" --grep="test:" --grep="refactor:" --since="1 week ago"
  ```
- **Resume Work**: Look for specific feature-related commit messages to determine where to continue implementation
- **Commit Granularity**: Commit after each completed step to enable easy progress tracking

### TypeScript and Astro Development
- **Type Safety**: Leverage TypeScript's type system for compile-time error detection
- **Server Actions**: Use Astro's server actions for backend functionality rather than complex real-time solutions
- **Polling over Real-time**: Simple polling approaches are preferred over WebSockets for progress tracking
- **Environment Configuration**: Use environment variables for configuration, maintain backward compatibility

### Architecture and Simplicity Principles
- **KISS (Keep It Simple, Stupid)**: Avoid over-engineering solutions
- **Restart-Resume Pattern**: For long-running processes, design for simple restart and resume rather than complex error recovery
- **Progressive Enhancement**: Build basic functionality first, add sophistication in refactoring steps
- **Database as State Store**: Leverage database persistence for reliability rather than complex in-memory patterns
- **Transparent Functionality**: Enhanced features should work transparently with existing interfaces

### Error Handling Philosophy
- **Fail Fast**: Detect and report errors early in the process
- **Simple Recovery**: Design for restart and resume rather than complex error recovery mechanisms
- **State Preservation**: Ensure no state is lost during failures, everything should be recoverable from database
- **Clear Logging**: Provide clear, actionable log messages for debugging and monitoring

### Performance and Scalability
- **Batch Processing**: Handle large datasets in configurable batches
- **Database Optimization**: Use proper indexes and efficient queries
- **Resource Management**: Clean up resources (templates, connections) properly
- **Configuration-Driven**: Make batch sizes and limits configurable rather than hardcoded