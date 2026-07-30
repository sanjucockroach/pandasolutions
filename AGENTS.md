# PANDA Solutions website agent rules

- Source of truth: `../PANDA-Solutions-Website-PRD.md`, `../PANDA-Solutions-Website-TRD.md`, `../Master Playbook.md`, and `DESIGN.md`.
- Stack: Next.js App Router, React, TypeScript, Tailwind CSS, npm, vinext packaging for Sites.
- Preserve static-only behaviour. Do not add APIs, server actions, databases, authentication, form submissions or visitor-data storage.
- Keep services data-driven in `content/services.ts` and company details in `content/company.ts`.
- WhatsApp links must use `lib/whatsapp.ts`; never duplicate the number across components.
- Maintain WCAG 2.2 AA intent, keyboard access, visible focus, 44px targets and reduced-motion behaviour.
- Avoid generic SaaS cards, purple glows, glassmorphism, fake screenshots, robot imagery, fake proof and unapproved claims.
- Required checks: `npm run verify:static`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build:static`, `npm run build`.
- Required responsive widths: 320, 375, 390, 768, 1024, 1280 and 1440px.
- Do not publish brochure links until approved files are configured.
- Preserve `.openai/hosting.json` and the Sites vinext build path.
