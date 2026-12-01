# TLA-VIS regional packs

Regional plant lists, native-status tables, and biosecurity rules live **outside** the core TLA-VIS grammar.

Core grammar (`../tla-vis-vocabulary.json`) names visual form. Packs name what is indigenous, cultivated, naturalised, or invasive in a jurisdiction or biome, and may list preferred WFO/POWO anchors for local taxa.

## Packs

| Pack | Status |
| --- | --- |
| [`australia.json`](./australia.json) | Seeded from existing Archive Australia-facing work |
| [`_template.json`](./_template.json) | Empty template for other regions |

## Rules

- Do not fold pack taxa into core term enums.
- Site status terms (`indigenous`, `cultivated`, `naturalised`, `invasive`) stay in core provenance; packs supply which taxa take which status where.
- Licence for pack prose and tables: CC BY 4.0 unless a row cites a restricted source.

## Review

Open for review by botanists and horticulturists from other regions. Additive proposals only.
