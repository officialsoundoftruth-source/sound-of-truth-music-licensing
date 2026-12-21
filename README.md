# SOUND OF TRUTH MUSIC LICENSING

A Cloudflare-first starter project for an independent music licensing platform.

## Current status

This is the **foundation and public-site starter**, not a production-ready licensing/payment system yet. The public website and read-only catalog API are included. Authentication, private uploads, PayPal capture/webhooks, PDF license issuance, royalty accounting and legal terms must be implemented and tested before accepting payments.

## Stack

- React + TypeScript + Vite
- Cloudflare Pages (frontend and Pages Functions)
- Cloudflare D1 (catalog and licensing metadata)
- Cloudflare R2 (audio files and artwork)
- PayPal Orders API + webhooks (next implementation phase)

## Requirements

- Node.js 20+
- npm
- Cloudflare account
- Wrangler CLI (installed through the project dependencies)

## Run locally

```bash
npm install
npm run dev
```

The site runs at `http://localhost:5173`. Without a configured D1 database, the site displays clearly marked demonstration tracks.

## Create Cloudflare resources

```bash
npx wrangler login
npx wrangler d1 create sound-of-truth-db
npx wrangler r2 bucket create sound-of-truth-music
```

Copy the D1 `database_id` from the command output into `wrangler.toml`.

Apply the database migration remotely:

```bash
npx wrangler d1 migrations apply sound-of-truth-db --remote
```

For local development:

```bash
npx wrangler d1 migrations apply sound-of-truth-db --local
```

## Deploy

```bash
npm run build
npx wrangler pages project create sound-of-truth-music-licensing
npx wrangler pages deploy dist --project-name sound-of-truth-music-licensing
```

Connect the repository to Cloudflare Pages for automatic deployments after pushes. Configure the D1 and R2 bindings in the Pages project settings using the same binding names: `DB` and `MUSIC_BUCKET`.

## Important launch blockers

Do not accept money or expose master files until these are complete:

1. Admin authentication and authorization (Cloudflare Access or a secure identity provider).
2. Secure multipart R2 upload workflow with resumable uploads, size/type validation and checksum verification.
3. Private master storage and controlled preview delivery.
4. PayPal server-side order creation, capture verification and webhook signature verification.
5. Idempotent payment processing; only confirmed captures can release licenses/downloads.
6. License document generation with versioned terms and an auditable acceptance record.
7. Rights clearance workflow for composition, lyrics, master, samples, voices and AI-tool terms.
8. Royalty agreements, statements and accounting. The system can calculate recorded contractual shares, but it cannot independently collect Spotify royalties from a third-party distributor.
9. Privacy policy, terms, cookie/security review, tax and consumer-law review, and jurisdiction-specific legal review.
10. Backups, monitoring, rate limits, abuse protection and load testing.

## Rights model

The schema separates tracks, license types, orders, contributor information and royalty terms. A track should only be published when its rights have been reviewed and `rights_status` is set to `cleared`. Do not assume that AI-generated material automatically has transferable commercial rights.

## Security

- Never commit `.dev.vars`, `.env`, API tokens, PayPal secrets or private keys.
- Never put secrets in `VITE_*` variables; those are exposed to the browser.
- Do not use a client-side success redirect as proof of payment.
- Do not make master audio objects publicly readable.
- Protect every admin route server-side; hiding admin UI is not authentication.

## Brand and content

The public site uses `Sound Of Truth` as the artist identity and `Sound Of Truth Music Licensing` as the platform name. Replace the placeholder contact email with a verified address before launch.
