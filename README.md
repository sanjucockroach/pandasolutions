# PANDA Solutions website

Static public website for PANDA Solutions, covering Schools & EdTech, NCERT Deck, Software & Business, About, Contact and Privacy.

## Requirements

- Node.js 22.13 or later
- npm

## Local development

```bash
npm ci
npm run dev
```

## Quality checks

```bash
npm run verify:static
npm run lint
npm run typecheck
npm test
npm run build:static
npm run build:vercel
npm run build
```

`npm run build:static` writes the server-free static website to `out/`. `npm run build` writes the Sites deployment bundle to `dist/`.

## Content structure

- `app/`: routes and page composition
- `components/`: shared navigation, media, service and conversion components
- `content/`: company, page and service content
- `lib/`: WhatsApp utilities
- `public/`: local imagery, social preview and security header example
- `docs/`: implementation decisions, launch checklist and update guidance
- `tests/`: WhatsApp, content and static-output checks

## Deployment

- Vercel uses `vercel.json`, which overrides the package default with `npm run build:vercel`. This runs the native Next.js build and creates the `.next/` directory expected by Vercel.
- Do not override Vercel's Output Directory with `dist/` or `out/`; keep the Next.js framework default.
- The project remains linked to Sites through `.openai/hosting.json`. `npm run build` retains the vinext/Sites packaging path.
