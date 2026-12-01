# TLA-VIS international pass changelog

**Version:** 1.1.0 (from 1.0.0)  
**Status:** deployed to Foundation Pages (open for regional review)  
**Licence:** CC BY 4.0

## Summary

- Kept all eight modules and all **330** existing terms (none renamed or removed).
- Added **127** terms (new total **457**).
- Added **10** new slots (module count unchanged at 8).
- Split provenance: evidentiary honesty retained; added `biogeographic.siteStatus`, `biogeographic.nativeRange`, and WFO/POWO identity measured fields.
- Regional lists live in packs under `public/foundation-wing/tla-vis-packs/`.
- Own-model stress test: `docs/TLA_VIS_OWN_MODELS_GAP_REPORT.md` (33 models).

## New slots

- `habit.storageOrgan`
- `habit.supportMode`
- `habit.armature`
- `habit.stemProfile`
- `habit.rootHabit`
- `surface.epidermalBloom`
- `reproductive.placement`
- `temporal.foliageState`
- `temporal.lifeHistory`
- `provenance.biogeographic.siteStatus`

## Provenance split

| Field | Role |
| --- | --- |
| `condition.basis` / `trait.provenance` | Evidentiary honesty (unchanged) |
| `biogeographic.nativeRange` | Where the species comes from (measured text) |
| `biogeographic.siteStatus` | indigenous · cultivated · naturalised · invasive at a stated site |
| `identity.wfoTaxonId` / `identity.powoId` | Taxonomic anchors |
| `identity.scientificName` / `identity.cultivar` | Name + cultivar epithet |

## Coverage themes (additive)

Succulents and rosettes; waxy bloom; spines/thorns; ribs; swollen/pachycaul/caudex; conifers; grasses/sedges; geophytes; climbers; epiphytes/aerial roots; cushion forms; cauliflory; autumn colour; bare winter; flush of new growth.

## Review note

Open for review by botanists and horticulturists from regions outside the Australian sclerophyll starting set. Propose **additive** terms only.

## Files

- `public/foundation-wing/tla-vis-vocabulary.json`
- `scripts/lib/tla-vis-international-extension.mjs`
- `scripts/foundation/apply-tla-vis-international-pass.mjs`
- `public/foundation-wing/tla-vis-packs/`
- `docs/TLA_VIS_OWN_MODELS_GAP_REPORT.md`
- `../landscapearchive-org/src/data/tlaVis.js`
- `../landscapearchive-org/src/pages/standards/tla-vis.astro`

## Deploy

- Foundation: https://landscapearchive.org/standards/tla-vis
- Pages preview: https://e69bb672.landscapearchive-org.pages.dev/standards/tla-vis
