# AIU Frontend System

A Next.js (App Router, TypeScript) rebuild of the American International University
homepage, <https://www.aiu.edu.kw/>, matching the live page's content, layout and behaviour.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
# or a production build
npm run build && npm start
```

## How it is put together

| Path | What it holds |
| --- | --- |
| `app/layout.tsx` | Document shell, metadata, and the original stylesheets (linked in their original order) |
| `app/page.tsx` | The homepage, composed from the section components |
| `components/` | One component per page section: header, hero slider, intro, news, campus grid, stats, footer, chatbot |
| `lib/navigation.ts`, `lib/news.ts` | Menu links and the "What's New" items |
| `public/stylesheets`, `public/images` | The site's own CSS, fonts and images, at their original URL paths |
| `public/media` | CMS-uploaded images (hero slides, news photos, icons) |
| `tools/` | Capture, asset-mirroring and comparison scripts |

The markup keeps the original class names so the original stylesheets apply unchanged.
The interactive pieces are React client components: the header (search, mobile menu),
the hero carousel (slick 1.6.0, the same version and options as the live site), and the
hover tiles in the campus grid.

## Differences from the live site

- **No analytics or ad tags.** Google Tag Manager/Analytics, Hotjar, and the Facebook and
  Snapchat pixels are left out so this copy does not report into the university's accounts.
- **The "Ask Sanad" chatbot is the live hosted widget**, loaded with the same public embed
  settings. Set `NEXT_PUBLIC_DISABLE_CHATBOT=1` to leave it out.
- **Komet (headings) is served by Adobe Fonts** through the university's Typekit kits, and
  Source Sans Pro by Google Fonts, exactly as on the live site; neither is bundled here.
- **Only the homepage exists.** Internal links such as `/admissions` keep their original
  paths and will 404 until those pages are built.

## Checking the clone against the live site

With the app running on port 3000:

```bash
node tools/compare.mjs ./comparison 1440   # also try 1024, 768, 390
```

This opens both pages in Chrome at the same width and writes a report plus
`side-by-side-w<width>.png` (live | clone | differences). It compares the position, size,
font and colour of every visible element, the page text, and the pixels.

Results from the last run are in [`docs/comparison/`](docs/comparison/).

Other scripts:

- `node tools/fetch-assets.mjs` re-downloads the stylesheets, fonts and images into `public/`.
- `node tools/capture.mjs <url> <outDir> [width]` saves a full-page screenshot, the rendered
  HTML and every network response of a page.
