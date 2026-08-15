# la-org-apex-proxy (emergency)

Routes `landscapearchive.org/*` and `www.landscapearchive.org/*` to
`https://landscapearchive-org.pages.dev` while Cloudflare Pages custom-domain
verification / DNS is broken.

## Why it exists

On 2026-07-29 the Pages project `landscapearchive-org` had **no custom domains**
attached. Apex DNS was still orange-clouded at Cloudflare, which produced
**Error 522** (origin timeout). The current Foundation site remained healthy on
`landscapearchive-org.pages.dev`.

## Permanent fix

1. In Cloudflare → Pages → `landscapearchive-org` → Custom domains, confirm
   `landscapearchive.org` and `www.landscapearchive.org` are **Active**.
2. DNS (zone `landscapearchive.org`):
   - `www` CNAME → `landscapearchive-org.pages.dev` (proxied)
   - apex `@` CNAME → `landscapearchive-org.pages.dev` (proxied / CNAME flattening)
3. When apex serves Pages directly (no `x-la-org-proxy` needed), delete the
   Worker routes and then the `la-org-apex-proxy` Worker.

## Deploy

```bash
npx wrangler deploy --config workers/org-apex-proxy/wrangler.toml
```

Requires `CLOUDFLARE_ACCOUNT_ID=1abc6a37d5ea871fbb8e422d4bd79869` if wrangler
returns a 403 on account lookup.
