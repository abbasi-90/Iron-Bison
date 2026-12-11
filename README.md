# Iron Bison Construction — homepage design concept

Homepage redesign concept for Iron Bison Construction, Centennial, Colorado.
Vite + React 19 + Tailwind 4, single-file build.

## Noindex

This is a design concept, not a production site. It must not be indexed:

- `index.html` carries `robots` and `googlebot` meta tags (`noindex, nofollow`)
- `public/robots.txt` disallows all crawling
- `vercel.json` sends an `X-Robots-Tag: noindex, nofollow` header on every path

Keep all three in place on every deploy.

## Images

The 10 images are inlined as base64 data URIs in `src/assets-inline.ts`
because the GitHub push tool accepts text files only. The originals are
backed up outside the repo.
