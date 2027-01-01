# Albert Zhang · Engineering portfolio

A Next.js portfolio for full-time software engineering opportunities. The site presents selected backend, full-stack, and AI projects, internship experience, a résumé, and contact links.

## Run locally

Use Node.js 22.13 or newer and npm (the owner session and storage SDKs require this runtime).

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
- `public/fonts/`: locally hosted Hanken Grotesk and its SIL Open Font License.
- `src/app/globals.css`: responsive layout, colors, typography, and visual illustrations.
- `src/app/layout.tsx`, `src/app/opengraph-image.tsx`, `src/app/sitemap.ts`: metadata, social preview, and search indexing.

Project detail pages are generated from the shared data at `/projects/[slug]`. The project listing supports category filters. The Cloud Gallery detail page includes an architecture diagram with mouse and keyboard interaction. Navigation collapses into a toggle menu on narrow screens. Personal pages remain at `/photo` and `/cues`.

## Design

The layout follows the requested direction of wenhaochai.com: a white background, Hanken Grotesk typography, a portrait and biography, understated blue links, compact sections, and a dark footer. Text, photographs, project descriptions, and illustrations are Albert’s own content. The homepage Life section reads images already available in `public/cues`; add or remove local collection images there and rebuild to update the strip.

## Content sources

Project descriptions and internship outcomes come from the existing résumé, with public repository links where available. Scope notes distinguish the résumé's full project descriptions from older public code snapshots. The site does not label conceptual architecture illustrations as live product demos.

## Deployment

The app uses the existing Next.js server workflow and can deploy through the repository's current hosting provider. Review a branch or hosting preview before merging: pushing to a connected production branch may publish the site.

## Cue photo management

The public `/cues` page is read-only. Owner uploads live at the unlinked `/admin/cues` page and require password sign-in. On Vercel, new images are stored in a public Blob store; locally, they use the Git-ignored `.data/cues` directory.

Before enabling uploads, set the server-only `CUE_ADMIN_PASSWORD` and connect Vercel Blob. See [owner setup](docs/cue-owner-setup.md) for the exact steps, upload limits, and security behavior. Missing configuration disables uploads.

After a production build, run `npm run test:cues` for the access-control and upload integration tests.
