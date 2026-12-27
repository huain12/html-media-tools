# PlayTag — HTML Media Generator Tools

Independent premium website with exactly 3 tools:

1. **HTML Audio Player Generator** `/html-audio-player-generator/` — MP3/OGG/WAV URL, title/artist, controls, autoplay, loop, muted, preload, second-source fallback, responsive width, live preview, copy/download.
2. **HTML Video Player Generator** `/html-video-player-generator/` — MP4/WebM URL, poster, width/height, responsive 16:9 wrapper, controls/autoplay/loop/muted/playsinline, second source, live preview, copy/download.
3. **YouTube Embed Code Generator** `/youtube-embed-code-generator/` — watch/Shorts/live/youtu.be URL or raw ID, dimensions, responsive embed, fullscreen, youtube-nocookie privacy mode, start time, controls, autoplay (muted), loop, live preview, copy/download.

## Global master requirements applied
- Unique brand **PlayTag**, unique lime/sky/yellow palette on deep navy, unique logo + favicon (play triangle), Georgia display typography.
- Unique browser theme-color: dark `#07131f`, light `#f2f9e8` (separate media queries).
- Smooth animations everywhere: animated gradient background, hero shine, floating icons, card hover lift, scroll-reveal, button micro-interactions, mobile nav transition, dark/light transition; `prefers-reduced-motion` respected.
- Ads on **every page** (top / middle / bottom), clearly marked, separate from tool controls. Real approved huain12.github.io Adsterra banner units (728×90 / 300×250 / 468×60, 320×50 on mobile) in isolated lazy-loaded iframes; no popunder/social bar so previews are never interrupted. Ad creative render to be verified after deploy.
- **10 original SEO articles** under `/articles/…` with unique titles/descriptions, long-tail keywords, H1/H2 structure, internal links to tools + related articles, Article schema, author/date.
- SEO: unique title/description/keywords/canonical/OG/Twitter every page, SoftwareApplication schema (tools), FAQ schema (tool pages), BreadcrumbList + visible breadcrumbs, sitemap.xml (19 URLs), robots.txt, custom 404, GA `G-EQZFM4MF0B`, GSC/Bing verification placeholder comment in head.
- Pure HTML/CSS/vanilla JS, no React/Tailwind/backend/paid APIs, mobile-first, GitHub Pages compatible.

## Structure
```
site/            <- deploy this folder's contents to repo root
  index.html, 404.html, favicon.svg, sitemap.xml, robots.txt
  html-audio-player-generator/ html-video-player-generator/ youtube-embed-code-generator/
  articles/ (index + 10 articles)
  about/ privacy-policy/ terms/ contact/
  assets/ style.css tools.js app.js ads.js
gen.py           <- regenerates site/ (python3 gen.py)
test.js          <- node test.js (609 checks)
html-media-tools.zip <- site-root zip for upload + extract workflow
```

## Deployment (GitHub Pages)
1. Create public repo `huain12/html-media-tools`.
2. Upload `html-media-tools.zip` + extract workflow (PackSize pattern) or upload `site/` contents to repo root.
3. Settings → Pages → Deploy from branch `main` / root.
4. Live URL: https://huain12.github.io/html-media-tools/
5. Verify home + 3 tool pages, then GSC/Bing verification + sitemap submit, then ad creative render check (phone screenshot).

## Tests
`node test.js` — 609 passed, 0 failed (tool logic incl. YouTube ID parsing for watch/Shorts/youtu.be, nocookie/start/loop params, responsive ratios, escaping, javascript: URL blocking; all 20 pages title/meta/canonical/OG/Twitter/theme-color/favicon/ads; all internal links resolve; sitemap 19 URLs; 10 articles with Article + Breadcrumb schema). Local server: all routes HTTP 200. Copy/download wired (clipboard + fallback, Blob) — real click test after deploy.
