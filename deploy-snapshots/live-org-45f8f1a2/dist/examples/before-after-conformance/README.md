# Before / after conformance — schedule remap loop

Non-essay teaching pack. Not Field Notes. Not Archive Seal. Not Foundation Approved.

Fail-closed remap of a fictional messy planting schedule onto published TLA-185 field IDs. Empty is honest. Slogan words are not claims.

| File | Role |
|------|------|
| `messy-schedule.csv` | Source “before” |
| `messy-schedule-excerpt.md` | Human-readable before |
| `field-map.json` | Row decisions (mapped / empty / refused) |
| `tla185-open-bundle.json` | Honest “after” (alias: `sample-open-bundle.json`) |
| `tla-evid-schedule-qa.json` | TLA-EVID pack for Evidence Checker |

Regenerate map + bundle:

```
node scripts/remap-messy-schedule.mjs
```

Inspect: [Evidence Checker](/evidence-checker) · [validator](https://schema.landscapearchive.org/validate)

Companion: [Workbench LOD 100 + TLA-SYN](/examples/lod100-synthetic-provenance/)
