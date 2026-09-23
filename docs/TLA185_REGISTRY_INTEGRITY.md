# TLA-185 dictionary integrity registry

Public home: [/registry-integrity](https://landscapearchive.org/registry-integrity)

Static manifest: [/foundation-wing/tla185-fields.integrity.json](https://landscapearchive.org/foundation-wing/tla185-fields.integrity.json)

Archive API: [https://landscapearchive.com.au/api/foundation/tla185-registry-integrity](https://landscapearchive.com.au/api/foundation/tla185-registry-integrity)

Full technical note (rebuild, HMAC secret, rotation): see `la-frontend/docs/TLA185_REGISTRY_INTEGRITY.md`.

## Honesty

- **Is:** SHA-256 fingerprints of published TLA-185 registry JSON snapshots (+ optional server HMAC attestation on the Archive API when `TLA185_REGISTRY_HMAC_SECRET` is set).
- **Is not:** Archive Seal, Foundation Approved, or external standards-body / DNS registration of TLA-185.
- Open grammar licence: **CC BY-NC-ND 4.0**.

## Security (short)

- Public clients verify **SHA-256** of exact file bytes against `contentSha256`.
- Optional **HMAC-SHA256** (`keyId: tla185-registry-v1`) proves Archive attestation for partners who hold the shared secret. The secret is never in this site’s static JSON, git, or client bundles.
- Rotate via Cloudflare Pages secret put + redeploy; see la-frontend docs for the operator procedure.
