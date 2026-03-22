# Shimix Website — Devil's Advocate Critique

A candid assessment of risks, gaps, and what's working. Meant to be read before the site goes live.

---

## Design Risks

**Dark theme alienating older demographics**
Residential renovation clients skew older — 40s to 60s homeowners are a significant customer segment. Dark interfaces consistently test worse with this group due to contrast sensitivity and unfamiliarity. The dark theme signals "tech startup" more than "trusted local tradesperson". A light or neutral theme would likely convert better with the actual target audience. The premium aesthetic rationale is real, but it's competing with accessibility and audience fit.

**Amber accent is a gamble**
Warm gold reads well on dark backgrounds in isolation, but on mobile under varied lighting conditions (outdoors, in direct sunlight) contrast ratios can fall below WCAG AA thresholds. This needs to be tested with the actual hex values, not assumed safe.

**No photography = no credibility**
The current setup assumes real project photos will be provided. If the gallery ships with placeholder content or a thin selection of images, the entire site's trustworthiness collapses. A carpentry business lives or dies by visual proof of work. This is the single highest risk item on the list.

---

## Technical Risks

**Framer Motion bundle cost on mobile**
~30KB gzip is non-trivial on a 3G connection. The `LazyMotion` + `domAnimation` approach helps, but the animations on this site are not complex enough to require Framer Motion. CSS `@keyframes` with `animation-timeline: view()` or simple Tailwind transition classes would achieve 90% of the same effect at zero JS cost. The Framer Motion dependency should be reconsidered for a static content site.

**No ISR or caching strategy documented**
All pages are static, which is correct. But there's no explicit `revalidate` configuration or cache-control strategy documented. If content changes — new services, updated FAQs — the deployment pipeline needs to handle cache invalidation. Currently this is an implicit assumption.

**Image optimisation gap**
The `next/image` component handles optimisation, but if gallery images are uploaded without size constraints, the site will attempt to optimise very large files at request time. A maximum file size convention and a defined set of breakpoints for `sizes` prop need to be established before launch.

---

## SEO Risks

**No blog or editorial content**
The sitemap has 9 pages. All are service or utility pages. There is no content strategy to attract organic search beyond direct brand queries. Competitors with blogs covering "how much does a deck cost in Sydney" or "do I need council approval for a pergola NSW" will outrank this site on informational queries that drive high-intent leads. The absence of a blog is a deliberate scope decision, but it means paid search or referrals must carry all acquisition weight.

**Thin service pages**
Each service page currently has a slug, a name, and two description strings from `constants.ts`. That's under 100 words of unique content per page. Google's helpful content system actively downgrades thin pages. Each service page needs at minimum 400–600 words of unique, useful content covering process, materials, timelines, and FAQs specific to that service.

**No Google Business Profile integration**
The website has no link to, or schema reference for, a Google Business Profile listing. For a local trades business, the GBP listing is often the first search result. If the listing doesn't exist or isn't verified, local pack rankings will suffer regardless of website quality.

---

## Business Risks

**No reviews or social proof**
There are no testimonials, star ratings, or review embeds anywhere in the current spec. For a trade business, reviews are the primary trust signal — more important than design quality or technical sophistication. Even three to five real quotes from past clients would significantly improve conversion. Google Reviews embed or a simple static testimonials section should be treated as a launch-blocking requirement, not a post-launch enhancement.

**No online booking or scheduling**
The contact form and phone number are the only conversion paths. Many potential clients — especially younger homeowners — will not pick up the phone or wait for an email reply. A Calendly embed or simple scheduling widget for free quote consultations would reduce friction substantially.

**No pricing indication**
"Free quotes" is a CTA, not pricing transparency. Visitors have no idea if Shimix is in their budget before they contact. Adding even a rough guide ("Decks from $X", "Beam installation from $X") would pre-qualify leads and reduce wasted quote appointments.

---

## UX Gaps

**No live chat or instant response signal**
There is nothing on the site indicating response time. A simple "We typically respond within 2 hours" or a WhatsApp chat button would increase contact form submissions by removing uncertainty about what happens after clicking submit.

**Contact form success state**
The spec does not define what happens after a form is submitted. A dedicated `/thank-you` page (rather than an inline success message) allows Google Analytics conversion tracking and gives users a clear endpoint.

---

## What Was Done Well

The technical foundation is sound. Using `SITE_URL`, `BUSINESS`, and `SERVICES` constants as a single source of truth is the right call — it prevents content drift across metadata, structured data, and rendered pages. The sitemap and robots configuration are correct. The decision to use static generation for service pages is appropriate for a site with no dynamic data. The `llms.txt` file is a forward-thinking addition that positions the site well for AI-driven search. The component tier separation (layout / sections / primitives) is clean and will make future maintenance straightforward.
