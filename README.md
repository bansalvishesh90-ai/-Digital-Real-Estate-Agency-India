# Digital Estate India

Responsive, mobile-first React landing page with residential concept cards and a local registration-interest form. Property concepts are illustrative; the page makes no listing, booking or payment claims, and has no backend.

## Setup

Requires Node.js 20+.

```bash
npm install
npm run dev        # development server
npm run lint       # ESLint (Airbnb)
npm run build      # production build to dist/
npm run preview    # serve the production build
```

## Dependencies

| Package | Version |
| --- | --- |
| react, react-dom | 18.3.1 |
| prop-types | 15.8.1 |
| vite | 5.4.21 |
| @vitejs/plugin-react | 4.7.0 |
| eslint | 8.57.1 |
| eslint-config-airbnb | 19.0.4 |
| eslint-plugin-import / jsx-a11y / react / react-hooks | 2.32.0 / 6.10.2 / 7.37.5 / 4.6.2 |

`prop-types` is added because the Airbnb rule set requires props to be declared.

## Component structure

```
src/
  App.jsx                    page composition and selected-property state
  main.jsx, base.css         entry point, tokens, container, shared button
  properties.json            property data
  components/
    Header.jsx/.css          logo, primary nav, mobile Menu toggle
    Hero.jsx/.css            eyebrow, H1, copy, CTA, hero image
    PropertyList.jsx/.css    "Featured properties" section and grid
    PropertyCard.jsx/.css    single property card, Register interest link
    Registration.jsx/.css    validated form and aria-live status
    Footer.jsx/.css          About anchor, brand line
public/images/               WebP artwork
```

## Behaviour

- Navigation: Properties `#properties`, About `#about`, Register interest `#register`. On mobile the Menu button toggles the navigation (`aria-expanded`), closes on Escape or link selection.
- A card's Register interest link selects that property in the form and moves to `#register`.
- Form: Name (2–80 trimmed characters), Email (valid format), Property preference (required). Invalid submit shows per-field errors and focuses the first invalid field. A valid submit shows "Interest details reviewed. No information has been sent." in an `aria-live` region. Entered values are held only in component state; nothing is stored, sent or logged.

## Test results

See `TEST_CHECKLIST.csv` and `EVIDENCE/`.

- Environment: Chrome (headless, system install), Node 22.23.5, npm 10.9.9.
- `npm run lint`: passes with no errors. `npm run build`: succeeds.
- Lighthouse 13.6.0 (mobile profile, production preview): Performance 100, Accessibility 100, Best Practices 100, SEO 92. LCP 1.6 s, TBT 0 ms, CLS 0.
- No horizontal overflow at 320, 375, 768, 1024 and 1440 px.
