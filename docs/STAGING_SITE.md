# Foundation staging — `staging.landscapearchive.org`

Private working copy of the Foundation Astro site while the public apex is on a temporary blank hold (copyright / TLA-185 / licensing contacts only).

## Host map

| Host | Role |
|------|------|
| `landscapearchive.org` / `www` | Public door — blank hold via `la-org-apex-proxy` (allowlists `/licence`, `/registry`, `/downloads`, `/foundation-wing/*`) |
| `staging.landscapearchive.org` | Full Foundation site — CNAME to `landscapearchive-org.pages.dev` (not on the apex proxy Worker routes) |
| `landscapearchive-org.pages.dev` | Wrangler preview / same full site |

## Attach staging (one-time)

Pages custom domain is already registered on project `landscapearchive-org`.
Wrangler OAuth cannot create zone DNS (needs Zone DNS Edit). Add the record in the dashboard:

1. Cloudflare → DNS → `landscapearchive.org`
2. Proxied CNAME: `staging` → `landscapearchive-org.pages.dev`
3. Wait until Pages domain status is **Active**

Or with a token that has Zone DNS Edit:

```powershell
$env:CLOUDFLARE_API_TOKEN = '<token with Zone DNS Edit>'
cd C:\Users\larir\work\landscapearchive-org
node scripts/attach-staging-domain.mjs
```

Until DNS is live, use the full-site preview: https://landscapearchive-org.pages.dev

## Restore public site

In `workers/org-apex-proxy/index.js`, set `PUBLIC_BLANK_HOLD_ENABLED = false`, then:

```powershell
npx wrangler deploy --config workers/org-apex-proxy/wrangler.toml
```
