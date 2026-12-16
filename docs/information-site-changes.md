# Information-only website update

The website now presents project information only. Booking, pricing, quotes, payment estimates, inquiry forms, admin pages, authentication, sessions, inquiry APIs and server storage code have been removed. The corresponding packages, scripts and tests were removed too.

Contact cards contain only `tel:72886000` and the two requested Facebook destinations. Both Facebook links open in a new tab. Homepage links lead to apartment plans, construction progress and location. Mongolian/English controls are visible in the header.

All original A–G plans and areas, 16 project image assets, project specifications, seven construction block cards, location, facilities and the interactive 3D viewer remain. Existing ignored historical inquiry records were verified unchanged; the application no longer reads or writes them.

## Verification

- `npm run build`: passed; public informational routes are statically generated. No admin or API routes appear in the production manifest.
- `npm run lint`: passed with the existing custom-font warning.
- `node --test tests/residence-model.test.cjs`: 2 passed.
- `npx playwright test` against a fresh production server on port 3100: 12 passed in 2.4 minutes.
- Browser checks cover all 14 public routes in both languages, internal destinations, 16 original images, exact contact URLs, old admin/API GET and POST requests returning 404, language persistence, navigation at 320/390/768/1280/1440 pixels, floor-plan filters/zoom/reset/fullscreen, and the 3D viewer including mouse, touch, fullscreen and WebGL fallback.
- `git diff --check`: passed.

Existing build warnings about custom font loading and missing `metadataBase` remain. No production deployment was performed. Deploy the updated source on Vercel to publish the changes; no database, filesystem storage or admin credentials are required by the application.

## Changed files

`M` = modified, `D` = deleted, `A` = added. Paths below describe the final workspace changes.
- `D .env.example`
- `M README.md`
- `D docs/admin-and-inquiries.md`
- `M docs/building-viewer.md`
- `M next.config.ts`
- `M package-lock.json`
- `M package.json`
- `M playwright.config.ts`
- `D scripts/admin-password.mjs`
- `D scripts/configure-admin.mjs`
- `D src/app/admin/(protected)/inquiries/page.tsx`
- `D src/app/admin/(protected)/layout.tsx`
- `D src/app/admin/(protected)/page.tsx`
- `D src/app/admin/error.tsx`
- `D src/app/admin/layout.tsx`
- `D src/app/admin/login/page.tsx`
- `M src/app/apartments/page.tsx`
- `D src/app/api/admin/inquiries/[id]/route.ts`
- `D src/app/api/admin/inquiries/route.ts`
- `D src/app/api/admin/login/route.ts`
- `D src/app/api/admin/logout/route.ts`
- `D src/app/api/inquiries/route.ts`
- `M src/app/construction/page.tsx`
- `M src/app/contact/page.tsx`
- `M src/app/layout.tsx`
- `M src/app/page.tsx`
- `M src/components/ApartmentDetailClient.tsx`
- `M src/components/Footer.tsx`
- `M src/components/Header.tsx`
- `D src/components/InquiryForm.tsx`
- `D src/components/PriceCalculator.tsx`
- `D src/components/SiteChrome.tsx`
- `D src/components/admin/AdminLogin.tsx`
- `D src/components/admin/AdminShell.tsx`
- `D src/components/admin/Dashboard.tsx`
- `D src/components/admin/InquiryManager.tsx`
- `D src/components/admin/Modal.tsx`
- `D src/components/admin/admin.module.css`
- `M src/data/project.ts`
- `M src/data/translations.ts`
- `D src/lib/inquiries.ts`
- `D src/lib/server/auth.ts`
- `D src/lib/server/http.ts`
- `D src/lib/server/inquiry-service.ts`
- `D src/lib/server/storage.ts`
- `D tests/admin-system.test.cjs`
- `D tests/browser/admin-styles.spec.ts`
- `M tsconfig.json`
- `A src/components/ContactLinks.tsx`
- `A tests/browser/information-site.spec.ts`
- `A docs/information-site-changes.md`

