# Admin and inquiry management

The public contact form submits to `/api/inquiries`. Existing apartment links still preselect their apartment type. A successful response is sent only after the record has been written to private storage. No sample inquiries are seeded.

The admin login is at `/admin/login`. The dashboard is at `/admin` and the searchable, paginated inquiry list is at `/admin/inquiries`. There is no registration endpoint.

## Local configuration

Copy `.env.example` to `.env.local`, set `ADMIN_USERNAME`, and generate a password hash with `npm run admin:password`. The interactive command hides password input and prints the `ADMIN_PASSWORD_HASH` assignment. Paste the complete assignment and preserve its backslashes. Next.js environment files require dollar signs to be escaped as `\$`, including inside quoted values. When setting the value directly through a hosting provider's environment-variable console, use the unescaped `scrypt$...$...` value instead.

`ADMIN_PASSWORD` is also supported as a server environment variable for local setup. `ADMIN_PASSWORD_HASH` takes precedence. The hash uses Node's scrypt with a random 16-byte salt and a 64-byte derived key. Credentials are checked on the server and never included in browser bundles. Missing credentials fail closed. There is no default password.

Restart the Node process after changing environment variables. Changing either the username or password invalidates existing sessions.

## Hosting and persistence

No database, existing persistent backend, or deployment-provider configuration was found in the project when this feature was implemented.

The supplied adapter uses server-side JSON on a private local disk. The default file is `.data/inquiries/store.json`. It is ignored by Git and is never served from `public/`. `INQUIRY_DATA_DIR` can point to an absolute directory on a mounted persistent volume. Paths under `public/` are rejected.

For a persistent self-hosted Node.js deployment, configure the admin credentials, deploy the app behind HTTPS, and keep `INQUIRY_DATA_DIR` on a durable writable local disk that survives releases and restarts. A container's writable layer alone is insufficient. Run `next build` and `next start` using the existing project scripts. Keep a private backup of the data directory.

Set `APP_ORIGIN` to the canonical HTTPS origin of the site. Production sessions use a Secure, HttpOnly, SameSite=Strict cookie with the `__Host-` prefix and an eight-hour absolute expiry. Use HTTPS for production login. Logout revokes the stored session and performs a full navigation to clear private client router state.

Set `TRUST_PROXY=true` only when your trusted reverse proxy overwrites `X-Forwarded-For`. With it disabled, clients share the conservative `unknown` address bucket because the app cannot establish an IP address from untrusted HTTP headers. Configure the proxy before making the form publicly available at scale.

**Vercel, Netlify, AWS Lambda and other ephemeral/serverless hosts need a persistent database adapter before this system can be used there.** The app explicitly refuses JSON storage on the detected Vercel, Netlify and Lambda runtimes and returns a storage error without reporting submission success. Do not remove that check to deploy on an ephemeral filesystem.

For those hosts, provision a durable database such as PostgreSQL, configure its connection credentials only in server environment variables, and replace the functions in `src/lib/server/storage.ts` with database transactions. Migrate inquiries, session token hashes, idempotency records, and rate-limit counters. Session and rate-limit state must be shared across instances. A database URL alone does not configure the current JSON adapter. No serverless database was provisioned by this implementation.

Multiple workers on the same host and persistent local disk are coordinated by an interprocess file lock. Multiple hosts or network filesystems require a shared transactional database instead.

## Stored records and security

Each inquiry includes a UUID, name, phone, apartment type, area, room count, message, server-generated UTC submission/update timestamps and status. Admin views display times in Asia/Ulaanbaatar. A general inquiry without an apartment selection is accepted, matching the existing public form. Its apartment fields remain empty. For a selected apartment, area and room count are derived from the existing server catalogue, ignoring client-supplied values.

The four statuses are Шинэ, Холбогдсон, Гэрээ байгуулсан and Цуцалсан. Dashboard totals and recent inquiries come from saved records. Search and apartment/status filtering happen on the server. Deletion requires confirmation in the interface and removes the record from storage.

The adapter locks mutations, writes a new temporary file with private permissions, syncs it, and atomically renames it. Corrupt storage causes an error and is never silently replaced with an empty database. Sessions are random 256-bit opaque tokens. Only token hashes are persisted. Passwords and plaintext session cookies are never written to the inquiry store.

Every customer-data API and admin data page checks the session on the server. Admin API responses are private and non-cacheable. Mutation APIs check the request origin. Inputs have type and length checks, body size is capped at 8 KiB, phone/apartment/status values are validated, and messages are stored and rendered as plain text. The public endpoint returns only a save receipt, never customer details.

Login is limited to eight attempts per address per 15 minutes, plus a global limit. Public submissions are limited to five per address per 15 minutes, plus a global limit. These counters survive process restarts. The form uses a per-submission idempotency key so retrying the same request after a network interruption does not create another record.

## Verification

`npm run lint` and `npm run build` check the source and production output. The development server uses `.next-dev` and production builds use `.next`, keeping their CSS and chunk manifests separate. `NEXT_DIST_DIR` overrides the output location. Build with `NEXT_DIST_DIR=.next-verify` before running the isolated admin integration tests below.

`npm run test:admin` expects that `.next-verify` production build and starts its own server on port 3101. It generates temporary credentials and uses a separate temporary data directory. It exercises authentication, authorization, CSRF checks, validation, canonical apartment fields, search/filtering, status changes, deletion, idempotency, parallel file writes, persistence through restarts, rate limits, serverless refusal, and the public-form/admin browser flow. It closes the server and removes its private test data afterward. No test inquiry is written into the real application store.

Install Chromium with `npx playwright install chromium` on a new development machine. `ADMIN_TEST_PORT` can select an unused test port. Screenshots from the isolated browser test are placed in the ignored `test-results/` directory.
