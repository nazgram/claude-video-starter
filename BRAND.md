# BRAND.md: S Asia (Saudagaar Asia)

Active brand for this project: **S Asia only.** Never mix in ZEKY or CHOCO ALBAB assets.

Sources (verified 17 Dec 2026):
- `VIDEO-CREATIVE-GUIDELINES` (root of the brand asset library in Google Drive). It is the master creative and production guideline for every video. Re-read it if it changes.
- `S ASIA/ASSET/CORPORATE IDENTITY-01.pdf` (official brand guideline).
- Asset files inspected by opening them, not just by name.

The Drive folder links are kept in the private project memory, not here, because this repo is **public**.

## Brand essence
Saudagaar Asia empowers entrepreneurs and connects communities across Malaysia, Singapore and Brunei. Values: **ENERGY, PROGRESS & UNITY**. Tone: friendly yet professional.

## Colours
| Role | Value | Source |
|---|---|---|
| Primary red (energy, passion) | `#DB0032` · Pantone 199C | CI PDF + pattern SVG |
| Primary teal / turquoise (innovation, unity) | `#00BBB4` · Pantone 3262C | CI PDF + pattern SVG |
| Ink (text, small slabs) | `#231F20` | pattern SVG and logo wordmark |
| White | `#FFFFFF` | CI PDF |

- The CI PDF lists `#000000` as a secondary colour. The vector assets actually use ink `#231F20`, so use ink for text.
- Never recolour the logo or add shades outside this palette.
- Backgrounds: red, teal or white. **No black or dark full-frame backgrounds.** This is an approved S Asia video rule.

## Typography
- **Poppins** is the official brand font (OFL licence). Use it for labels, body text, captions and CTAs.
  - Labels: SemiBold or Medium, uppercase, tracking about 0.22em, about 30px at 1080w.
  - Files: `public/fonts/` has Bold, ExtraBold and Medium. The full family (SemiBold, Black, …) is in the S ASIA/ASSET Poppins zip.
- **Headlines:** Inter Display Black or ExtraBold, uppercase, tracking -0.045em, line-height 0.88.
  - This is an approved exception from earlier S Asia work: it stands in for Helvetica Neue in the kinetic style.
  - Inter Display is installed in the cloud container (`/usr/share/fonts/opentype/inter/`). Load it with FontFace and check that it renders.
- Load fonts inside `delayRender`/`continueRender`. Never silently substitute another font.

## Logo
- **Primary logo:** the icon (red rounded "a/leaf" shape plus a teal square) and the "S Asia" wordmark.
- **Versions:** Primary, Secondary and Icon.
  - Use Primary in large spaces, Secondary in medium spaces and Icon in very small spaces.
  - The vertical outro uses a stacked version: icon above wordmark.
- Never distort, recolour, rotate or rebuild the logo. Use only the original files.
- **Video use:**
  - Leave the logo out of scenes that don't need it.
  - When the VO says "S Asia", show it as heavy plain text, not as the logo.
  - The logo belongs in the outro: the colour logo on white.

## Graphic elements
- **Bauhaus pattern** (`SAsia_BauhausPattern.svg`, 1080x1080, 8x8 grid of 135px cells): quarter circles, half circles and textured cells (dots, stripes, waves, arcs) in red, teal, ink and white.
  - Cut out single cells with an svg viewBox.
  - Show them LARGE (240-360px) and rearranged, never as a small repeating wallpaper.
  - Place them at frame edges, along the bottom, or in a full-screen tile-wipe transition. Use them sparingly.
- **Official vertical outro:** `S-Asia Outro(Vertical).mp4`, 1080x1920, 30fps, 5.6s, with its own sound.
  - The animation: a glossy 3D logo resolves to the flat stacked logo on white.
  - Use it as the ending when it suits the video. It is not compulsory.

## Asset inventory (S ASIA/ASSET)
| File | Use | Status |
|---|---|---|
| `S-Asia primary logo White.png` (3544x1505, transparent) | Primary logo with white wordmark, for red, teal or photo backgrounds | Usable |
| `sasia x 5years logo-01.png` (colour) and `-02.png` (white) | Co-brand lockup with "5 Years of Joy" | Only for 5-year anniversary content |
| `SECOND BG. SAsia_BauhausPattern copy.svg` | Brand pattern | Usable |
| `S-Asia Outro(Vertical).mp4` | Official outro | Usable |
| `poppins-….zip` | Poppins font family (OFL) | Usable |
| `CORPORATE IDENTITY-01.pdf` | Brand guideline | Read |
| `contoh video 1(can't use).mp4`, `contoh video 2(can't use).mov` | Style references only, ~45MB each | Do **not** use the footage in videos |

Missing assets are listed in the private project memory and in the setup report. The main gaps: a standalone colour logo for white backgrounds, the Secondary and Icon logo files, and an SVG logo.

## Production rules (summary of VIDEO-CREATIVE-GUIDELINES; the full file wins)
1. Wait for a content brief before making a video. Establish the objective, platform, format, hook, flow, CTA, visual concept and asset plan first.
2. Act as a creative director, not a yes-man. Raise concerns using this format: concern, reason, recommendation, trade-off. Recommend one strong direction.
3. Typography is the core: a clear hierarchy, readable timing and purposeful easing. Avoid generic presets, gimmicky effects and template looks.
4. Never invent facts, prices, claims, testimonials, captions or assets.
5. **VO:** use the repo `voiceover` skill. Generate the real audio first, measure it, then lock the scene timing. Text appears on the frame where its word is spoken. Background music must have no vocals. Respect "VO + SFX only" briefs.
6. **Safe zone (TikTok/Reels 1080x1920):** keep text inside x 164-916, y 265-1666.
7. **Review flow:**
   - For a new video, send stills or a storyboard (one per scene plus a contact sheet) and wait for approval before the full render.
   - Small fixes can be re-rendered directly.
8. **Delivery:**
   - This repo is **public**. Do not commit company assets, unpublished scripts, recordings or rendered client videos. `public/brand/`, `public/vo/` and `public/sfx/` are git-ignored.
   - Copy assets into `public/brand/` at render time. Symlinks are not bundled.
   - Deliver the mp4 versions (v1, v2, …), stills and audio mix through the project files.
9. Check the actual output before claiming it works: frame contact sheet, safe zone, VO sync and loudness (about -14 LUFS).

## Event and campaign notes (not permanent brand rules)
- **Discovery Day:** its yellow `#FEDC04` appears only inside its own logo.
  - End card: Discovery Day logo, date, time and venue. Keep it clean.
- **Brunei flag:**
  - Never place a person on top of the flag.
  - Keep the flag in the top half of the frame.
  - Don't cover the crest with text.
