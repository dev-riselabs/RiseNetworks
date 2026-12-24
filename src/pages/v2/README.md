# V2 Pages Guide (`/v2`)

This folder contains the rebuilt **V2** pages served under the `/v2` route prefix so the new design can be built and reviewed in parallel without affecting the existing `/` site.

---

## 1. Routing & Layout Architecture

Existing pages and V2 pages **share the same header (`NavBar`)** and use **different footers**.

### `src/components/layout/Layout.tsx`
Updated to support React Router nested routes via `<Outlet />` and an optional `footer` prop:
- `children?: React.ReactNode` — keeps backward compatibility if used as a wrapper.
- `footer?: React.ReactNode` — overrides the default `<Footer />` when passed.
- Always renders `<NavBar />`, `<main>{children ?? <Outlet />}</main>`, and `{footer ?? <Footer />}`.

### `src/components/layout/V2Footer.tsx`
Dedicated footer rendered on all `/v2/*` routes, exported from `src/components/layout/index.ts`. Includes the Rise Networks footer logo & tagline, 4 structured link columns (`MEET RISE`, `WHAT WE DO` / `GET IN TOUCH` / `NEWSROOM`, `TECH ACADEMY`, `KNOWLEDGE HUB`), the right-hand orange-bordered contact & **NGOsource** Equivalency Determination card (`/logo/ngo_source_logo.png`), and the bottom copyright/terms/social bar.

### `src/App.tsx`
Routes are split into two layout route groups:
- **Existing routes:** Wrapped in `<Route element={<Layout />}>` (renders `NavBar` + original `Footer`).
- **V2 routes:** Wrapped in `<Route path="/v2" element={<Layout footer={<V2Footer />} />}>` (renders `NavBar` + `V2Footer`).
  - `/v2` (`index`) renders lazy-loaded `src/pages/v2/Home.tsx`.
  - `/v2/programs` renders lazy-loaded `src/pages/v2/Programs.tsx`.
  - `/v2/ai-for-industries` renders lazy-loaded `src/pages/v2/AiForIndustries.tsx`.
  - `/v2/ai4elections` renders lazy-loaded `src/pages/v2/Ai4Elections.tsx`.
  - `/v2/civix-ai` renders lazy-loaded `src/pages/v2/CivixAi.tsx`.

---

## 2. Reusable Theme Tokens & Styles (`src/index.css`)

- **Font — Space Grotesk:** Imported from Google Fonts and registered in `@theme` as `--font-space`, exposing the Tailwind utility class **`font-space`**.
  - Existing fonts (`font-sans` for Inter, `font-bricolage` for Bricolage Grotesque) remain unchanged.
- **V2 Color Tokens (`@theme`):**
  - `--color-v2-slate`: `#DEE3EB` (`bg-v2-slate` / `text-v2-slate`)
  - `--color-v2-mint`: `#E3F3EC` (`bg-v2-mint`)
  - `--color-v2-peach`: `#FAE9E2` (`bg-v2-peach`)
  - `--color-v2-cream`: `#FFF8F2` (`bg-v2-cream`)
  - `--color-v2-badge-text`: `#7C2D12` (`text-v2-badge-text`)
  - `--color-v2-purple`: `#782B7E` (`bg-v2-purple`)
  - `--color-v2-orange`: `#FF6B00` (`bg-v2-orange`)
  - `--color-v2-coral`: `#E97546` (`bg-v2-coral`)
  - `--color-v2-amber`: `#F18338` (`text-v2-amber`)
  - `--color-v2-sand`: `#F4EAD8` (`bg-v2-sand`)
  - Reused existing tokens: `--color-primary` (`#EE7747`), `--color-partner-blue` (`#29ABE2`), and testimonial tokens (`--color-testimonial-badge-bg`, `--color-testimonial-badge-border`, `--color-testimonial-badge-text`, plus added `--color-testimonial-card: #1EA359`).
- **Reusable Background Utility — `.bg-v2-hero`:**
  - Combines a subtle `64px × 64px` square grid overlay with multi-point pastel radial/linear gradients blending `#FAE9E2`, `#DEE3EB`, and `#E3F3EC`.

---

## 3. V2 Home Page (`src/pages/v2/Home.tsx`)

### Section A: Hero (`.bg-v2-hero`)
Uses a `12`-column responsive grid (`lg:grid-cols-12 items-stretch`) split **`7 / 5`** on desktop so the right photo container stretches vertically to match the full left column (from the top of the badge down to the bottom of the metrics row).

- **Left Column (`lg:col-span-7`):**
  - **Badge (`Skills · Ethics · Impact · Inclusion`):** `font-sans` (Inter), `#7C2D12` text, `#FFFFFF` background, `1px` semi-transparent `#EE7747` border (`border-[#EE7747]/40`).
  - **Headline:** `font-space` (Space Grotesk), locked into 4 lines with *Human Centred Innovation* highlighted in `text-primary` (`#EE7747`).
  - **Description Paragraph:** `font-sans` (Inter).
  - **CTAs:** *Explore programmes →* (primary pill → `/programs`) and *Watch Our Story* (outlined pill → `/videos`).
  - **Metrics Row (`heroMetrics`):** Numbers (`1,000 +`, `20 +`, `30 +`) in `font-space`; labels in `font-sans`.
- **Right Column (`lg:col-span-5`):**
  - Main photo: `/images/gov_1.jpg` inside an elongated rounded container (`h-full` on desktop, `object-cover object-[20%_center]`).
  - Decorative accents: purple L-frame (`#782B7E`) behind top/right, orange circle (`#FF6B00`) at top-left, blue rounded plus SVG (`#29ABE2`) at bottom-right.
  - Floating bottom-left white label card: *Africa Next AI Fellowship / (Next cohort date)*.
- **Bottom 3-Card Highlights Grid (`heroHighlights`):**
  - *AI Education*, *Ethical Tech Policy*, and *Community Innovation*.
  - Titles use `font-space`; descriptions use `font-sans`.

### Section B: Who We Are (`bg-[#FFF8F2]`)
- **Eyebrow:** Horizontal `#EE7747` bar + uppercase `RISE NETWORKS` (`font-sans`).
- **Heading:** **Only** `Who we are` uses **`font-space`** (Space Grotesk); the eyebrow, paragraph, and CTA button all use **`font-sans`** (Inter).
- **Staggered 2-Column Media Layout (`md:grid-cols-12`):**
  - Left (`md:col-span-7`): *Know more about us →* button (links to `/about-us`) above `/images/home_hero_img_1.png`.
  - Right (`md:col-span-5`): `/images/home_hero_img_2.png` aligned with the top of the button.
- **Decorative SVG:** Exact concentric-circle orange stroke SVG (`viewBox="0 0 472 221"`, `#EE7747`) anchored at the bottom-right corner behind the content (`z-0`).

### Section C: Our Vision & Our Mission (`bg-white`)
- **2-Column Full-Bleed Image Cards (`md:grid-cols-2`):**
  - First card (`OUR VISION`): `/images/why_rise_networks.png` with dark moody overlay (`bg-black/62`).
  - Second card (`OUR MISSION`): `/images/gov_1.jpg` with dark moody overlay (`bg-black/72`).
- **Floating Glassmorphic Panel:** Uses `bg-white/[0.08] backdrop-blur-md border border-primary/55` anchored near the bottom of each card (`flex items-end`).
- **Typography:** **Only** `OUR VISION` and `OUR MISSION` titles use **`font-space`** (Space Grotesk); the body paragraphs use **`font-sans`** (Inter).

### Section D: Impact Stats Banner (`bg-primary`)
- Rounded `bg-primary` (`#EE7747`) 4-column banner displaying `25k+`, `25+`, `10+`, and `Trusted By`.
- **Typography:** Titles use **`font-space`** (Space Grotesk); descriptions use **`font-sans`** (Inter).

### Section E: Our Approach (`bg-white`)
- **Heading & Intro:** `Our Approach` in **`font-space`**; description paragraph in **`font-sans`**.
- **3-Column Cards (`md:grid-cols-3`):**
  - `01` **People** (`bg-footer-bg` / `#141416`)
  - `02` **Technology** (`bg-primary` / `#EE7747`)
  - `03` **Society & Institutions** (`bg-footer-bg` / `#141416`)
- **Typography:** Numbers (`01`, `02`, `03`) and card titles use **`font-space`**; descriptions use **`font-sans`**.
- **Accent SVG:** Semi-transparent white ring SVG (`viewBox="0 0 163 114"`, `strokeOpacity="0.6"`) anchored at the bottom-right corner of each card.

### Section F: Six Programme Pillars (`bg-v2-cream`)
- **Typography:** Main heading (*We deliver our work through 6 interconnected programme pillars.*) and the 3 pillar titles use **`font-space`** (Space Grotesk); the eyebrow (`SIX PROGRAMME PILLARS`), `PILLAR 01`–`03` labels, descriptions, and *View all programme pillars →* button use **`font-sans`** (Inter).
- **3-Column Bordered Grid:** `border-primary/55` outer/divider borders with a thick `border-t-primary` top bar displaying Pillars 01–03.
- **Decorative SVGs:** Top-right (`588×190`), bottom-left (`470×150`), and bottom-right (`318×168`) orange concentric-circle SVGs (`#EE7747`) behind the content (`z-0`).

### Section G: Flagship Programmes Slider (`src/components/v2/FlagshipProgrammesSlider.tsx`)
- Full-bleed interactive showcase banner with dark gradient overlay and background photos from `public/images/`.
- **Controls:** Previous/Next arrows, live progress bar (`(activeIndex + 1) / 7`), Play/Pause autoplay toggle (`6s` interval), and 7 clickable selector cards (`01`–`07`).
- **Typography:** Section heading, slide number, and slide title use **`font-space`**; descriptions, controls, and card labels use **`font-sans`**.

### Section H: How We Create Impact (reuses `src/components/ui/InteractiveFeatureList.tsx`)
- Extended `InteractiveFeatureList` with optional `headingFontClass` (default `'font-bricolage'`) and `showImageOverlay` (default `true`) so existing V1 pages remain untouched.
- V2 passes `headingFontClass="font-space"` and `showImageOverlay={false}` with `/images/hero_where_we_create_impact.png` across the 6 impact rows.

### Section I: Our Partnerships (`bg-white`)
- **Typography:** Heading (`Our Partnerships`) uses **`font-space`**; description paragraph and *Partner with Rise Networks →* button use **`font-sans`**.
- **4×4 Bordered Logo Grid:** Reuses `/logo/ford_foundation_logo.png`, `/logo/microsoft_logo.png`, `/logo/canon_logo.png`, and `/logo/kpmg_logo.png` in a crisp single-border cell grid (`border-neutral-100`).

### Section J: Our Commitment Banner (`bg-primary`)
- **Typography:** Main heading (*Technology must serve humanity. Africa must help shape what comes next*) uses **`font-space`**; eyebrow (`OUR COMMITMENT`) and body paragraph use **`font-sans`**.
- **Decorative SVGs:** Top-right (`588×225`) and bottom/diagonal-right (`318×242`) semi-transparent white concentric-circle SVGs (`strokeOpacity="0.75"`).

### Section K: Testimonials (reuses V1 card via `src/components/ui/TestimonialsSection.tsx`)
- Mirrors the V1 testimonial card markup, `/images/home_testimonial_bg.png` background, quote SVGs, Prev/Next circular buttons, and default 3 testimonials in a reusable `TestimonialsSection` component (with optional `avatar` field on `TestimonialItem`), leaving `src/pages/Home.tsx` untouched.
- V2 passes `headingFontClass="font-space"` so **Real users. / Real results.** renders in **Space Grotesk** while the badge, subheading, quote, author name, and role render in **`font-sans`** (Inter).
- Uses theme tokens `bg-testimonial-card`, `text-testimonial-card`, and `bg-testimonial-badge-bg` / `border-testimonial-badge-border` / `text-testimonial-badge-text`.

### Section L: Footer CTA (`src/components/ui/CtaCard.tsx`)
- Reuses `CtaCard` with `overlapFooter={true}` overlapping cleanly into `V2Footer`.
- Extended `CtaCard` with optional `headingFontClass` (default `'font-bricolage'`); V2 passes `headingFontClass="font-space"` so **Ready to Shape Africa’s Tech Future?** uses **Space Grotesk**.

---

## 4. V2 Programmes Page (`src/pages/v2/Programs.tsx`) & Reusable Hero (`src/components/v2/V2PageHero.tsx`)

### `V2PageHero` Layout Component
Reusable orange hero banner layout for V2 inner pages:
- Renders a `bg-v2-cream` top header strip behind the shared absolute `NavBar`.
- Renders the full-bleed `bg-primary` banner with the top-left (`190×124`) and bottom-right (`155×150`) semi-transparent white concentric arc SVGs (`strokeOpacity="0.7"`).
- Accepts `title`, `description`, `image`, `imageAlt`, `titleFontClass` (defaults to `'font-bricolage'`), `bannerPaddingClassName`, `showBottomRightArc`, `fullBleedRight`, or custom `children`.

### Section A: Programmes Hero (`/v2/programs`)
- Uses `V2PageHero` with `titleFontClass="font-bricolage"` on **Programmes built for a changing continent.**, Inter (`font-sans`) on the subtitle paragraph, and `/images/v2/programmes_hero_img.png` on the right.

### Section B: Explore Flagship Programmes (`bg-v2-cream`)
- Eyebrow (`FLAGSHIP PROGRAMMES`) and descriptions/links use **`font-sans`** (Inter); section heading (**Explore our flagship programmes**) and all 7 card titles use **`font-space`** (Space Grotesk).
- 2-column grid displaying 6 square-image cards (`aspect-square`: `/images/gov_1.jpg`, `ai4elections.png`, `civix_ai.png`, `ai_childhood_project_img.png`, `/images/gov_1.jpg`, `make-mation_youth_festival_img.png`) and the 7th full-width spanning card (`md:col-span-2`, `aspect-[2480/1224]`, `her_safety_first_img.png`).
- Cards using PNGs with pre-rounded top corners skip outer top-radius clipping and keep `bg-white` on the text body below so corners render cleanly with no bleed.

### Section C: Six Programme Pillars (`bg-v2-cream`)
- Displays all **6 pillars** across two 3-column bordered rows (`PILLAR 01`–`03` and `PILLAR 04`–`06`), each with a thick `border-t-primary` top bar and `border-primary/55` dividers.
- Heading and pillar titles use **`font-space`** (Space Grotesk); eyebrow, labels, descriptions, and CTA use **`font-sans`** (Inter).
- Decorative orange concentric-circle SVGs (`#EE7747`) anchored at top-right (`588×190`), bottom-left (`355×139`), and bottom-right (`376×139`).

### Section D: Footer CTA (`src/components/ui/CtaCard.tsx`)
- Reuses `CtaCard` with `overlapFooter={true}` and `headingFontClass="font-space"` overlapping cleanly into `V2Footer`.

---

## 5. V2 AI in Industries Page (`src/pages/v2/AiForIndustries.tsx`)

### Section A: Hero (`/v2/ai-for-industries`)
- Reuses `V2PageHero` with `titleFontClass="font-bricolage"` on **AI in Industries for Africa / Townhall series**, Inter (`font-sans`) on the subtitle paragraph, and `/images/v2/ai_in_africa.png` sized generously for the wide Africa collage graphic.

### Section B: Flagship Programmes Overview (`bg-v2-cream`)
- Eyebrow (`FLAGSHIP PROGRAMMES`) and body paragraph use **`font-sans`** (Inter); heading (**A practical platform for meaningful change**) uses **`font-space`** (Space Grotesk).
- Displays `/images/v2/flagship_programmes.png` (`2480×1182`) with `w-full h-auto` to preserve its built-in rounded corners cleanly.

### Section C: Objective (reuses `src/components/ui/InteractiveAccordion.tsx`)
- Extended `InteractiveAccordion` with backward-compatible optional props (`headerAlign`, `headingFontClass`, `variant`, `showProgressRing`) so V1 remains untouched.
- V2 uses the default expanding V1 accordion behavior (`autoPlayInterval={5000}`, animated progress ring, collapsed inactive title tabs) with `headerAlign="left"`, `headingFontClass="font-space"`, `activeBgColor="bg-program-pillar-active"`, and `/images/partner_who_can_partner_img.png`.

### Section D: Focus Areas (`bg-v2-cream`)
- 2-column grid of all 8 AI focus areas (`AI in Education`, `AI in Healthcare`, `AI in Agriculture`, `AI in Governance`, `AI in Media & Communications`, `AI in Energy and Environment`, `AI in Finance`, `AI in Manufacturing`), using their pre-framed PNGs under `/images/v2/` (note filename `ai_in_goverance.png`).
- Titles use **`font-space`**; descriptions and `Coming Soon ↗` pills use **`font-sans`** (Inter).
- Decorative assets saved cleanly under `public/images/v2/`: `focus_wave_top_left.svg`, `focus_wave_bottom_left.svg` (mirrored for bottom-right because the supplied bottom-right SVG was truncated), plus lightweight `DotGridSvg` (`5×16` `#E97546` dot grids).

### Section E: Footer CTA (`src/components/ui/CtaCard.tsx`)
- Reuses `CtaCard` with `overlapFooter={true}` and `headingFontClass="font-space"` overlapping cleanly into `V2Footer`.

---

## 6. V2 #AI4Elections Hackathon Page (`src/pages/v2/Ai4Elections.tsx`)

### Section A: Hero (`/v2/ai4elections`)
- Reuses `V2PageHero` with `showBottomRightArc={false}`, `bannerPaddingClassName="py-0"`, and `fullBleedRight` so `/images/v2/ai4elections_hero_img.png` (`1120×942`, pre-cut left arc) sits flush against the top, right, and bottom edges of the orange banner.
- Headline uses **`font-bricolage`**; description uses **`font-sans`** (Inter).

### Section B: Flagship Programmes Overview (`bg-v2-cream`)
- Eyebrow (`FLAGSHIP PROGRAMMES`), description, and *Visit official #AI4Elections Hackathon website →* CTA button use **`font-sans`** (Inter); heading (**A practical platform for meaningful change**) uses **`font-space`** (Space Grotesk).
- Displays `/images/v2/flagship_programmes_image.png` (`2480×1182`) with `w-full h-auto block` to preserve its built-in rounded top-right corner.

### Section C: Image Gallery Carousel (`src/components/v2/V2ImageGallerySlider.tsx`)
- Reusable 2-column gallery slider with Prev/Next arrows, live progress track, and Play/Pause autoplay (`5s`), matching the control bar of `FlagshipProgrammesSlider`.
- Currently cycles through 6 slides of `/images/v2/flagship_img_small.png` (`1224×1182`, preserving its built-in rounded top-right corner).

### Section D: Objectives of the #AI4Elections Hackathon (reuses `src/components/ui/InteractiveAccordion.tsx`)
- Renders 6 expanding accordion items with `headerAlign="left"`, `headingFontClass="font-space"`, `activeBgColor="bg-v2-coral"` (`#E97546`), `defaultIndex={3}`, `autoPlayInterval={5000}`, and `/images/our_program_img.png`.

### Section E: Focus Areas (reuses `src/components/ui/InteractiveAccordion.tsx`)
- Extended `InteractiveAccordion` with optional `bgClassName`, `titleColorClassName`, and `inactiveTabClassName` props so V1 stays unchanged.
- Renders 5 expanding items on `bg-v2-sand` (`#F4EAD8`) with centered `text-v2-amber` (`#F18338`) **`font-space`** heading, `activeBgColor="bg-partner-blue"` (`#29ABE2`), `defaultIndex={1}`, and `/images/our_program_connected_ecosystem.png`.

### Section F: Footer CTA (`src/components/ui/CtaCard.tsx`)
- Reuses `CtaCard` with `overlapFooter={true}` and `headingFontClass="font-space"` overlapping cleanly into `V2Footer`.

---

## 7. V2 CIVIX AI Infrastructure Hub Page (`src/pages/v2/CivixAi.tsx`)

### Section A: Hero (`/v2/civix-ai`)
- Reuses `V2PageHero` with `showBottomRightArc={false}`, `bannerPaddingClassName="py-0"`, and `fullBleedRight` reusing `/images/v2/ai4elections_hero_img.png`.
- Headline uses **`font-bricolage`**; description uses **`font-sans`** (Inter).

### Section B: Flagship Programmes Overview (`bg-v2-cream`)
- Mirrors `/v2/ai4elections` Section B with **`font-space`** heading (**A practical platform for meaningful change**), `/images/v2/flagship_programmes_image.png` (`w-full h-auto block` preserving the built-in rounded top-right corner), CIVIX description copy, and the *Visit official CIVIX AI Infrastructure Hub website →* CTA button.

### Section C: Key Focus Areas and Objectives (reuses `src/components/ui/InteractiveAccordion.tsx`)
- Renders 4 expanding accordion items (`Information Integrity & Anti-Misinformation`, `Capacity Building & Training`, `Needs Assessment & Local Impact`, `Accountable Technology`) with `headerAlign="left"`, `headingFontClass="font-space"`, `activeBgColor="bg-partner-blue"` (`#29ABE2`), `defaultIndex={1}`, `autoPlayInterval={5000}`, and `/images/our_program_connected_ecosystem.png`.

### Section D: Footer CTA (`src/components/ui/CtaCard.tsx`)
- Reuses `CtaCard` with `overlapFooter={true}` and `headingFontClass="font-space"` overlapping cleanly into `V2Footer`.

---

## 8. Adding More V2 Pages

1. Create the new component under `src/pages/v2/<PageName>.tsx`.
2. Lazy-load it in `src/App.tsx`:
   ```tsx
   const V2About = lazy(() => import('./pages/v2/About'))
   ```
3. Register it as a child route inside the `/v2` group (relative path, no leading slash):
   ```tsx
   <Route path="/v2" element={<Layout footer={<V2Footer />} />}>
     <Route index element={<V2Home />} />
     <Route path="programs" element={<V2Programs />} />
     <Route path="about-us" element={<V2About />} />
   </Route>
   ```
   This automatically serves it at `/v2/about-us` with the shared `NavBar` and `V2Footer`.

---

## 9. Promoting V2 to Live (`/`) Later

When the rebuild is ready to replace the existing pages:
1. Move the `<Route>` entries out of the `/v2` parent into the main `<Layout footer={<V2Footer />}>` group (or replace the default `Footer` with `V2Footer`).
2. Change `<Route index element={<V2Home />} />` to `<Route path="/" element={<V2Home />} />`.
