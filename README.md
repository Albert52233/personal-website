# Albert Zhang · Engineering portfolio

A Next.js portfolio for full-time software engineering opportunities. The site presents selected backend, full-stack, and AI projects, internship experience, a résumé, and contact links.

## Run locally

Use Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

For a production build:

```sh
npm run lint
npm run build
npm run start
```

## Update the portfolio

- `src/data/portfolio.ts`: project descriptions, technologies, internship experience, source links, and contact details.
- `src/app/page.tsx`: homepage introduction, education, skills, and availability.
- `public/resume.pdf`: downloadable résumé. Keep role availability, education, and dates current when replacing it.
- `public/me.jpg`: personal photograph.
- `src/app/globals.css`: responsive layout, colors, typography, and visual illustrations.
- `src/app/layout.tsx`, `src/app/opengraph-image.tsx`, `src/app/sitemap.ts`: metadata, social preview, and search indexing.

Project detail pages are generated from the shared data at `/projects/[slug]`. The project listing supports category filters. The homepage architecture diagram supports mouse and keyboard interaction. Navigation collapses into a toggle menu on narrow screens. Personal pages remain at `/photo` and `/cues`.

## Content sources

Project descriptions and internship outcomes come from the existing résumé, with public repository links where available. Scope notes distinguish the résumé's full project descriptions from older public code snapshots. The site does not label conceptual architecture illustrations as live product demos.

## Deployment

The app uses the existing Next.js server workflow and can deploy through the repository's current hosting provider. Review a branch or hosting preview before merging: pushing to a connected production branch may publish the site.

The existing cue photo API writes to the server filesystem. It requires a writable, persistent runtime for uploads to survive; that behavior is inherited from the original site.
