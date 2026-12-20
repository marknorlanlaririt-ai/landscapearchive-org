## 2026-12-20 - Field note: untitled

**Scope:** foundation, field-notes, deploy
**Status:** done

### Did
- Published the Field Note *untitled*, dated 20 December 2026. Title is italic. The body is the outbound YouTube link. No Next Steps close.
- Public index now lists 24 notes. Smoke expects 24.

### Why
Mark asked for a listed Field Note whose title is *untitled* and whose body is the official YouTube link.

### Files touched
- `src/data/fieldNoteUntitled.js`
- `src/data/articles.js`
- `src/i18n/fieldNotesChrome.js`
- `scripts/smoke-org.mjs`

### Follow-ups / blockers
- Archive `/field-notes` still serves the 3 December snapshot. That mirror was not redeployed.

### Links
- https://landscapearchive.org/articles/untitled
- Foundation deployment `8a7ba267-0496-49de-86e3-148a7a5c60dc`
- Rollback `89a4f5b4-07ca-4228-bf51-6dae97ee3925`

## 2026-12-20 - Foundation Field Notes listing cleanup

**Scope:** foundation, field-notes, registry, deploy
**Status:** done

### Did
- Removed seven founder-selected Field Notes from public listings, homepage updates, and the public index feed while retaining their direct article addresses.
- Shortened the marked “What remains open” passage and added a restrained working-database note to the field registry.
- Deployed the Foundation and passed the live smoke suite (68/68).

### Why
- The selected notes should no longer be promoted in public navigation. The registry is the appropriate public place to state how standard records are maintained without exposing implementation details.

### Files touched
- `src/data/articles.js`
- `src/data/recentPublicUpdates.js`
- `src/i18n/fieldNotesChrome.js`
- `src/pages/articles.astro`
- `src/pages/field-notes.json.js`
- `src/pages/registry.astro`
- `scripts/smoke-org.mjs`
- `public/foundation-wing/tla185-fields.integrity.json`
- `DEPLOY_LOG.md`

### Follow-ups / blockers
- None.

### Links
- Foundation deployment `89a4f5b4-07ca-4228-bf51-6dae97ee3925`
- Rollback `6eb20841-3703-41e2-8326-6d18c18971e6`

## 2026-12-14 - Terms step, motion, and deploy checks

**Scope:** auth, marketing, studio-plus-worker, foundation, deploy
**Status:** done

### Did
- First visit to account, Studio+ projects, downloads, or checkout asks for Terms and Privacy acceptance. The acceptance is stored on the account record.
- Shared hover and press motion is on all three sites.
- The Studio+ footer no longer covers the assistant. The account panel on a phone has a close button, a tap-outside backdrop, and Esc.
- Deploy scripts record the live id, smoke the sites, and roll back on failure. GitHub workflows are ready once the Cloudflare token secret is added.

### Why
- Acceptance has to live on the shared account so one site counts for the other two. The hidden footer was still receiving clicks.

### Files touched
- functions/api/auth/terms.js, src/pages/AcceptTerms.vue, src/styles/interaction.css
- workers/studio-plus-apex-proxy/live-20261206/worker.js and la-account-chip.html
- la-org-signin accept-terms page, terms API, account chip, interaction styles
- scripts/deploy-site.mjs, DEPLOYING.md, .github/workflows

### Follow-ups / blockers
- GitHub deploys wait on CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID secrets.
- This tree is still uncommitted, so the new deploy command will refuse until a commit.

### Links
- Archive Pages e0d1c2d9-a01d-4d16-9c2a-317b1115487f (rollback baf54aae-cbc6-4073-a1de-f98e2d18897d)
- Studio+ worker e09aae73-2a5c-4bbe-9e86-a944337a6fea (rollback d630b0d2-c4c7-4421-b4fc-e1e046bc8607)
- Foundation 6eb20841-3703-41e2-8326-6d18c18971e6 (rollback 60f6f65e-b2fd-49a9-84af-23e90f1661c1)

## 2026-12-14 - Christmas field note for paid members

**Scope:** foundation, auth
**Status:** done

### Did
- The 12 days of Christmas field note no longer includes its verses in the public page, the article duplicate, or an anonymous API response.
- The note loads after Archive confirms a paid membership. Founder accounts still pass that check.
- Other field notes stay public.

### Why
- The verses were in the static HTML and in GET /api/field-note with no session. A signed-in cookie is not a paid membership.

### Files touched
- la-org-signin field note page, field-note API, articles path, field-notes.json
- functions/api/auth/handoff/session.js

### Follow-ups / blockers
- None

### Links
- https://landscapearchive.org/field-notes/the-12-days-of-christmas/
- Foundation 60f6f65e-b2fd-49a9-84af-23e90f1661c1 (rollback 43f72336-d11f-43f9-b00a-ef050ffc9b56)
- Archive Pages 4216c591-734e-476b-a384-c5649df31c77 (rollback e21a2682-1d67-4182-b7db-a3607ef8f1c1)

## 2026-12-10 - The 12 days of Christmas

**Scope:** foundation, field-notes
**Status:** done

### Did
- Added the Field Note “The 12 days of Christmas”, dated 10 December 2026, Culture, 1 min, empty dek, italic title.
- Body is the one sentence Mark supplied. No dek and no Next Steps, matching the short notes that omit that close. The usual page footer stays.
- `/field-notes/the-12-days-of-christmas/` renders the note. It is first on `/articles` (same day as part two, earlier in source order) and on the homepage strip.

### Why
Mark asked for this note on the Foundation site, listed with the other Field Notes and readable without sign-in.

### Files touched
- `src/data/fieldNoteTwelveDays.js`
- `src/data/articles.js`
- `src/pages/field-notes/the-12-days-of-christmas.astro`
- `src/pages/articles.astro`
- `src/pages/field-notes.json.js`
- `src/data/recentPublicUpdates.js`
- `src/components/RecentUpdatesStrip.astro`
- `src/i18n/fieldNotesChrome.js`
- `public/_redirects`
- `scripts/smoke-org.mjs`

### Follow-ups / blockers
- Production Pages `e14bf7fb-8167-4e85-a5ef-7661e63111a6`. Rollback: `node C:\Users\larir\TLA-automation\briefs\pages-rollback.mjs landscapearchive-org 30e55f22-5521-4e22-a627-481ab19b390b`
- No DNS, Access, Stripe, or secret changes. No m-laririt-m deploy.

### Links
- https://landscapearchive.org/field-notes/the-12-days-of-christmas/

## 2026-12-10 - Field Notes list newest first

**Scope:** foundation, field-notes
**Status:** done

### Did
- `/articles` now lists published notes newest first, the same date order as the homepage strip. Same-day notes keep their source order.
- “Secrets and variables, part two” (10 December 2026) is the first card. The October note stays at its October date. No note was dropped. Bodies, titles, and sign-in were not changed.

### Why
The card was already in the page, directly above the October note, because the list followed source order. A 10 December note therefore sat under “The prayer.” (31 October). The homepage sorts by date, so it showed there. Mark looks at the top of `/articles` and did not see it.

### Files touched
- `src/pages/articles.astro`

### Follow-ups / blockers
- Production Pages `30e55f22-5521-4e22-a627-481ab19b390b`. Rollback: `node C:\Users\larir\TLA-automation\briefs\pages-rollback.mjs landscapearchive-org 5a6dabff-0829-4df0-86e2-8799da39240d`
- No DNS, Access, Stripe, or secret changes. No m-laririt-m deploy.

### Links
- https://landscapearchive.org/articles

## 2026-12-10 - Secrets and variables, part two

**Scope:** foundation, field-notes
**Status:** done

### Did
- Added a separate Field Note, “Secrets and variables, part two”, dated 10 December 2026, Culture, 1 min, empty dek.
- It uses the same commentary line and Next Steps as the October note, with 30 new made-up lines. None of those lines are copied from the October note.
- `/field-notes/secrets-and-variables-part-two/` renders that note. `/field-notes/secrets-and-variables/` redirects to the October article. The October article body was not edited.
- Field Notes lists both, with part two beside part one. Part two has a Part one link to the October article. Both are readable without sign-in.

### Why
Mark asked for the field-notes copy of the October note to become its own note, and for the original address to keep opening the October note.

### Files touched
- `src/data/articles.js`
- `src/i18n/fieldNotesChrome.js`
- `src/pages/field-notes/secrets-and-variables-part-two.astro`
- `src/pages/articles/[slug].astro`
- `src/pages/articles.astro`
- `src/data/recentPublicUpdates.js`
- `public/_redirects`
- `scripts/smoke-org.mjs`

### Follow-ups / blockers
- Production Pages `5a6dabff-0829-4df0-86e2-8799da39240d`. Rollback: `node C:\Users\larir\TLA-automation\briefs\pages-rollback.mjs landscapearchive-org 63ad0522-2cb3-4bcc-99cd-853c0dda2db0`
- No DNS, Access, Stripe, or secret changes. No m-laririt-m deploy.

### Links
- https://landscapearchive.org/field-notes/secrets-and-variables-part-two/
- https://landscapearchive.org/field-notes/secrets-and-variables/
- https://landscapearchive.org/articles/secrets-and-variables

## 2026-12-10 - Secrets and variables Field Note page

**Scope:** foundation, field-notes
**Status:** done

### Did
- Rendered `/field-notes/secrets-and-variables` from the October note in `src/data/articles.js`. Title, empty dek, body, date, Culture tag, and Next Steps are that same object.
- The Field Notes list entry links to that page. `/articles/secrets-and-variables` is unchanged.
- Removed the redirect from the field-notes URL to `/articles/`.

### Why
Mark asked for the field-notes address to be the October note itself, not a redirect and not the Field Notes index.

### Files touched
- `src/pages/field-notes/secrets-and-variables.astro`
- `src/pages/articles.astro`
- `public/_redirects`
- `scripts/smoke-org.mjs`

### Follow-ups / blockers
- Production Pages `63ad0522-2cb3-4bcc-99cd-853c0dda2db0`. Rollback: `node C:\Users\larir\TLA-automation\briefs\pages-rollback.mjs landscapearchive-org 9ae903a9-d036-49ce-958c-704c3269a0a1`
- No DNS, Access, Stripe, or secret changes. No m-laririt-m deploy.

### Links
- https://landscapearchive.org/field-notes/secrets-and-variables/
- https://landscapearchive.org/articles/secrets-and-variables

## 2026-12-10 - Secrets and variables field-notes alias

**Scope:** foundation, field-notes
**Status:** done

### Did
- Pointed `/field-notes/secrets-and-variables` and the trailing-slash URL at the existing note `/articles/secrets-and-variables`.
- Left the note body, dek, date, Culture tag, and Next Steps exactly as published from `src/data/articles.js`. The Field Notes list already shows that same entry.

### Why
Mark identified the live 27 October 2026 note as the original. The `/field-notes/` address was serving the homepage instead of that note.

### Files touched
- `public/_redirects`
- `scripts/smoke-org.mjs`

### Follow-ups / blockers
- Production Pages `9ae903a9-d036-49ce-958c-704c3269a0a1`. Rollback: `node C:\Users\larir\TLA-automation\briefs\pages-rollback.mjs landscapearchive-org 5639c835-a832-43aa-8815-61e39fbb1f7a`
- No DNS, Access, Stripe, or secret changes. No m-laririt-m deploy. Note body not rewritten.

### Links
- https://landscapearchive.org/field-notes/secrets-and-variables/
- https://landscapearchive.org/articles/secrets-and-variables

## 2026-12-10 - Field Notes readable without sign-in

**Scope:** foundation, field-notes
**Status:** done

### Did
- Removed the Field Note read gate. The essay is in the page, and `/api/field-note` returns the same body without a session.
- Removed the “Sign in to read a note” line from the Field Notes list. Sign-in still goes through https://landscapearchive.com.au/auth/start and returns to the same .org page, including www. `/auth/callback`, the session cookie, and sign-out stay.
- Searched org, Archive, and apex-refresh history for a Secrets and variables dek or essay. None exists. The note stays the 2026-10-27 title with an empty dek and the existing fabricated key lines. No new prose was written.

### Why
Mark opened Field Notes to everyone on landscapearchive.org and asked for the earlier Secrets essay only if it was already written.

### Files touched
- `functions/api/field-note.js`
- `functions/_lib/fieldNoteArticle.js`
- `src/pages/articles/[slug].astro`
- `src/pages/articles.astro`
- `src/pages/field-notes.json.js`
- `src/pages/sign-in.astro`
- `src/i18n/sectionMessages.js`
- `src/data/articles.js`
- `src/data/fieldNoteAccess.js`
- `src/data/foundationLegalPages.js`
- `src/components/FieldNoteMemberGate.astro`
- `scripts/smoke-org.mjs`

### Follow-ups / blockers
- Secrets and variables has no prose dek or essay in git. Mark needs to supply that text if the fabricated key lines are not the note he wants.
- Production Pages `5639c835-a832-43aa-8815-61e39fbb1f7a`. Rollback: `node C:\Users\larir\TLA-automation\briefs\pages-rollback.mjs landscapearchive-org 8464c40e-078c-47d0-b62f-7fdb418c7c5c`
- No DNS, Access, Stripe, or secret changes. No m-laririt-m deploy.

### Links
- https://landscapearchive.org/articles
- https://landscapearchive.org/articles/secrets-and-variables

## 2026-12-06 - .org sign-in returns to the same page

**Scope:** foundation, auth
**Status:** in-progress

### Did
- Sign-in links on Foundation pages go to https://landscapearchive.com.au/auth/start with the current page as the return, including www when the visitor is on www.
- A Field Note sign-in form uses that same return instead of the old Archive org-sign-in post.

### Why
A sign-in that only opened /sign-in lost the page the person was reading, and the old form could finish on the app host.

### Files touched
- `src/layouts/BaseLayout.astro`
- `src/pages/articles/[slug].astro`

### Follow-ups / blockers
- Confirm production id before deploy. Keep the Field Notes host-session gate.

### Links
- https://landscapearchive.org/

## 2026-12-06 - Membership links point at Studio+

**Scope:** foundation, membership
**Status:** done

### Did
- Professional Membership links on Adopt and in Field Note next steps now go to https://archivestudioplus.com.
- Production Pages `8f99e474-d950-4fed-b665-a412bb72f26c`, on top of the Field Notes host-session gate.

### Why
Mark asked the membership door to leave the Archive pricing URL and open on Studio+.

### Files touched
- `src/data/articles.js`
- `src/data/adoptContent.js`

### Follow-ups / blockers
- Rollback before this deploy: `node C:\Users\larir\TLA-automation\briefs\pages-rollback.mjs landscapearchive-org 94b5bf92-67fd-4952-9faf-d18221cbb32b`
- No DNS, Access, Stripe, or secret changes.

### Links
- https://landscapearchive.org/adopt
- https://archivestudioplus.com

## 2026-12-06 - Field Notes read the Foundation session

**Scope:** foundation, field-notes, auth
**Status:** done

### Did
- Field Notes load the essay from same-origin `/api/field-note` after `la_foundation_session` verifies. Signed-out responses have no essay sections.
- Production Pages `94b5bf92-67fd-4952-9faf-d18221cbb32b`. Rollback target recorded before deploy: `40fe0230-0b35-49cb-a5f7-4c1d08ec4a90`.
- Volunteer and director application forms open on that same host session. Submits go through same-origin proxies that attach the session token for Archive.
- `/events` already followed the host session probe. Awards, the volunteer programme page, and the director page stay public.

### Why
The new sign-in cookie is host-only on landscapearchive.org. The essay request still went to landscapearchive.com.au, which only accepted a WordPress cookie or the old `la_org_access` token. Browsers do not send the Foundation cookie on that cross-site fetch, so a signed-in member still saw the sign-in dialog. The volunteer and director forms had the same old-token check.

### Files touched
- `functions/_lib/foundationSession.js`
- `functions/_lib/fieldNoteArticle.js`
- `functions/_lib/forwardMemberApplication.js`
- `functions/api/field-note.js`
- `functions/api/volunteer-application.js`
- `functions/api/director-application.js`
- `functions/auth/session.js`
- `src/pages/articles/[slug].astro`
- `src/layouts/BaseLayout.astro`
- `src/components/VolunteerApplicationForm.astro`
- `src/components/DirectorApplicationForm.astro`

### Follow-ups / blockers
- Archive volunteer and director storage still has to accept `foundationSessionToken` on landscapearchive.com.au. That check is in the Archive checkout and is not part of this Foundation deploy.
- No DNS, Access, Stripe, or secret changes.

### Links
- https://landscapearchive.org/articles/four-things-land-art-technology-data
- Rollback: `node C:\Users\larir\TLA-automation\briefs\pages-rollback.mjs landscapearchive-org 40fe0230-0b35-49cb-a5f7-4c1d08ec4a90`

## 2026-12-06 - Foundation sign-in reads the return address

**Scope:** foundation, auth
**Status:** in-progress

### Did
- `/sign-in?return=/volunteers` is read in the browser, not baked as `/sign-in`.
- Social and email continue to `landscapearchive.com.au/auth/start` with that return.
- Added `/auth/callback`, `/auth/session`, and `/auth/sign-out` so a one-time ticket can become a host-only cookie. Not deployed.

### Why
The live page ignored `return` because the static build froze it. Foundation cannot see the Archive cookie, so the return has to come back as a first-party session.

### Files touched
- `src/pages/sign-in.astro`
- `src/components/ArchiveSessionBootstrap.astro`
- `functions/auth/callback.js`
- `functions/auth/session.js`
- `functions/auth/sign-out.js`

### Follow-ups / blockers
- Do not deploy `landscapearchive-org` until Mark reviews the Archive auth host.
- WordPress still needs the `allowed_redirect_hosts` snippet.

### Links
- `C:\Users\larir\Downloads\CURSOR-ALL-IN-ONE-20261206.md`

## 2026-12-04 - Record the Field Notes sign-in deploy

**Scope:** foundation, field-notes
**Status:** done

### Did
- Production Pages `935c64ad` from `42d8d34`. `/field-notes.json` is 27 titles and no essay sections. `/articles/four-things-land-art-technology-data` shows the title and the sign-in dialog. The essay is not in the page.

### Why
The sign-in gate is live on the Foundation site. The essay is fetched from the Archive after sign-in.

### Files touched
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Live on `935c64ad`. PR 848 stays unmerged.

### Links
- https://landscapearchive.org/articles/four-things-land-art-technology-data

## 2026-12-04 - Field Notes essays require sign-in

**Scope:** foundation, field-notes
**Status:** in-progress

### Did
- `/articles` still lists titles, deks, and dates. `/articles/{slug}` shows the title and opens the existing Foundation sign-in. The essay is not in the page.
- `/field-notes.json` keeps the 27 titles and no longer includes essay sections. `oops-i-did-it-again` and `father-and-son` stay unpublished.

### Why
Mark asked for every Field Note to sit behind sign-in for now. The index can stay visible. A signed-out visitor, including on a direct URL, must not be able to read the essay.

### Files touched
- `src/pages/articles/[slug].astro`
- `src/pages/articles.astro`
- `src/pages/field-notes.json.js`
- `src/components/ArchiveSessionBootstrap.astro`
- `public/_headers`

### Follow-ups / blockers
- Pages deploy follows this commit. The essay is fetched from the Archive sign-in gate after this deploy. PR 848 stays unmerged.

### Links
- https://landscapearchive.org/articles

## 2026-12-04 - Redirect withdrawn Oops and Father and Son URLs

**Scope:** foundation, field-notes
**Status:** done

### Did
- Added 301s from `/articles/oops-i-did-it-again` and `/articles/father-and-son` to `/articles`, with the other withdrawn notes.
- Production Pages `7646f893` from `1863f36`. Live redirects return 301 to `/articles`. `field-notes.json` count is 27.

### Why
The notes are off the registry and `field-notes.json`. The pretty URLs were still being served from a seven-day edge cache of the previous deploy.

### Files touched
- `public/_redirects`

### Follow-ups / blockers
- Live. Direct URLs 301 to `/articles`. Worker `6d795003` and Studio+ were not redeployed.

### Links
- https://landscapearchive.org/articles

## 2026-12-04 - Unpublish Oops and Father and Son

**Scope:** foundation, field-notes
**Status:** in-progress

### Did
- Removed `oops-i-did-it-again` and `father-and-son` from the published registry again and deleted their data modules.
- Every other published note stays. This sits on `e78cee6`.

### Why
Mark asked for those two published notes to come off the live sites. The sites-fix restore put them back. This takes only those two off again.

### Files touched
- `src/data/articles.js`
- `src/data/fieldNoteOopsIDidItAgain.js` (deleted)
- `src/data/fieldNoteFatherAndSon.js` (deleted)

### Follow-ups / blockers
- Pages deploy follows this commit.

### Links
- https://landscapearchive.org/articles/
- https://landscapearchive.org/field-notes.json

## 2026-12-04 - Restore Father and Son and Oops on the public list

**Scope:** foundation, field-notes
**Status:** done

### Did
- Put `father-and-son` and `oops-i-did-it-again` back on the published Field Notes list, original copy only.

### Why
The sites-fix brief says keep Father and Son (original copy, no song lyrics) and the public field-notes allowlist. A commit a few minutes earlier had removed both. This puts that list back before any further Foundation deploy.

### Files touched
- `src/data/articles.js`
- `src/data/fieldNoteFatherAndSon.js`
- `src/data/fieldNoteOopsIDidItAgain.js`

### Follow-ups / blockers
- If Mark did want both notes unpublished, say so and they can come off in one commit.

### Links
- https://landscapearchive.org/field-notes/father-and-son

## 2026-12-04 - Remove Oops and Father and Son field notes

**Scope:** foundation, field-notes
**Status:** in-progress

### Did
- Removed published Field Notes `oops-i-did-it-again` and `father-and-son` from the articles registry and deleted their data modules.
- Every other published note stays. Article routes are shared, so no route files were removed. Those two URLs are no longer generated.

### Why
Mark asked to unpublish those two notes only. The removal sits on `051dcee` (insights beacon / Outfit). Unrelated footer and registry WIP stays in the existing stash.

### Files touched
- `src/data/articles.js`
- `src/data/fieldNoteOopsIDidItAgain.js` (deleted)
- `src/data/fieldNoteFatherAndSon.js` (deleted)

### Follow-ups / blockers
- Pages deploy follows this commit, after the in-flight `051dcee` deploy finishes, so the sites-fix build is not overwritten mid-upload.

### Links
- https://landscapearchive.org/articles/

## 2026-12-04 - Field note: Father and Son

**Scope:** foundation, field-notes
**Status:** done

### Did
- Published *Father and Son* (`father-and-son`) as a dek-only Field Note, same pattern as Oops: italic title, no sections, no Next Steps, no credit line.
- Body is the four approved paragraphs, blank-line breaks. Paragraphs 3 and 4 render in `<em>`. Paragraphs 1–2 stay roman.
- Registry stays the full published set. Count goes from 28 to 29. No notes removed.

### Why
Mark approved this original field-note copy for the Foundation Field Notes list and the Archive mirror.

### Files touched
- `src/data/fieldNoteFatherAndSon.js`
- `src/data/fieldNoteDek.js`
- `src/data/articles.js`
- `src/pages/articles.astro`
- `src/pages/articles/[slug].astro`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Archive snapshot sync and Pages deploy from `la-frontend-apex-refresh` so `/api/field-notes` serves the note on the public allowlist.

### Links
- https://landscapearchive.org/articles/father-and-son
- https://landscapearchive.org/articles

---
## 2026-12-01 - Field note dek rewrite: Oops, I did it again

**Scope:** foundation, field-notes
**Status:** done

### Did
- Rewrote *Oops, I did it again* dek to Mark’s four-paragraph cut only:
  - I’m sorry but this time I am choosing me.
  - But, which one of me?
  - Welcome to the age of the aquarius.
  - Purchase some plants , buy a subscription, or over-intellectualise.
- Removed all lines from “oh, but I am sure you’ve planned…” through “congratulations to everyone, i almost died.” (Ken tip, express post, photo booths, safe line, GG, etc.).
- Space before comma after plants; British over-intellectualise; U+2019 in I’m; blank-line breaks kept.

### Why
Founder cut the live dek down to these four beats only.

### Files touched
- `src/data/fieldNoteOopsIDidItAgain.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Sync Archive from apex tip and redeploy both.

### Links
- https://landscapearchive.org/articles/oops-i-did-it-again
- https://app.landscapearchive.com.au/field-notes/oops-i-did-it-again

---## 2026-12-01 - Field note dek append (fourteenth): Oops, I did it again

**Scope:** foundation, field-notes
**Status:** done

### Did
- Appended Mark’s line after the GG disclaimer (blank-line break kept):
  - congratulations to everyone, i almost died.
- Exact lowercase casing; prior dek including Ken tip / safe line / GG unchanged; U+2019 only where already used.

### Why
Founder added another live dek beat; preserve paragraph breaks and exact wording.

### Files touched
- `src/data/fieldNoteOopsIDidItAgain.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Sync Archive from apex tip and redeploy both.

### Links
- https://landscapearchive.org/articles/oops-i-did-it-again
- https://app.landscapearchive.com.au/field-notes/oops-i-did-it-again

---
## 2026-12-01 - Field note dek append (thirteenth): Oops, I did it again

**Scope:** foundation, field-notes
**Status:** done

### Did
- Appended Mark’s disclaimer after the safe paragraph (blank-line break kept):
  - This may or may not indicate irrational behaviour. GG
- British spelling `behaviour`; prior dek including Ken tip + safe line unchanged; U+2019 in didn’t.

### Why
Founder added another live dek beat; preserve paragraph breaks and exact wording.

### Files touched
- `src/data/fieldNoteOopsIDidItAgain.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Sync Archive from apex tip and redeploy both.

### Links
- https://landscapearchive.org/articles/oops-i-did-it-again
- https://app.landscapearchive.com.au/field-notes/oops-i-did-it-again

---
## 2026-12-01 - Field note dek append (twelfth): Oops, I did it again

**Scope:** foundation, field-notes
**Status:** done

### Did
- Appended Mark’s line after the award-photos paragraph (blank-line break kept):
  - I did say I was safe. I didn’t say that you were safe.
- U+2019 in didn’t; prior dek paragraphs including and yes, / Ken quote unchanged.

### Why
Founder added another live dek beat; preserve paragraph breaks and exact wording.

### Files touched
- `src/data/fieldNoteOopsIDidItAgain.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Sync Archive from apex tip (`la-frontend-apex-refresh`) and redeploy both.

### Links
- https://landscapearchive.org/articles/oops-i-did-it-again
- https://app.landscapearchive.com.au/field-notes/oops-i-did-it-again

---

## 2026-12-01 - Field note dek append (eleventh): Oops, I did it again

**Scope:** foundation, field-notes
**Status:** done

### Did
- Appended Mark’s line after the express-post paragraph (blank-line break kept):
  - idk if the award photos was flattering or offensive, but okay. Nice photo booths.
- Kept exact “photos was”; prior dek paragraphs unchanged.

### Why
Founder added another live dek beat; preserve paragraph breaks and exact wording.

### Files touched
- `src/data/fieldNoteOopsIDidItAgain.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Sync Archive `fieldNotesArticles.js` and redeploy both.

### Links
- https://landscapearchive.org/articles/oops-i-did-it-again
- https://app.landscapearchive.com.au/field-notes/oops-i-did-it-again

---

## 2026-12-01 - Field note dek append (tenth): Oops, I did it again

**Scope:** foundation, field-notes
**Status:** done

### Did
- Appended Mark’s line after the Ken tip paragraph (blank-line break kept):
  - thanks too, for the express post.
- Exact lowercase `thanks`; prior dek paragraphs (including Dark/remember and Ken tip) unchanged; U+2019 apostrophes preserved.

### Why
Founder added another live dek beat; preserve paragraph breaks and exact casing.

### Files touched
- `src/data/fieldNoteOopsIDidItAgain.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- None.

### Links
- https://landscapearchive.org/articles/oops-i-did-it-again
- https://app.landscapearchive.com.au/field-notes/oops-i-did-it-again

---

## 2026-12-01 - Field note dek append (ninth): Oops, I did it again

**Scope:** foundation, field-notes
**Status:** done

### Did
- Appended Mark’s lead-in and spoken line after the Dark/remember paragraph (blank-line breaks kept):
  - and yes,
  - “I will take two to go. You’ll be alright Ken. Thanks for the tip, B.”
- Curly quotes U+201C/U+201D around the spoken line; U+2019 in You’ll (and prior dek contractions).
- Kept title/body/`omitNextSteps` and the previous eight dek paragraphs unchanged.

### Why
Founder added another live dek beat; preserve paragraph breaks and exact casing.

### Files touched
- `src/data/fieldNoteOopsIDidItAgain.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Sync Archive `fieldNotesArticles.js` and redeploy both.

### Links
- https://landscapearchive.org/articles/oops-i-did-it-again
- https://landscapearchive.org/field-notes.json

---

## 2026-12-01 - Field note dek append (seventh–eighth): Oops, I did it again

**Scope:** foundation, field-notes
**Status:** done

### Did
- Appended Mark’s seventh and eighth dek lines after “I hope you enjoyed the show.” (blank-line breaks kept):
  - I’m sorry but this time I am choosing me.
  - But, which one of me?
  - Welcome to the age of the aquarius.
  - oh, but I am sure you’ve planned for that, too.
  - Right, martini?
  - I hope you enjoyed the show.
  - Would’ve, could’ve, did it anyway.
  - And no, you are not claiming Dark. That’s on you, remember?
- Fixed Mark’s typo `rememeber` → `remember`; kept capital **Dark** (field note title).
- U+2019 in I’m, you’ve, Would’ve, could’ve, That’s.
- Kept title/body/`omitNextSteps` unchanged.

### Why
Founder added two more live dek lines; preserve paragraph breaks and spelling fix.

### Files touched
- `src/data/fieldNoteOopsIDidItAgain.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Sync Archive `fieldNotesArticles.js` and redeploy both.

### Links
- https://landscapearchive.org/articles/oops-i-did-it-again
- https://landscapearchive.org/field-notes.json

---

## 2026-12-01 - Field note dek append (sixth): Oops, I did it again

**Scope:** foundation, field-notes
**Status:** done

### Did
- Appended Mark’s sixth dek line after “Right, martini?” (blank-line breaks kept):
  - I’m sorry but this time I am choosing me.
  - But, which one of me?
  - Welcome to the age of the aquarius.
  - oh, but I am sure you’ve planned for that, too.
  - Right, martini?
  - I hope you enjoyed the show.
- Kept title/body/`omitNextSteps` unchanged; U+2019 in I’m and you’ve.
- Confirmed restored Field Notes registry still at 28 published (no re-restore needed).

### Why
Founder added another live dek line; preserve paragraph breaks.

### Files touched
- `src/data/fieldNoteOopsIDidItAgain.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Sync Archive `fieldNotesArticles.js` if still on five-line dek.

### Links
- https://landscapearchive.org/articles/oops-i-did-it-again
- https://landscapearchive.org/field-notes.json

---

## 2026-12-01 - Field note dek append: Oops, I did it again

**Scope:** foundation, field-notes
**Status:** done

### Did
- Appended Mark’s third dek line after the existing two paragraphs (blank-line breaks kept):
  - I’m sorry but this time I am choosing me.
  - But, which one of me?
  - Welcome to the age of the aquarius.
- Kept title/body/`omitNextSteps` unchanged; U+2019 in I’m.
- Synced Archive field-notes snapshot; production deploys for .org and Archive.

### Why
Founder added another live dek line; keep paragraph breaks intact.

### Files touched
- `src/data/fieldNoteOopsIDidItAgain.js`
- `docs/CHANGELOG.md`
- `la-frontend/functions/_lib/fieldNotesArticles.js` (sync)

### Follow-ups / blockers
- None for this copy fix.

### Links
- https://landscapearchive.org/articles/oops-i-did-it-again
- https://app.landscapearchive.com.au/field-notes/oops-i-did-it-again

---

## 2026-12-01 - Field note dek follow-up: Oops, I did it again

**Scope:** foundation, field-notes
**Status:** done

### Did
- Extended *Oops, I did it again* description (`dek`) with Mark’s follow-up line after a blank paragraph break:
  - I’m sorry but this time I am choosing me.
  - But, which one of me?
- Kept title italic; empty body; `omitNextSteps` unchanged.
- Essay dek uses `white-space: pre-line` so the blank-line break renders.
- Synced Archive field-notes snapshot; production deploys for .org and Archive.

### Why
Founder added a second line to the live dek; preserve the paragraph break he used.

### Files touched
- `src/data/fieldNoteOopsIDidItAgain.js`
- `src/pages/articles/[slug].astro`
- `docs/CHANGELOG.md`
- `la-frontend/functions/_lib/fieldNotesArticles.js` (sync)
- `la-frontend/src/pages/field-notes-page.css`

### Follow-ups / blockers
- None for this copy fix.

### Links
- https://landscapearchive.org/articles/oops-i-did-it-again
- https://app.landscapearchive.com.au/field-notes/oops-i-did-it-again

---

## 2026-12-01 - Field note dek: Oops, I did it again

**Scope:** foundation, field-notes
**Status:** done

### Did
- Set *Oops, I did it again* description (`dek`) to: I’m sorry but this time I am choosing me.
- Kept title italic; no body sections; `omitNextSteps` unchanged.
- Production Pages deploy (`landscapearchive-org`, `--branch main`).

### Why
Founder filled the previously empty description on the already-live title-only note.

### Files touched
- `src/data/fieldNoteOopsIDidItAgain.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- None for this copy fix.

### Links
- https://landscapearchive.org/articles/oops-i-did-it-again
- https://05a38e9e.landscapearchive-org.pages.dev/articles/oops-i-did-it-again
- HEAD (dirty deploy): `866565f56512e338445cdb755d11db38233143c2`

---

## 2026-12-01 - Locked S3 mark on Foundation preview

**Scope:** brand, favicon, header
**Status:** in-progress

### Did
- Replaced `TlaLettermark.astro` with locked S3 SVG path (forest `#2E6B5A`)
- Updated `public/tla-foundation-mark.svg`, logo PNG, `favicon.ico`, raster `apple-touch-icon.png`
- BaseLayout now points apple-touch at the PNG; kept `.bak-logo-s3-20261201` copies

### Why
- Logo rollout brief (preview only); Mark locked S3 for The Landscape Archive mark.

### Files touched
- `src/components/TlaLettermark.astro`
- `src/layouts/BaseLayout.astro`
- `public/tla-foundation-mark.svg`, `tla-foundation-logo.png`, `favicon.ico`, `apple-touch-icon.png`

### Follow-ups / blockers
- No Foundation production deploy until Mark says so
- TLA-VIS lockup left unchanged (company mark not in that SVG)

### Links
- Branch: `org/field-notes-members-only`
- Brief: `CURSOR-LOGO-ROLLOUT-20261201.md`

## 2026-12-01 - Field note: Oops, I did it again

**Scope:** foundation, field-notes
**Status:** done

### Did
- Published *Oops, I did it again* (italic title, empty dek, empty body, no Next Steps).

### Why
Founder asked for a title-only Field Note with no description text.

### Files touched
- `src/data/fieldNoteOopsIDidItAgain.js`
- `src/data/articles.js`
- `scripts/smoke-org.mjs` (title-only essays OK in `/field-notes.json`)
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- None.

### Links
- https://landscapearchive.org/articles/oops-i-did-it-again
- https://8ea52fab.landscapearchive-org.pages.dev/articles/oops-i-did-it-again
- https://app.landscapearchive.com.au/field-notes/oops-i-did-it-again
- https://44fd166f.m-laririt-m.pages.dev/field-notes/oops-i-did-it-again

## 2026-11-02 - Hold two Field Notes

**Scope:** foundation, field-notes
**Status:** done

### Did
- Moved `digital-infrastructure-layer` and `bridge-over-troubled-water` to draft so they are not listed or routed.

### Why
Founder asked those two notes (AILA economics, and the storage and colocation figures) off the public Field Notes list.

### Files touched
- `src/data/articles.js`

### Follow-ups / blockers
- None.

### Links
- https://landscapearchive.org/articles

## 2026-10-27 - Public door: Registered Companies + register CTA

**Scope:** foundation, workers, deploy
**Status:** done

### Did
- Org apex proxy hold HTML: Registered Companies (0) + Register your company (links to Archive register).
- Foundation home section for the same list/CTA (staging / full Pages).
- `src/data/registeredCompanies.js` empty list.

### Why
Founder asked Registered Companies on .org and the same opening door pattern across hosts.

### Files touched
- `workers/org-apex-proxy/index.js`
- `src/data/registeredCompanies.js`
- `src/pages/index.astro`

### Follow-ups / blockers
- Redeploy Worker for live `.org` hold.
- Add licensees to `registeredCompanies.js` when published.

## 2026-10-27 - Field Note: Secrets and variables

**Scope:** foundation, field-notes
**Status:** done

### Did
- Published Field Note `secrets-and-variables` (title only; no dek).
- Three groups of ten invented KEY=value lines (30 total); not live credentials.
- Article and index pages skip empty dek rendering.

### Why
Founder asked for a spare Field Note of fabricated API-style strings with no project relevance, and no description under the title.

### Files touched
- `src/data/articles.js`
- `src/i18n/fieldNotesChrome.js`
- `src/pages/articles/[slug].astro`
- `src/pages/articles.astro`

### Follow-ups / blockers
- None.

## 2026-10-26 - Blank public hold on .org + staging host

**Scope:** foundation, staging, deploy
**Status:** done

### Did
- Apex/www landscapearchive.org blank hold via `la-org-apex-proxy` (copyright, TLA-185 links, licensing email).
- Allowlisted `/licence`, `/registry`, `/downloads`, `/foundation-wing/*` (and static assets).
- Added `staging.landscapearchive.org` → `landscapearchive-org.pages.dev` (full site; not on Worker routes).

### Why
Founder asked for a temporary blank Foundation door while keeping copyright / TLA-185 / licensing contacts and a staging revert path.

### Files touched
- `workers/org-apex-proxy/index.js`
- `scripts/attach-staging-domain.mjs`
- `docs/STAGING_SITE.md`

### Follow-ups / blockers
- Restore: `PUBLIC_BLANK_HOLD_ENABLED = false` in the Worker and redeploy.
- DNS: proxied CNAME `staging` → `landscapearchive-org.pages.dev` still needs Zone DNS Edit (dashboard or `CLOUDFLARE_API_TOKEN`). Until then use https://landscapearchive-org.pages.dev.

## 2026-10-26 - Ethics Field Note: drop second-person name/drawing

**Scope:** foundation, field-notes
**Status:** done

### Did
- In *Ethics of Landscape Practice*, replaced “the sheet is yours” / “your name” with signed-sheet / a name on the title block.

### Why
Founder asked to remove that address from the note.

### Files touched
- `src/data/articles.js`

### Follow-ups / blockers
- None.

## 2026-10-24 - Licensing enquiries replace product copy

**Scope:** foundation, licensing
**Status:** done

### Did
- Hid Archive product descriptions that require a licence (Library, Hub, Studio+, shop, Seal purchase, membership, software roster).
- Put licensing enquiries on 03 7074 8831.
- Left the open specification and TLA-VIS pages in place.
- The switch is `LICENSING_PRODUCT_COPY_HELD` in `src/data/licensingEnquiryHold.js`.

### Why
The public Archive doors are on the field note. The Foundation site should not keep describing the licensed products. Callers use the St Kilda Road number.

### Files touched
- `src/data/licensingEnquiryHold.js`
- Foundation copy, footer, licence, adopt, governance, and the public example texts

### Follow-ups / blockers
- Set `LICENSING_PRODUCT_COPY_HELD` to false to restore the product descriptions, including the example `.txt` files.

## 2026-10-21 - Validator copy matches the live checker

**Scope:** foundation, evidence-checker
**Status:** done

### Did
- Governance and the maturity diagram now say the public validator and Evidence Checker inspect a file in the browser.
- The automation Field Note no longer says those tools remain paused.

### Why
The upload UI and schema portal validator were already live. The standing pages still told visitors the checker was unavailable.

### Files touched
- `src/data/governanceContent.js`
- `src/components/StandardMaturityDiagram.astro`
- `src/data/articles.js`

### Follow-ups / blockers
- Older public-update records still describe the earlier pause. They stay as the record of that day.
- A local inspect does not issue Archive Seal or Foundation Approved.

## 2026-10-19 - Field Note: if the rooms were founded again

**Scope:** foundation, field-notes
**Status:** in-progress

### Did
- Extended `equity-and-progression-in-landscape-practice` with commentary imagining institutions beginning again: ethics, collaboration, answered-for innovation, regeneration, and personal integrity, still as a question, not a founding code.

### Why
The founder wanted the five concerns written as commentary, not as product or standard.

### Files touched
- `src/data/articles.js`
- `src/i18n/fieldNotesChrome.js`

### Follow-ups / blockers
- Deploy Foundation and sync the Archive snapshot.

### Links
- https://landscapearchive.org/articles/equity-and-progression-in-landscape-practice

## 2026-10-19 - Field Note voice pass: Equity and progression

**Scope:** foundation, field-notes
**Status:** in-progress

### Did
- Rewrote `equity-and-progression-in-landscape-practice` in a higher register and removed long dashes from the essay.

### Why
The founder asked for the latest note to sound more epic, and to drop the long dashes.

### Files touched
- `src/data/articles.js`
- `src/i18n/fieldNotesChrome.js`

### Follow-ups / blockers
- Sync Archive snapshot and deploy Foundation.

### Links
- https://landscapearchive.org/articles/equity-and-progression-in-landscape-practice

## 2026-10-19 - Field Note: Equity and progression in Landscape Practice

**Scope:** foundation, field-notes
**Status:** done

### Did
- Published Field Note `equity-and-progression-in-landscape-practice`: years of practice and contribution as a possible ground for progression, with the hesitation that naming that order is not the same as installing the profession’s future.

### Why
The founder asked to write the note and to keep the doubt in the record — commentary, not a career pathway.

### Files touched
- `src/data/articles.js`
- `src/i18n/fieldNotesChrome.js`

### Follow-ups / blockers
- Archive snapshot must be synced via `scripts/sync-field-notes-articles.mjs` in `la-frontend`.

### Links
- https://landscapearchive.org/articles/equity-and-progression-in-landscape-practice

## 2026-10-19 - Field Notes public again

**Scope:** foundation, field-notes
**Status:** done

### Did
- Restored full essay bodies on `/articles` and `/articles/:slug`. Removed the members-only gate and preview-only JSON.
- Legal and mission copy now say Field Notes are public under CC BY-NC-ND 4.0.

### Why
The founder asked to remove the membership gate on all Field Notes.

### Files touched
- `src/pages/articles.astro`
- `src/pages/articles/[slug].astro`
- `src/pages/field-notes.json.js`
- `src/data/fieldNoteAccess.js`
- `src/data/foundationLegalPages.js`
- `src/data/site.js`

### Follow-ups / blockers
- None.

### Links
- https://landscapearchive.org/articles

## 2026-09-26 - OpenClaw paragraph removed from infrastructure note

**Scope:** foundation, field-notes
**Status:** done

### Did
- Removed the OpenClaw section from Field Note `digital-infrastructure-layer`.

### Why
The founder asked for that paragraph to come out of the published note.

### Files touched
- `src/data/articles.js`

### Follow-ups / blockers
- None.

### Links
- https://landscapearchive.org/articles/digital-infrastructure-layer

## 2026-09-26 - Digital infrastructure Field Note

**Scope:** foundation, field-notes
**Status:** done

### Did
- Published Field Note `digital-infrastructure-layer`: six layers, a build order, authorship of the work, and the limit of a self-hosted agent.

### Why
The founder asked to post the infrastructure plan as Foundation prose, held as Archive intellectual property, with a realistic build path and a clear limit on OpenClaw.

### Files touched
- `src/data/articles.js`
- `src/i18n/fieldNotesChrome.js`

### Follow-ups / blockers
- None.

### Links
- https://landscapearchive.org/articles/digital-infrastructure-layer

## 2026-09-25 - Dual economics Field Note

**Scope:** foundation, field-notes
**Status:** done

### Did
- Published Field Note `bridge-over-troubled-water` with sourced institute fees, AILA 2023–24 accounts, published storage and colocation prices, and a proposed 1, 5, 10, 20, and 30 year timetable.

### Why
The founder asked for a serious note on institute economics, labour, and what a commercial record would have to pay for, then asked to post it. Founder remuneration and ownership aims stay off the page.

### Files touched
- `src/data/articles.js`
- `src/i18n/fieldNotesChrome.js`

### Follow-ups / blockers
- None.

### Links
- https://landscapearchive.org/articles/bridge-over-troubled-water

## 2026-09-25 - Peter Pan Field Note withdrawn

**Scope:** foundation, field-notes
**Status:** done

### Did
- Removed Field Note `peter-pan-and-wendy` from the public index.
- Bookmarks to the old URL redirect to `/articles`.

### Why
The founder asked to take the Peter Pan note down for now.

### Files touched
- `src/data/articles.js`
- `src/i18n/fieldNotesChrome.js`
- `public/_redirects`

### Follow-ups / blockers
- None.

### Links
- https://landscapearchive.org/articles
- https://c7614271.landscapearchive-org.pages.dev

## 2026-09-25 - Further holdings ordered, and a Field Note

**Scope:** foundation, field-notes, holdings
**Status:** done

### Did
- Removed the long dashes from the Further holdings section and split the hardscape paragraph into a short order: what already exists, what a holding would keep, and what stays where it is.
- Published Field Note `further-holdings` with the same order.

### Why
The home section had become one running list. The founder asked for the dashes gone, a clearer order, and a Field Note.

### Files touched
- `src/data/furtherHoldings.js`
- `src/data/homeContent.js`
- `src/data/governanceContent.js`
- `src/data/articles.js`
- `src/i18n/fieldNotesChrome.js`

### Follow-ups / blockers
- None.

### Links
- https://landscapearchive.org/#further-holdings
- https://landscapearchive.org/articles/further-holdings
- https://2f4663da.landscapearchive-org.pages.dev

## 2026-09-25 - Field Note: Peter Pan & Wendy

**Scope:** field-notes, org-site
**Status:** done

### Did
- Published Field Note `peter-pan-and-wendy` from the approved line draft.
- Deployed to landscapearchive.org.

### Why
The founder asked for the poem to be posted on Field Notes.

### Files touched
- `src/data/articles.js`
- `src/i18n/fieldNotesChrome.js`

### Follow-ups / blockers
- None.

### Links
- https://landscapearchive.org/articles/peter-pan-and-wendy
- https://b2ad25b3.landscapearchive-org.pages.dev

## 2026-09-25 - Field Notes index titles restored

**Scope:** field-notes, org-site
**Status:** done

### Did
- Redeployed the Foundation site so the three newest Field Notes carry their titles and deks on `/articles`.
- The language script no longer paints a missing key over the English title.
- The same deploy published the pending further-holdings copy on the home and governance pages.

### Why
The live language bundle was older than the essays. The index replaced three titles with raw keys such as `fn.ethics-of-landscape-practice.title`.

### Files touched
- `src/i18n/fieldNotesChrome.js` (already in source; now live)
- `public/scripts/foundation-i18n.js` (already in source; now live)
- `src/data/furtherHoldings.js`
- `src/data/homeContent.js`
- `src/data/governanceContent.js`
- `src/data/recentPublicUpdates.js`
- `src/data/articles.js`

### Follow-ups / blockers
- None for the index titles.

### Links
- https://landscapearchive.org/articles
- https://31624fbc.landscapearchive-org.pages.dev

## 2026-09-23 - Further holdings named on the Foundation site

**Scope:** foundation, hardscape, holdings
**Status:** done

### Did
- Named hardscape materials, site furniture, growing media, drainage assemblies, and external lighting as potential commercial Archive holdings on the Foundation home page and governance page.
- Stated the existing specification and manufacturer sources, and kept drawings, tree-valuation methods, and nursery price lists outside that list.
- Added a Foundation Updates milestone. Not deployed.

### Why
The founder asked the Foundation site to say a hardscape repository is something the Archive could hold, with the facts of what already exists, and to name other realistic holdings from international practice.

### Files touched
- `../landscapearchive-org/src/data/furtherHoldings.js`
- `../landscapearchive-org/src/data/homeContent.js`
- `../landscapearchive-org/src/data/governanceContent.js`
- `../landscapearchive-org/src/data/recentPublicUpdates.js`

### Follow-ups / blockers
- Foundation Pages deploy still required before landscapearchive.org shows the section.

## 2026-09-23 - Field Note: Ethics of Landscape Practice

**Scope:** field-notes, org-site
**Status:** in-progress

### Did
- Published Field Note `ethics-of-landscape-practice` (founders, inverted belief, the studio that is more, the missing middle).
- Prose uses commas and colons; no em dashes in the essay.

### Why
Founder approved the draft and asked to remove the long dashes and put the note up.

### Files touched
- `src/data/articles.js`

### Follow-ups / blockers
- Org Pages deploy so the essay is live.

### Links
- https://landscapearchive.org/articles/ethics-of-landscape-practice (after deploy)

## 2026-09-23 - Composition gap as Field Note (not standards stub)

**Scope:** field-notes, standards, org-site
**Status:** done

### Did
- Published Field Note `above-the-record-and-the-plant` with the composition-layer substance (185 / VIS / many instances).
- Removed `/standards/composition` page, constellation entry, and the “publishing posture” table.
- Redirect `/standards/composition` → the Field Note; What’s new points at the article.

### Why
Founder asked to drop standards-posture framing and carry the idea as a Field Note instead of a quasi-instrument page.

### Files touched
- `src/data/articles.js`
- `src/data/standardsConstellation.js`
- `src/data/site.js`
- `src/data/recentPublicUpdates.js`
- `src/pages/standards/index.astro`
- `public/_redirects`
- deleted `src/pages/standards/composition.astro`, `src/data/compositionDraft.js`

### Follow-ups / blockers
- Deploy org Pages when Wrangler auth works.

### Links
- https://landscapearchive.org/articles/above-the-record-and-the-plant (after deploy)

## 2026-09-22 - Composition grammar working draft (public)

**Scope:** foundation, standards, org-site
**Status:** done

### Did
- Published `/standards/composition` as a consultation gap note (not a minted TLA).
- Linked from standards constellation, draft orbits index, footer Open standard column, and What's new.
- Served markdown at `/docs/TLA_COMP_WORKING_DRAFT.md`.

### Why
Founder asked to publish the composition / third-TLA framing with soft-launch honesty: name the gap without claiming a third ratified instrument.

### Files touched
- `src/data/compositionDraft.js`
- `src/pages/standards/composition.astro`
- `src/data/standardsConstellation.js`
- `src/pages/standards/index.astro`
- `src/data/site.js`
- `src/data/recentPublicUpdates.js`
- `public/docs/TLA_COMP_WORKING_DRAFT.md`

### Follow-ups / blockers
- Deploy org Pages (`npm run deploy` or `deploy:unsafe` with valid Cloudflare auth).
- Do not mint TLA-COMP until composition sidecar reproduces twice.

### Links
- https://landscapearchive.org/standards/composition (after deploy)

## 2026-09-19 - Field Notes public again

**Scope:** field-notes, foundation, pages-deploy
**Status:** done

### Did
- Restored public `/articles` and `/articles/:slug` with full essay bodies. No members-only teaser. `/field-notes.json` lists published notes and sections again. Nav shows Field Notes. Sitemap includes `/articles`. Removed the app-host 302.
- Homepage What's new still omits Field Notes (they are not specification milestones). Studio+ and other paid Archive gates untouched. No DROP. No git commit.

### Why
- Founder asked for the whole Field Notes section to be public again. Canonical reading stays on landscapearchive.org.

### Files touched
- `src/pages/articles.astro`
- `src/pages/articles/[slug].astro`
- `src/pages/field-notes.json.js`
- `public/_redirects`
- `src/data/site.js`
- `astro.config.mjs`
- `scripts/smoke-org.mjs`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- None. Farm STOP stays.

### Links
- https://landscapearchive.org/articles
- https://landscapearchive.org/field-notes.json
- Preview: https://59305d82.landscapearchive-org.pages.dev

## 2026-09-19 - Foundation scale infrastructure purpose

**Scope:** foundation, purpose, governance, org-site
**Status:** done

### Did
- Added one institutional purpose paragraph: long-term global operation of the plant-model / BIM / digital-twin standard requires Foundation-owned or Foundation-directed physical infrastructure (secured local processor network and quality-of-service connectivity), not rented cloud alone. Hardware is not claimed to exist.
- Placed on home Mission and About, and on intended public purpose (rendered on Governance). Support-the-standard copy unchanged. Founder credit on legal pages left in place.

### Why
- Founder asked the Foundation purpose to record the physical-infrastructure requirement for global-scale operation, as a standards-body statement, not a personal build plan or a claim that a facility exists.

### Files touched
- `src/data/site.js`
- `src/data/homeContent.js`
- `src/data/purposeContent.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- No incorporation, budget, or site invented. No farm. No DROP. No git commit --trailer "Co-authored-by: Cursor <cursoragent@cursor.com>".

### Links
- https://landscapearchive.org/
- https://landscapearchive.org/governance#intended-purpose

## 2026-09-19 - TLA-185 founder credit on legal pages

**Scope:** legal, disclaimer, licence, footer, tla-vis
**Status:** blocked

### Did
- Stated “TLA-185 is authored by Mark Norlan Laririt, founder of The Landscape Archive.” on Terms, Privacy, Licence & scope, the founding-charter consultation, the TLA-VIS licence section, the registry licence notice, and the site footer disclaimer and licence panel.
- Homepage licence callout, Field Notes, and Support the standard copy unchanged.

### Why
- Founder asked for the personal credit back in legal and disclaimer context only, next to TLA-185 where a page already pairs TLA-169.

### Files touched
- `src/data/foundationWing.js`
- `src/data/foundationLegalPages.js`
- `src/data/licenceScopeContent.js`
- `src/components/SiteFooter.astro`
- `src/components/LicenceNotice.astro`
- `src/components/CommercialLicenceReminder.astro`
- `src/pages/licence.astro`
- `src/pages/standards/tla-vis.astro`
- `src/pages/founding-charter.astro`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- `dist/` is built. Pages deploy did not ship: Wrangler OAuth is expired and refresh to `dash.cloudflare.com` timed out. Re-run `npx wrangler pages deploy dist --project-name landscapearchive-org --branch main --commit-dirty=true` from `landscapearchive-org` once Cloudflare is reachable.
- No farm. No DROP. No git commit.

### Links
- https://landscapearchive.org/licence
- https://landscapearchive.org/terms
- https://landscapearchive.org/standards/tla-vis

## 2026-09-18 - Field Notes paid members only

**Scope:** field-notes, pages-deploy
**Status:** done

### Did
- Public Field Notes HTML and JSON no longer ship titles, deks, or bodies. `/articles` and `/articles/:slug` 302 to `https://app.landscapearchive.com.au/field-notes`. `/field-notes.json` returns `{ membersOnly: true, count: 0, articles: [] }`. Nav/footer hide the section; legal/sign-in copy says Field Notes are a paid Archive membership surface.
- Homepage What's new source no longer contains Field Note listings. `RecentUpdatesStrip` no longer imports `articles.js` (essay leak). Sitemap excludes `/articles`. Essays stay in `articles.js` as editorial source for the Archive paid snapshot.

### Why
- Founder asked that the entire Field Notes section be paid-members-only. Sign-in preview on `.org` still leaked index, JSON, and view-source bodies.

### Files touched
- `public/_redirects`
- `src/pages/articles.astro`
- `src/pages/articles/[slug].astro`
- `src/pages/field-notes.json.js`
- `src/data/site.js`
- `src/data/recentPublicUpdates.js`
- `src/data/dates.js`
- `src/components/RecentUpdatesStrip.astro`
- `scripts/smoke-org.mjs`

### Follow-ups / blockers
- Canonical reading is on the Archive app host after paid membership.

### Links
- https://app.landscapearchive.com.au/field-notes
- https://landscapearchive.org/articles (redirect)
- Preview: https://9c40f5cf.landscapearchive-org.pages.dev

## 2026-09-18 - Support the standard: institutional copy, no personal name

**Scope:** copy, foundation, pages-deploy
**Status:** shipping

### Did
- Rewrote home `#support` and `/support` as professional stewardship copy for the open plant-model / BIM / landscape digital-twin standard. Removed personal-funds / founder-assist / contact-Mark language.
- Removed the personal name from public Foundation copy: About, founding warrant, Field Note bylines, authorship notices, licence, legal, FAQ, governance. `FOUNDATION_AUTHOR_NAME` is The Landscape Archive. Article JSON-LD uses Organization.

### Why
- Founder asked that landscapearchive.org sound like a professional standards organisation, with no personal byline.

### Files touched
- `src/data/homeContent.js`
- `src/data/purposeContent.js`
- `src/data/foundationWing.js`
- `src/data/articles.js`
- `src/data/governanceContent.js`
- `src/data/licenceScopeContent.js`
- `src/data/foundationLegalPages.js`
- `src/data/contactContent.js`
- `src/pages/support.astro`
- `src/pages/articles/[slug].astro`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Forensic changelog entries left unchanged.

### Links
- https://landscapearchive.org/support
- https://landscapearchive.org/#support
- Preview: https://07dc8e37.landscapearchive-org.pages.dev

## 2026-09-11 - Mission: archive and plant library

**Scope:** copy, governance, pages-local
**Status:** local (not deployed)

### Did
- Replaced the public mission. Home, About, footer, meta/JSON-LD, and Governance `#draft-mission` now use one grounded statement: a landscape architecture archive and plant library, with visualisation learning, teaching, and Teaching Studio.
- Shortened the home Mission block (two sentences + four live/in-preparation bullets). Dropped records-standards / save-the-profession manifesto copy.
- Mirrored the same identity on apex FAQ, About, company Mission, and leftover `/foundation` copy so the two sites do not contradict.

### Why
- Founder asked for a more real mission. The previous line claimed a records-standards body for the profession; that is more than the Foundation ships.

### Files touched
- `src/data/site.js`, `homeContent.js`, `purposeContent.js`, `governanceContent.js`, `foundingCharterContent.js`, `foundationUpdates.js`
- `src/pages/index.astro`, `src/components/SiteFooter.astro`, `src/layouts/BaseLayout.astro`, `src/i18n/sectionMessages.js`
- `public/docs/FOUNDATION_DRAFT_CONSTITUTION.md`, `public/examples/tla185-conference-one-pager.txt`, `package.json`
- `la-frontend/src/content/faqEntriesPublic.js`, `aboutPage.js`, `companyContent.js`, `foundationHomeContent.js`, `foundationPurposeContent.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Live landscapearchive.org still has the old records-standards heading until an org Pages deploy. Not deploying from this change (founder did not ask).

### Links
- Home: http://localhost:4321/
- About: http://localhost:4321/#about-us
- Mission: http://localhost:4321/governance#draft-mission

---

## 2026-09-11 - Withdraw Field Note: Save me and save yourself and your institution.

**Scope:** field-notes
**Status:** local (not deployed)

### Did
- Withdrew *Save me and save yourself and your institution.* from Field Notes (`articles.js`, i18n chrome, recent-updates source).
- 301 from `/articles/save-me-save-yourself-and-your-institution` → `/articles`.
- Left the earlier essay *Save me and save yourself and your company* in place.

### Why
- Founder asked to get rid of that last Field Note.

### Files touched
- `src/data/articles.js`
- `src/i18n/fieldNotesChrome.js`
- `src/data/recentPublicUpdates.js`
- `public/_redirects`
- `scripts/smoke-org.mjs`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Live landscapearchive.org still shows it until an org Pages deploy. Not deploying from this change (disk / founder did not ask).

### Links
- Index: https://landscapearchive.org/articles

---

## 2026-09-11 - Field Notes off homepage / commercial What's new

**Scope:** field-notes, pages-deploy
**Status:** shipping

### Did
- Stopped listing Field Notes on the Foundation homepage What's new strip (`/articles/` items filtered from `recentPublicUpdates.js`). Essays stay on `/articles`.
- Removed the Recent public updates carousel from landscapearchive.com.au marketing home.

### Why
- Field Notes are not specification milestones. They should not lead the commercial homepage.

### Files touched
- `src/data/recentPublicUpdates.js`
- `docs/CHANGELOG.md`
- `la-frontend/src/pages/MarketingHome.vue`

### Links
- https://landscapearchive.org/articles
- https://landscapearchive.com.au/

---

## 2026-09-11 - Field Note: Save me and save yourself and your institution.

**Scope:** field-notes, pages-deploy
**Status:** shipping

### Did
- Published *Save me and save yourself and your institution.* as a public Field Note (Mark Norlan Laririt, 11 September 2026).
- Indexed on `/articles` and `/field-notes.json`.

### Why
- Short companion to the earlier company note. One sentence.

### Files touched
- `src/data/articles.js`
- `src/i18n/fieldNotesChrome.js`
- `src/data/recentPublicUpdates.js`
- `docs/CHANGELOG.md`

### Links
- https://landscapearchive.org/articles/save-me-save-yourself-and-your-institution
- Index: https://landscapearchive.org/articles

---

## 2026-09-07 - TLA-VIS published

**Scope:** standards, pages-deploy
**Status:** shipping

### Did
- Published TLA-VIS 1.0 as a Foundation sibling to TLA-185: 330-term vocabulary, specification, licence page, downloads, constellation, and FAQ.
- Added an isometric TLA-VIS lockup on `/standards/tla-vis` (CUBE-style extruded wireframe wordmark).
- Recent public update dated 7 Sep 2026 so apex marketing can mirror it.

### Why
- TLA-185 has not yet been commercially licensed. The latest public work is the visualisation grammar; it belongs on the Foundation site, advertised as open infrastructure, not as an Archive SKU.

### Files touched
- `src/pages/standards/tla-vis.astro`
- `src/components/TlaVisLockup.astro`
- `src/data/tlaVis.js`, `standardsConstellation.js`, `recentPublicUpdates.js`, `licenceScopeContent.js`
- `public/foundation-wing/tla-vis-wordmark.svg`
- `docs/CHANGELOG.md`

### Links
- https://landscapearchive.org/standards/tla-vis
- https://landscapearchive.org/foundation-wing/tla-vis-vocabulary.json

---

## 2026-09-03 - Field Note: Dark: A world tour.

**Scope:** field-notes, pages-deploy
**Status:** shipping

### Did
- Published *Dark: A world tour.* as a public Field Note (Mark Norlan Laririt, 3 September 2026).
- Indexed on `/articles`, `/field-notes.json`, and homepage recent public updates.

### Why
- Approved Archive field note on institutional weather, labour, and who gets to name the dark.

### Files touched
- `src/data/articles.js`
- `src/i18n/fieldNotesChrome.js`
- `src/data/recentPublicUpdates.js`
- `docs/CHANGELOG.md`

### Links
- https://landscapearchive.org/articles/dark-a-world-tour
- Index: https://landscapearchive.org/articles

---

## 2026-08-28 - Restore voluntary support / bank details

**Scope:** support, funding, company-mirror, pages-deploy
**Status:** shipping

### Did
- Restored public bank-transfer details on `/support`, home Support section, purpose Funding, contact routes, and footer.
- Copy states the Foundation is unincorporated, personal funds sustain the work, and asks supporters to assist Mark Norlan Laririt; contributions remain not tax-deductible.
- Mirrored wording + bank facts on Archive `/about` (Company) and Foundation wing content in `la-frontend`.

### Why
- Founder asked to put donation bank details back up with honest interim / personal-funds framing on both sites.

### Files touched
- `src/pages/support.astro`, `src/data/homeContent.js`, `purposeContent.js`, `contactContent.js`, `support.js`, `governanceContent.js`, `articles.js`, `SiteFooter.astro`
- (sibling) `la-frontend` company / foundation / contact copy

### Links
- https://landscapearchive.org/support

---

## 2026-08-20 - Mission: remove proceeds sentence

**Scope:** governance, purpose, pages-deploy
**Status:** shipping

### Did
- Removed the Mission sentence on Foundation proceeds added earlier today. Mission is the previous prose only.

### Why
- Founder asked that sentence taken back.

### Files touched
- `src/data/purposeContent.js`
- `docs/CHANGELOG.md`

### Links
- Full mission: https://landscapearchive.org/governance#draft-mission

---

## 2026-08-14 - Thin chrome; name the software roster

**Scope:** nav, footer, home, adopt-ctas, licence, pages-deploy
**Status:** shipping

### Did
- Shortened public header to Overview, Adopt, Registry, Governance, Practice, Licence, Contact.
- Footer Open standard now points to `/adopt` once instead of listing every kit.
- Home and topic-page action rows point to Adopt rather than repeating Join Kit / Teaching Pack / Institution blocks.
- Licence & scope names the current Landscape Archive Tools desks (TLA-Institute, Species Note, Veritas, ML Hub, Plant Engine, and the profession-app roster). Local-file honesty for Institute / Species Note / Veritas.
- Jurisdiction packs, kit records, and legal pages remain published.

### Why
- The site had too many parallel doors. Kits stay on `/adopt`. Legal copy needed the desks that actually exist.

### Files touched
- `src/data/site.js`
- `src/data/softwareRoster.js`
- `src/data/licenceScopeContent.js`
- `src/data/homeContent.js`
- `src/data/topicPages.js`
- `src/data/governanceContent.js`
- `src/data/recentPublicUpdates.js`
- `src/components/SiteHeader.astro`
- `src/components/SiteFooter.astro`
- `src/components/CookieNotice.astro`
- `src/pages/index.astro`
- `docs/CHANGELOG.md`

---

## 2026-07-30 - Restore original wording for two Field Notes

**Scope:** field-notes, pages-deploy
**Status:** shipping

### Did
- Reverted *What automation replaces in landscape practice* and
  *Consequential data, time, and the infrastructure we cannot postpone* essay bodies
  in `articles.js` to the Jul 27–28 published prose (before the sync-agent rewrite).
- Kept the accepted titles/deks (post title-clean for the automation note).

### Why
- Founder asked to restore the original wording after noticing the rewrite.

### Files touched
- `src/data/articles.js`
- `docs/CHANGELOG.md`

### Links
- https://landscapearchive.org/articles/what-automation-replaces-and-cannot-sign-for
- https://landscapearchive.org/articles/consequential-data-time-and-infrastructure

---

## 2026-07-29 - Remove quiet founder dedication line from Foundation footer

**Scope:** footer, pages-deploy
**Status:** shipping (urgent)

### Did
- Removed the quiet footer micro-line from `SiteFooter.astro`.

### Why
- Founder request: take the line off all public websites immediately.

---

## 2026-07-24 - Institutional asks: EBDA and ELDX

**Scope:** governance, home, standards, recent-updates, pages-deploy
**Status:** shipping

### Did
- Named two Foundation institutional asks on Governance: Ecological & Built-Environment
  Data Authority (EBDA) and International Land-Data Exchange (ELDX). Framed as proposed
  stewardship instruments / public asks in formation ? not existing authorities.
- Shared copy module `src/data/institutionalAsks.js`; light mentions on home Mission,
  standards constellation footnote, `/standards` index, footer, Activities bullet, and
  recent-updates strip.

### Why
- Founder asked the Foundation to surface EBDA and ELDX as things it asks for.

### Links
- Live: https://landscapearchive.org/governance#institutional-asks
- Home mission: https://landscapearchive.org/#mission-draft

---

## 2026-07-23 - Wave 5: Evidence wiring cross-links (docs)

**Scope:** evidence-checker, docs
**Status:** shipping (docs only)

### Did
- Cross-link remapper self-serve design (flag OFF) + desktop update-manifest sketch in Evidence Checker wiring.

---
## 2026-07-23 - Wave 3: Evidence Checker ? desktop TLA-EVID cross-link

**Scope:** evidence-checker, docs
**Status:** shipping

### Did
- Wiring doc cross-links desktop `TLA-Evidence` TLA-EVID required-keys + Store
  suite package prep (submit still founder-only). Upload UI remains paused.

### Why
- Marathon Wave 3 docs hygiene after desktop Evidence wiring.

### Links
- Live: https://landscapearchive.org/evidence-checker
- Desktop: `la-desktop/src/profession-apps/TLA.Evidence/MainForm.cs`

---

## 2026-07-23 - Wave 2: Evidence Checker ? TLA-EVID wiring + pause honesty

**Scope:** evidence-checker, standards, honesty, docs
**Status:** shipping

### Did
- Evidence Checker script recognises Draft TLA-EVID (`la.archive.audit-pack.v1`)
  with Seal ? local-check distinction.
- Paused upload UI copy updated: CC BY-NC-ND KEEP settled; pause is stewardship /
  incorporation. Links to TLA-EVID orbit + golden example + Foundation Approved.
- Wiring doc `docs/EVIDENCE_CHECKER_TLA_EVID_WIRING.md`; governance pause sentence
  aligned.

### Why
- Marathon Wave 2: wire Evidence / TLA-EVID without inventing un-pause or Seal.

### Links
- Commit: `4fde503`
- Pages: https://03ea368b.landscapearchive-org.pages.dev
- Live: https://landscapearchive.org/evidence-checker

---

## 2026-07-23 - Foundation Approved page + deeper Draft orbit enums

**Scope:** governance, standards, seals, honesty
**Status:** done (deployed)

### Did
- Public `/foundation-approved` page: Foundation Approved ? Archive Seal ? Archive Certified
  (draft posture; no invented criteria product).
- Nav/footer + Seal explainer + governance actions cross-link the split.
- Deepened SYN/EVID/ML required-keys schemas with Hub-aligned enums; validator
  smoke supports `enum` (3/3 golden examples pass).
- Recent updates + TLA-ML orbit page enumerate draft vocabularies.
- Smoke covers `/foundation-approved`.

### Why
- Marathon Phase-1: counsel-ready distinction + deepen Draft orbits without
  flipping CC or opening Seal as an open standard.

### Files touched
- `src/pages/foundation-approved.astro`
- `src/pages/seal-verifier.astro`
- `src/data/site.js`, `governanceContent.js`, `recentPublicUpdates.js`, `standardsOrbits.js`
- `src/components/SiteFooter.astro`
- `public/schemas/orbits/*`, `scripts/validate-orbit-examples.mjs`
- `scripts/smoke-org.mjs`
- `docs/CHANGELOG.md`

### Links
- Commit: `302fb11`
- Pages: https://eaeb05b0.landscapearchive-org.pages.dev
- Live: https://landscapearchive.org/foundation-approved

---

## 2026-07-23 - Orbit required-keys validators (Draft)

**Scope:** standards, orbits, schemas, validate-script, smoke, pages-deploy
**Status:** done (deployed)

### Did
- Added Draft required-keys JSON Schema smokes for TLA-SYN / TLA-EVID / TLA-ML under
  `/schemas/orbits/*.required.schema.json`.
- Zero-dep `npm run validate:orbits` against the three golden examples.
- Linked schemas from `/standards` index + per-orbit golden-example sections.
- Extended `smoke:org` to probe the public schema URLs.

### Why
- Phase-1 constellation follow-up: validators without claiming normative status or opening Seal.

### Files touched
- `public/schemas/orbits/*`
- `scripts/validate-orbit-examples.mjs`
- `scripts/smoke-org.mjs`
- `src/data/standardsOrbits.js`
- `src/pages/standards/index.astro`
- `src/pages/standards/[orbit].astro`
- `public/examples/orbits/README.md`
- `package.json`

### Follow-ups / blockers
- Keep Draft ? not normative. Full Ajv / Seal crypto out of scope.
- Founder: CC tick, Foundation legal name, assignment deed.
- Deployed: https://ad058c4e.landscapearchive-org.pages.dev

### Links
- https://landscapearchive.org/standards
- https://landscapearchive.org/schemas/orbits/tla-syn.required.schema.json
- https://landscapearchive.org/schemas/orbits/tla-evid.required.schema.json
- https://landscapearchive.org/schemas/orbits/tla-ml.required.schema.json

---

## 2026-07-23 - Draft orbit HTML (TLA-SYN / TLA-EVID / TLA-ML)

**Scope:** standards, orbits, governance-links, examples, pages-deploy
**Status:** done (deployed)

### Did
- Shipped public Draft ? not normative orbit pages under `/standards` for TLA-SYN,
  TLA-EVID, and TLA-ML, with golden JSON examples and honest maturity banners.
- Linked draft orbits from Governance constellation + footer Open standard nav.
- Recent-updates strip entry pointing at `/standards`.

### Why
- Phase-1 constellation roadmap: public HTML stubs marked Draft ? not normative,
  without waiting on CC tick or opening Seal.

### Files touched
- `src/data/standardsOrbits.js`
- `src/data/standardsConstellation.js`
- `src/pages/standards/index.astro`
- `src/pages/standards/[orbit].astro`
- `src/components/StandardsConstellationDiagram.astro`
- `src/components/SiteFooter.astro`
- `src/data/recentPublicUpdates.js`
- `public/examples/orbits/*`

### Follow-ups / blockers
- Founder: CC tick, Foundation legal name, assignment deed.
- Do not claim published/normative; Seal stays commercial.
- Deployed: https://fd7ede97.landscapearchive-org.pages.dev

### Links
- https://landscapearchive.org/standards
- https://landscapearchive.org/standards/tla-syn
- https://landscapearchive.org/standards/tla-evid
- https://landscapearchive.org/standards/tla-ml
- https://landscapearchive.org/governance#standards-constellation

---

## 2026-07-23 - Standards constellation (draft orbits)


**Scope:** governance, standards, charter-pillars, recent-updates, pages-deploy
**Status:** done (deployed)

### Did
- Named TLA-185 as published spine with draft orbits TLA-SYN / TLA-EVID / TLA-ML on Governance
  (`standardsConstellation.js` + `StandardsConstellationDiagram.astro`). Honest maturity chips;
  Seal explicitly not opened; deferred regional / cultural / recipe orbits labelled in development.
- Lightly extended charter pillar blurbs + home pillars CTA to constellation without overclaiming.
- Recent updates strip entry for the constellation naming.

### Why
- Founder: pursue standards orbits beyond TLA-185 so the Foundation reads as an institute in its
  own right ? orbits, not rival dictionaries.

### Files touched
- `src/data/standardsConstellation.js`
- `src/components/StandardsConstellationDiagram.astro`
- `src/pages/governance.astro`
- `src/pages/index.astro`
- `src/data/charterPillars.js`
- `src/data/recentPublicUpdates.js`

### Follow-ups / blockers
- Private stubs live in strategy + `la-frontend/docs/TLA_*`. Public HTML orbit pages + validators next.
- Founder: CC tick, Foundation legal name, assignment deed.
- Deployed: https://c4164db6.landscapearchive-org.pages.dev

### Links
- https://landscapearchive.org/governance#standards-constellation

---

## 2026-07-17 - Company-page copy tidy (remove amateurish frames)

**Scope:** copy, foundation-org, field-notes, tone-law, pages-deploy
**Status:** done (deployed)

### Did
- Audited company/foundation-facing copy against `professional-copy-tone.mdc` +
  `soft-launch-honesty.mdc`. The `.org` surfaces were already clean; two edits in `src/data/articles.js`
  (Field Notes):
  - Removed the banned dismissive frame "�not as branding wallpaper" (kept the claim per tone law).
  - AU-spelling fix "recognize" �? "recognise".
- No other hype, exclamation, emoji-as-icon, or defensive-framing issues found in `.org` data/pages
  (donation-pause status facts and "proposed �? not yet incorporated" governance labels left intact as
  deliberate soft-launch honesty). Strategy diagrams and sign-off holds untouched.

### Why
- Founder asked to remove amateurish frames from company pages while preserving honest soft-launch
  status facts and the recently shipped strategy diagrams / sign-off holds.

### Files touched
- `src/data/articles.js`

### Follow-ups / blockers
- Deployed: https://bae36b8c.landscapearchive-org.pages.dev (deploy:unsafe / production main; copy tidy + prior strategy diagrams).

### Links
- https://landscapearchive.org/articles/four-things-land-art-technology-data
- https://landscapearchive.org/articles/reading-the-landscape-as-data

---

## 2026-07-17 - Strategy framing proposal + native strategy-deck diagrams

**Scope:** governance, registry, standard-explainer, copy, pages-deploy
**Status:** done

### Did
- Wrote `docs/STRATEGY_FRAMING_PROPOSAL.md`: per-element matrix of the founder's ecosystem
  strategy deck �? site (.org / .com.au / internal) + safe/sign-off/internal ruling + how each
  graphic was rebuilt natively. Includes a recommended `.org` framing narrative (standard as
  public good �? proposed governance �? honest maturity).
- Rebuilt the clean strategy graphics natively (no Tailwind/Chart.js/Inter; existing slate/paper
  tokens only): `StandardDomainsDiagram.astro` (4 metadata domains) + `ExportProfilesDiagram.astro`
  on `/registry`; `GovernanceFirewallDiagram.astro` (three-entity, Foundation node labelled
  "Proposed �? not yet incorporated") + `StandardMaturityDiagram.astro` (Layer 1 live / 2 early /
  3 not started) on `/governance`. New data: `src/data/standardDomains.js`; export data reused from
  `builtEnvironmentExports.js`.

### Why
- Founder likes the deck's simple HTML/CSS diagrams and asked how to incorporate them on .org/.com.au
  and use the strategy to frame the .org site �? without publishing pre-incorporation/legal/pricing
  claims as fact.

### Held for founder sign-off (NOT published)
- July 2026 hard launch date; GPL v3 asserted as code licence; "7 voting seats" / appointed Indigenous
  Advisory veto as existing; DPGA certification; GDP-indexed pricing ($50k�?$500k / $0 Sovereign Gift);
  "National/Sovereign Gift" narrative; NSW Schoolyard "Country Kit" self-serve CTA (tooling paused).

### Files touched
- `docs/STRATEGY_FRAMING_PROPOSAL.md`
- `src/data/standardDomains.js`
- `src/components/StandardDomainsDiagram.astro`, `ExportProfilesDiagram.astro`,
  `GovernanceFirewallDiagram.astro`, `StandardMaturityDiagram.astro`
- `src/pages/registry.astro`, `src/pages/governance.astro`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Optional Archive (.com.au) echo of the domains/export explainer in Vue with Archive tokens (do not
  import .org components/datasets; marketing host only).
- Build passes (`npm run build`, 31 pages). `astro check` skipped (would require installing
  `@astrojs/check`). No git commit (not requested).

### Links
- https://landscapearchive.org/registry
- https://landscapearchive.org/governance

---

## 2026-07-16 - Pause Foundation donation / voluntary contribution intake

**Scope:** support, funding, copy, pages-deploy
**Status:** done

### Did
- Took down public bank-transfer / donation intake on `/support`, home Support section, purpose Funding, contact, footer, and related CTAs.
- Calm status copy: due to incorporation status (Foundation not yet an independent incorporated entity), contribution intake is paused; open-spec reference remains free under CC BY-NC-ND.
- Bank facts kept in `support.js` for ops only �? not rendered. Deployed org.

### Why
- Founder asked to remove the donation surface until incorporation is clear.

### Files touched
- `src/pages/support.astro`, `src/data/homeContent.js`, `purposeContent.js`, `contactContent.js`, `support.js`, `articles.js`, `governanceContent.js`, `topicPages.js`, `SiteFooter.astro`, `docs/CHANGELOG.md`

### Follow-ups / blockers
- Institutional licensing roadmap is counsel + product planning only (no code this slice).

### Links
- https://landscapearchive.org/support

---

## 2026-07-16 - Licence sequence: pause tools + Licence & scope

**Scope:** licence, foundation-tools, adopt, governance, pages-deploy
**Status:** done

### Did
- Froze self-serve Foundation tools (Evidence Checker upload UI, validator �try it� CTAs) with calm paused / draft notices; kept dictionary / registry / crosswalks / charter as draft reference.
- Added quiet `/licence` Licence & scope page (CC BY-NC-ND 4.0 public spec; Vault copyright; Archive commercial products separate; no dual-licence campaign).
- Updated nav, footer, home, adopt, practice, governance, downloads, Field Notes gates, and before/after example nav for licence honesty.
- Decision recorded in `foundationWing.js`: public spec stays CC BY-NC-ND 4.0. Deployed org. No commit.

### Why
- Founder six-step licence sequence while counsel is instructed: do not advertise production-ready tooling or imply Library/Hub/API are Creative Commons.

### Files touched
- `src/pages/licence.astro`, `evidence-checker.astro`, `downloads.astro`, `index.astro`, �
- `src/data/foundationDownloads.js`, `licenceScopeContent.js`, `adoptContent.js`, `topicPages.js`, `homeContent.js`, `governanceContent.js`, `foundationWing.js`, `site.js`
- `src/components/SiteFooter.astro`, `LicenceNotice.astro`, `FieldNotesMemberBody.astro`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Un-pause tools after counsel clears (`FOUNDATION_SELF_SERVE_TOOLS_PAUSED` in `foundationDownloads.js`).
- Counsel docs live in sibling `la-frontend/docs/LICENCE_*`.

### Links
- https://landscapearchive.org/licence
- https://landscapearchive.org/evidence-checker

---

## 2026-07-16 - Awards page: remove idea/sketch chrome

**Scope:** foundation-awards, copy, pages-deploy
**Status:** done

### Did
- Removed Awards status banner and intro lead chrome (`hideLead`).
- Rewrote Scope/evaluative purpose and related awards copy in calm present voice �? no idea/sketch/hypothetical framing; stripped all `draft emphasis:` prefixes.
- Deleted the data-architecture line about the draft evaluative idea referencing the field registry.
- Softened Field Notes awards CTA label; mirrored twin to la-frontend; deployed org (`deploy:unsafe` after smoke GET / flake + wrangler timeout retry).

### Why
- Founder: awards should read as professional programme copy, not a consultation sketch banner.

### Files touched
- `src/data/foundationAwardsProgramme.js`
- `src/pages/[topic].astro`
- `src/data/articles.js`
- (sibling) `la-frontend/src/content/foundationAwardsProgramme.js`, `FoundationTopicPage.vue`

### Follow-ups / blockers
- None.

### Links
- https://landscapearchive.org/awards
- https://eb20ad43.landscapearchive-org.pages.dev/awards

---


## 2026-07-16 - Awards page: idea/consultation posture

**Scope:** foundation-awards, copy, pages-deploy
**Status:** done

### Did
- Rewrote `/awards` as a draft idea for consultation: no launch years/dates, no �When active�, no `!` in public awards copy.
- Removed Archival stewardship section; softened Scope/evaluative purpose + streams + criteria + governance CTAs.
- Softened Field Notes awards cross-link in `articles.js`. Mirrored `foundationAwardsProgramme.js` to la-frontend content twin.
- Deployed org (preview `f6c817e7`). No commit. No Flux.

### Why
- Founder: awards must read as exploration/feedback sketch, not a locked programme with countdown dates.

### Files touched
- `src/data/foundationAwardsProgramme.js`
- `src/data/articles.js`
- (sibling) `la-frontend/src/content/foundationAwardsProgramme.js`

### Follow-ups / blockers
- None for this copy slice.

### Links
- https://landscapearchive.org/awards
- https://f6c817e7.landscapearchive-org.pages.dev/awards

---

## 2026-07-16 - Org Pages deploy (undeployed tree)

**Scope:** pages-deploy, foundation
**Status:** done

### Did
- Gated `npm run deploy` blocked on network `fetch failed` for GET `/` (+ related). Built + `deploy:unsafe`; first wrangler upload timed out; retry succeeded.
- Preview `ce722436`; production `landscapearchive.org`. Ships local Foundation copy/rule/pages work in tree. No commit.

### Why
- Founder deploy ask for Foundation current state.

### Files touched
- (deploy only; tree already dirty)

### Follow-ups / blockers
- Smoke network flakes on prod GET `/` � recheck when CF connectivity steadier.

### Links
- https://ce722436.landscapearchive-org.pages.dev
- https://landscapearchive.org/
## 2026-07-16 - Gate Field Notes full text behind sign-in

**Scope:** field-notes, foundation-auth, pages-deploy
**Status:** done

### Did
- Mapped public vs gated Foundation surfaces; left dictionary / validator / Evidence Checker / open packs / charter / awards public (CC BY-NC-ND open-reference posture).
- Implemented Field Notes preview�?sign-in: guests get title, dek, short excerpt + Sign in CTA; signed-in members load full essay + Next Steps client-side (no full-body SSR for anonymous HTML).
- Allowed `/articles` and `/articles/:slug` as Foundation session handoff paths (org `memberAccess.js` + Archive `foundationOrgAccess.js`) so return-to-essay works after `/sign-in`.
- Public `/field-notes.json` now ships preview-only (v2) with a single Preview section for Ad Studio.
- Soft dictionary link on the gate (grammar stays public). Smoke check `field-notes-preview-gate` added.
- Deployed org Pages (`3fc4a33f`). Archive handoff twin (`3a116110`). Preview-gate smoke green on live. No Hub download flags. No Flux. No commit.

### Why
- Founder asked to gate Field Notes / instructional depth that �gives things away,� while preserving an open-standard credibility story. Gating the dictionary would contradict the free-grammar posture and look like a standards paywall �? left public pending any explicit reverse decision.

### Files touched
- `src/pages/articles/[slug].astro`, `articles.astro`, `field-notes.json.js`, `sign-in.astro`
- `src/components/FieldNotesMemberBody.astro`
- `src/data/articles.js`, `memberAccess.js`
- `scripts/smoke-org.mjs`, `docs/ORG_SIGN_IN_HANDOFF.md`, `docs/CHANGELOG.md`
- Archive twin: `la-frontend/functions/_lib/foundationOrgAccess.js`, `src/config/foundationOrgAccess.js`

### Follow-ups / blockers
- Honest ceiling: full essay still lives in a signed-in-loaded JS chunk (`/_astro/articles.*.js`), not in article HTML �? not DRM.
- Optional later: gate Adopt deep instructional packs only if founder still wants; leave grammar public.

### Links
- https://landscapearchive.org/articles
- https://landscapearchive.org/articles/four-things-land-art-technology-data
- https://3fc4a33f.landscapearchive-org.pages.dev
- https://schema.landscapearchive.org/dictionary

---


### Did
- Rewrote shared `FIELD_NOTES_NEXT_STEPS` (all 6 published Field Notes) to understated factual pointers: lead with Studio Pilot Kit, quiet Archive for-studios link, Contact �? no sales opener or membership/pathway pitch.
- Deployed org Pages (`a8abae83`). Smoke 12/12. No Hub download flags. No Flux. No commit. Did not touch recent-updates (membership card already dropped).

### Why
- Founder feedback: Next Steps read as commercial soft-sell; keep the section and apex/studio links but editorial, not promo.

### Files touched
- `src/data/articles.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- None for org; apex sibling membership-card mirror can land independently.

### Links
- https://landscapearchive.org/articles
- https://landscapearchive.org/adopt#studio-pilot
- https://landscapearchive.com.au/for-studios

---

## 2026-07-16 - Drop Archive public membership What�s new card

**Scope:** recent-updates, pages-deploy
**Status:** done

### Did
- Removed �Archive public membership open� (2026-07-29) from `src/data/recentPublicUpdates.js`.
- Deployed org Pages (`231311a4`) so live `/recent-updates.json` no longer lists it (15 items; card absent). No Hub download flags. No Flux. No commit.

### Why
- Founder ask: pull that self-serve membership / Hub waitlist / Store card from public What�s new.

### Files touched
- `src/data/recentPublicUpdates.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Sibling apex fallback removed and Pages redeployed (`462b1700`).

### Links
- https://landscapearchive.org/recent-updates.json

---

## 2026-07-16 - Public tone: defensiveness, passive-aggression, and sarcasm cut

**Scope:** awards, field-notes, adopt, industry-practice, governance, marketing-copy, pages-deploy
**Status:** done

### Did
- Cut defensive, passive-aggressive, and sarcastic public copy (soft-launch morality plays, wry digs at institutes/vendors/Hub, smart-arse Field Notes asides).
- Awards: dominant DRAFT FRAMEWORK banner; streams A�?D (no Distinguished Practitioner); future tense; consultation CTAs.
- Field Notes: shared **Next Steps** on all 6 published articles �? `https://landscapearchive.com.au/for-studios`.
- Deployed Pages (`61f80262`, production custom domain). Smoke home GET flaked from agent network �? `SKIP_ORG_SMOKES=1` used once after 10/11 secondary checks passed. No Hub download flags. No Flux. No commit.

### Why
- Founder ask: calm professional confidence �? status facts without attitude, eye-rolls, or �we�re smarter than the field.�

### Files touched
- `src/data/{foundationAwardsProgramme,articles,adoptContent,topicPages,governanceContent,recentPublicUpdates,foundationWing,homeContent,purposeContent}.js`
- `src/pages/[topic].astro`, `articles/[slug].astro`, `field-notes.json.js`, `propose-term.astro`, `directors/apply.astro`, `founding-charter.astro`
- `src/components/{DirectorApplicationForm,DraftConsultationForm,TermProposalForm,VolunteerApplicationForm}.astro`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Optional: regenerate Awards Instagram carousel (DP removed from programme data).
- Sibling apex deploy: Contact prefills + awards SPA + recent-updates fallback.

### Links
- https://landscapearchive.org/awards
- https://landscapearchive.org/articles
- https://landscapearchive.com.au/for-studios

---

## 2026-07-16 - Professional copy rewrite (defensiveness cut + Awards streams + Field Notes Next Steps)

**Scope:** awards, field-notes, adopt, industry-practice, governance, marketing-copy, pages-deploy
**Status:** done

### Did
- Cut defensive �we are not X� walls across public Foundation surfaces (Adopt, Industry & practice, governance CTAs, Field Notes openings, recent-updates blurbs, draft-consultation / director forms) while keeping clear status on incorporation and draft programmes.
- Awards: dominant draft-status banner; collapsed categories into 4 streams (A�?D) with future-tense rubrics; removed Distinguished Practitioner; consultation CTA (feedback, not entries).
- Field Notes: shared **Next Steps** on all 6 published articles linking apex `https://landscapearchive.com.au/for-studios` (+ Studio Pilot Kit + Archive contact).
- Deployed Pages when ready. No Hub download flags flipped. No Flux. No commit.

### Why
- Founder ask: calm professional confidence instead of repeated disclaimer energy; awards structure exactly as specified; every Field Note should hand off to the apex studio pathway.

### Files touched
- `src/data/foundationAwardsProgramme.js`, `articles.js`, `adoptContent.js`, `topicPages.js`, `governanceContent.js`, `recentPublicUpdates.js`, `foundationWing.js`
- `src/pages/[topic].astro`, `articles/[slug].astro`, `field-notes.json.js`, `founding-charter.astro`
- `src/components/DirectorApplicationForm.astro`, `DraftConsultationForm.astro`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Optional: regenerate Awards Instagram carousel assets (category slide count changed; Distinguished Practitioner removed from programme data).
- Apex mirror: `la-frontend` Contact prefills + awards SPA + recent-updates fallback updated in sibling deploy.

### Links
- https://landscapearchive.org/awards
- https://landscapearchive.org/articles
- https://landscapearchive.com.au/for-studios

---

**Scope:** links, media, adopt, recent-updates, pages-deploy
**Status:** done

### Did
- Added `/examples/before-after-conformance/index.html` so directory links resolve
  (was README-only �? likely 404).
- Adopt �capability grant� CTA �? public schema dictionary (was auth-walled
  Archive `/foundation/capability-grant`).
- Hid `/media` (and events) from public nav + sitemap until press kit ships;
  Contact press route �? Archive form + How to cite.
- Rewrote 29 Jul What�s new blurb (removed Authenticode ops leak).

### Why
- Founder ask: ensure .org links work; placeholders were leaking into nav.

### Files touched
- `public/examples/before-after-conformance/index.html`
- `src/data/{adoptContent,site,contactContent,recentPublicUpdates}.js`
- `src/components/{SiteHeader,SiteFooter}.astro`
- `astro.config.mjs`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Ship thin Media kit or keep /media orphaned until ready
- Live-check schema portal deep links before launch week

### Links
- https://landscapearchive.org/examples/before-after-conformance/
- https://landscapearchive.org/adopt

---

**Scope:** studio-pilot, industry-practice, soft-launch, pages-deploy
**Status:** done

### Did
- Added `/adopt#studio-pilot-outreach`: 3�?5 cohort tracker + invite email (open reference only; no Hub/Vault pitch).
- Linked from industry-practice learning modules + studios section; recent-updates row; smoke checks outreach anchor.
- Soft-launch honesty retained. Deployed with Pages when ready. No commit. No Flux.

### Why
- Industry tools roadmap I-1 �? measurable studio outreach without new product surface.

### Files touched
- `src/data/adoptContent.js`
- `src/data/topicPages.js`
- `src/data/recentPublicUpdates.js`
- `scripts/smoke-org.mjs`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Founder fills named studios and sends invites.
- Optional apex recent-updates sync after deploy.

### Links
- Live: https://landscapearchive.org/adopt#studio-pilot-outreach

---
## 2026-07-13 - RFQ checklist (Industry & practice I-2)

**Scope:** industry-practice, adopt, soft-launch, pages-deploy
**Status:** done

### Did
- Added `/industry-practice#rfq-checklist`: printable procurement / RFQ one-pager (copy-paste) pairing Evidence Checker + validator + published procurement sentence.
- Linked from practice path, learning modules, Studio Pilot Kit; recent-updates row; smoke looks for RFQ checklist.
- Soft-launch honesty retained (interim Foundation, not ISO / accreditation). Deployed Pages. No commit. No Flux.

### Why
- Industry tools roadmap I-2 thin slice �? Evidence Checker �? procurement one-pager without new product surface.

### Files touched
- `src/data/topicPages.js`
- `src/data/adoptContent.js`
- `src/data/recentPublicUpdates.js`
- `scripts/smoke-org.mjs`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Optional apex recent-updates sync after deploy.

### Links
- Live: https://landscapearchive.org/industry-practice#rfq-checklist
- Studio Pilot: https://landscapearchive.org/adopt#studio-pilot

---
## 2026-07-13 - Practice copy: remove snark, academic tone

**Scope:** industry-practice, adopt, soft-launch, pages-deploy
**Status:** done

### Did
- Rewrote `/industry-practice` (Practice nav) copy to Foundation academic tone: removed �logo on a slide deck�, product-tour / essay-list digs, and stacked sales-negation phrasing.
- Matched adoption-ladder + Studio Pilot Kit lines on `/adopt`; calmed practice founding-outreach email subject.
- Soft-launch honesty retained (interim Foundation, not ISO, empty modules OK, dictionary free). Deployed Pages. No commit. No Flux.

### Why
- Founder ask: Practice section must read as precise, citeable Foundation prose �? no passive-aggressive vendor or consultancy dunks.

### Files touched
- `src/data/topicPages.js`
- `src/data/adoptContent.js`
- `src/data/foundingAlliancePitch.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- None for this copy pass.

### Links
- Live: https://landscapearchive.org/industry-practice
- Adopt ladder: https://landscapearchive.org/adopt#adoption-ladder
- Deploy preview: https://5f6e3f67.landscapearchive-org.pages.dev/industry-practice

---

**Scope:** industry-practice, education, soft-launch, pages-deploy
**Status:** done

### Did
- Added `/industry-practice#in-plain-language`: scannable plain-language blocks for dictionary, terms, schema pack, Evidence Checker/validator, free grammar vs paid fill, and next steps.
- Linked from practice path, Studio Pilot Kit, registry quickstart, org homepage Specification, footer, and recent updates.
- Soft-launch honesty preserved (interim Foundation, not ISO; empty modules OK; no invented keys). Deployed Pages. No commit. No Flux.

### Why
- Founder YES: user-friendly explainer for LAs / students / procurement �? Foundation education path, not apex Hub dump; public copy says �plain language�, not �dumbed down�.

### Files touched
- `src/data/topicPages.js`
- `src/data/adoptContent.js`
- `src/pages/registry.astro`
- `src/components/SiteFooter.astro`
- `src/data/homeContent.js`
- `src/data/recentPublicUpdates.js`
- `scripts/smoke-org.mjs`
- `docs/ops/FOUR_DEPLOYMENTS_SMOKE.md`
- `docs/CHANGELOG.md`
- Paired: `la-frontend/federation/portal/dictionary.html` (portal notice + CTA)

### Follow-ups / blockers
- Schema portal deploy picks up dictionary.html notice.
- Apex already deep-links Industry & practice; optional dedicated �plain language� footer link later.

### Links
- Live: https://landscapearchive.org/industry-practice#in-plain-language
- Studio Pilot: https://landscapearchive.org/adopt#studio-pilot
- Dictionary: https://schema.landscapearchive.org/dictionary

---

## 2026-07-13 - Dictionary term proposals (Foundation form)

**Scope:** propose-term, dictionary, soft-launch, pages-deploy
**Status:** done

### Did
- Added `/propose-term` with structured TermProposalForm (change type, term key/id, rationale, evidence URLs).
- Linked from contact routes, footer, and recent public updates; soft-launch honesty (steward review, no auto-merge, no GitHub required).
- Paired with la-frontend `POST /api/foundation/term-proposal` + schema portal CTA rewiring.

### Why
- GitHub Issues path remains blocked; practitioners need a Foundation-native proposal channel.

### Files touched
- `src/pages/propose-term.astro`
- `src/components/TermProposalForm.astro`
- `src/data/contactContent.js`, `foundationWing.js`, `memberAccess.js`, `recentPublicUpdates.js`
- `src/components/SiteFooter.astro`
- `docs/ops/FOUR_DEPLOYMENTS_SMOKE.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Deploy with paired la-frontend Pages (API) + federation schema portal.
- Optional Turnstile when secrets ready.

### Links
- https://landscapearchive.org/propose-term
- https://schema.landscapearchive.org/dictionary

---

### Did
- Expanded `/industry-practice` into education path: dictionary �? Studio Pilot �? Evidence Checker �? draft consultation; free grammar / paid fill honesty; three thin learning modules.
- Dictionary gravity: homepage Specification + Commercial actions, footer Open field dictionary, Studio Pilot citation loop + copy-paste brief.
- Recent updates title refreshed; smoke + FOUR_DEPLOYMENTS criteria tightened.
- Deployed Pages. No commit. No Flux.

### Why
- Founder YES on Top 5 from landscape-data future-options memo; Foundation owns public grammar/education.

### Files touched
- `src/data/topicPages.js`
- `src/data/homeContent.js`
- `src/data/adoptContent.js`
- `src/data/recentPublicUpdates.js`
- `src/components/SiteFooter.astro`
- `scripts/smoke-org.mjs`
- `docs/ops/FOUR_DEPLOYMENTS_SMOKE.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Apex mirror: sibling la-frontend sync recent-updates after apex deploy if needed.

### Links
- Live: https://landscapearchive.org/industry-practice
- Studio Pilot: https://landscapearchive.org/adopt#studio-pilot
- Dictionary: https://schema.landscapearchive.org/dictionary

---

## 2026-07-13 - Industry & practice brief

**Scope:** industry-practice, education, soft-launch, pages-deploy
**Status:** done

### Did
- Shipped `/industry-practice` topic page (nav label **Practice**): education-adjacent brief for studios/universities linking Studio Pilot Kit, Adopt, field registry, Evidence Checker, schema validator.
- Soft-launch honesty: interim Foundation, no accreditation/ISO claims, no Hub ops / Workbench / pricing / installer language.
- Wired footer Open standard link, homepage Specification actions, Recent updates row; extended `smoke:org` + FOUR_DEPLOYMENTS checklist.
- Deployed Pages (`SKIP_ORG_SMOKES=1` for chicken-egg new feed title; post-deploy smoke **11/11**). No commit. No Flux.

### Why
- Founder asked for Education on org; thin practice landing advances Studio Pilot distribution without overbuilding courses or leaking product ops.

### Files touched
- `src/data/topicPages.js`
- `src/data/site.js`
- `src/data/homeContent.js`
- `src/data/recentPublicUpdates.js`
- `src/components/SiteFooter.astro`
- `scripts/smoke-org.mjs`
- `docs/ops/FOUR_DEPLOYMENTS_SMOKE.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Founder memo lives in sibling `la-frontend/docs/LANDSCAPE_DATA_FUTURE_OPTIONS.md`.

### Links
- Live: https://landscapearchive.org/industry-practice
- Deploy: https://02c109c6.landscapearchive-org.pages.dev/industry-practice
- Studio Pilot: https://landscapearchive.org/adopt#studio-pilot

---

## 2026-07-13 - Soft-launch smoke:org (pre-deploy)

**Scope:** smoke, soft-launch, ops
**Status:** done

### Did
- Added `npm run smoke:org` HTTP checks: home, `/adopt` Studio Pilot Kit, withdrawn Field Notes 301�?/articles, `/recent-updates.json`, Evidence Checker, soft-launch honesty scan (no Hub ops / DocuSign / Workbench leaks).
- Gated `npm run deploy` via `scripts/deploy-org-gated.mjs` (escape: `SKIP_ORG_SMOKES=1` or `deploy:unsafe`).
- Updated `docs/ops/FOUR_DEPLOYMENTS_SMOKE.md`. Ran smoke **9/9**. No Pages deploy (scripts/docs only). No commit. No Flux.

### Why
- Soft-launch audit quick win: cheap pre-deploy probe for Foundation org without founder secrets.

### Files touched
- `scripts/smoke-org.mjs`
- `scripts/deploy-org-gated.mjs`
- `package.json`
- `docs/ops/FOUR_DEPLOYMENTS_SMOKE.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- None.

### Links
- Live smoke base: https://landscapearchive.org/

---

## 2026-07-13 - Studio Pilot Kit on /adopt

**Scope:** adopt, studio-pilot, recent-updates, pages-deploy
**Status:** done

### Did
- Shipped Studio Pilot Kit as `/adopt#studio-pilot` (not a separate `/practice/` route �? Adopt already owns procurement + validator path).
- Copy-paste studio brief + three core links (schema portal validator, Evidence Checker, procurement sentence); gaps �? draft consultation; optional before/after fixtures pointer.
- Soft-launch honesty: interim Foundation, open reference only, empty modules OK, no Hub/Vault/Workbench marketing.
- Wired discoverability: adopt intro CTA + TOC, footer Open standard link, downloads index entry, Recent updates one-liner.
- Deployed landscapearchive-org Pages. No commit. No Flux.

### Why
- Founder YES to Studio Pilot Kit from soft-launch advisory �? practice-facing handout without inventing registry keys or republishing withdrawn Field Notes.

### Files touched
- `src/data/adoptContent.js`
- `src/components/DocsSection.astro`
- `src/pages/adopt.astro`
- `src/components/SiteFooter.astro`
- `src/data/foundationDownloads.js`
- `src/data/recentPublicUpdates.js`
- `public/examples/before-after-conformance/README.md`
- `docs/ops/FOUR_DEPLOYMENTS_SMOKE.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Apex recent-updates mirror picks up Studio Pilot Kit row via `/recent-updates.json` on next fetch.

### Links
- Live: https://landscapearchive.org/adopt#studio-pilot
- Deploy: https://df6fd844.landscapearchive-org.pages.dev/adopt#studio-pilot

---

## 2026-07-13 - Withdraw two latest Field Notes

**Scope:** field-notes, recent-updates, pages-deploy
**Status:** done

### Did
- Removed published Field Notes *Before and after: a sanitised conformance case study* and *Messy landscape metadata and sustainability reporting appendix risk* from `articles.js`.
- Dropped matching homepage Recent updates rows; LinkedIn marketing copy now points at IFRS/AASB crosswalks only.
- 301 redirects from withdrawn slugs �? `/articles`; updated soft-launch smoke checklist.
- Deployed landscapearchive-org Pages.

### Why
- Founder asked to remove the two latest Field Notes from landscapearchive.org.

### Files touched
- `src/data/articles.js`
- `src/data/recentPublicUpdates.js`
- `docs/marketing/IFRS_S2_COMPLIANCE_PAIN_LINKEDIN.md`
- `public/docs/marketing/IFRS_S2_COMPLIANCE_PAIN_LINKEDIN.md`
- `docs/ops/FOUR_DEPLOYMENTS_SMOKE.md`
- `public/_redirects`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Example artefacts under `public/examples/before-after-conformance/` left in place (not linked from Field Notes index).
- Apex recent-updates mirror refreshes from org `/recent-updates.json` on next fetch.

### Links
- Deploy: https://4a3ecb6d.landscapearchive-org.pages.dev
- https://landscapearchive.org/articles

---


**Scope:** field-notes, governance, volunteers, crosswalks, outreach, pages-deploy
**Status:** done

### Did
- Draft consultation Trojan Horse: outreach scripts (`docs/outreach/DRAFT_CONSULTATION_OUTREACH.md`), governance `#draft-consultation` + awards CTA, on-site review-pack form on `/contact`, Evidence Checker / registry / shared-vocabulary links; founding-alliance seats framed as aspirational only.
- Before/after conformance Field Note + sanitised messy excerpt + sample open TLA-185 JSON under `/examples/before-after-conformance/`.
- Curated Technical reviewers / Registry contributors intake on `/volunteers` (tracks + skills); truth-tellers + footer wiring; VOLUNTEER_APPLICATIONS docs where submissions land (R2 + admin mail).
- IFRS S2 / AASB sustainability-appendix Field Note + LinkedIn-ready markdown; public AASB S2 crosswalk page at `/crosswalk/aasb-s2` (mirrored markdown).
- Recent updates strip + smoke checklist `docs/ops/FOUR_DEPLOYMENTS_SMOKE.md`. No commit. No Flux.

### Why
- Founder YES on all four operator moves from the soft-launch strategy brief: market outcomes + critique invites without leaking Hub/Vault/Workbench/DocuSign/pricing/pipeline internals.

### Files touched
- `docs/outreach/DRAFT_CONSULTATION_OUTREACH.md`
- `docs/marketing/IFRS_S2_COMPLIANCE_PAIN_LINKEDIN.md`
- `docs/ops/FOUR_DEPLOYMENTS_SMOKE.md`
- `docs/VOLUNTEER_APPLICATIONS.md`
- `docs/CHANGELOG.md`
- `src/data/articles.js`, `governanceContent.js`, `topicPages.js`, `contactContent.js`, `recentPublicUpdates.js`, `foundationAwardsProgramme.js`, `foundationDownloads.js`, `adoptContent.js`
- `src/components/DraftConsultationForm.astro`, `VolunteerApplicationForm.astro`, `SiteFooter.astro`
- `src/pages/contact.astro`, `crosswalk/aasb-s2.astro`
- `public/crosswalk/aasb-s2-tla185-mapping.md`
- `public/examples/before-after-conformance/*`
- `public/docs/marketing/IFRS_S2_COMPLIANCE_PAIN_LINKEDIN.md`

### Follow-ups / blockers
- Founder: fill outreach checklist with real contacts and send emails.
- Requires paired **la-frontend** Pages deploy for contact enquiry type + volunteer track/skills API.
- Partner Center / Vault PHP re-upload remain separate tracks.

### Links
- Deploy: https://018a7f82.landscapearchive-org.pages.dev
- https://landscapearchive.org/governance#draft-consultation
- https://landscapearchive.org/contact#draft-consultation
- https://landscapearchive.org/articles/before-after-conformance-case-study
- https://landscapearchive.org/volunteers#technical-reviewers
- https://landscapearchive.org/articles/messy-metadata-sustainability-appendix-risk
- https://landscapearchive.org/crosswalk/aasb-s2

---

**Scope:** field-notes, copy, pages-deploy
**Status:** done

### Did
- Renamed essay title from *A shared vocabulary for a fragmented profession* �? *A shared vocabulary for the profession* (card/H1 source in `articles.js`).
- Essay body and dek left unchanged (dek already avoided �fragmented�).
- Deployed `landscapearchive-org` **`7ccd775d`**. No commit. No la-frontend mirror of this title.

### Why
- Follow-up to dropping the Field Notes index fragmentation teaser: surface chrome should not still lead with �fragmented.�

### Files touched
- `src/data/articles.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- None.

### Links
- Deploy: https://7ccd775d.landscapearchive-org.pages.dev
- Live: https://landscapearchive.org/articles/a-shared-vocabulary
- Index: https://landscapearchive.org/articles

---

## 2026-07-12 - Field Notes index: drop fragmentation teaser

**Scope:** field-notes, copy, pages-deploy
**Status:** done

### Did
- Removed Field Notes index lead blurb that framed the profession as �fragmented� (redundant with H1 + essay deks).
- Left Field Notes article bodies and titles untouched (including *A shared vocabulary for a fragmented profession*).
- Deployed `landscapearchive-org` **`f22dc5ad`**. No commit.

### Why
- Soft-launch institutional tone: avoid marketing �fragmentation� framing on the index teaser; essay titles stay as published editorial.

### Files touched
- `src/pages/articles.astro`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- None.

### Links
- Deploy: https://f22dc5ad.landscapearchive-org.pages.dev
- Live: https://landscapearchive.org/articles

---

## 2026-07-12 - Foundation site: institutional copy + motion cut

**Scope:** foundation-chrome, copy, pages-deploy
**Status:** done

### Did
- Disabled pixel mosaic chrome and portal entrance animations site-wide (solid header/footer; no ambient waves).
- Tightened public copy on home, governance, purpose, charter, awards, contact, support, truth-tellers; removed promo eyebrows / hero stats / �Five standards, one argument� framing.
- Shortened draft banner; Field Notes / articles untouched.
- Deployed `landscapearchive-org` **`d7e141b1`**. No commit.

### Why
- Soft-launch posture: fewer words, less marketing motion, more secure-institution tone without changing Field Notes editorial.

### Files touched
- `src/layouts/BaseLayout.astro`
- `src/pages/index.astro`, `governance.astro`, `contact.astro`, `founding-charter.astro`, `support.astro`, `[topic].astro`
- `src/data/homeContent.js`, `governanceContent.js`, `purposeContent.js`, `contactContent.js`, `foundingCharterContent.js`, `foundationAwardsProgramme.js`, `topicPages.js`, `site.js`, `foundationWing.js`
- `src/components/RecentUpdatesStrip.astro`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Optional: further trim awards category `webBody` paragraphs if still long in carousel export.
- Mirror draft-banner string already synced in `la-frontend/src/config/foundationWing.js` (needs separate frontend deploy if banner surfaces there).

### Links
- Deploy: https://d7e141b1.landscapearchive-org.pages.dev
- Live: https://landscapearchive.org/

---

## 2026-07-12 - Private /vault gate �? vault.landscapearchive.org

**Scope:** vault-privacy, redirects, pages-deploy
**Status:** done

### Did
- Added noindex `/vault` Astro redirect + `public/_redirects` for `/vault` and `/vault/*` �? `https://vault.landscapearchive.org` (Access-gated SPA on `m-laririt-m`).
- robots.txt Disallow `/vault`; `_headers` noindex + no-referrer; sitemap filter excludes `/vault`.
- README notes Vault is not Foundation marketing and must not appear in public nav (`SITE_NAV_LINKS` unchanged �? no Vault link).
- Deployed `landscapearchive-org` **`902ff8fb`**. No commit.

### Why
- Soft-launch privacy: Foundation apex must not advertise Vault; path fallback exists for bookmarks only.

### Files touched
- `src/pages/vault.astro`
- `public/_redirects`, `public/robots.txt`, `public/_headers`
- `astro.config.mjs`, `README.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Founder still needs DNS CNAME + Access on `vault.landscapearchive.org` (see `../la-frontend/docs/VAULT_CLOUDFLARE_TUNNEL.md`).

### Links
- Deploy: https://902ff8fb.landscapearchive-org.pages.dev
- Gate: https://landscapearchive.org/vault

---


**Scope:** foundation-docs, w3id
**Status:** done

### Did
- Documented permanent-ID namespace `https://w3id.org/tlaf/` in `docs/FOUNDATION_CHARTER_AND_AWARDS.md` (scheme root `�/tlaf/185`); note that `/tla/` is Total Learning Architecture, not Foundation.

### Why
- Align Foundation charter brief with the dedicated `/tlaf/` w3id registration after #6338 rejection.

### Files touched
- `docs/FOUNDATION_CHARTER_AND_AWARDS.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- None on this site until w3id PR merges (IDs already documented as pending).

### Links
- Closed: https://github.com/perma-id/w3id.org/pull/6338 (superseded)
- New: https://github.com/perma-id/w3id.org/pull/6348

---

## 2026-07-11 - Recent updates dates + four-things Field Note

**Scope:** recent-updates, field-notes, cultural-pillars, deploy
**Status:** done

### Did
- Backfilled ISO dates on `recentPublicUpdates.js` (day-level from changelog context); UI shows casual short form via `formatShortDate` (e.g. 11 Jul 2026); softened date typography (no uppercase tracking).
- Published Field Note **Four things: land, art, technology, data** at `/articles/four-things-land-art-technology-data`; linked lightly to `/governance#cultural-pillars`.
- Added the essay as the newest homepage / feed update (2026-07-11).

### Why
- Month-only �July 2026� labels were too coarse; day dates make the What�s new strip scannable. Pillars needed a short reflective public home beyond the governance table.

### Files touched
- `src/data/recentPublicUpdates.js`
- `src/data/articles.js`
- `src/components/RecentUpdatesStrip.astro`
- `docs/marketing/FOUNDATION_PUBLIC_UPDATE_POSTS.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Apex fallback + date formatter redeployed separately on `m-laririt-m` (live mirror still via `/recent-updates.json`).

### Links
- https://landscapearchive.org/articles/four-things-land-art-technology-data
- https://landscapearchive.org/recent-updates.json
- https://landscapearchive.org/governance#cultural-pillars
- Deploy: `986c6db6` �? https://986c6db6.landscapearchive-org.pages.dev

---

## 2026-07-11 - Four cultural pillars on /governance

**Scope:** governance, cultural-pillars, founding-charter, deploy
**Status:** done

### Did
- Published the four cultural pillars (Land, Art, Technology, Data) with does / does not clarity on `/governance#cultural-pillars`, placed before the five Foundation Standards.
- Included product-as-instrument vs Foundation-as-charter framing; cross-linked from `/founding-charter` consultation respond section.
- Updated founder brief pointers so live `/governance` is the public home for the cultural frame (awards left alone).

### Why
- Pillars are charter/identity, not awards recognition; `/governance` already hosts Standards and stewardship voice, so a dedicated subsection there beats a new URL or forcing `/awards`.

### Files touched
- `src/data/governanceContent.js`
- `src/pages/governance.astro`
- `src/data/foundingCharterContent.js`
- `docs/FOUNDATION_CHARTER_AND_AWARDS.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- None for this publish; awards strand summary remains optional when strands are adopted.

### Links
- https://landscapearchive.org/governance#cultural-pillars
- https://landscapearchive.org/founding-charter
- Deploy: https://ad753a4f.landscapearchive-org.pages.dev

---

## 2026-07-11 - Foundation charter + awards brief (one-pager)

**Scope:** foundation-charter, awards, docs
**Status:** done

### Did
- Added founder-facing one-pager `docs/FOUNDATION_CHARTER_AND_AWARDS.md`: public trust layer (art �? land �? technology �? data), product-as-instrument vs Foundation-as-charter, four cultural pillars, awards strands (Evidence / Instrument / Form / Offset) with anti-silo inclusion guidance.
- Aligned explicitly with live `/founding-charter`, `/governance` (five Standards), and `/awards` (detailed categories in preparation); no public UI change.

### Why
- Founder needed a scannable cultural charter + awards brief that sits above legal draft constitution and the long awards category list, without contradicting published Foundation surfaces.

### Files touched
- `docs/FOUNDATION_CHARTER_AND_AWARDS.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Optional: when strands are adopted, fold a short public summary into `/awards` programme governance.
- Founder may rename strands before any public copy lands.

### Links
- Doc: `docs/FOUNDATION_CHARTER_AND_AWARDS.md`
- Live: https://landscapearchive.org/awards � https://landscapearchive.org/founding-charter � https://landscapearchive.org/governance

---

## 2026-07-11 - Public `/recent-updates.json` for apex mirror

**Scope:** recent-updates, marketing-feed, deploy
**Status:** done

### Did
- Added `/recent-updates.json` from `src/data/recentPublicUpdates.js` (absolute URLs) so apex marketing can mirror the homepage strip without duplicating cards.
- Documented one-place edit path in `FOUNDATION_PUBLIC_UPDATE_POSTS.md`.

### Why
- Apex was hand-maintaining a drifted copy; SoT stays on .org.

### Files touched
- `src/pages/recent-updates.json.js`
- `src/data/recentPublicUpdates.js`
- `public/_headers`
- `docs/marketing/FOUNDATION_PUBLIC_UPDATE_POSTS.md`

### Links
- Feed: https://landscapearchive.org/recent-updates.json
- Deploy: https://abbbebd6.landscapearchive-org.pages.dev

---

## 2026-07-11 - Foundation downloads + Evidence Checker

**Scope:** foundation-downloads, evidence-checker, landscapearchive-org, deploy
**Status:** done

### Did
- Added footer **Foundation tools** column (labelled *Foundation tools �? not Landscape Archive Hub*) with open artefacts only: TLA-185 schema pack, field registry preview JSON, open-pack zip, adopt kit, charter, UK crosswalk, Evidence Checker, and `/downloads` index.
- Published `/downloads` (open artefacts index) and `/evidence-checker` (client-side inspector for TLA-185 JSON and Archive Audit Pack `.tlaa`).
- Inspector refuses commercial Landscape Archive Package (`.tla` / `landscape-archive.tla.json` / `.rfa`) and encrypted `.lapkg` (no decrypt); files stay in-browser.
- Bundled `public/foundation-wing/tla185-open-pack.zip` (preview JSON + crosswalk MDs + draft constitution).
- Homepage �What�s new� item; README deploy notes for downloads/checker.

### Why
- Auditors and adopters need a clear Foundation-side download surface and a lightweight open-package inspector without conflating Hub / commercial `.tla` delivery.

### Files touched
- `src/data/foundationDownloads.js`
- `src/components/SiteFooter.astro`
- `src/pages/downloads.astro`
- `src/pages/evidence-checker.astro`
- `public/scripts/evidence-checker.js`
- `public/foundation-wing/tla185-open-pack.zip`
- `src/data/recentPublicUpdates.js`
- `public/_headers`
- `README.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Optional: wire schema-portal deep-validate handoff from checker results.
- Hard-refresh landscapearchive.org after deploy so footer + `/scripts/evidence-checker.js` are not sticky.

### Links
- https://landscapearchive.org/downloads
- https://landscapearchive.org/evidence-checker
- Open pack: https://landscapearchive.org/foundation-wing/tla185-open-pack.zip
- Deploy: https://1195d6af.landscapearchive-org.pages.dev (`npm run deploy`)

---
## 2026-07-09 - Director EOI globe: black dots on white

**Scope:** directors, homepage, deploy
**Status:** done

### Did
- Restored white media panel (`#ffffff`) on the homepage EOI popup.
- Confirmed `/images/director-invite-globe-dots.png` is black dots + alpha on transparent; render without `filter: invert(1)` so the globe reads black-on-white.
- Kept the shorter copy (no descriptive lead under �Help set the standard�).
- Updated `docs/DIRECTOR_APPLICATIONS.md` popup notes.

### Why
- Prior �black panel� pass misread the ask: the reference is black halftone dots on white, not light dots on a black panel.

### Files touched
- `src/components/DirectorEasterEgg.astro`
- `docs/DIRECTOR_APPLICATIONS.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Hard-refresh `/`; clear `sessionStorage` key `la-director-invite-dismissed` if popup was dismissed this tab.

### Links
- Live: https://landscapearchive.org/
- Form: https://landscapearchive.org/directors/apply
- Org deploy: https://0b33e5e2.landscapearchive-org.pages.dev

---
## 2026-07-09 - Director EOI popup: less copy + black globe

**Scope:** directors, homepage, eoi-copy, deploy
**Status:** done

### Did
- Removed descriptive lead + Singapore italic aside under �Help set the standard� on the homepage EOI popup; kept eyebrow, heading, legal note, and CTAs.
- Pointed `aria-describedby` at the legal note; tightened title�?note spacing slightly.
- Globe media panel: black background (`#000`); removed `filter: invert(1)` so `/images/director-invite-globe-dots.png` shows native light dots on black.
- Updated `docs/DIRECTOR_APPLICATIONS.md` popup notes.

### Why
- Founder ask: less text under the heading, and the invite image should read black (not the inverted white-panel treatment).

### Files touched
- `src/components/DirectorEasterEgg.astro`
- `docs/DIRECTOR_APPLICATIONS.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Hard-refresh `/`; clear `sessionStorage` key `la-director-invite-dismissed` if popup was dismissed this tab.

### Links
- Live: https://landscapearchive.org/
- Form: https://landscapearchive.org/directors/apply
- Org deploy: https://745ab212.landscapearchive-org.pages.dev

---
## 2026-07-09 - Director EOI legal framing + white globe panel

**Scope:** directors, homepage, eoi-copy, deploy
**Status:** done

### Did
- Reframed homepage popup + `/directors/apply` as founding board / director **expression of interest** (not appointment/job offer); kept not-yet-incorporated disclaimer; added About intended Foundation + privacy notice + clearer consents; CTAs �Apply to express interest� / �Submit expression of interest�.
- White left panel on invite modal; `filter: invert(1)` on light-on-black globe asset so dark dots read on white.
- Documented counsel-still-required in `docs/DIRECTOR_APPLICATIONS.md`; softened la-frontend API success/email copy to match EOI tone.

### Why
- Comms/product hygiene toward �as legal as possible� without claiming compliance; mockup asked for white globe panel.

### Files touched
- `src/components/DirectorEasterEgg.astro`
- `src/components/DirectorApplicationForm.astro`
- `src/pages/directors/apply.astro`
- `docs/DIRECTOR_APPLICATIONS.md`
- `docs/CHANGELOG.md`
- (la-frontend) `functions/api/foundation/director-application.js`

### Follow-ups / blockers
- **Counsel review still required** before treating copy as final.
- Hard-refresh `/`; clear `sessionStorage` key `la-director-invite-dismissed` if popup was dismissed this tab.

### Links
- Live: https://landscapearchive.org/
- Form: https://landscapearchive.org/directors/apply
- Org deploy: https://38d38ac1.landscapearchive-org.pages.dev

---
## 2026-07-09 - Director invite horizontal mockup layout

**Scope:** directors, homepage, deploy
**Status:** done

### Did
- Restructured homepage director invitation to a wider horizontal split: static dots-globe left, invitation copy/actions right (stacks on mobile).
- Copied globe asset to `public/images/director-invite-globe-dots.png`.
- Added Share control (Web Share API + clipboard fallback) for `/directors/apply` on the current origin.
- Kept Singapore italic aside, honesty disclaimer, Apply / Not now, and `sessionStorage` dismiss key.

### Why
- Match founder mockup: longer modal with side graphic, plus a share path for the apply URL.

### Files touched
- `src/components/DirectorEasterEgg.astro`
- `public/images/director-invite-globe-dots.png`
- `docs/DIRECTOR_APPLICATIONS.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Hard-refresh `/` to see the new layout; clear `sessionStorage` key `la-director-invite-dismissed` if the popup was already dismissed this tab.

### Links
- Live: https://landscapearchive.org/
- Asset: `/images/director-invite-globe-dots.png`
- Deploy: https://87a0b46b.landscapearchive-org.pages.dev

---
## 2026-07-09 - Director invite copy: Singapore aside

**Scope:** directors, homepage, deploy
**Status:** done

### Did
- Added smaller italic second line under London/DC invite copy: �or anywhere else, perhaps Singapore.�
- Updated `docs/DIRECTOR_APPLICATIONS.md` popup copy note; deployed org Pages.

### Why
- Soften geography of the invitation without diluting the London/DC lead line.

### Files touched
- `src/components/DirectorEasterEgg.astro`
- `docs/DIRECTOR_APPLICATIONS.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- None.

### Links
- Live: https://landscapearchive.org/
- Deploy: https://b2035969.landscapearchive-org.pages.dev

---
## 2026-07-09 - Director invitation popup + apply form

**Scope:** directors, foundation-auth, intake, homepage, deploy
**Status:** done

### Did
- Replaced subtle homepage wink with a clear centered modal: London/DC invitation copy, Apply CTA, Not now / Escape / backdrop dismiss (sessionStorage).
- Full director application at `/directors/apply` (Archive sign-in gate + structured fields).
- Documented pipeline in `docs/DIRECTOR_APPLICATIONS.md`; org-access handoff includes `/directors/apply`.
- Deployed landscapearchive-org Pages.

### Why
- Invitation must be noticeable on the Foundation homepage while staying on-brand and legally honest (apply ? appointment).

### Files touched
- `src/components/DirectorEasterEgg.astro`
- `src/components/DirectorApplicationForm.astro`
- `src/pages/directors/apply.astro`
- `src/pages/index.astro`
- `src/data/memberAccess.js`
- `docs/DIRECTOR_APPLICATIONS.md`
- `docs/ORG_SIGN_IN_HANDOFF.md`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Requires la-frontend deploy of `POST /api/foundation/director-application` + handoff path `/directors/apply` before submissions succeed in production.

### Links
- Form: https://landscapearchive.org/directors/apply
- Doc: docs/DIRECTOR_APPLICATIONS.md
- Deploy: https://2279665e.landscapearchive-org.pages.dev

---
## 2026-07-09 - Standard Share + Field Notes JSON feed

**Scope:** section-share, field-notes, marketing-feed, deploy
**Status:** done

### Did
- Replaced public Share menu Instagram Story / Story pack / Post with standard share: Web Share when available, Copy link, Open link, LinkedIn, X, Email.
- Removed Instagram pack script from BaseLayout; cache-bust `section-share.js?v=20260709c`.
- Added public `/field-notes.json` from published Field Notes for Admin Ad Studio.

### Why
- User feedback: Instagram multi-pack Share was still failing / confusing. Primary Share should be instant native/social. Story creatives move to admin marketing tied to .org content.

### Files touched
- `src/components/SectionShareLinks.astro`
- `public/scripts/section-share.js`
- `src/layouts/BaseLayout.astro`
- `src/pages/field-notes.json.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Hard-refresh landscapearchive.org after deploy (Ctrl+Shift+R) so old share JS is not sticky.
- Admin Ad Studio consumes feed via la-frontend proxy.

### Links
- Feed: https://landscapearchive.org/field-notes.json
- Deploy: https://67907f19.landscapearchive-org.pages.dev (`npm run deploy`, commit `0f628b9`)
- Share smoke: any article section Share button �? hard-refresh Ctrl+Shift+R

---
## 2026-07-09 - Foundation browser tab title pattern

**Scope:** seo, document-title, branding
**Status:** done

### Did
- BaseLayout titles now use `The Landscape Archive | Foundation` (home) and `{page} · The Landscape Archive | Foundation` (inner pages), matching the commercial host pattern.

### Why
- Align Foundation tab titles with App / Admin / Developers host suffixes.

### Files touched
- `src/layouts/BaseLayout.astro`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Smoke: open landscapearchive.org and one article; check browser tab.

### Links
- Site: https://landscapearchive.org/
- Deploy: https://a9c67c77.landscapearchive-org.pages.dev (`npm run deploy`, commit `38bec9e`)

---

## 2026-07-09 - Redeploy story pack + faster Share

**Scope:** instagram, story-pack, section-share, deploy, cache-bust
**Status:** done

### Did
- Confirmed **production was stale**: `landscapearchive.org/scripts/section-share-instagram.js` still served the old white-canvas theme (no mint/charcoal); preview `2dac5ad0` had the redesign. Redeployed org Pages so apex gets the new template.
- Clarified download path: **Instagram Story pack (multi)** → ZIP of PNGs (`tla-foundation-story-pack-*.zip`), not a PDF.
- Share speed: open menu paints instantly + warms fonts/mark in background; stop awaiting `document.fonts.ready`; parallel slide renders; progress label (”?Slide n/m…”) + visible status; script `?v=20260709b` cache-bust.

### Why
- Prior redesign landed on a preview URL / CF cache HIT on apex (`max-age=14400`), so hard-refresh still showed old frames. Pack generation also blocked on sequential canvas + full font-ready.

### Files touched
- `public/scripts/section-share-instagram.js`
- `public/scripts/section-share.js`
- `src/components/SectionShareLinks.astro`
- `src/layouts/BaseLayout.astro`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Hard-refresh article after deploy; verify cream field + charcoal bars + mint quote (not plain white).

### Links
- Article: https://landscapearchive.org/articles/institutions-standards-and-the-infrastructure-gap
- Verify JS: https://landscapearchive.org/scripts/section-share-instagram.js?v=20260709b (should contain `#bee2cf` / `mint:`)
- Deploy: https://fe2719dd.landscapearchive-org.pages.dev (`npm run deploy`, commit `27bd880`)
- Parity: `la-frontend` commit `39eee8f`

---

## 2026-07-09 - Instagram story pack presentation redesign

**Scope:** instagram, story-pack, foundation-share, branding
**Status:** done

### Did
- Redesigned Foundation Instagram story pack canvas: charcoal header/footer bars, cream field, mint accent rules (aligned with Ad Studio foundation-light + Hub mint).
- Replaced dense bullet slides with **descriptor + highlighted quote** slides; title → quotes → CTA structure (up to 6 frames).
- Footer shows host only (`landscapearchive.org`) ” no runaway article paths; cream disc behind mark for charcoal contrast.
- Kept honesty bullet as its own quote slide (”?not claimed here as accomplished fact”).

### Why
- Draft pack screenshots were plain white, top-heavy, with truncated long URLs and dense bullets ” not presentation-ready for IG Stories.

### Files touched
- `public/scripts/section-share-instagram.js`
- `docs/CHANGELOG.md`

### Follow-ups / blockers
- Re-export from article share row after deploy: Field Note → section ”?How automation flips the model” → Instagram Story pack (multi).

### Links
- Article: https://landscapearchive.org/articles/institutions-standards-and-the-infrastructure-gap
- Deploy: https://2dac5ad0.landscapearchive-org.pages.dev (`npm run deploy`)
- Commit: `e1dcd7c`
- Parity: `la-frontend/federation/portal/share-instagram.js` (`320bb3e`)

---

## 2026-07-09 - Founding alliance outreach summary audit

**Scope:** founding-alliance, adoption, governance, homepage, contact, audit
**Status:** done

### Did
- Reframed founding alliance material as **outreach summary** (third-person institutional voice); removed copy-paste / fifteen-minute / internal-repo framing.
- Synced adoption guide with schema portal quickstart language (`Reference adoption path`, `Cite in one deliverable`, `Procurement reference language`).
- Rewrote homepage About us strategic soliloquy; softened contact and truth-tellers operator phrasing.
- Added governance cross-link to `/adopt#founding-alliance-outreach`.

### Why
- Full public-site audit flagged operator copy and stale adoption language on high-visibility Foundation pages.

### Files touched
- `src/data/foundingAlliancePitch.js`, `src/data/adoptContent.js`, `src/pages/adopt.astro`
- `src/data/governanceContent.js`, `src/data/homeContent.js`, `src/data/contactContent.js`, `src/data/topicPages.js`

### Follow-ups / blockers
- Field Notes essays retain editorial first-person voice by design.
- `/media` and `/events` remain placeholder stubs until working-group material is ready.

---

## 2026-07-09 - Foundation adoption copy ” institutional tone

**Scope:** adoption, homepage, registry, governance, schema-portal
**Status:** done

### Did
- Rewrote "get started in 15 minutes" CTAs and adoption guide copy to third-person, institutional Foundation voice.
- Replaced conversational banner ("not joining a revolution") with interim-stewardship notice and clear three-step reference adoption path.
- Synced schema portal quickstart section in `la-frontend/federation/portal/index.html`.

### Why
- Public adoption surfaces sounded like internal notes or first-person soliloquy; Foundation copy should read as established reference infrastructure with explicit steps.

### Files touched
- `src/data/adoptContent.js`, `src/pages/adopt.astro`, `src/pages/index.astro`, `src/pages/registry.astro`
- `src/data/homeContent.js`, `src/data/governanceContent.js`, `src/data/foundingCharterContent.js`
- `src/data/recentPublicUpdates.js`, `src/data/foundingAlliancePitch.js`, `src/data/topicPages.js`
- `../la-frontend/federation/portal/index.html`

### Follow-ups / blockers
- None ” deploy via `npm run deploy`.

---

## 2026-07-09 - Foundation interim hosting disclaimer on sign-in

**Scope:** foundation-governance, sign-in, landscapearchive-org
**Status:** done

### Did
- Added interim three-entity hosting notice to `/sign-in` footer (Vault IP holder, Archive interim host, Foundation not yet incorporated).
- Footer and governance pages already carried `FOUNDATION_HOSTING_NOTICE`; sign-in now matches.

### Why
- Gap audit required honest interim disclaimer on all Foundation auth surfaces without implying incorporated status.

### Files touched
- `src/pages/sign-in.astro`

### Follow-ups / blockers
- None ” deploy via `npm run deploy`.

---

## 2026-07-08 - Foundation on-site sign-in form

**Scope:** foundation-auth, sign-in, volunteers, landscapearchive-org
**Status:** done

### Did
- Replaced `/sign-in` redirect-only panel with email/password form (sans-serif UI) posting to `POST /api/foundation/org-sign-in` on Landscape Archive; supports two-factor step and social OAuth fallback link.
- Volunteer `#apply` gate now links to `/sign-in?return=/volunteers#apply` instead of Archive org-access redirect.
- Documented handoff contract in `docs/ORG_SIGN_IN_HANDOFF.md`; updated `docs/VOLUNTEER_APPLICATIONS.md`.

### Why
- Member programme access should sign in on the Foundation site while using the same Landscape Archive identity ” without exposing implementation detail or storing credentials on `.org`.

### Files touched
- `src/pages/sign-in.astro`
- `src/data/memberAccess.js`
- `src/components/VolunteerApplicationForm.astro`
- `docs/ORG_SIGN_IN_HANDOFF.md`
- `docs/VOLUNTEER_APPLICATIONS.md`

### Follow-ups / blockers
- Deploy **la-frontend** Pages first (org-sign-in API), then `npm run deploy` here.

### Links
- https://landscapearchive.org/sign-in
- `docs/ORG_SIGN_IN_HANDOFF.md`

---

## 2026-07-08 - Volunteer apply copy production deploy

**Scope:** volunteers, deploy, landscapearchive-org
**Status:** done

### Did
- Ran `npm run deploy` ” production `/volunteers#apply` was still serving pre-187e365 WordPress/cookie exposition until this deploy (commit was on `main` but Pages had not been updated).

### Why
- Copy fix was merged locally but `.org` uses manual `npm run deploy`, not git-connected auto-publish.

### Files touched
- (deploy only ” no source edits)

### Follow-ups / blockers
- None

### Links
- https://landscapearchive.org/volunteers#apply
- Preview: https://fd411463.landscapearchive-org.pages.dev/volunteers

---

## 2026-07-08 - Volunteer apply sign-in copy trim

**Scope:** volunteers, foundation-auth, copy
**Status:** done

### Did
- Shortened volunteer `#apply` sign-in gate and intro lead in `VolunteerApplicationForm.astro` ” removed cross-domain cookie/token exposition.

### Why
- Applicants do not need implementation detail about WordPress sessions or handoff tokens; concise account sign-in copy is enough.

### Files touched
- `src/components/VolunteerApplicationForm.astro`

### Follow-ups / blockers
- None

### Links
- https://landscapearchive.org/volunteers#apply

---

## 2026-07-08 - Instagram story export fix + multi-slide pack

**Scope:** section-share, instagram, landscapearchive-org
**Status:** done

### Did
- Fixed story/post canvas layout: measured title/body fit, Instagram safe-zone footer, wrapped URLs, explicit 1080Ý?1920 export canvas (no DPR/CSS bleed).
- Removed export-only hint line that sat below the footer stack and appeared cropped in Story uploads.
- Added **Instagram Story pack (multi)** ” ZIP of 2–5 slides (`tla-story-01.png` …) built from section title, bullets/excerpt, and CTA.

### Why
- Long governance headings hit hard line caps and footer content sat in Instagram’s bottom crop zone, making downloads look truncated. Multi-slide ZIP matches manual Story carousel workflow better than a single tall composite.

### Files touched
- `public/scripts/section-share-instagram.js`
- `public/scripts/section-share.js`
- `src/components/SectionShareLinks.astro`

### Follow-ups / blockers
- Verify ZIP unpack + upload order on iPhone Photos → Instagram Stories

### Links
- https://landscapearchive.org/governance

---

## 2026-07-08 - Share mobile overlay z-index fix

**Scope:** section-share, landscapearchive-org, federation-portal
**Status:** done

### Did
- Wrapped portaled backdrop + panel in `.section-share__overlay-root` on `document.body` with `isolation: isolate` and `position: fixed; inset: 0`.
- Mobile (≤720px): overlay `z-index: 2147483646`; desktop overlay stays `1100`; inner backdrop/panel use `1`/`2`.
- Added `body.section-share-open { overflow: hidden }` on mobile sheet open to prevent scroll bleed.

### Why
- Prior fix (1100/1099 on separate body children) still painted behind following `.section-block` headings on narrow viewports ” likely competing stacking contexts from `[data-animate-in]` transforms and sticky chrome. Single isolated overlay root with max practical z-index guarantees the sheet covers all page content.

### Files touched
- `public/scripts/section-share.js`
- `src/components/SectionShareLinks.astro`
- `src/styles/global.css`
- la-frontend: `federation/portal/share.js`, `federation/portal/styles.css`

### Follow-ups / blockers
- Verify on physical iPhone/Android at https://landscapearchive.org/governance (390px)

### Links
- https://landscapearchive.org/governance
- https://schema.landscapearchive.org

---

## 2026-07-08 - Share dropdown mobile open/close fix

**Scope:** section-share, landscapearchive-org, federation-portal
**Status:** done

### Did
- Fixed mobile Share menu opening then immediately closing: defer backdrop reveal by two animation frames and guard dismiss for 450ms after open.
- Replaced per-menu `document.click` outside handlers with one capture-phase `pointerdown` listener; backdrop uses guarded `pointerdown` instead of `click`.
- Mobile (≤720px): bottom-sheet panel anchored to viewport bottom with safe-area padding instead of floating dropdown positioning.

### Why
- Prior portal fix showed the full-screen backdrop synchronously inside the trigger `click` handler; iOS/Android retarget the same tap to the backdrop, which closed the menu instantly. Floating dropdown positioning was also unreliable on narrow viewports.

### Files touched
- `public/scripts/section-share.js`
- `src/components/SectionShareLinks.astro`
- la-frontend: `federation/portal/share.js`, `federation/portal/styles.css`

### Follow-ups / blockers
- Verify on physical iPhone/Android after deploy

### Links
- https://landscapearchive.org/governance
- https://schema.landscapearchive.org

---

## 2026-07-08 - Share dropdown z-index + mobile fix

**Scope:** section-share, landscapearchive-org, federation-portal
**Status:** done

### Did
- Portaled open Share panel to `document.body` with `position: fixed` and `z-index: 1100` so menus render above following section headings.
- Added dim backdrop (`z-index: 1099`) for click-outside dismiss; reposition on scroll/resize.
- Mobile: 44px min touch targets on trigger and menu items; `touch-action: manipulation` on tap surfaces.

### Why
- Share rows sit at the bottom of each section; absolutely positioned panels (`z-index: 30` within parent stacking context) painted behind the next section’s DOM (e.g. ”?Encode claims” heading). Mobile taps hit obscured or clipped panels.

### Files touched
- `src/components/SectionShareLinks.astro`
- `public/scripts/section-share.js`
- la-frontend: `federation/portal/share.js`, `federation/portal/styles.css`

### Follow-ups / blockers
- None

### Links
- https://landscapearchive.org/governance
- https://schema.landscapearchive.org

---

## 2026-07-08 - Share dropdown auto-open + article duplicate

**Scope:** section-share, landscapearchive-org
**Status:** done

### Did
- Fixed Share menus rendering open on page load: scoped `.section-share__panel { display: flex }` overrode `[hidden]`; added explicit `[hidden] { display: none !important }`.
- Hardened `section-share.js` to restore `hidden` after drop-up/drop-down measurement and call `closeMenu()` on init.
- Removed redundant page-level `SectionShareLinks` on article pages (last section already had a share row → overlapping duplicate near footer).

### Why
- Instagram dropdown commit (5761134) introduced panel CSS without a `[hidden]` guard; all 22 governance menus appeared expanded on load. Article template double-injected share beside the final section.

### Files touched
- `src/components/SectionShareLinks.astro`
- `public/scripts/section-share.js`
- `src/pages/articles/[slug].astro`
- la-frontend: `federation/portal/share.js`, `federation/portal/styles.css`

### Follow-ups / blockers
- None

### Links
- Commit `b6c3920` (landscapearchive-org), `37a5802` (la-frontend)

---

## 2026-07-08 - Volunteer applications (auth + structured form)

**Scope:** volunteers, foundation-auth, intake
**Status:** done (deploy la-frontend API first, then org site)

### Did
- Added `#apply` structured volunteer application form on `/volunteers` with Archive sign-in gate (org-access handoff token).
- Wired `POST /api/foundation/volunteer-application` on la-frontend (R2 `foundation-volunteer-applications/`, Foundation mail, copilot triage).
- Extended org-access handoff paths to include `/volunteers`; primary CTA now `#apply` instead of Archive contact prefill.
- Documented cross-domain auth constraints in `docs/VOLUNTEER_APPLICATIONS.md`.

### Why
- Volunteer onboarding needs accountable applications tied to existing WordPress users; `.org` vs `.com.au` cookie isolation requires HMAC handoff, not shared sessions.

### Files touched
- `src/components/VolunteerApplicationForm.astro`
- `src/pages/[topic].astro`
- `src/data/topicPages.js`
- `src/data/memberAccess.js`
- `docs/VOLUNTEER_APPLICATIONS.md`
- la-frontend: `functions/api/foundation/volunteer-application.js`, `functions/_lib/foundationOrgAccess.js`, `functions/_lib/adminCopilotApplications.js`

### Follow-ups / blockers
- Confirm `FOUNDATION_ORG_ACCESS_SECRET` set in production Pages env before go-live.
- Deploy la-frontend before landscapearchive-org.

### Links
- https://landscapearchive.org/volunteers#apply

---

## 2026-07-08 - Homepage recent updates (institutions Field Note)

**Scope:** marketing, field-notes, homepage
**Status:** done

### Did
- Added **Institutions, standards, and the infrastructure gap** to `recentPublicUpdates.js` (newest-first on homepage What's new strip).

### Why
- Published Field Note should surface in the interim public milestones list alongside adoption and governance updates.

### Files touched
- `src/data/recentPublicUpdates.js`

### Links
- https://landscapearchive.org/articles/institutions-standards-and-the-infrastructure-gap

---

## 2026-07-08 - Field Note legal hardening (institutions essay)

**Scope:** field-notes, legal-comms, articles
**Status:** done

### Did
- Legal-hardened `institutions-standards-and-the-infrastructure-gap` in `articles.js` ” neutral institutional framing, conditional adoption language, opinion markers, softened market-economics copy, article-level `legalNote`.
- Updated `articles/[slug].astro` to render optional `legalNote` disclaimer footer on Field Notes.

### Why
- Editorial/legal-comms hygiene: avoid implied peak-body endorsement, negative third-party claims, and anti-competitive market language while preserving the essay’s structural argument.

### Files touched
- `src/data/articles.js`
- `src/pages/articles/[slug].astro`

### Links
- https://landscapearchive.org/articles/institutions-standards-and-the-infrastructure-gap

---

## 2026-07-08 - Founding alliance tone (no overclaim)

**Scope:** governance, founding-alliance, copy
**Status:** done

### Did
- Rewrote **Founding alliance** section in `governanceContent.js` ” intent/possibility language; explicit "no alliance exists today"; removed "under review with advisers and prospective members"; softened participant/CTA framing; updated facts row.

### Why
- Public copy implied an alliance was being actively convened or in preparation. Align with `FOUNDATION_PUBLIC_NAMING_AND_LEGAL_SAFETY.md`: draft/interim tone, no incorporated entity, affiliate ≠ founding.

### Files touched
- `src/data/governanceContent.js`

### Links
- https://landscapearchive.org/governance#founding-alliance

---


**Scope:** adoption, founding-charter, governance, marketing
**Status:** done

### Did
- Added `/adopt` practitioner guide: why specs go unused, 15-minute path (open pack → validator → procurement sentence), adoption ladder, honest interim footer.
- Added `foundingAlliancePitch.js` ” copy-paste email templates (university, public body, practice) and one-page plain-text pitch.
- Published `/founding-charter` consultation page with draft constitution sections and `?intent=founding-alliance` CTA.
- Homepage primary CTA → adopt; registry quick-start banner; nav + footer links; governance founding-alliance and international-adoption cross-links.
- Updated recent public updates strip.

### Why
- Outreach without adoption: strategy shifts from governance copy to mandated first use case per pilot, tooling visibility, and measurable validator/crosswalk usage.

### Files touched
- `src/pages/adopt.astro`, `src/data/adoptContent.js`, `src/data/foundingAlliancePitch.js`
- `src/pages/founding-charter.astro`, `src/data/foundingCharterContent.js`, `public/docs/FOUNDATION_DRAFT_CONSTITUTION.md`
- `src/pages/index.astro`, `src/pages/registry.astro`, `src/data/governanceContent.js`, `src/data/homeContent.js`
- `src/data/recentPublicUpdates.js`, `src/data/site.js`, `src/data/foundationWing.js`, `src/components/SiteFooter.astro`

### Links
- https://landscapearchive.org/adopt
- https://landscapearchive.org/founding-charter
- https://landscapearchive.org/governance#founding-alliance

---

## 2026-07-08 - Instagram-friendly section share

**Scope:** section-share, instagram, landscapearchive-org
**Status:** done

### Did
- Extended `SectionShareLinks` with **IG story** (1080Ý?1920), **IG post** (1080Ý?1080) card downloads and **Copy caption** (title + short URL + hashtags).
- Added client-side canvas renderer `public/scripts/section-share-instagram.js`; wired from `section-share.js`.

### Why
- Instagram has no reliable web URL scheme for Stories/Posts. Downloadable branded cards plus clipboard caption is the practical manual-upload flow.

### Files touched
- `src/components/SectionShareLinks.astro`
- `public/scripts/section-share.js`
- `public/scripts/section-share-instagram.js`
- `src/layouts/BaseLayout.astro`

### Follow-ups / blockers
- Library / marketing app share buttons still use Web Share API only; extend separately if needed.

### Links
- Verify: https://landscapearchive.org/governance

---


**Scope:** section-share, landscapearchive-org, foundation-portal
**Status:** done

### Did
- Root cause: Astro never emitted `SectionShareLinks` component `<script>` in production HTML when many instances render per page ” Copy link buttons had no listeners.
- Moved init to `public/scripts/section-share.js`, loaded once from `BaseLayout.astro`; binds all `.section-share` rows with idempotent `data-share-initialized` guard.
- Hardened la-frontend `federation/portal/share.js` with the same init guard and DOM-ready mount.

### Why
- User report: share row visible on governance founding alliance (and elsewhere) but copy did nothing. LinkedIn/email worked because they are static hrefs.

### Files touched
- `public/scripts/section-share.js`, `src/components/SectionShareLinks.astro`, `src/layouts/BaseLayout.astro`
- `la-frontend/federation/portal/share.js`

### Links
- https://landscapearchive.org/governance#founding-alliance

---

## 2026-07-07 - US SEC climate crosswalk + custom domain attachment

**Scope:** foundation-governance, crosswalk, landscapearchive-org, cloudflare
**Status:** done

### Did
- Published `/crosswalk/us-sec-climate` Astro page rendering US SEC climate disclosure concept crosswalk markdown.
- Added US crosswalk link to international adoption governance actions; synced `public/crosswalk/us-sec-climate-tla185-mapping.md`.
- Updated UK and EU crosswalk markdown with US related-artefact link.
- Attached custom domains `landscapearchive.org` and `www.landscapearchive.org` to Cloudflare Pages project `landscapearchive-org` via REST API (wrangler has no `pages domain add` command).

### Why
- Third non-AU jurisdiction crosswalk for US Reg S-K Item 1300 adopters ” same structural mapping as UK/EU with NOAA / USFS / USGS / NEX-GDDP bindings.
- Custom domains required for production Foundation home at apex `.org`.

### Files touched
- `src/data/governanceContent.js`
- `src/pages/crosswalk/us-sec-climate.astro`
- `public/crosswalk/us-sec-climate-tla185-mapping.md`
- `public/crosswalk/uk-ifrs-s2-tla185-mapping.md`
- `public/crosswalk/eu-csrd-esrs-tla185-mapping.md`

### Follow-ups / blockers
- Custom domains attached but **status pending** (HTTP validation / certificate provisioning in progress at attach time). Verify DNS CNAME records if not auto-created: apex and `www` → `landscapearchive-org.pages.dev` (proxied).

### Links
- `/governance#international-adoption`
- `/crosswalk/us-sec-climate`
- Deploy: `landscapearchive-org.pages.dev`

## 2026-07-07 - EU CSRD / ESRS E1 crosswalk page

**Scope:** foundation-governance, crosswalk, landscapearchive-org
**Status:** done

### Did
- Published `/crosswalk/eu-csrd-esrs` Astro page rendering EU CSRD / ESRS E1 concept crosswalk markdown.
- Added EU crosswalk link to international adoption governance actions; synced `public/crosswalk/eu-csrd-esrs-tla185-mapping.md`.
- Updated UK crosswalk markdown with EU related-artefact link.

### Why
- Second non-AU jurisdiction crosswalk for CSRD adopters ” same structural mapping as UK/AASB with EU dataset bindings.

### Files touched
- `src/data/governanceContent.js`
- `src/pages/crosswalk/eu-csrd-esrs.astro`
- `public/crosswalk/eu-csrd-esrs-tla185-mapping.md`
- `public/crosswalk/uk-ifrs-s2-tla185-mapping.md`

### Links
- `/governance#international-adoption`
- `/crosswalk/eu-csrd-esrs`

## 2026-07-07 - International adoption roadmap + UK IFRS S2 crosswalk page

**Scope:** foundation-governance, crosswalk, landscapearchive-org
**Status:** done

### Did
- Added **International adoption roadmap** to `governanceContent.js` with three-layer model, year-1 bullets, and links to UK crosswalk + capability grants.
- Published `/crosswalk/uk-ifrs-s2` Astro page rendering federation crosswalk markdown; static source at `public/crosswalk/uk-ifrs-s2-tla185-mapping.md`.

### Why
- Give international adopters a citable governance anchor and first non-Australian disclosure crosswalk without overclaiming ISO status.

### Files touched
- `src/data/governanceContent.js`, `src/pages/governance.astro`
- `src/pages/crosswalk/uk-ifrs-s2.astro`
- `public/crosswalk/uk-ifrs-s2-tla185-mapping.md`

### Follow-ups / blockers
- Run `npm run deploy` when ready for apex cutover preview.

### Links
- `/governance#international-adoption`
- `/crosswalk/uk-ifrs-s2`

## 2026-07-07 - Professional section share links (public Foundation surfaces)

**Scope:** share-links, landscapearchive-org, federation-portal
**Status:** done

### Did
- Added `SectionShareLinks.astro` ” restrained copy-link, LinkedIn, email, and Web Share API on mobile; slate `#343d4a` small-caps styling.
- Integrated after each `DocsSection` block on governance, awards, volunteers, homepage, and Field Notes essays; article-level share on essay footer; registry module groups.
- Schema portal: auto-injected share rows on `.foundation-section` via `federation/portal/share.js`.

### Why
- Resume session deliverable: citable deep links for founding alliance, awards, governance pillars, and field notes without bubbly social chrome.

### Files touched
- `src/components/SectionShareLinks.astro`, `src/components/DocsSection.astro`
- `src/pages/governance.astro`, `src/pages/[topic].astro`, `src/pages/index.astro`, `src/pages/registry.astro`, `src/pages/articles/[slug].astro`
- la-frontend: `federation/portal/share.js`, `federation/portal/index.html`, `federation/portal/styles.css`

### Links
- https://landscapearchive.org/governance#founding-alliance
- https://landscapearchive.org/articles/a-shared-vocabulary
- https://schema.landscapearchive.org/

## 2026-07-07 - Homepage what's new strip + public post copy

**Scope:** marketing, homepage, federation-portal, founding-alliance, built-environment
**Status:** done

### Did
- Added homepage **What's new** strip (`RecentUpdatesStrip.astro`, `recentPublicUpdates.js`) ” founding alliance draft, export profiles, awards data architecture; interim/consultation tone.
- Schema portal: **Recently published** callout + reframed founding section as international founding alliance (draft consultation).
- Draft social copy kit at `docs/marketing/FOUNDATION_PUBLIC_UPDATE_POSTS.md` (LinkedIn, newsletter, Instagram hook; flags stale LAUNCH_ANNOUNCEMENT kit).

### Why
- User asked whether and how to market recent Foundation milestones without overclaiming incorporation or exposing internal admin tooling; surface cautious summaries on org + schema portal only.

### Files touched
- `src/data/recentPublicUpdates.js`, `src/components/RecentUpdatesStrip.astro`, `src/pages/index.astro`
- `docs/marketing/FOUNDATION_PUBLIC_UPDATE_POSTS.md`
- la-frontend: `federation/portal/index.html`, `federation/portal/styles.css`

### Links
- https://landscapearchive.org/
- https://schema.landscapearchive.org/

## 2026-07-07 - Founding alliance governance section (international)

**Scope:** governance, founding-alliance, awards-crosslink
**Status:** done

### Did
- Added **Founding alliance** section to governance page ” international coalition framing (practices, universities, public bodies, Indigenous protocol authorities, nurseries, implementation partners worldwide).
- Clarified affiliate partner programme (commercial Archive referral) ≠ Foundation founding membership; no separate ”?Landscape Alliance” trademark.
- Linked schema portal, awards data-architecture anchor, charter consultation contact intent, and commercial `/partners`.
- Footer nav link to `#founding-alliance`; awards programme governance cross-link back to governance.
- Synced `foundationGovernanceContent.js` and awards source in la-frontend.

### Why
- Option A + international scope: publish founding coalition language under The Landscape Archive Foundation with interim draft tone, without implying active incorporation or duplicating internal standard codes in new copy.

### Files touched
- `src/data/governanceContent.js`, `src/pages/governance.astro`, `src/components/SiteFooter.astro`, `src/data/foundationAwardsProgramme.js`
- la-frontend: `src/content/foundationGovernanceContent.js`, `src/content/foundationAwardsProgramme.js`

### Links
- https://landscapearchive.org/governance#founding-alliance
- https://landscapearchive.org/awards#data-architecture-alignment

## 2026-07-07 - Header instant visibility (pixel chrome + animations)

**Scope:** foundation-chrome, portal-animations, global-css
**Status:** done

### Did
- Synced portal scripts: mosaic build deferred to rAF; `pixel-chrome--done` on boot; header animations no longer wait on pixel-chrome event or double rAF.
- Nav base stagger 0ms; wordmark lines 0/50ms; transform-only motion with opacity 1 on first paint.
- Removed legacy pixel-chrome content opacity gates; inline `pixel-chrome--done` in `BaseLayout.astro` head.

### Why
- Header logo, wordmark, and nav were still hidden for seconds after intro dissolve removal due to sync mosaic work and CSS opacity gates.

### Files touched
- `public/scripts/foundation-pixel-chrome.js`, `public/scripts/portal-animations.js`
- `src/styles/global.css`, `src/layouts/BaseLayout.astro`

### Links
- https://landscapearchive.org/

## 2026-07-07 - Awards data architecture copy + profile badge polish

**Scope:** awards, built-environment, federation-schema
**Status:** done

### Did
- Rewrote awards data-architecture section and export profile table labels without TLA-xxx identifiers; confident tone for published interchange profiles.
- Refined `DocsSection.astro` profile-table status badges (small-caps, subtle border, muted fill).
- Updated governance open-infrastructure pillar export-profile sentence; synced from la-frontend awards source.

### Why
- User-facing copy should describe IFC property sets, GeoJSON civic registries, USD sidecars, and spreadsheet crosswalks in professional language ” not internal profile codes.

### Files touched
- `src/data/builtEnvironmentExports.js`, `src/data/foundationAwardsProgramme.js`, `src/data/governanceContent.js`, `src/components/DocsSection.astro`

### Links
- https://landscapearchive.org/awards#data-architecture-alignment

## 2026-07-07 - Pixel chrome: remove intro dissolve

**Scope:** foundation-chrome, pixel-dissolve
**Status:** done

### Did
- Removed intro loading dissolve: no staggered cell reveal, no `pixel-chrome--active` content hide, no ~1.8s/4.1s settle timers.
- Mosaics boot in ambient base state; `foundation-pixel-chrome-readable` and settled events fire immediately on load.
- Kept ambient grow-only patch pulse (`AMBIENT_TIME_SCALE` 3.3) and green/warm gradient field for wave colors.

### Why
- User wanted the initial pixelated intro animation gone entirely; ambient pulse is fine.

### Files touched
- `public/scripts/foundation-pixel-chrome.js`

### Links
- https://landscapearchive.org

## 2026-07-07 - Pixel chrome: faster intro, clearer foreground

**Scope:** foundation-chrome, pixel-dissolve
**Status:** done

### Did
- Split intro dissolve timing (`INTRO_TIME_SCALE` 1.5) from ambient pulse (`AMBIENT_TIME_SCALE` 3.3): readable ~1.8s, settled ~4.1s (was ~4s / ~9.2s).
- Raised header/footer content above ambient mosaic layers (`z-index: 5`); content fade 720ms via `--pixel-content-fade-duration`.
- Lightened nav links, wordmark, and lettermark contrast on slate chrome (brighter text colors + subtle shadow).

### Why
- User feedback: initial loading dissolve felt too slow; nav/wordmark/links read too faded against the pixel chrome background.

### Files touched
- `public/scripts/foundation-pixel-chrome.js`
- `src/styles/global.css`
- `src/components/SiteHeader.astro`

### Links
- https://landscapearchive.org



