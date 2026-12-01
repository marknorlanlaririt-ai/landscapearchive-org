# TLA-VIS own-models gap report (international pass)

**Date:** 2026-11-29  
**Grammar version under test:** 1.1.0 (draft, pending approval)  
**Corpus:** 33 of Mark’s own plant models (22 × `own-2026-11-26-full` pots + 11 additional Archive own/crown models chosen to stress international gaps)  
**Method:** Describe each model with core + international-pass terms; record missing, unclear, or forced terms; fold fixes into the additive pass.

Licence for this report: CC BY 4.0. Do not publish the grammar until steward approval.

## Corpus

### A. Own-2026-11-26 full pots (22)

| # | Model key | Common name |
| --- | --- | --- |
| 1 | waterhousea-floribunda | Weeping lilly pilly |
| 2 | prunus-pink-snow-showers | Weeping cherry ‘Pink Snow Showers’ |
| 3 | magnolia-grandiflora-teddy-bear | Magnolia ‘Teddy Bear’ |
| 4 | dypsis-lutescens | Golden cane palm |
| 5 | chamaedorea-elegans | Parlour palm |
| 6 | cordyline-australis | Cabbage tree |
| 7 | magnolia-grandiflora-little-gem | Magnolia ‘Little Gem’ |
| 8 | archontophoenix-alexandrae | Alexandra palm |
| 9 | eucalyptus-caesia-silver-princess | Silver princess |
| 10 | grevillea-ned-kelly | Grevillea ‘Ned Kelly’ |
| 11 | serruria-florida | Blushing bride |
| 12 | leptospermum-scoparium | Mānuka |
| 13 | asparagus-densiflorus-sprengeri | Sprengeri fern |
| 14 | asparagus-densiflorus-myersii | Foxtail fern |
| 15 | grevillea-red-clusters | Grevillea ‘Red Clusters’ |
| 16 | isopogon-candy-cones | Isopogon ‘Candy Cones’ |
| 17 | fraxinus-griffithii | Evergreen ash |
| 18 | syzygium-lilly-pilly | Lilly pilly |
| 19 | lagerstroemia-tuscarora | Crepe myrtle ‘Tuscarora’ |
| 20 | lagerstroemia-natchez | Crepe myrtle ‘Natchez’ |
| 21 | agave-desmettiana-variegata | Variegated smooth agave |
| 22 | agave-attenuata | Fox tail agave |

### B. Additional own / crown models to reach 33 (11)

| # | Model key | Why included |
| --- | --- | --- |
| 23 | leucophyta-brownii | Cushion form |
| 24 | taxodium-distichum | Deciduous conifer / bare + autumn |
| 25 | jacaranda-mimosifolia | Bipinnate tropical tree |
| 26 | corymbia-citriodora | Australian sclerophyll control |
| 27 | banksia-brownii | Proteaceous shrub/tree |
| 28 | cyathea-medullaris | Tree fern |
| 29 | acer-japonicum | Autumn colour |
| 30 | cercis-canadensis | Broadleaf spring tree |
| 31 | nyssa-sylvatica | Autumn colour |
| 32 | styrax-japonicus | Small ornamental tree |
| 33 | cycas-revoluta | Cycad / strobilus / pinnate frond |

## Descriptions (TLA-VIS terms)

Each row is a minimal depiction sketch, not a full record. Terms marked ★ were **added in international pass 1.1.0** because the pre-pass grammar was missing, unclear, or forced.

| # | Key | Habit | Foliage / lamina / surface | Temporal / reproductive | Provenance (site) | Gaps found → fix |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | waterhousea-floribunda | tree; weeping; free-standing★ | pendulous; flush★ cohorts | evergreen-hold★ / flush★ | cultivated★ (amenity) | Flush of new growth had no term → `temporal.foliageState.flush` |
| 2 | prunus-pink-snow-showers | tree; weeping | deciduous / summer_green★ | autumn-colour★; bare★ winter; blossom | cultivated★ | Bare winter + autumn colour forced into `season` alone → foliageState |
| 3 | magnolia-grandiflora-teddy-bear | tree; domed | broadleaf; glossy; evergreen | evergreen-hold★; blossom | cultivated★; cultivar field★ | Cultivar identity had no slot → `identity.cultivar` |
| 4 | dypsis-lutescens | palm; clumping★ | pinnate / bipinnate★ fronds; fibrous★ bark | evergreen-hold★ | cultivated★ | Multi-cane palm forced `multiStem` → `trunkHabit.clumping` |
| 5 | chamaedorea-elegans | palm | pinnate; small understorey | evergreen-hold★ | cultivated★ | OK with existing palm terms |
| 6 | cordyline-australis | tree-like monocot; entire-strap★ | strap; upright | evergreen-hold★ | cultivated★ / NZ indigenous outside AU pack | Strap crown OK; `frondType.entire-strap` clarifies |
| 7 | magnolia-grandiflora-little-gem | tree; columnar–domed | broadleaf; glossy | evergreen-hold★ | cultivated★; cultivar★ | OK |
| 8 | archontophoenix-alexandrae | palm; single | pinnate; fibrous★ | evergreen-hold★ | indigenous★ (Qld range) / cultivated★ amenity | Fibrous palm stocking unclear under bark enums → `barkTexture.fibrous` |
| 9 | eucalyptus-caesia-silver-princess | tree; weeping | pruinose★ / waxy-bloom★; operculum | evergreen-hold★ | indigenous★ (SW WA) / cultivated★ east | Bloom was only `glaucous`/`silvery` → pruinose + epidermalBloom |
| 10 | grevillea-ned-kelly | shrub | toothbrush / spike | flowering★ | cultivated★ | OK |
| 11 | serruria-florida | shrub | fine sclerophyll | flowering★ | cultivated★ (SA flora; AU pack adjacent) | Regional pack, not core gap |
| 12 | leptospermum-scoparium | shrub | smallleaf | flowering★ | cultivated★ / indigenous★ NZ | OK |
| 13 | asparagus-densiflorus-sprengeri | trailing★ / groundcover; caudex★ | cladode / fernlet; trailing | evergreen-hold★ | cultivated★; invasive★ where listed | “Fern” was forced; caudex + trailing added |
| 14 | asparagus-densiflorus-myersii | caudex★; clumping★ | foxtail shoot mass | evergreen-hold★ | cultivated★; invasive★ where listed | Caudex skirt existed as twigCluster only → growthForm/trunkHabit/storageOrgan |
| 15 | grevillea-red-clusters | shrub | toothbrush | flowering★ | cultivated★ | OK |
| 16 | isopogon-candy-cones | shrub | sclerophyll; cone-like heads | flowering★ | cultivated★ | Bloom “cone” for proteas still overlaps conifer cone — kept floral `head`; true cones separate |
| 17 | fraxinus-griffithii | tree | pinnate compound; evergreen ash | evergreen-hold★ | cultivated★ | OK |
| 18 | syzygium-lilly-pilly | tree/shrub | glossy broadleaf; flush★ | flush★ / evergreen-hold★ | indigenous★ / cultivated★ | Flush covered |
| 19 | lagerstroemia-tuscarora | tree; vase | deciduous; exfoliating★ bark | flowering★; bare★; autumn-colour★ | cultivated★; cultivar★ | Exfoliating bark forced into peeling → added `exfoliating` |
| 20 | lagerstroemia-natchez | tree | deciduous; exfoliating★ | flowering★; bare★ | cultivated★; cultivar★ | Same |
| 21 | agave-desmettiana-variegata | succulent★; rosette★ | succulent★ leaf; variegated★; spinose★ tips; spines★ | evergreen-hold★; basal★ placement | cultivated★ | Major pre-pass gap → succulent/rosette/armature/variegated |
| 22 | agave-attenuata | succulent★; rosette★ | soft succulent★; succulent-wax★; spineless | monocarpic-bolt★ possible | cultivated★ | Soft agave vs spined agave — armature.none vs spines |
| 23 | leucophyta-brownii | cushion★; cushion-dome★ | felted★; silver | evergreen-hold★; daisy | indigenous★ coastal AU / cultivated★ | Cushion forced into groundcover/domed → growthForm.cushion |
| 24 | taxodium-distichum | conifer★; tree | needle; deciduous conifer | autumn-colour★; bare★; cone★ | cultivated★ (AU amenity) / indigenous★ Americas | Conifer + cone + bare winter were the clearest softwood gaps |
| 25 | jacaranda-mimosifolia | tree; open/spreading | bipinnate★ | flowering★; deciduous lean | cultivated★ / naturalised★ locally | Bipinnate frond/leaf clarity |
| 26 | corymbia-citriodora | tree | eucalyptus template; smooth/mottled | evergreen-hold★; operculum | indigenous★ | Control — no new term required |
| 27 | banksia-brownii | shrub/tree | banksia template; serrate | flowering★ (spike/head) | indigenous★ SW WA | OK |
| 28 | cyathea-medullaris | fern; tree-fern habit | fernfrond; fibrous★ caudex-like trunk | evergreen-hold★ | cultivated★ / indigenous★ NZ | Tree-fern trunk still shares palm fibrous bark; growthForm.fern OK |
| 29 | acer-japonicum | tree; open | palmate; autumn | autumn-colour★; bare★ | cultivated★ | Autumn colour reference |
| 30 | cercis-canadensis | tree | cordate; blossom | flowering★; cauliflorous★ lean on old wood | cultivated★ | Cauliflory term added even if this model is mild |
| 31 | nyssa-sylvatica | tree | broadleaf | autumn-colour★; bare★ | cultivated★ | Autumn colour reference |
| 32 | styrax-japonicus | tree | broadleaf; raceme | flowering★ | cultivated★ | OK |
| 33 | cycas-revoluta | palm-like; cycad | cycadfrond; strobilus★ | evergreen-hold★; strobilus★ | cultivated★ | Cycad cone forced into bloomType spike → `strobilus` |

## Gap themes → grammar fixes

| Gap | Pre-pass problem | Fix in 1.1.0 |
| --- | --- | --- |
| Succulent / rosette | Agaves forced to `groundcover` or `shrub` | `growthForm.succulent`, `rosette`; storageOrgan; crownShape.rosette-disk |
| Spines / thorns | No armature slot | `habit.armature` |
| Waxy bloom | Only glaucous/silvery/waxy | `pruinose`, `epidermalBloom`, `succulent-wax` |
| Caudex / trailing asparagus | TwigCluster only | growthForm/trunkHabit/storageOrgan/supportMode |
| Cushion bush | Forced `groundcover` + `domed` | `growthForm.cushion`, `crownShape.cushion-dome`, `felted` |
| Conifer + cone | Tree + needle only | `growthForm.conifer`, `bloomType.cone` / `strobilus` |
| Autumn / bare / flush | Only season names | `temporal.foliageState` |
| Clumping palms | `multiStem` awkward | `trunkHabit.clumping` |
| Exfoliating crepe myrtle | `peeling` only | `barkTexture.exfoliating` |
| Variegation | Absent | `lamina.luster.variegated` |
| Cultivar + WFO/POWO | Absent | provenance measured identity fields |
| Site status vs native range | Provenance was honesty-only | `siteStatus` + `nativeRange` split |
| Cauliflory | Absent | `reproductive.placement.cauliflorous` |
| Epiphyte / aerial roots / geophyte / sedge / pachycaul | Absent (not in this 33, but required by brief) | Added with visual definitions; few reference models yet |
| Grass vs sedge | `grass` only | `growthForm.sedge` (definition pending refinement by specialists) |

## Still thin / definition pending

- Fine distinction **grass vs sedge vs restio** under international review.
- **Pachycaul** and **columnar cactus** terms are defined but lack an own-model reference in this 33.
- **Epiphyte / aerial / clinging roots** defined; no Mark own-model in-corpus (pandanus social stills noted, not counted in 33).
- **WFO/POWO IDs** for the 33 are fields ready; IDs not bulk-filled in this pass (avoid guessing).
- Engine enums are not yet extended — published grammar leads; renderer catch-up is a follow-up.

## Honesty

- Forced mappings used before this pass are recorded above; they are not conformant once the new term exists.
- Condition and site-status claims on these rows are depiction sketches (`cultivated` for nursery pots) unless basis is observed.

## Review note

This corpus and the additive terms are **open for review by botanists and horticulturists from other regions**. Propose additive terms only; do not rename or remove the original 330.
