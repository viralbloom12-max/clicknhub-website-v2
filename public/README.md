# Public assets

Static files served from the site root. Add the following brand assets here
before launch (all asset paths are centralized in `content/assets.ts`):

## Recommended files to add

| File | Purpose | Size |
| --- | --- | --- |
| `images/hero-poster.jpg` | Poster frame shown before the hero video loads | 1920x1080 |
| `og/default.jpg` | Default Open Graph / social share image | 1200x630 |
| `favicon.ico` | Optional classic favicon (an SVG icon is already provided via `app/icon.svg`) | 48x48 |

## How to wire them up

1. Drop the file into the matching folder under `public/`.
2. Update the value in `content/assets.ts` if the path differs.

For best performance and independence from clicknhub.com, download the brand
images, logos, founder and team photos referenced in `content/assets.ts` into
`public/` and switch those URLs to local paths.
