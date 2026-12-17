# BRAND.md — S Asia (Saudagaar Asia)

Brand for this project: **S ASIA** only. Do not mix with ZEKY or CHOCO ALBAB.

Source of truth (verified 2026-12-17):
- `VIDEO-CREATIVE-GUIDELINES.md` at the root of the brand asset library in Google Drive (read it through the Google Drive connector at the start of each new session; re-read if it changes).
- `S ASIA/ASSET/CORPORATE IDENTITY-01.pdf` (6 pages) and the vector pattern `SECOND BG. SAsia_BauhausPattern copy.svg`.

This repo is **public**: never commit logos, product images, raw footage, unpublished campaign material or Drive links here. Download assets per video into a temp folder.

## Brand essence
- Empowers entrepreneurs and connects communities across Malaysia, Singapore and Brunei (agents and business owners network).
- Values: **ENERGY, PROGRESS & UNITY**. Tone: friendly yet professional.

## Colours
| Role | Pantone (CI PDF) | Hex used in official vector (pattern SVG) |
|---|---|---|
| Primary red (energy, passion) | 199C | `#DB0032` |
| Primary turquoise (freshness, innovation, unity) | 3262C | `#00BBB4` |
| Secondary black | — | `#000000` (pattern uses `#231F20`) |
| Secondary white | — | `#FFFFFF` |

- Logo always in its original red + turquoise combination where possible. Never recolour, alter or add colours outside this palette.
- Approved logo-on-background pairings (CI p.6): white bg (colour logo), red bg (white mark + turquoise square), turquoise bg (red mark), black bg (white mark + turquoise square).

## Typography
- **Poppins** (official). Full family incl. italics is in `S ASIA/ASSET/poppins-*.zip` (OFL licence). Load the actual TTFs in Remotion; never silently substitute.
- CI shows Poppins Regular; use weights (Light → Black) for hierarchy rather than adding a second typeface. Any extra typeface = brand exception, needs approval.

## Logo
- Three versions: **Primary** (large spaces), **Secondary** (medium/limited), **Icon** (very small). Respect the logo grid / clear space.
- Never distort, recolour, rotate or restyle.
- Files available in Drive: `S-Asia primary logo White.png` (white wordmark, for dark/red bg), `sasia x 5years logo-01.png` (5 Years of Joy lockup, light bg), `sasia x 5years logo-02.png` (same, white text for dark bg).
- **Use the new "S Asia" identity, not "saudagaar asia"** (confirmed by the user 2026-12-17). The lowercase "saudagaar asia" wordmark in the CI PDF is the old one; colours, Poppins and the mark still apply.
- Missing: standalone primary logo for light backgrounds (dark wordmark), secondary and icon logo files, vector (SVG/AI) logo.

## Graphic elements
- **Bauhaus pattern** (SVG, vector): quarter-circles and squares in red/turquoise/black/white with dot, stripe and wave textures. Good for backgrounds, transitions, tile-reveal motion. Use as accent, not wallpaper behind text.
- The leaf/"D" mark shape (rounded corner + square) can inspire masks and transitions without altering the logo itself.
- **Outro**: `S-Asia Outro(Vertical).mp4` — 1080×1920, 30 fps, 5.6 s, with audio. First ~1 s is black; trim if needed.
- "5 Years of Joy" campaign lockup (tagline "Celebrating our journey, building our future") — campaign-specific, use only when the brief is about the 5-year anniversary.

## Reference only (do NOT use in videos)
- `contoh video 1(can't use).mp4`, `contoh video 2(can't use).mov` — style references.

## Working rules (summary of the guideline)
- No video until a content brief arrives. Then: short creative direction → build → preview frames → self-review → approval → final render.
- Act as critical creative director: flag concerns as Concern / Reason / Recommendation / Trade-off; one strong recommendation, not a menu.
- Never invent facts, prices, claims, testimonials or assets. Check safe areas for the target platform.
- Do not commit rendered videos automatically (this overrides the auto-commit step in `buat-video` for brand work, because the repo is public). Deliver via Drive / project files unless the user approves otherwise.
- Reply to the user in simple Bahasa Melayu (see `CLAUDE.md`).

## Rendering in the cloud container
- Remotion cannot download its own Chrome here. Use `--browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome` (path may change; `find /opt/pw-browsers -name chrome`).
- Brand logo/pattern go in `public/brand/` (git-ignored). Poppins TTFs are in `public/fonts/` (OFL).
