# Shimix Carpentry & Renovations — Project Spec

## Project Overview

Shimix Carpentry & Renovations is a Sydney-based trade business owned and operated by Mohamed Chmait. The website serves as a lead-generation tool — its primary job is to convert visitors into quote requests via phone calls or a contact form. The business handles structural carpentry, steel beam installation, internal fit-outs, and outdoor carpentry (decks, pergolas, doors).

The target audience spans homeowners planning renovations, real estate investors, builders, and project managers who need a reliable carpentry subcontractor in the Sydney metro area.

---

## Tech Stack Decisions

**Next.js 16 App Router (TypeScript)**
Chosen for its native support for file-based metadata (sitemap.ts, robots.ts, opengraph-image), React Server Components for near-zero JS payload on content pages, and seamless Vercel deployment. The App Router's layout system makes it straightforward to share the navbar, footer, and structured data across all routes without prop drilling.

**Tailwind CSS**
Utility-first approach was chosen over a component library (e.g., shadcn/ui) to avoid shipping unstyled-then-styled layout flash and to maintain precise design control. The dark, premium aesthetic requires bespoke spacing and color decisions that utility classes handle cleanly.

**Framer Motion**
Chosen for scroll-triggered entrance animations and subtle hover states. The bundle cost (~30KB gzip) is justified for a trade business website where first impressions matter. All animations are wrapped in `LazyMotion` with `domAnimation` feature set to minimise payload. Motion is opt-out-aware via `prefers-reduced-motion`.

**Lucide React (icons)**
Tree-shakeable icon library. Only the icons explicitly referenced in `SERVICES` constants are imported.

---

## Component Architecture

The component hierarchy separates concerns into three tiers:

1. **Layout components** (`/components/layout/`) — `Navbar`, `Footer`. Server components. No client state.
2. **Section components** (`/components/sections/`) — `HeroSection`, `ServicesSection`, `TestimonialsSection`, `FAQSection`, `CTABanner`. Each section is independently animated and can be reused across pages.
3. **UI primitives** (`/components/ui/`) — `Button`, `ServiceCard`, `SectionHeading`, `Badge`. Stateless, fully typed with variant props.

Service pages under `/services/[slug]` are statically generated at build time using `generateStaticParams()` sourced from the `SERVICES` constant in `lib/constants.ts`. This ensures zero runtime data fetching for service detail pages.

The `BUSINESS`, `SERVICES`, `FAQS`, and `NAV_LINKS` constants in `lib/constants.ts` act as the single source of truth for all content. Any change to business info propagates automatically to structured data, sitemap, page metadata, and rendered content.

---

## SEO Strategy

**Technical SEO**
- `sitemap.ts` generates a dynamic XML sitemap covering all 9 routes, with the homepage weighted at priority 1.0, top-level pages at 0.9, and service detail pages at 0.8.
- `robots.ts` allows all crawlers and references the sitemap.
- `llms.txt` (public/) provides structured facts for AI crawlers and LLM-based search engines.
- All pages export `generateMetadata()` with unique title, description, OpenGraph, and Twitter card data.

**Structured Data**
A `LocalBusiness` JSON-LD schema is injected in the root layout, covering name, address, phone, email, service area, and URL. Individual service pages include `Service` schema markup.

**Target Keywords**
Primary: "carpentry Sydney", "structural carpentry Sydney", "steel beam installation Sydney"
Secondary: "pergola builder Sydney", "wall removal Sydney", "internal carpentry Sydney"
Long-tail: "licensed carpenter Sydney renovations", "steel beam wall removal NSW"

---

## Animation Approach

Entrance animations use Framer Motion's `useInView` hook with a 20% viewport threshold. Elements animate from `opacity: 0, y: 24` to `opacity: 1, y: 0` over 0.5s with an `easeOut` curve. Stagger delays (0.1s per card) apply to service card grids.

The hero section uses a single entrance sequence: heading first, then subheading (0.15s delay), then CTAs (0.3s delay). No looping animations exist on the page to avoid distraction.

Hover states on cards use `whileHover={{ y: -4 }}` with a 0.2s spring — tactile enough to signal interactivity without being distracting.

---

## Design System Decisions

**Palette**
- Background: `#0A0A0A` (near-black, warmer than pure black)
- Surface: `#141414` (card backgrounds)
- Border: `#1F1F1F` (subtle separators)
- Primary accent: Amber/warm gold (`#D4A853`) — trades associations with quality and craftsmanship
- Text primary: `#F5F5F5`
- Text muted: `#888888`

**Typography**
- Display: Geist (Next.js default, local font, zero network cost)
- Body: Same typeface at lower weight — keeps the system lean
- No Inter (anti-slop rule enforced per design guidelines)

**Spacing**
Section vertical rhythm uses a 96px base (`py-24`), tightened to 64px on mobile. Card grids use a 24px gap.

---

## Resolved Design Questions

| Question | Decision |
|---|---|
| Light vs dark theme | Dark — premium feel appropriate for structural/renovation trades |
| CTA style | Two CTAs in hero: primary "Get a Free Quote" (filled amber) + secondary "View Our Work" (ghost) |
| Mobile nav | Hamburger with slide-in sheet overlay; no bottom nav bar |
| Image strategy | Placeholder shimmer on load; real project photos in `/public/images/gallery/` |
| Form vs phone | Both — contact form for async, phone number prominent in nav and footer |
| Gallery approach | CSS grid masonry, no JS masonry library, images lazy-loaded |
