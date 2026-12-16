# Ikh Buyant Residence-2

Bilingual Mongolian/English project information website built with Next.js, React and Tailwind CSS. Includes project specifications, A–G apartment plans and areas, a lazy-loaded interactive 3D exterior viewer, masterplan, facilities, construction progress and location.

Contact is provided by phone and two Facebook links. The site has no booking, pricing, inquiry forms, admin routes, authentication, API endpoints or database/storage dependencies. No credentials or database environment variables are required for local development or Vercel deployment.

## Development

Run `npm install` and `npm run dev`. Edit project facts and contact destinations in `src/data/project.ts` and bilingual copy in `src/data/translations.ts`.

## Verification

- `npm run lint`
- `npm run build`
- `npm test` (model integrity, public pages, informational contacts and 3D interactions)

Install Chromium with `npx playwright install chromium` before the first browser test. `npm run test:viewer` runs just the model and viewer checks. Development uses `.next-dev` and production uses `.next`; `NEXT_DIST_DIR` can override the build directory.

## Deployment

On Vercel use the Next.js preset, build command `npm run build` and default output settings. Deploy the updated source to replace the old admin/API routes. Remove unused admin and inquiry environment variables from deployment settings; no replacement database or storage configuration is needed. Historical ignored local records are not read by the application and are not deployed.

See [Building viewer](docs/building-viewer.md) for architectural source details, interaction behavior and future GLB integration.
