# Deploy log

- 2026-12-20 manual (tree dirty, founder-authorised deploy) commit 81d8d5d — Foundation 8a7ba267-0496-49de-86e3-148a7a5c60dc, rollback 89a4f5b4-07ca-4228-bf51-6dae97ee3925, smoke:org 68/68 pass
- 2026-12-20 manual (tree dirty, immediate founder-authorised deploy) commit 81d8d5d — Foundation 89a4f5b4-07ca-4228-bf51-6dae97ee3925, rollback 6eb20841-3703-41e2-8326-6d18c18971e6, smoke:org 68/68 pass
- 2026-12-14 manual (tree dirty, so scripts/deploy was not used) commit 5059f3e — Foundation 6eb20841-3703-41e2-8326-6d18c18971e6, rollback 60f6f65e-b2fd-49a9-84af-23e90f1661c1, smoke:org 68/68 pass

- 2026-12-20 23:3x manual (tree dirty, so scripts/deploy-site.mjs not used) stewardship page gb156 � before deploy: live 8a7ba267-0496-49de-86e3-148a7a5c60dc is the rollback target. dist adds only stewardship.html and /stewardship in the sitemap; all other checked live pages are byte-identical to dist.
- 2026-12-20 23:28 manual (tree dirty) stewardship page gb156 - Foundation afbe7049-2845-4e89-957b-2280ee75e9d0, rollback 8a7ba267-0496-49de-86e3-148a7a5c60dc, pass (/stewardship and /stewardship/ 200 with title 'Stewardship - The Landscape Archive | Foundation'; home, governance, founding-charter, licence, registry, volunteers unchanged; sitemap lists /stewardship)
- 2026-12-21 00:5x manual (tree dirty) stewardship rewritten from foundation charter stewardship, succession and continuity - Foundation e9066c45, rollback afbe7049-2845-4e89-957b-2280ee75e9d0. Backup src/data/topicPages.js.bak-before-stewardship-own-20261221.
- 2026-12-21 01:10 manual (tree dirty) stewardship footer link - Foundation 96e39acf, rollback e9066c45-21ac-46b6-a213-1806283a49bc. Backup src/data/site.js.bak-before-stewardship-footer-20261221.
