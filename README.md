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

The project is linked to Sites through `.openai/hosting.json`. Deploy the exact validated source and saved Sites version. Use the previous saved version for rollback.
