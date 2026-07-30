# Implementation decisions

## Product and content

- The approved PRD and TRD are treated as authoritative for routes, services, conversion and claims.
- No customer names, testimonials, metrics, addresses, email addresses, partner logos, pricing or official NCERT affiliation are published.
- The supplied contact number is centralised in `content/company.ts`.
- Brochure creation was explicitly skipped by the user on 30 July 2026. Both brochure fields remain `null`, so no broken or premature links are rendered.

## Design

- Direction: connected orbit portals joining learning, software, operations and AI.
- Primary reference principle: Apple product staging and pacing.
- Secondary reference principle: IBM systems clarity.
- Visual assets are generated placeholders because approved brand, brochure and product assets were not present in the project. They contain no third-party marks or claimed evidence.
- The wordmark and favicon are provisional pending approved logo files.

## Architecture

- The application is static-only at the product layer with no API, database, authentication, storage or form submission.
- `output: "export"` produces the required `out/` static bundle.
- The Sites starter is retained for deployment packaging, so `npm run build` also produces a Cloudflare-compatible vinext bundle. This is deployment packaging only and adds no product backend.
- npm is retained because the Sites starter initialises with a committed `package-lock.json`. This is a documented deviation from the TRD’s requested pnpm package manager.
- Next.js was upgraded from the starter version to 16.2.12 after the production audit identified published advisories. Patched PostCSS and Sharp versions are enforced through package overrides.
- Tailwind CSS remains the styling pipeline, with the project design expressed as central CSS tokens and component classes.
- Node’s built-in test runner is used for focused logic and content checks to avoid adding a second test runtime solely for a small static site.

## Configuration still required

- Replace the provisional production URL if the final custom domain differs.
- Supply the approved logo and favicon.
- Add brochure files and set their configured URLs.
- Review the final privacy wording with legal counsel.
- Confirm approved NCERT Deck coverage, subjects, languages and deployment details.
- Decide whether privacy-safe analytics should be enabled.

## Hosting

- Sites is the deployment target for the current build.
- Security policy examples are included in `public/_headers`.
- Rollback is performed by redeploying a previously saved immutable Sites version.
