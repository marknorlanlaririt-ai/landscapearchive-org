# The Landscape Archive — folded T–A (round 23), 4 December 2026

This is the production pack for the mark Mark approved at 7:48 AM Melbourne time on 4 December 2026. It replaces **S3b** as The Landscape Archive logo. S3b files are not deleted; that pack stays at `tla-s3b-20261204/`. Archive Studio+ keeps its own locked mark, P3a.

Nothing in this pack is published from here. The Cursor brief covers the site rollout, the loader swap, the .com.au full-width clips, and nightly auto-publishing.

## The mark

- Folded T–A: a solid mint T, a tall mint A, and a single teal shelf under the T stem.
- Mint `#CEF1F2`, shelf `#1A5F5B`, field `#131313`.
- Outline variant uses the same paths, stroke 16, square caps, miter 2.2. The shelf stays filled teal.
- Geometry is the measured round-23 trace (T and A from rounds 21–22; upper shadow removed).
- Official padded view is a 1024 square with 14% padding.

## Small sizes

The full shelf is kept at 16 px and 32 px. At those sizes the wedge is only a couple of pixels, but it still reads as the fold and is what makes the mark distinctive. Dropping it leaves a plain T–A. A chunkier stand-in for the shelf looked clumsier than the real path.

Favicons and the 16 / 32 / 48 px PNGs use 7% padding so the mark fills the tile and the shelf stays visible. From 64 px up, padding is the official 14%.

## Animation

A 2.2 s intro (once) and a 2.6 s seamless loop. Easing is `cubic-bezier(0.22, 1, 0.36, 1)` — no bounce.

1. The T fades in and settles (0–0.65 s).
2. The A slides up into place (0.40–1.15 s).
3. The teal shelf folds down from the T foot (1.05–1.80 s).
4. The once file holds to 2.2 s. The loop holds, fades, and rebuilds (cycle 2.6 s).

`prefers-reduced-motion: reduce` shows the static completed mark. SVG files are self-contained CSS (no script) and sit under 10 KB.

`TlaMarkLoader.vue` is a ready-to-drop replacement for `TlaLetterformLoader.vue`. Default mode is a centred, fixed, full-viewport overlay that plays once and fades out, so it does not sit on a headline at 390 px. Use `mode="loop"` and `:overlay="false"` for an in-page spinner.

## Files

All paths are relative to this folder.

### SVG
- `svg/tla-r23-solid.svg` — padded 1024, field `#131313`
- `svg/tla-r23-solid-transparent.svg`
- `svg/tla-r23-solid-tight.svg` — tight viewBox, no padding, no field
- `svg/tla-r23-outline.svg` / `tla-r23-outline-transparent.svg` / `tla-r23-outline-tight.svg`

### PNG
Solid and outline, each size, on the field and on a transparent ground: 16, 32, 48, 64, 128, 180, 192, 256, 512, 1024. Named `png/{solid|outline}-{size}-{field|transparent}.png`.

### ICO, Apple, PWA, social
- `ico/favicon.ico` — 16, 32 and 48 px, solid on the field (7% padding)
- `apple/apple-touch-icon-180.png` — full-bleed square, no pre-applied mask
- `pwa/icon-192.png`, `pwa/icon-512.png` — official 14% padding
- `pwa/icon-192-maskable.png`, `pwa/icon-512-maskable.png` — mark fitted inside the 80% safe circle (pad 0.179)
- `social/og-image-1200x630.png` — mark centred on `#131313`

### Loader / intro
- `loader/tla-r23-loader-once.svg` and `loader/tla-r23-loader.svg` (loop), plus transparent variants
- `loader/tla-r23-loader-once.json` and `loader/tla-r23-loader.json` — Lottie, same timing
- `loader/tla-r23-loader.mp4`, `.webm`, `.gif` — two loops, on `#131313`
- `loader/tla-r23-loader-poster.png`
- `loader/preview.html` — local review
- `loader/TlaMarkLoader.vue`

### Sheet
- `contact-sheet.png` / `contact-sheet.jpg` — solid, outline, small sizes, animation keyframes. Type is Poppins.

## What this pack is not

It does not overwrite S3, S3b, or any live file. It does not change DNS, Access, Stripe or secrets.
