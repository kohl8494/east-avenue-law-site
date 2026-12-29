# eastavenue.law: Astro site

Replacement for the WordPress site at https://eastavenue.law (East Avenue Law; business law, litigation and IP in Idaho). URLs match the WordPress slugs to preserve SEO.

See also @AGENTS.md (Astro's own agent notes).

## Stack
- Astro (static) + Tailwind CSS v4 (tokens in `src/styles/global.css` via `@theme`)
- Fonts: EB Garamond (text) and Josefin Sans (spaced uppercase labels) via @fontsource
- `@astrojs/sitemap`; `site` is https://eastavenue.law

## Where things live
- `src/data/site.ts`: phone, email, hours, offices, nav, practice summaries, footer notice. **Edit firm details here only.**
- `src/data/home.ts`: homepage wording (also used by /ketchum/ and /coeur-dalene/).
- `src/content/practice/*.md`: the three practice pages. Filename = URL slug. Rendered by `src/pages/[practice].astro`.
- `src/components/HomeTemplate.astro`: homepage and city pages (`ketchum`, `coeur-dalene`, `boise-business-attorney`).
- `src/pages/about.astro`, `src/pages/contact.astro`
- `src/scripts/campaign.ts`: campaign links (`?c=code` or `?utm_campaign=code`) add a hidden `campaign` field to the forms, which the firm's CRM reads from the form email. Loaded by `Layout.astro`.
- `src/assets/`: images (Astro converts them to WebP at build time). `public/logo.png` is the original logo (used in structured data).

## Brand rule
- The site presents East Avenue Law as a firm brand only. Do not name or picture the attorney in text, alt text, metadata, structured data or image filenames. The one exception is the registered entity name in the footer disclosure (`site.legalName`).
- It is a solo practice: no "we/us/our", and nothing that suggests more than one lawyer (Idaho RPC 7.1, 7.5(d)). Use "the firm" or "the practice". The site does not state that it is a solo practice (John's choice, 2026-12-29), so keep the wording singular.
- Do not present deals or experience from before the firm as the firm's own matters.

## Design rules
- Must look clearly different from kohl.law (which uses warm paper, burgundy and Goudy). Inspiration: the restrained feel of clarelocke.com, not its branding.
- White and cool stone (`bg-stone`) backgrounds; navy ink `#0f1d38` from the East Avenue logo for headings, buttons and dark bands; brass `#b08d4f` only for hairline rules and small labels. No burgundy.
- Headings are regular-weight serif; labels/nav are `label` (Josefin Sans, uppercase, tracked).

## SEO
- `src/layouts/Layout.astro`: robots, canonical, Open Graph, JSON-LD from `src/lib/schema.ts`.
- Descriptions match WordPress/Yoast. Several Yoast titles were slugs (e.g. "about-east-avenue-law-idaho-business-litigation-attorney"), so those pages got readable titles; see TODO(confirm) comments.
- `public/_redirects`: old Yoast sitemap URLs → `/sitemap-index.xml`. `public/_headers`: noindex on `*.pages.dev`.

## Open items before launch
- Contact form: create a Formspree form for eastavenue.law and put its ID in `site.formspreeId`.
- Attorney review: contact-form notice and footer advertising notice are DRAFTS adapted from kohl.law.
- Confirm: copyright year (2018, as on WordPress), the hero sentence, and the changed page titles. Tagline "Counsel and advocacy for businesses." chosen by John (2026-12-04).
