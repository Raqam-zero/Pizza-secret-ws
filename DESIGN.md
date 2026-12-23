# Umami Restaurant — Design System, Motion Inventory & Build Blueprint

Extracted via Headless Chrome + CDP (`1440x900`, `768x1024`, `390x844`) from `https://umami-template.framer.website/`.
Raw DOM, computed style, and geometry measurements are preserved in [`reference-audit.json`](./reference-audit.json).

---

## 1. Design Tokens

### Color Palette
| Token | Hex / Value | Usage |
|---|---|---|
| `--color-red` | `#dc1425` | Primary brand red (CTA buttons, active menu row, ticker band, menu drawer overlay, testimonial arrows, footer emblem) |
| `--color-red-dark` | `#7a0b15` / `#111111` | Hard pill button bottom shadow (`0 3px 0 #111111` or `#7a0b15`) |
| `--color-green` | `#005416` | Deep forest green (Menu section, Event section, Footer bottom copyright bar) |
| `--color-yellow` | `#ffdf77` | Sunny yellow (Hero 4.9 Opentable scallop badge, Event date blocks) |
| `--color-orange` | `#f9a11b` | Warm amber/orange accent |
| `--color-cream` | `#ffefcb` | Hero H1 display text (`EVERY BITE FEELS SPECIAL`), Dish card scallop badges |
| `--color-warm-white` | `#fff4e6` | Warm off-white surface |
| `--color-bg` | `#e2e2e2` | Global page background & scalloped divider cut-out color |
| `--color-white` | `#ffffff` | Card surfaces (Menu card, Dish cards, Testimonial quote card, Reservation form card) |
| `--color-black` | `#111111` | Primary dark ink, Footer background |
| `--color-muted` | `#414141` | Body copy, subtitles, descriptions |
| `--color-coral` | `#ff7480` | Soft coral accent |

### Typography
All 4 font families are loaded via `next/font/google` (matching the Google Fonts / Fontshare `@font-face` definitions):
- **Display**: `Ranchers` (`400`, `sans-serif`) — all headings (`h1`–`h5`), menu items, prices, marquee words, drawer nav links.
- **Body**: `Nunito` (`400`, `600`, `700`, `900`, `sans-serif`) — paragraphs, subtitles, button labels, form labels/inputs, footer links.
- **UI / Accent**: `Inter` & `Fragment Mono` — utility/mono accents.

#### Type Scale (Desktop `1440px`)
| Element | Font | Size | Line Height | Letter Spacing |
|---|---|---|---|---|
| Hero `h1` & Ticker `h1` | Ranchers | `140px` (`clamp(56px, 9.7vw, 140px)`) | `151.2px` (`1.08`) | `normal` |
| Section `h2` | Ranchers | `64px` (`clamp(36px, 4.44vw, 64px)`) | `74.24px` (`1.16`) | `1.28px` (`0.02em`) |
| Event Card `h3` | Ranchers | `48px` (`clamp(28px, 3.33vw, 48px)`) | `55.68px` (`1.16`) | `0.96px` (`0.02em`) |
| Card / Subheading `h4` | Ranchers | `32px` | `37.12px` (`1.16`) | `0.64px` (`0.02em`) |
| Footer `h4` | Ranchers | `28px` | `50.4px` (`1.8`) | `normal` |
| Menu Item / Service `h5` | Ranchers | `24px` | `26.4px` (`1.1`) | `0.48px` (`0.02em`) |
| Body `p` | Nunito | `18px` / `16px` | `1.5` | `normal` |

### Radii & Shadows
- **Cards**: `24px` (`rounded-3xl`)
- **Pill Buttons**: `9999px` (`rounded-full`) with hard offset shadow `0 4px 0 #111111` (hover: `translateY(-2px)` + `0 6px 0 #111111`; active: `translateY(2px)` + `0 2px 0 #111111`).
- **Inline Image Pills (About Heading)**: `20px` (`rounded-[20px]`)
- **Menu Item Rows**: `12px` (`rounded-xl`), `1px solid rgba(17,17,17,0.12)` default, `1px solid #dc1425` active/hover.
- **Event Date Block**: `20px` (`rounded-[20px]`)

---

## 2. Section-by-Section Anatomy (Top to Bottom, Desktop `1440px`)

1. **Header (`<header>`, `h=52px`, `y=24px`, `position: fixed/absolute` over hero)**
   - Left: Circular red icon button (`44px`, 3 white hamburger lines) + `MENU` label (`Nunito 700 14px`, white).
   - Center: UMAMI red circle fork-and-spoon emblem + `UMAMI` white wordmark (`/images/01-icon-2bffa3.svg`, `96x33`).
   - Right: Outlined pill button `Book a table →` (`border: 1px solid #fff`, `bg: #dc1425`, `rounded-full`).
   - **Interactive Menu Drawer**: Clicking `MENU` opens a full-screen `#dc1425` overlay with `CLOSE` button (white circle with X + `CLOSE`), centered logo, `Book a table →`, vertical `1px` white center divider, left column of large `Ranchers` links (`Home`, `About`, `Menu`, `Event`, `Reservation`, `Contact`) with character-split hover motion, and bottom-right `EMAIL US hello@umail.com` + `CALL US (00) 234 567 998`.

2. **Hero Section (`y=0`, `h=900px`)**
   - Full-bleed background image (`/images/06-bg-image-fa0a2d.png`, `1440x956`) + dark gradient overlay (`rgba(0,0,0,0.45)` / `0.7` bottom).
   - Center-above-headline: 10-lobed yellow scallop badge (`/images/05-bg-shape-f85548.svg`, `172x172`) with 5 dark stars + `4.9 + Reviews on Opentable`.
   - Flanking doodles: Chef hat (`/images/02-icon-01-dbc41d.svg`, `90x84`) left, Burger (`/images/03-icon-02-58599e.svg`, `61x62`) right — gently pulsing (`scale 1 -> 1.11`).
   - `h1`: `EVERY BITE` / curved cream underline (`/images/04-line-wrap-165c4e.svg`, `616x13`) / `FEELS SPECIAL` (`140px Ranchers #ffefcb`).
   - Bottom row: `Serving Since 1996` (left), `30% Off Reservations` (right).
   - Bottom scalloped edge (`Union` SVG `#svg10085191928`, `2773x31`, fill `#e2e2e2`).

3. **About Section (`y=900`, `h=1507.83px`, bg `#e2e2e2`)**
   - Heading `h2` (`64px Ranchers #111`): `WHERE [pill img 07-image-a3afa0.png] GREAT FOOD` / `BRINGS PEOPLE [pill img 08-image-b6e0ff.png] TOGETHER`.
   - Subtitle: `Enjoy chef-crafted flavors, warm hospitality, and an inviting atmosphere made for unforgettable dining moments.`
   - Two tapered horizontal divider SVGs (`642x4`) framing `DAILY SERVICE · 11:30 AM — 11:30 PM`.
   - Red pill CTA: `About us →` (scrolls to `#menu` or `/#about`).
   - 3 large circular food photos (`09-main-content-9cb4af.png`, `10-main-content-c38147.jpg`, `11-main-content-31a092.jpg`) arranged in a horizontal arc/row at the bottom.

4. **Menu Section (`y=2407.83`, `h=1121.63px`, bg `#005416`)**
   - Scalloped `#e2e2e2` top edge (flipped `scale(-1,-1)`) and bottom edge.
   - Centered white `h2`: `TASTE WHAT EVERYONE'S TALKING ABOUT`.
   - 2-column grid (`1320px` max-width):
     - Left: Rounded photo (`560x645`, `rounded-3xl`, `/images/12-food-image-43f706.png`) — slides in from left (`x: -100 -> 0`).
     - Right: White card (`rounded-3xl`, `padding: 36px`) — slides in from right (`x: 100 -> 0`):
       - `h4`: `OUR SIGNATURE ITEMS`
       - 5 interactive rows (`HERB ROASTED BRUGER $28`, `FIREWOOD PEPPERONI PIZZA $21`, `STEAK & FRIES $35`, `CRISPY CALAMARI $16`, `VANILLA CHEESECAKE $11`). Hovering/clicking highlights the row with `#dc1425` border & text.
       - Full-width red pill CTA: `Reserve a Table →`.

5. **Most Loved Dishes Section (`y=3529.45`, `h=1638.75px`, bg `#e2e2e2`)**
   - Centered `h2`: `OUR MOST LOVED DISHES`.
   - 3×2 grid of 6 white rounded cards (`rounded-3xl`, `padding: 20px`):
     1. `TRUFFLE BEEF BURGER` (`Signature Dish`) — `/images/13-card-image-8e3c61.png`
     2. `FRENCH FRY` (`Golden Crunch`) — `/images/15-card-image-70db54.png`
     3. `CRISPY FRIED CHICKEN` (`Hot & Spicy`) — `/images/16-card-image-53af22.png`
     4. `CLASSIC BEEF BURGER` (`Customer Favorite`) — `/images/17-card-image-e2b4e9.png`
     5. `SPICY CHICKEN PIZZA` (`Wood Fired`) — `/images/18-card-image-0252bb.png`
     6. `CREAMY ALFREDO PASTA` (`Chef's Pick`) — `/images/19-card-image-32d5aa.png`
   - Each card has a cream scallop badge (`/images/14-badge-9e07dc.svg`, `90x90`) overlaid at top-left of the dish image, `h4` title, description, and `Try today →` red pill button.

6. **Testimonial Section (`y=5168.2`, `h=981.47px`)**
   - Full-bleed background photo (`/images/20-background-image-f1e56e.jpg`) + `rgba(17,17,17,0.4)` overlay, scalloped `#e2e2e2` top & bottom edges.
   - Header row: `TRUSTED BY HUNDREDS OF HAPPY GUESTS` (white `h2`, left) + Prev/Next red square-rounded buttons (`48x48`, `rounded-xl`, `←` / `→`, right).
   - Interactive Carousel: Left scallop-masked portrait, Center white quote card (red `60x56` quote SVG, uppercase `Ranchers` quote, author name, review source, 5 stars), Right scallop-masked portrait. Clicking `←` / `→` cycles through 3 guest testimonials smoothly.

7. **Gallery Section (`y=6149.67`, `h=1141.47px`, bg `#e2e2e2`)**
   - Centered `h2`: `MAKE EVERY MOMENT COUNT`.
   - Staggered horizontal row of 4–5 tilted rounded photo cards (`rounded-3xl`, alternating `-6deg`, `+4deg`, `-5deg`, `+6deg`) with subtle scroll parallax / hover straighten.

8. **Event Section (`y=7291.14`, `h=1593.47px`, bg `#005416`)**
   - Scalloped `#e2e2e2` top & bottom edges.
   - Centered white `h2`: `ACOUSTIC EVENINGS OVER DINNER`.
   - 3 stacked translucent sage-white cards (`bg-[#ffffff]/65`, `h=355px`, `rounded-3xl`, `overflow-hidden`):
     - `10 June` — `CURATED FLAVORS & SMOOTH JAZZ EVENINGS` (`/images/29-card-image-f2740f.jpg`)
     - `13 May` — `BEHIND THE KITCHEN OUR SIGNATURE RECIPES` (`/images/30-card-image-c71eb3.jpg`)
     - `30 July` — `SUMMER SEAFOOD FESTIVAL BEGINS` (`/images/31-card-image-8d306c.png`)
   - Each card has: Yellow-green date block (`bg-[#ffdf77]/75`, `343x307px`, `rounded-[20px]`), `h3` title + description + `Read More →` red pill, and a large circular/arched clipped photo (`501x501px`) on the right.

9. **Contact / Reservation Section (`y=8884.61`, `h=1216.41px`, bg `#e2e2e2`)**
   - Centered `h2`: `GATHER AROUND THE PERFECT TABLE`.
   - 2-column layout (`1320px` max-width):
     - Left: Rounded photo (`660x728px`, `rounded-3xl`, `/images/32-contact-image-65435e.jpg`).
     - Right: White rounded card (`rounded-3xl`, `padding: 40px`) with Reservation Form (`Full Name`, `Email address`, `Phone number`, `Number of guests`, `Reservation date`, `Reservation time`, `Book a table →` submit button with interactive confirmation state).

10. **Ticker Section (`y=10101.02`, `h=247.2px`, bg `#dc1425`)**
    - Seamless infinite horizontal marquee of `CHEESE`, `MEXICAN`, `ITALIAN` (`140px Ranchers #fff`) separated by circular food images (`/images/33-image-178500.png`, `/images/34-image-0231e7.png`).

11. **Footer (`<footer>`, `y=10348.22`, `h=685px`, bg `#111111`)**
    - Top 4-column grid: `COMPANY` (Home, About us, Menu, Event, Contact Us), `OPING TIME` (Tue - Fri : 1:30PM - 12 PM, Sat - Sun : 11 AM - 12 PM, Monday : Closed, Event : Always Open), `SOCIAL` (Twitter (X) ↗, Facebook ↗, Instagram ↗, TikTok ↗), `SUBSCRIBE TO OUR NEWS LETTER` (Email address input + `Book a table →` pill).
    - Giant `UMAMI` watermark logo (`/images/35-logo-image-3135b8.svg`).
    - Bottom `#005416` green bar: `© Umami - 2027`, `Privacy policy`, `Terms & Condition`.

---

## 3. Phase 1.5 — Architectural Analysis & Build Blueprint

### Component & File Map
- `src/app/layout.tsx`: Server Component. Loads `Ranchers`, `Nunito`, `Inter`, `Fragment_Mono` via `next/font/google`, attaches CSS variables, wraps app in `SmoothScrollProvider`.
- `src/app/globals.css`: Tailwind v4 + exact CSS custom properties, marquee keyframe, button shadow utilities, custom scrollbar/selection.
- `src/lib/motion.ts`: Centralized GSAP/ScrollTrigger easings, durations, stagger constants, and Lenis sync helpers.
- `src/components/providers/SmoothScrollProvider.tsx`: Client Component. Initializes `Lenis` synced to `gsap.ticker` and `ScrollTrigger.update`, calls `ScrollTrigger.refresh()` after fonts/images settle.
- `src/components/ui/ScallopEdge.tsx`: Exact `#svg10085191928` scalloped border SVG (`top` flipped or `bottom`).
- `src/components/ui/PillButton.tsx`: Reusable red/outlined pill button with hard bottom shadow and `#svg9811428657` arrow SVG.
- `src/components/sections/Header.tsx`: Client Component. Fixed/overlay top navbar + full-screen `#dc1425` Menu Drawer with GSAP staggered reveal.
- `src/components/sections/HeroSection.tsx`: Client Component. Full-bleed hero, pulsing chef-hat & burger doodles, floating 4.9 Opentable badge, curved underline, bottom scallop.
- `src/components/sections/AboutSection.tsx`: Client Component. Inline pill-image typography, tapered dividers, 3 circular food photos with scroll reveal.
- `src/components/sections/MenuSection.tsx`: Client Component. Deep green section, left/right opposing slide-in (`x: -100` / `x: 100`), interactive 5-item menu selector.
- `src/components/sections/DishesSection.tsx`: Client Component. 3×2 staggered dish cards with scallop badges.
- `src/components/sections/TestimonialSection.tsx`: Client Component. Interactive 3-slide guest review carousel with scallop-masked portraits.
- `src/components/sections/GallerySection.tsx`: Client Component. Tilted photo cards with scroll-linked subtle rotation/parallax.
- `src/components/sections/EventSection.tsx`: Client Component. 3 stacked sage-translucent event cards with yellow date blocks and arched right images.
- `src/components/sections/ContactSection.tsx`: Client Component. 2-column reservation form with validation & confirmation toast/state.
- `src/components/sections/TickerSection.tsx`: Client Component. Seamless infinite GSAP/CSS horizontal marquee.
- `src/components/sections/Footer.tsx`: Server/Client Component. 4-column footer, newsletter form, giant `UMAMI` logo, green copyright bar.

### Complexity & Risk Audit
1. **Scalloped Section Transitions**: The `#e2e2e2` scalloped SVG (`2773x31`) must span `100vw` cleanly without horizontal overflow (`overflow-x: hidden` on section/wrapper) and flip `scale(-1, -1)` at the top of green/dark sections.
2. **Scroll-Triggered Opacity & Transforms**: Every GSAP `ScrollTrigger` animation uses `gsap.context()` inside `useEffect` / `useGSAP`, with `once: true` or proper `toggleActions: 'play none none none'` and `ScrollTrigger.refresh()` so no element ever stays stuck at `opacity: 0`.
3. **Scallop-Masked Guest Portraits in Testimonials**: Use CSS `mask-image: url(/images/05-bg-shape-f85548.svg)` (or SVG `<clipPath>`) on the left and right portrait containers so the circular/scalloped flower silhouette matches the reference pixel-for-pixel.
4. **Responsive Collapse (`1440px` → `768px` → `390px`)**:
   - `1440px`: 3-col Dishes grid, 2-col Menu & Contact, 4-col Footer.
   - `768px`: 2-col Dishes grid, stacked or compact Menu & Contact, 2-col Footer.
   - `390px`: 1-col stacked grids, `h1` scales down via `clamp(52px, 14vw, 140px)`, `h2` scales via `clamp(34px, 8vw, 64px)`, zero horizontal overflow (`scrollWidth === 390`).
