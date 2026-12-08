# Gori Shop: Web Performance & SEO lab

A small Next.js app used to practise frontend performance and technical SEO
step by step. The `baseline` commit is **intentionally unoptimized** so every
improvement can be measured before and after.

## Stack

Next.js 16 (App Router, Cache Components), React 19, TypeScript, MUI, Zustand.

## Pages

| Route | What it simulates | Baseline problems (on purpose) |
| --- | --- | --- |
| `/` | Public product listing | Whole page is a Client Component; data fetched in `useEffect`; full `lodash` + `moment` + chart library in the first bundle; 2400px images via plain `<img>` without dimensions |
| `/products/[slug]` | Public product page (needs SEO) | Product fetched in the browser, so name/description are missing from the HTML; no per-page metadata, Open Graph, canonical, sitemap or JSON-LD; hero image not preloaded |
| `/admin/gradebook` | Internal Excel-like gradebook | 2,000 x 10 inputs rendered at once; one state object so every keystroke re-renders every cell; autosave on every keystroke |
| `/api/products` | Product API | Extra round trip before any content appears |

## Scripts

```bash
npm install
npm run dev            # development
npm run build && npm start   # production (always measure this, never `next dev`)
npx next analyze       # Next.js Bundle Analyzer (Turbopack)
```

## How to measure

1. `npm run build && npm start`
2. Chrome DevTools > Lighthouse > **Mobile**, incognito, run 3 times, keep the median.
3. Record LCP, CLS, TBT, Performance score and First Load JS from the build output.
4. Commit each optimization separately so `git checkout <commit>` can reproduce any measurement.
