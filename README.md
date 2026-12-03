# AIU Frontend System

The new website for American International University (Kuwait), built with Next.js
(App Router, TypeScript). It replaces the old site at <https://www.aiu.edu.kw/>.

**Phase 1 (this repository today):** every page of the old site migrated, with the same
content, layout and behaviour. **Phase 2:** an in-house CMS that becomes the content source.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
# or a production build
npm run build && npm start
```

## What is migrated

- **527 pages:** the homepage plus 526 inner pages (382 news posts, 68 academics pages,
  admissions, student life, careers, art-contest gallery, library, about, and so on).
- **38 redirects:** old URLs that only forwarded to another page keep doing so.
- **Old pagination links** such as `/news?p=2` redirect to `/news/page/2`.
- **All media:** 2,262 images, PDFs and scripts that the pages use, copied into `public/`
  so nothing depends on the old site or its vendor's storage.
- **E-mail addresses:** the old site hid them behind Cloudflare obfuscation; here they are
  plain `mailto:` links.

## How it is put together

| Path | What it holds |
| --- | --- |
| `app/(home)/` | The homepage, rebuilt as React components |
| `app/(site)/[...slug]/` | One template that renders every inner page from its content file |
| `components/` | Header, footer, chatbot and the homepage sections |
| `content/pages/*.json` | One file per migrated page: title, description, body classes, main content |
| `content/index.json`, `content/redirects.json` | Route list and old-URL redirects |
| `lib/content.ts` | The only module that reads `content/`; swap it for the CMS in phase 2 |
| `public/stylesheets`, `public/javascripts`, `public/images` | The old site's CSS, fonts, scripts and theme images, at their original paths |
| `public/media` | Uploaded images and documents (hero slides, news photos, PDFs) |
| `tools/` | Crawl, content-build, check and comparison scripts |

Every page of the old site had the same header and footer, so those are shared React
components. The main content of each inner page is the old page's markup, kept with its
original class names so the original stylesheets apply unchanged. That markup includes the
old CMS's block scripts (sliders, accordions, galleries, video players), which run on top of
the jQuery libraries loaded in `components/SiteHead.tsx`. Because of this, links are plain
`<a>` full page loads rather than Next.js `<Link>`.

## Not working yet (needs a backend)

- **Enquiry forms** on `/contact`, `/about/campus` and `/partnerships` posted to the old CMS.
  Submitting one now shows a "not connected yet" notice instead of failing.
- **Site search** (header search box) posted to the old site's search and has no equivalent yet.
- **One link was already broken on the old site:** `/academics/science`, linked from
  `/academics/english`.

## Differences from the old site

- **No analytics or ad tags.** Google Tag Manager/Analytics, Hotjar, and the Facebook and
  Snapchat pixels are left out; add the new site's own tags when it goes live.
- **The "Ask Sanad" chatbot is the live hosted widget**, loaded with the same public embed
  settings. Set `NEXT_PUBLIC_DISABLE_CHATBOT=1` to leave it out.
- **Fonts:** Komet comes from the university's Adobe Fonts (Typekit) kits and Source Sans Pro
  from Google Fonts, as on the old site. Add the new domain to the Adobe Fonts kit settings,
  or the headings will fall back to another font.
- **Embedded content stays external:** YouTube and Vimeo videos, Heyzine flipbooks, the
  BambooHR job board and Google Maps load from their own services, as before.

## Re-running the migration

The old site must still be online for these.

```bash
node tools/crawl.mjs <crawlDir>                    # download every page's HTML (throttled, resumable)
node tools/build-content.mjs <crawlDir> --assets   # write content/ and download media into public/
node tools/check-site.mjs http://localhost:3000    # every page 200, no missing assets, text matches
```

## Checking against the old site

With the app running on port 3000:

```bash
node tools/compare.mjs ./comparison 1440 https://www.aiu.edu.kw/admissions http://localhost:3000/admissions
```

This opens both pages in Chrome at the same width and writes a report plus
`side-by-side-w<width>.png` (old | new | differences). It compares the position, size, font and
colour of every visible element, the page text, and the pixels. Homepage results at four
widths are in [`docs/comparison/`](docs/comparison/).

Other scripts:

- `node tools/fetch-assets.mjs` re-downloads the homepage's stylesheets, fonts and images.
- `node tools/capture.mjs <url> <outDir> [width]` saves a full-page screenshot, the rendered
  HTML and every network response of a page.
