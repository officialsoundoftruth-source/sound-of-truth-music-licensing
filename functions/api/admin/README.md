# Admin API — intentionally not enabled yet

Do not add public upload or track-edit endpoints until authentication is configured.

Recommended production design:
1. Protect `/admin/*` and `/api/admin/*` with Cloudflare Access or a properly implemented identity provider.
2. Validate the Cloudflare Access JWT on every server request; do not trust a hidden button or client-side role.
3. Use short-lived, scoped R2 presigned upload URLs or a server-controlled multipart upload flow.
4. Verify file size, MIME type, checksum and upload completion server-side.
5. Keep master-object keys private. Serve previews through a controlled endpoint or a properly configured public preview bucket.
6. Keep secrets in Cloudflare Worker/Pages secrets, never in Vite `VITE_*` variables or Git.
