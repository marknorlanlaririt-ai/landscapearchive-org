# Deploying

`landscapearchive.org` is Cloudflare Pages project `landscapearchive-org`.

Deploy from `C:\Users\larir\work\la-org-signin` on branch `chore/org-signin-20261213`. Do not deploy from `landscapearchive-org-restore-3e9dfab`.

## Deploy

The working tree must be clean. The script records the live deployment, runs `npm run deploy`, smokes the live site, and rolls back if a check fails.

```bash
node scripts/deploy-site.mjs
```

## Roll back

```bash
node scripts/deploy-site.mjs --rollback <deployment-id>
```

The id to pass is the rollback id in `DEPLOY_LOG.md`.

## Log

`DEPLOY_LOG.md` gets one line per run: time, commit, live id, rollback id, pass or fail.

## GitHub

`.github/workflows/deploy.yml` builds and smokes on a push to `chore/org-signin-20261213`, then deploys. Add repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` before that deploy step can run. Until then, use the command above.

`.github/workflows/uptime.yml` checks the public pages every 30 minutes and opens a GitHub issue when one fails. Scheduled workflows run from the repository’s default branch.
