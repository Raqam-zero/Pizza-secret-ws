# UMAMI Homepage — Design System, Content, Asset & Motion Specification

> Extracted directly from `https://umami-template.framer.website` production HTML, CSS, JS bundles (`Bf3uP26c...mjs`, `script_main...mjs`, `omUJvAqFg...mjs`, `b7w4N_c8k...mjs`, typography preset modules), and verified at runtime via Headless Chrome CDP at `1440×900`, `768×1024`, and `390×844`.
>
> **Scope:** Homepage (`/`) only. Framer chrome (`Get this Template Free`, `Explore More Templates`, `Made in Framer`) is excluded. Duplicated Framer responsive DOM variants (`hidden-72rtr7`, `hidden-vl8hy`) are collapsed into one semantic, responsive DOM.

---

## 1. Design Tokens (Measured Exact Values)

### 1.1 Color Palette

| Semantic Token | Measured Hex / RGBA | Reference Framer Token | Usage |
| :--- | :--- | :--- | :--- |
| `--color-red` | `#dc1425` | `--token-ca901dbd-...` | Primary buttons, hamburger circle, menu overlay bg, active signature row border/text, testimonial arrows, quote mark, marquee bg, DRAG cursor badge, link hover |
| `--color-green` | `#005416` | `--token-854e9546-...` | Signature items section bg, Events section bg, Footer translucent bottom copyright bar bg |
| `--color-bg-light` | `#e2e2e2` | `--token-250d6372-...` | Page body bg, Intro, Most Loved Dishes, Gallery, Reservation section backgrounds, and ALL scalloped wave dividers (`Union`) |
| `--color-white` | `#ffffff` | `--token-35631ebc-...` | Cards, white headlines on green/photo/red, button text, overlay text/borders |
| `--color-ink` | `#111111` | `--token-5cb08b2e-...` | Primary dark headlines, card titles, form labels/inputs, dark button borders/shadows, Footer section bg |
| `--color-black` | `#000000` | `--token-0c49e6fb-...` | Hero dark overlay base |
| `--color-ink-muted` | `#414141` | `--token-6cdb1ed2-...` | Body descriptions, card subtitles, inactive signature row borders, review source label, event month text |
| `--color-cream` | `#ffefcb` | `--token-f7008920-...` | Hero H1 headline, Hero hand-drawn underline, Hero corner labels (`Serving Since 1996`, `30% Off Reservations`), Most Loved Dishes 6-lobe badge fill |
| `--color-cream-soft` | `#fff4e6` | `--token-d71d9845-...` | Soft warm cream accent |
| `--color-yellow` | `#ffdf77` | `--token-61375d40-...` | Hero review starburst/cloud badge fill, Hero floating line icons, Events date blocks |
| `--color-amber` | `#f9a11b` | `--token-9b3c820f-...` | Warm amber accent token |
| `--color-coral` | `#ff7480` | `--token-f1e6937c-...` | Soft red/pink accent token |
| `--color-silver` | `#c0c0c0` | `--token-fa35c1c7-...` | Footer link & hours text (`silver`), newsletter label (`Email addres`) |
| `--color-ink-40` | `rgba(17, 17, 17, 0.4)` (`#1116`) | `--token-98a4ff45-...` | Subtle borders / overlays |
| `--color-black-40` | `rgba(0, 0, 0, 0.4)` (`#0006`) | `--token-e937e3ca-...` | Photo contrast overlays |

> **Corrections vs. initial approximations:** Light page/section background is `#e2e2e2` (not `#F2F2F0`), primary red is `#dc1425` (not `#E31B23`), deep green is `#005416` (not `#005C1F`), hero cream is `#ffefcb` (not `#FFF1D4`), and both the Hero badge and Event date blocks share exact `#ffdf77`.

### 1.2 Typography

| Role | Font Family | Source | Weights Loaded | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Headings / Prices / Nav / Marquee** | `"Ranchers"` | Google Fonts (`next/font/google`) | `400` (inherently bold condensed playful display face) | OpenType features on H1: `'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on`. Almost all display headings use `text-transform: uppercase`, EXCEPT Menu Overlay links (`text-transform: none`, Title Case). |
| **Body / UI / Labels / Buttons / Form Fields** | `"Nunito"` | Google Fonts (`next/font/google`) | `400`, `600`, `700`, `900` (normal + italic) | Used for all paragraphs, buttons, header `MENU`/`CLOSE` labels, form labels/inputs, footer links, and review metadata. |

#### Measured Type Scale (Desktop `≥1200px` / Tablet `810–1199px` / Mobile `≤809px`)

| Preset / Element | Font | Desktop `≥1440` (`1200–1439`) | Tablet `810–1199` | Mobile `≤809` | Line-Height | Letter-Spacing | Transform |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **H1 (Hero & Marquee)** | Ranchers 400 | `140px` (`120px` at `1200–1439`) | `80px` | `56px` (fluid `clamp(52px, 14.5vw, 140px)`) | `1.08em` | `0em` | `uppercase` |
| **H2 (Section Headlines & Intro)** | Ranchers 400 | `64px` | `52px` | `42px` | `1.16em` | `0.02em` | `uppercase` |
| **Menu Overlay Links** | Ranchers 400 | `64px` | `64px` | `48px` | `1.16em` | `0.02px` | `none` (Title Case) |
| **H3 (Event Titles)** | Ranchers 400 | `48px` | `40px` | `32px` | `1.16em` | `0.02em` | `uppercase` |
| **Event Date Number** | Ranchers 400 | `140px` (`120px`) | `80px` | `56px` | `1.08em` | `0em` | `uppercase` |
| **H4 (Card Titles / Testimonial Quote / Signature Title)** | Ranchers 400 | `32px` | `28px` | `24px` | `1.16em` | `0.02em` | `uppercase` |
| **H4 Footer Column Headings** | Ranchers 400 | `28px` | `24px` | `20px` | `1.8em` | `0em` | `uppercase` |
| **H5 (Signature Dish Rows & Prices / Menu Contact Titles)** | Ranchers 400 | `24px` | `24px` | `21px` | `1.1em` | `0.02em` | `uppercase` |
| **H6 (Daily Service Line)** | Ranchers 400 | `18px` | `18px` | `16px` | `1.1em` | `0em` | `uppercase` |
| **Body Large (Paragraphs, Card Desc, Form Labels, Footer Links)** | Nunito 400 / 600 | `20px` | `20px` | `18px` | `1.48em` | `0em` | `none` |
| **Body Small (Buttons, Header MENU, Badges, Inputs, Copyright)** | Nunito 400 / 600 | `16px` | `16px` | `16px` | `1.2em` | `0em` | `none` (`uppercase` on `MENU`/`CLOSE`/`RESERVE A TABLE`) |

### 1.3 Layout, Spacing, Radii & Shadows

- **Max container widths:** Desktop `1380px` (inner padding `0 30px`), Tablet `990px`, Mobile `620px` (inner padding `0 24px`).
- **Breakpoints (exact Framer breakpoints):**
  - Desktop XL: `≥ 1440px`
  - Desktop: `1200px – 1439px`
  - Tablet: `810px – 1199.98px`
  - Mobile: `≤ 809.98px` (note: `768px` falls inside Framer's `≤ 809.98px` range; we will ensure crisp layouts at both `768px` and `810–1199px`, honoring the responsive requirements in the brief).
- **Border Radii:**
  - Pill buttons: `30px` (`999px`)
  - Dish cards: `32px`; Dish inner image wrap: `20px`
  - Signature split photo & card, Reservation split photo & card, Event date block: `28px`
  - Event cards, Testimonial quote card, Testimonial arrow buttons (desktop): `24px` (mobile event cards: `20px`, tablet arrows: `16px`)
  - Gallery cards: `48px` desktop/tablet, `24px` mobile
  - Signature item rows, Form inputs: `12px`
  - Intro inline food images: `20–24px` rounded pill/squircle; Intro bottom ticker photos: `50%` (oval/egg); Marquee photos & DRAG cursor: `100%` (circle)
- **Signatures / Hard Offset Pill Shadow (Measured from `omUJvAqFg`):**
  - **White Border variant** (on dark/red/green: Header, Menu Overlay, Footer): `background: #dc1425`, `border: 1px solid #ffffff`, `box-shadow: 2px 2px 0px 0px #ffffff`.
  - **Dark Border variant** (on light/white: Intro `About us`, Signature `Reserve a Table`, Dishes `Try today`, Events `Read More`, Reservation `RESERVE A TABLE`): `background: #dc1425`, `border: 1px solid #111111`, `box-shadow: 2px 2px 0px 0px #111111`.
- **Scalloped Awning Divider (`public/svg/divider-scallop-desktop.svg` `2773×31` & `divider-scallop-mobile.svg` `1836×21`):**
  - Every dark/colored/photo section is framed against `#e2e2e2` using the exact organic `#e2e2e2`-filled wave SVG:
    - **Bottom of Hero** (`rotate(0deg)`, flush bottom, `#e2e2e2` on Hero photo -> Intro `#e2e2e2`)
    - **Top of Signature** (`rotate(180deg)`, flush top, `#e2e2e2` on green `#005416`)
    - **Bottom of Signature** (`rotate(0deg)`, flush bottom, `#e2e2e2` on green `#005416` -> Dishes `#e2e2e2`)
    - **Top of Testimonials** (`rotate(180deg)`, flush top, `#e2e2e2` on Testimonials photo)
    - **Bottom of Testimonials** (`rotate(0deg)`, flush bottom, `#e2e2e2` on Testimonials photo -> Gallery `#e2e2e2`)
    - **Top of Events** (`rotate(180deg)`, flush top, `#e2e2e2` on green `#005416`)
    - **Bottom of Events** (`rotate(0deg)`, flush bottom, `#e2e2e2` on green `#005416` -> Reservation `#e2e2e2`)
    - **Reservation -> Marquee -> Footer:** Flat straight boundaries (no scallops).

---

## 2. Section-by-Section Structure & Exact Content Inventory

> Measured total desktop document height (`1440px`): **`11,033px`**.

### 0. Header (`y = 0–90px`)
- **Positioning (measured):** `position: absolute` over the top of the Hero (in the live reference, `hdrTop` scrolled from `24px` to `-376px` at `scrollY = 400` — it scrolls with the page and does NOT stay fixed over later sections).
- **Desktop (`≥ 1200px`):** 3-column bar (`padding: 24px 30px`, max-width `1380px`):
  - Left: Red circle hamburger button (`48×48px`, `#dc1425`, 3 horizontal white bars) + `MENU` (`16px` Nunito, white, uppercase).
  - Center: `UMAMI` logo (`logo-header.svg`, `96×33px` — red circular fork-and-spoon mark + white wordmark).
  - Right: `Book a table →` red pill (`White Border` variant).
- **Tablet/Mobile (`< 810px`, verified at `768px` & `390px`):** `MENU` on left + `UMAMI` logo on right; `Book a table` pill lives inside the menu overlay (or compact pill on `≥ 810px` tablet).

### 0b. Full-Screen Menu Overlay
- **Background:** Solid `#dc1425` covering `100vw × 100dvh` (`position: fixed; inset: 0; z-index: 100`).
- **Top bar:** White circular `✕` button (`48×48px`, red `✕`) + `CLOSE` (`16px` Nunito white) top-left; white `UMAMI` logo (`logo-menu-white.svg`, `96×33px`) centered; `Book a table →` (`White Border` pill) top-right.
- **Body (2 columns split by a `1px solid #ffffff` vertical divider at center):**
  - Left stack (6 giant white Ranchers `64px` Title Case links, `#` / section anchors): `Home`, `About`, `Menu`, `Event`, `Reservation`, `Contact`.
  - Right bottom: two side-by-side contact blocks separated by a subtle translucent vertical divider:
    - `[icon-mail.svg]` **`EMAIL US`** (`24px` Ranchers white) / `hello@umail.com` (`20px` Nunito white) *(template typo preserved & flagged)*
    - `[icon-phone.svg]` **`CALL US`** (`24px` Ranchers white) / `(00) 234 567 998` (`20px` Nunito white)
- **Accessibility:** `Esc` to close, focus trap, `document.body.style.overflow = 'hidden'` scroll-lock while open (note: reference did not lock body overflow; we will add proper scroll-lock + focus trap per prompt requirements).

### 1. Hero (`y = 0–900px`, `100vh`)
- **Background:** Full-bleed `hero-pizza.png` (`2880×1912`) with dark gradient overlay (`linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.72) 100%)`).
- **Center badge (`y ≈ 333px`):** 6-lobe `#ffdf77` cloud/scallop (`hero-badge-scallop.svg`, `172×172px` desktop, `156×156px` mobile) containing 5 black stars (`#111111`) + `"4.9 + Reviews\non Opentable"` (`16px` Nunito `#111111`, centered).
- **Flanking floating icons:** Left `hero-icon-chef-hat.svg` (`92×86px`, `#ffdf77`) and right `hero-icon-burger.svg` (`76×76px`, `#ffdf77`) tilted near the top corners of the headline.
- **Headline (`y ≈ 497px`):** `EVERY BITE` / `FEELS SPECIAL` (`140px` Ranchers, `#ffefcb`, uppercase, `1.08em`), with `hero-underline.svg` (`616×14px` desktop, `307.5×8px` tablet, `269×7px` mobile) drawing left-to-right between the two lines.
- **Bottom corners (`y ≈ 770px`):** Bottom-left `"Serving Since 1996"`, bottom-right `"30% Off Reservations"` (`20px` Nunito `#ffefcb`; stacked centered on `< 810px`).
- **Bottom edge:** Upright `#e2e2e2` scalloped divider (`divider-scallop-desktop.svg` / `mobile`).

### 2. Intro / About (`y = 900–2460px`, bg `#e2e2e2`)
- **Inline-image Headline (`64px` Ranchers `#111111`, centered):**
  - Line 1: `WHERE` [`intro-inline-spread.png` `86×69px`, `border-radius: 20px`] `GREAT FOOD`
  - Line 2: `BRINGS PEOPLE` [`intro-inline-pizza.png` `86×69px`, `border-radius: 20px`] `TOGETHER`
- **Paragraph (`20px` Nunito `#414141`, centered, max-width ~`560px`):**
  > Enjoy chef-crafted flavors, warm hospitality, and an inviting atmosphere made for unforgettable dining moments.
- **Service Hours Strip:** Tapered hand-drawn SVG hairline (`intro-hairline.svg`, `642×4px`) above and below `DAILY SERVICE · 11:30 AM — 11:30 PM` (`18px` Ranchers `#111111`).
- **CTA:** `About us →` (`Dark Border` red pill).
- **Bottom Oval Photo Ticker (`y ≈ 1530–2270px`):**
  - Continuous horizontal ticker (`velocity: 100px/s`, `gap: 10px`, moving left) of 3 huge vertical-oval (`border-radius: 50%`, ~`618×738px` desktop) photos: `intro-oval-burger-bite.png`, `intro-oval-pizza-share.jpg`, `intro-oval-fries-share.jpg`.

### 3. Signature Items (`y = 2460–3530px`, bg `#005416`)
- **Top & Bottom Edges:** `#e2e2e2` scalloped dividers (top `rotate(180deg)`, bottom `rotate(0deg)`).
- **Headline:** `TASTE WHAT EVERYONE’S` / `TALKING ABOUT` (`64px` Ranchers `#ffffff`, centered).
- **Split Layout (`max-width: 1380px`, `gap: 0px` — photo and white card touch edge-to-edge!):**
  - Left (`50%`, max `560px`, `height: 633px`, `border-radius: 28px`, `overflow: hidden`): Active dish photo (`object-cover`, fixed aspect ratio, zero CLS).
  - Right (`50%`, `#ffffff`, `border-radius: 28px`, `padding: 40px` desktop / `30px` mobile):
    - Heading: `OUR SIGNATURE ITEMS` (`32px` Ranchers `#111111`).
    - 5 stacked bordered rows (`height: 82px`, `border-radius: 12px`, `gap: 0px`, `border: 1px solid #414141` inactive / `#dc1425` active, text `24px` Ranchers `#111111` inactive / `#dc1425` active):
      1. `Herb Roasted bruger` — `$28` *(template typo preserved & flagged)* → `signature-herb-roasted-burger.png`
      2. `Firewood Pepperoni Pizza` — `$21` → `signature-pepperoni-pizza.jpg`
      3. `Steak & Fries` — `$35` → `signature-steak-fries.jpg`
      4. `Crispy Calamari` — `$16` → `signature-crispy-calamari.jpg`
      5. `Vanilla Cheesecake` — `$11` → `signature-vanilla-cheesecake.jpg`
    - Full-width `Reserve a Table →` pill (`Dark Border` variant).
- **Trigger verified:** In the live Framer site, rows switch on **click/tap** (`onTap`) and do **not** auto-advance on scroll. Per Phase 2 instructions, we will activate rows on **hover (desktop) AND click/tap/focus (touch & keyboard)** with crossfade + slight scale (`1.06 → 1`).

### 4. Most Loved Dishes (`y = 3530–5168px`, bg `#e2e2e2`)
- **Headline:** `OUR MOST` / `LOVED DISHES` (`64px` Ranchers `#111111`, centered).
- **Grid:** 3×2 on desktop (`≥1200px`), 2 columns on tablet (`768–1199px`), 1 column on mobile (`<768px`), gap `24px`.
- **Card Anatomy:** White card (`#ffffff`, `border-radius: 32px`, `padding: 16px 16px 28px`), top image container (`border-radius: 20px`, `aspect-ratio: 394/302`, `overflow: hidden`), cream 6-lobe badge (`dish-badge-scallop.svg`, `90×90px`, `#ffefcb`, top-left inset `16px`) with centered `14–16px` Nunito `#111111` text, centered title (`32px` Ranchers `#111111`), centered 2-line description (`20px` Nunito `#414141`), centered `Try today →` pill (`Dark Border` variant).
- **Items (verbatim):**
  1. **Truffle Beef Burger** — Badge: `Signature Dish` — `Juicy grilled beef, cheddar cheese & truffle sauce burger`
  2. **French Fry** — Badge: `Golden Crunch` — `Golden, crispy fries lightly salted and served with our house dip`
  3. **Crispy Fried Chicken** — Badge: `Hot & Spicy` — `Golden crispy chicken served with house special dip`
  4. **Classic Beef Burger** — Badge: `Customer Favorite` — `Char-grilled beef patty with lettuce, tomato, and melted cheddar`
  5. **Spicy Chicken Pizza** — Badge: `Wood Fired` — `Wood-fired pizza topped with spicy chicken, peppers, and mozzarella`
  6. **Creamy Alfredo Pasta** — Badge: `Chef's Pick` — `Silky alfredo pasta tossed with parmesan, garlic, and fresh herbs`

### 5. Testimonials (`y = 5168–6149px`, full-bleed photo bg)
- **Background:** `testimonials-bg.jpg` with dark overlay (`rgba(0,0,0,0.42)`), framed top (`rotate(180deg)`) & bottom (`rotate(0deg)`) by `#e2e2e2` scalloped dividers.
- **Header Row:** Top-left white headline `TRUSTED BY HUNDREDS` / `OF HAPPY GUESTS` (`64px` Ranchers `#ffffff`, left-aligned); top-right two red rounded-square arrow buttons (`arrow-prev.svg`, `arrow-next.svg`, `72×72px`, `border-radius: 24px` desktop; `52×52px`, `border-radius: 16px` tablet/mobile, `gap: 10px`).
- **Carousel Track (`itemAmount: 1.4279` desktop, `1` tablet/mobile, `gap: 45px`, infinite loop):**
  - Each slide renders a `[Cloud-Masked Portrait (364×364px, masked with testimonial-mask-cloud.png) | White Quote Card (~600×399px, border-radius: 24px, padding: 36px)]` pair — so the next slide's cloud-masked portrait naturally peeks on the right!
  - Quote card contents: `testimonial-quote.svg` (`60×56px`, `#dc1425`) top-left, uppercase quote (`32px` Ranchers `#111111`), bottom row: reviewer name (`20px` Nunito `#111111`) + source (`16px` Nunito `#414141`) on left, 5 dark stars (`stars-5.svg`, `116×20px`) on right.
- **3 Slides (verbatim):**
  1. **Sarah Mitchell** (`Review from Google`) — *"The food was absolutely amazing and the service made us feel right at home. One of the best dining experiences we’ve had."* — `testimonial-sarah.jpg`
  2. **James Whitaker** (`Review from TripAdvisor`) — *"Every dish was full of flavour and beautifully plated. The cosy atmosphere made our anniversary dinner truly unforgettable."* — `testimonial-james.jpg`
  3. **Amelia Rodriguez** (`Review from Yelp`) — *"From the warm welcome to the last bite of dessert, everything was perfect. We're already planning our next visit with friends."* — `testimonial-amelia.jpg`

### 6. Draggable Gallery (`y = 6149–7270px`, bg `#e2e2e2`)
- **Headline:** `MAKE EVERY` / `MOMENT COUNT` (`64px` Ranchers `#111111`, centered).
- **Filmstrip (`padding: 60px 0`, `overflow-x: clip`, `overflow-y: visible`):**
  - Seamless infinite loop of 4 tilted photo cards (`gap: -40px` overlap, `border-radius: 48px` desktop/tablet, `24px` mobile):
    1. `gallery-01-sunglasses-burger.jpg` — Desktop `460×580`, Tablet `440×520`, Mobile `320×400`, Rotation **`-10.44°`**
    2. `testimonial-james.jpg` — Desktop `400×490`, Tablet `380×440`, Mobile `300×360`, Rotation **`+15.49°`**
    3. `gallery-03-red-sweater-bite.jpg` — Desktop `460×583`, Tablet `440×520`, Mobile `360×403`, Rotation **`-15°`**
    4. `gallery-04-fries-tenders.png` — Desktop `352×442`, Tablet `312×392`, Mobile `290×320`, Rotation **`+7.18°`**
- **Custom Cursor (`jvf239`):** Red circular `#dc1425` badge (`~96×96px`, `border-radius: 100%`) with white uppercase `DRAG` flanked by curved `‹` / `›` chevrons following the pointer over the strip on desktop (`cursor: grab` / `grabbing`).

### 7. Events (`y = 7270–8910px`, bg `#005416`)
- **Top & Bottom Edges:** `#e2e2e2` scalloped dividers (top `rotate(180deg)`, bottom `rotate(0deg)`).
- **Headline:** `ACOUSTIC EVENINGS` / `OVER DINNER` (`64px` Ranchers `#ffffff`, centered).
- **3 Stacked Wide White Cards (`#ffffff`, `border-radius: 24px` desktop / `20px` mobile, `overflow: hidden`, `gap: 24px`):**
  - Left: `#ffdf77` rounded date block (`border-radius: 28px`, inset padding on desktop; horizontal top banner on mobile): giant day number (`140px`/`120px` Ranchers `#111111`) + month (`20px` Nunito `#414141`).
  - Middle: Title (`48px` Ranchers `#111111`) + description (`20px` Nunito `#414141`) + `Read More →` pill (`Dark Border` variant).
  - Right: Full-height photo cropped with a convex circular left arch (`border-top-left-radius: 999px; border-bottom-left-radius: 999px`, `~502px` wide on desktop; full-width rounded bottom photo on mobile).
- **Items (verbatim):**
  1. **`10` / `June`** — **Curated Flavors & Smooth Jazz Evenings** — *"An elevated dining experience where refined flavors meet the rhythm of smooth live jazz."* — `event-01-jazz-evening.jpg`
  2. **`13` / `May`** — **Behind the Kitchen Our Signature Recipes** — *"Explore the techniques and passion behind the dishes and team our guests love most always."* — `event-02-signature-recipes.jpg`
  3. **`30` / `July`** — **Summer Seafood Festival Begins** — *"Enjoy fresh seafood item, chef specials, and vibrant coastal flavours item and food this summer."* *(awkward reference grammar preserved & flagged)* — `event-03-seafood-festival.png`

### 8. Reservation (`y = 8910–10101px`, bg `#e2e2e2`)
- **Headline:** `GATHER AROUND` / `THE PERFECT TABLE` (`64px` Ranchers `#111111`, centered).
- **Split Layout (`gap: 0px` — photo and white card touch edge-to-edge, both `border-radius: 28px`):**
  - Left: `reservation-burger-portrait.jpg` (`660×728px` desktop).
  - Right: White card (`#ffffff`, `padding: 40px`) with form fields (`border: 1px solid #d4d4d4`, `border-radius: 12px`, `height: 54px`, `padding: 0 18px`, `16px` Nunito `#111111`):
    - `Full Name` (placeholder: `Jonathon Mike`)
    - `Email address` (placeholder: `info@yourmail.com`)
    - `Phone number` (placeholder: `(00) 234 567 098 00`)
    - `Number of guests` (placeholder: `04`)
    - Side-by-side row: `Reservation date` (`type="date"`) + `Reservation time` (`type="time"`)
    - Full-width `RESERVE A TABLE →` submit pill (`Dark Border` variant).
  - Client-side validation (required fields, valid email, guests ≥ 1, date & time required) with inline errors and branded confirmation card — zero reload, no backend.

### 9. Marquee Band (`y = 10101–10348px`, `height: 247px`, bg `#dc1425`)
- **Padding:** `48px 0`.
- **Repeating Unit (`gap: 24px`, aligned center):**
  `CHEESE` (`140px` Ranchers `#ffffff`) · [`marquee-pizza.png` `114×114px` circle (`84px` tablet / `74px` mobile)] · `MEXICAN` · [`marquee-tacos.png` `114×114px` circle] · `ITALIAN`
  *(Measured from reference: only 2 circular food images per unit — `ITALIAN` loops directly back into `CHEESE`.)*

### 10. Footer (`y = 10348–11033px`, `height: 685px`, bg `#111111`)
- **Top 4 Columns (`max-width: 1380px`, `padding: 80px 30px 40px`):**
  1. **`COMPANY`** (`28px` Ranchers `#ffffff`): `Home`, `About us`, `Menu`, `Event`, `Contact Us` (`20px` Nunito `#c0c0c0`, hover `#dc1425`, `0.4s cubic-bezier(0.44, 0, 0.56, 1)`).
  2. **`OPING TIME`** *(typo preserved & flagged)*: `Tue - Fri : 1:30PM - 12 PM`, `Sat - Sun : 11 AM - 12 PM`, `Monday : Closed`, `Event : Always Open`.
  3. **`SOCIAL`**: `Twitter (X) ↗`, `Facebook ↗`, `Instagram ↗`, `TikTok ↗` (hover shifts arrow/text & turns `#dc1425`).
  4. **`SUBSCRIBE TO OUR NEWS LETTER`** *(double space + `NEWS LETTER` preserved & flagged)*: Label `Email addres` *(typo preserved & flagged)*, dark-bordered email input (placeholder `info@yourmail.com`, `border: 1px solid #333`, `border-radius: 12px`), and `Book a table →` red pill (`White Border` variant — actual template label!).
- **Giant Wordmark:** `footer-wordmark.svg` (`955×297px` intrinsic, centered full-width, bottom cropped slightly by viewport/footer bottom).
- **Bottom Translucent Deep-Green Bar (`position: absolute; bottom: 0; inset-x: 0; height: 60px` desktop / `94px` mobile, `background: rgba(0, 84, 22, 0.86)` overlapping the lower ~25% of the `UMAMI` wordmark!):**
  - Left: `© Umami - 2027` (`16px` Nunito `#ffffff`)
  - Right: `Privacy policy • Terms & Conditions` (`16px` Nunito `#ffffff`)

---

## 3. Motion Inventory (Measured from Production JS & Runtime)

- **Smooth Scroll (Lenis):** **NOT used** on the reference site (`smoothScroll: false` on links; zero Lenis/smooth-scroll libraries in bundles). Native browser scrolling is preserved.
- **Animation Library for Phase 2:** **GSAP + ScrollTrigger** exclusively (single unified animation engine; no Framer Motion mixed in).

| Element / Interaction | Trigger | Measured Reference Parameters | Phase 2 GSAP Implementation |
| :--- | :--- | :--- | :--- |
| **All 7 Section Headlines** (`Every Bite Feels Special`, `Taste What Everyone's Talking About`, `Our Most Loved Dishes`, `Trusted by Hundreds of Happy Guests`, `Make Every Moment Count`, `Acoustic Evenings Over Dinner`, `Gather Around the Perfect Table`) | Load (Hero) / `ScrollTrigger` at `85%` viewport (once) | `TextReveal`: `per: "words"`, `maskLines: true`, `offsetY: 100%`, `stagger: 0.06s`, `delay: 0.2s`, Framer spring `{ stiffness: 380, damping: 60, mass: 1.1 }` (critically damped ~`0.85–0.95s` settle) | Masked line/word rise: `yPercent: 110 → 0`, slight `rotate: 2.5deg → 0` (`transformOrigin: "left bottom"`), `stagger: 0.06s`, `duration: 0.9s`, `ease: "power4.out"` (`cubic-bezier(0.22, 1, 0.36, 1)`) |
| **Hero Background Image** | Page load | `scale: 1.3 → 1`, `duration: 3s`, `ease: [0.16, 1, 0.3, 1]` (`expo.out`). *Note: runtime scroll check confirmed `transform: none` on scroll in reference, though Phase 2 brief requests subtle scrubbed parallax (`scale ≥ 1.12`) — we will keep the `1.3 → 1` settle and add subtle scrubbed scroll parallax on the wrapper so edges never show.* | `scale: 1.3 → 1`, `duration: 3s`, `ease: "expo.out"` + scrubbed parallax (`yPercent: 0 → 12%`) on outer wrapper |
| **Hero Review Starburst Badge** | Page load | BG shape: `scale: 0.8 → 1`, `opacity: 0 → 1`, `duration: 2s`, `ease: [0.16, 1, 0.3, 1]`; rating text: `y: 40 → 0`, `opacity: 0 → 1`, `duration: 2s`, `ease: [0.16, 1, 0.3, 1]` | Pop-in `scale: 0.8 → 1`, subtle rotate overshoot (`-6deg → 0`), `duration: 1.1s`, `ease: "back.out(1.4)"` |
| **Hero Hand-Drawn Underline** | Page load (`300ms` delay) | `Gi`: `300ms` delay, `width: 0% → 100%`, `duration: 1s`, `ease: [0.16, 1, 0.3, 1]` | `clipPath: "inset(0 100% 0 0)" → "inset(0 0% 0 0)"`, `delay: 0.3s`, `duration: 1s`, `ease: "expo.out"` |
| **Hero Floating Chef Hat & Burger Icons** | Continuous loop (paused offscreen) | `repeatType: "mirror"`, `duration: 5s`, `ease: linear`: Left `x: -20, y: -20, scale: 1.2`; Right `x: +20, y: -20, scale: 1.2` | GSAP `yoyo: true, repeat: -1`, `duration: 5`, `ease: "sine.inOut"` (matching exact `±20px, -20px, scale 1.2`) |
| **Hero Bottom Corner Texts** | Page load | `y: 40 → 0`, `opacity: 0 → 1`, `delay: 0.4s`, `duration: 2s`, `ease: [0.16, 1, 0.3, 1]` | `y: 40 → 0`, `opacity: 0 → 1`, `delay: 0.4s`, `duration: 1.6s`, `ease: "expo.out"` |
| **Pill Button Text-Roll Hover** (all CTA pills) | Pointer hover / focus | `omUJvAqFg`: duplicated text column slides up (`-100%`) + duplicated arrow slides right (`+100%`), spring `{ stiffness: 308, damping: 38, mass: 0.1 }` (~`0.35s` snappy ease-out) | CSS/GSAP transition `0.38s cubic-bezier(0.22, 1, 0.36, 1)`: label column rolls `translateY(-100%)`, arrow track slides `translateX(100%)` |
| **Menu Overlay Open/Close & Link Hover** | Click `MENU` / `CLOSE` / `Esc` | Overlay wipes/fades in (`~0.55s`); links rise `y: 80 → 0` with spring `{ stiffness: 338, damping: 59, mass: 1.3, delay: 0.3 }` + stagger `0.06s`; link hover (`Rolling Text`): per-character vertical roll (`y: 0 → -lineHeight`, `stagger = 0.4/len * 0.2`, `0.4s` ease-out) + subtle italic/skew shift (`0.3s`) | Full-screen clip/wipe (`0.6s`, `expo.inOut`), staggered masked link rises (`0.06s`), contact blocks fade up last; hover rolls characters + right shift/skew (`0.3s`), clean reverse on close |
| **Intro Oval Photo Ticker** | Continuous loop | `tickerEffectVelocity: 100` (100px/sec), `gap: 10px`, `direction: left`, `hoverModifier: 100` (no pause) | Seamless duplicated horizontal track (`translateX(-50%)`) at `100px/s` + entrance clip/scale stagger on scroll into view |
| **Signature Items Split & Swap** | Scroll into view + Row hover/click/focus | Left photo enters `x: -100 → 0`, right card `x: 100 → 0` (`duration: 2s`, `[0.16, 1, 0.3, 1]`). Row switch transition: spring `{ duration: 0.4, bounce: 0.2 }`. Reference switches on click; Phase 2 activates on hover (desktop) + tap/click/focus | Entrance `x: ±100 → 0` (`1.4s expo.out`). Active dish swaps with crossfade + `scale: 1.06 → 1` (`0.55s power3.out`); row border/text color `0.3s` |
| **Most Loved Dishes Cards** | Scroll into view + Card hover | Cards fade-up `y: 40 → 0` (`duration: 2s`, `[0.16, 1, 0.3, 1]`, stagger `0.08–0.1s`). Card hover: spring `{ duration: 0.6, bounce: 0.2 }`, photo `scale: 1 → 1.1`, badge gentle `rotate(-6deg) scale(1.06)` | ScrollTrigger batch fade-up (`y: 40 → 0`, `stagger: 0.08s`); CSS/GSAP hover photo `scale(1.1)` (`0.55s`) + badge subtle rotate/scale |
| **Testimonials Carousel** | Auto-advance + Arrows + Swipe | `intervalControl: 3` (`3s` auto-advance; prompt estimated `4–5s`), `transitionControl: { type: "spring", stiffness: 200, damping: 40 }`, `gap: 45px`, `itemAmount: 1.4279` desktop (`1` tablet/mobile). *Note: reference `effectsHover: true` keeps playing on hover; per prompt we will pause auto-play on hover/focus and support touch swipe.* | Horizontal infinite track (`0.7s power3.out`), `3.5s` auto-play paused on hover/focus, arrow buttons + touch swipe, outgoing card subtle scale `0.97` |
| **Draggable Gallery Strip** | Auto-drift + Pointer drag + Card hover | `oa`: continuous auto-drift (`speed: 30`s/loop), pointer drag with seamless modulo wrap `[-loopWidth, 0]`, `touchAction: "pan-y"`, card desktop hover `scale: 1.1, zIndex: 100` (`0.2s`) | Continuous drift (`30s`/loop) + pointer drag with velocity inertia/momentum + velocity-responsive subtle tilt + seamless infinite wrap + custom red `‹ DRAG ›` cursor follower + keyboard Left/Right controls |
| **Events Cards** | Scroll into view + Card hover | Cards fade-up `y: 40 → 0` (`stagger: 0.1s`, `expo.out`), right photo zooms `scale: 1 → 1.08` on hover | ScrollTrigger stagger fade-up + smooth image hover zoom |
| **Reservation Split** | Scroll into view | Left photo enters `x: -100 → 0`, right form enters `x: 100 → 0` (`duration: 2s`, `[0.16, 1, 0.3, 1]`) | ScrollTrigger `x: ±100 → 0`, `opacity: 0 → 1`, `duration: 1.4s`, `ease: "expo.out"` |
| **Red Marquee Band** | Continuous loop | `tickerEffectVelocity: 100` (100px/sec, ~`22s`/loop), `gap: 24px`, `hoverModifier: 100` (continuous, no pause on hover), moving left | Pure CSS/GSAP seamless duplicated track (`translateX(0 → -50%)`), linear `22s` loop, disabled under `prefers-reduced-motion` |
| **Footer Columns & Giant Wordmark** | Scroll into view | 4 columns stagger fade-up (`delay: 0.2 / 0.4 / 0.6 / 1.0s`, `duration: 2s`, `[0.16, 1, 0.3, 1]`); giant `UMAMI` wordmark rises from clip (`y: 120 → 0`) | ScrollTrigger staggered column fade-up (`0.1s` stagger) + masked wordmark rise (`yPercent: 100 → 0`, `duration: 1.1s`, `expo.out`) |
| **Reduced Motion (`prefers-reduced-motion: reduce`)** | Media query | — | Disables parallax, marquee/ticker loops, floating icon loops, testimonial auto-play, and drag inertia; reveals degrade to gentle `0.3s` opacity fades |

---

## 4. Downloaded Homepage Asset Table (`public/`)

All **49 homepage-only assets** were downloaded directly from the reference site (or extracted from its inline SVGs) into `public/images/` and `public/svg/`, with exact intrinsic dimensions verified on disk:

| File Path | Intrinsic Dimensions | Size | Section | Role |
| :--- | :---: | :---: | :--- | :--- |
| `public/svg/logo-header.svg` | `96×33` | 2 KB | Header | UMAMI logo (red circle mark + white wordmark) |
| `public/svg/logo-menu-white.svg` | `96×33` | 2 KB | Menu Overlay | White UMAMI logo for red menu overlay |
| `public/svg/icon-mail.svg` | `28×28` | <1 KB | Menu Overlay | Envelope icon (`EMAIL US`) |
| `public/svg/icon-phone.svg` | `28×28` | <1 KB | Menu Overlay | Phone icon (`CALL US`) |
| `public/images/hero-pizza.png` | `2880×1912` | 1276 KB | Hero | Full-bleed pepperoni pizza box background (`priority`) |
| `public/svg/hero-badge-scallop.svg` | `172×172` | <1 KB | Hero | Yellow 6-lobe review badge shape (`#ffdf77`) |
| `public/svg/hero-icon-chef-hat.svg` | `90×84` | 4 KB | Hero | Left floating yellow chef hat line icon |
| `public/svg/hero-icon-burger.svg` | `61×62` | 2 KB | Hero | Right floating yellow burger line icon |
| `public/svg/hero-underline.svg` | `610×13` | 1 KB | Hero | Hand-drawn cream underline stroke |
| `public/svg/star-single.svg` | `24×24` | 2 KB | Hero | Single star icon for hero rating badge |
| `public/images/intro-inline-spread.png` | `320×256` | 51 KB | Intro | Inline food pill 1 (between `WHERE` and `GREAT FOOD`) |
| `public/images/intro-inline-pizza.png` | `320×256` | 46 KB | Intro | Inline food pill 2 (between `BRINGS PEOPLE` and `TOGETHER`) |
| `public/svg/intro-hairline.svg` | `642×4` | 2 KB | Intro | Tapered hand-drawn hairline divider (`DAILY SERVICE`) |
| `public/images/intro-oval-burger-bite.png` | `930×1110` | 364 KB | Intro | Oval ticker photo 1 (woman biting burger) |
| `public/images/intro-oval-pizza-share.jpg` | `4096×2731` | 1874 KB | Intro | Oval ticker photo 2 (overhead pizza box & hotdog) |
| `public/images/intro-oval-fries-share.jpg` | `4096×2731` | 1653 KB | Intro | Oval ticker photo 3 (hands sharing fries & chicken) |
| `public/images/signature-herb-roasted-burger.png` | `2240×2580` | 3442 KB | Signature | Step 01 — Herb Roasted bruger (`$28`) |
| `public/images/signature-pepperoni-pizza.jpg` | `1920×2562` | 430 KB | Signature | Step 02 — Firewood Pepperoni Pizza (`$21`) |
| `public/images/signature-steak-fries.jpg` | `1920×1280` | 461 KB | Signature | Step 03 — Steak & Fries (`$35`) |
| `public/images/signature-crispy-calamari.jpg` | `1920×1440` | 273 KB | Signature | Step 04 — Crispy Calamari (`$16`) |
| `public/images/signature-vanilla-cheesecake.jpg` | `1920×2880` | 306 KB | Signature | Step 05 — Vanilla Cheesecake (`$11`) |
| `public/svg/dish-badge-scallop.svg` | `90×90` | <1 KB | Dishes | Cream 6-lobe badge shape (`#ffefcb`) |
| `public/images/dish-truffle-beef-burger.png` | `1176×900` | 543 KB | Dishes | Card 1 — Truffle Beef Burger |
| `public/images/dish-french-fry.png` | `1176×900` | 744 KB | Dishes | Card 2 — French Fry |
| `public/images/dish-crispy-fried-chicken.png` | `1176×900` | 615 KB | Dishes | Card 3 — Crispy Fried Chicken |
| `public/images/dish-classic-beef-burger.png` | `1176×900` | 465 KB | Dishes | Card 4 — Classic Beef Burger |
| `public/images/dish-spicy-chicken-pizza.png` | `1176×900` | 552 KB | Dishes | Card 5 — Spicy Chicken Pizza |
| `public/images/dish-creamy-alfredo-pasta.png` | `1176×900` | 832 KB | Dishes | Card 6 — Creamy Alfredo Pasta |
| `public/images/testimonials-bg.jpg` | `4096×2731` | 2143 KB | Testimonials | Full-bleed red-checkered burger/fries background |
| `public/images/testimonial-mask-cloud.png` | `399×399` | 1 KB | Testimonials | Alpha cloud mask PNG for guest portraits |
| `public/images/testimonial-sarah.jpg` | `3456×5184` | 3207 KB | Testimonials | Slide 1 portrait — Sarah Mitchell |
| `public/images/testimonial-james.jpg` | `2731×4096` | 1402 KB | Testimonials & Gallery | Slide 2 portrait (James Whitaker) & Gallery card 2 (`+15.49°`) |
| `public/images/testimonial-amelia.jpg` | `4096×2731` | 1625 KB | Testimonials | Slide 3 portrait — Amelia Rodriguez |
| `public/svg/arrow-prev.svg` | `72×72` | <1 KB | Testimonials | Red rounded-square previous arrow button |
| `public/svg/arrow-next.svg` | `72×72` | <1 KB | Testimonials | Red rounded-square next arrow button |
| `public/svg/testimonial-quote.svg` | `60×56` | 1 KB | Testimonials | Red double-quote mark |
| `public/svg/stars-5.svg` | `116×20` | 6 KB | Testimonials | Five-star rating row |
| `public/images/gallery-01-sunglasses-burger.jpg` | `2730×4096` | 2248 KB | Gallery | Card 1 (`-10.44°`) |
| `public/images/gallery-03-red-sweater-bite.jpg` | `2730×4096` | 4485 KB | Gallery | Card 3 (`-15°`) |
| `public/images/gallery-04-fries-tenders.png` | `1056×1326` | 711 KB | Gallery | Card 4 (`+7.18°`) |
| `public/images/event-01-jazz-evening.jpg` | `4096×2731` | 1372 KB | Events | Event 1 — Curated Flavors & Smooth Jazz Evenings |
| `public/images/event-02-signature-recipes.jpg` | `2731×4096` | 1947 KB | Events | Event 2 — Behind the Kitchen Our Signature Recipes |
| `public/images/event-03-seafood-festival.png` | `2464×1680` | 1596 KB | Events | Event 3 — Summer Seafood Festival Begins |
| `public/images/reservation-burger-portrait.jpg` | `2768×4096` | 1778 KB | Reservation | Left tall photo (woman holding burger) |
| `public/images/marquee-pizza.png` | `456×456` | 134 KB | Marquee | Circular pepperoni pizza photo |
| `public/images/marquee-tacos.png` | `456×456` | 134 KB | Marquee | Circular tacos photo |
| `public/svg/footer-wordmark.svg` | `955×297` | 3 KB | Footer | Giant UMAMI wordmark + red fork/spoon circle |
| `public/svg/divider-scallop-desktop.svg` | `2773×31` | 5 KB | Dividers | Organic `#e2e2e2` scalloped wave divider (desktop/tablet) |
| `public/svg/divider-scallop-mobile.svg` | `1836×21` | 4 KB | Dividers | Organic `#e2e2e2` scalloped wave divider (mobile) |

---

## 5. Responsive Behavior Matrix

| Section | Desktop (`1440px`) | Tablet (`768px–1199px`) | Mobile (`390px`) |
| :--- | :--- | :--- | :--- |
| **Header** | `MENU` left · Logo center · `Book a table →` right | `≥810px`: 3-part compact; `768px`: `MENU` left · Logo right | `MENU` left · Logo right (CTA inside menu overlay) |
| **Hero** | `140px` H1, `172px` badge, corner texts left/right | `80px` H1 (`56px` at `768px`), corner texts stacked | `56px` (~`14.5vw`) H1, `156px` badge, corner texts stacked |
| **Intro** | `64px` inline-image headline + 2–3 large ovals in horizontal ticker | `52px` headline + scaled ovals | `42px` headline + smaller inline pills (`56×44px`) + single large oval + peek in ticker |
| **Signature** | 50/50 side-by-side (`gap: 0`), `633px` photo left + white card right | Stacked: rounded photo on top, white card below | Stacked: rounded photo on top (`height: 360px`), white card (`padding: 24px`) below |
| **Dishes** | 3×2 grid | 2×3 grid | 1×6 stack |
| **Testimonials** | `1.428` slides visible (left & right cloud portraits peeking), `72px` arrows top-right | 1 slide visible (`52px` arrows top-right) | Vertical stack: cloud portrait above quote card (or shrunk/tucked), `52px` arrows |
| **Gallery** | `460/400/460/352px` tilted cards (`radius: 48px`), red `‹ DRAG ›` cursor | `440/380/440/312px` cards (`radius: 48px`) | `320/300/360/290px` (~`78vw`) cards (`radius: 24px`), native touch drag (`pan-y`) |
| **Events** | 3-column wide card: yellow date square left · text/CTA middle · left-arched photo right | Compact 3-col or 2-row card | Stacked card: horizontal yellow date banner top · text/CTA middle · rounded photo bottom |
| **Reservation** | 50/50 split (`gap: 0`): tall portrait left · white form card right | Stacked: photo above form | Stacked: photo above form; date & time side-by-side if `≥340px` |
| **Marquee** | `140px` words + `114px` circles | `80px` words + `84px` circles | `56px` words + `74px` circles |
| **Footer** | 4 columns + full-width wordmark + `60px` green overlay bar | 2×2 columns + full-width wordmark + `60px` bar | 1–2 columns + full-width wordmark + `94px` stacked green overlay bar |

---

## 6. Reference Template Typos & Quirks Preserved (Flagged for Later Content Pass)

1. **Menu Overlay:** `hello@umail.com` (instead of `umami.com`)
2. **Signature Items Row 1:** `Herb Roasted bruger` (lowercase + misspelling of `Burger`)
3. **Footer Column 2 Heading:** `Oping time` (instead of `Opening time`)
4. **Footer Column 4 Heading:** `Subscribe to  our news letter` (double space + split `news letter`)
5. **Footer Column 4 Label:** `Email addres` (missing trailing `s`)
6. **Footer Newsletter Button Label:** `Book a table` (template reused the primary CTA label on the newsletter submit button)
7. **Events Card 2 & 3 Copy:** `"Explore the techniques and passion behind the dishes and team our guests love most always."` and `"Enjoy fresh seafood item, chef specials, and vibrant coastal flavours item and food this summer."`
8. **Header Logo Alt Text in Reference:** `Loog` (we will use clean semantic `UMAMI` alt text for accessibility).

---

## 7. Phase 1 Workspace Note

The workspace `/home/antigravity` currently contains no pre-existing Next.js app (`package.json` is not present yet). Per Phase 1 instructions, no app code has been written yet — only `DESIGN.md` and the 49 downloaded homepage assets under `public/`. At the start of Phase 2, we will scaffold Next.js (App Router + TypeScript + Tailwind CSS + GSAP) in `/home/antigravity` while preserving `DESIGN.md` and `public/`.


---

## 8. Inner Pages (`/about`, `/menu`, `/reservation`, `/event`, `/contact`) — Measured Spacing, Motion & Asset Tables

> Measured from live reference via Headless Chrome CDP (`getBoundingClientRect()` + `getComputedStyle()`) at `1440×900`, `768×1024`, and `390×844` plus production JS bundles.

### 8.1 Page-by-Page Measured Spacing Tables (`1440×900` Desktop Reference)

#### `/about` (Total desktop height: `7,074px`, tablet: `9,731px`, mobile: `8,640px`)

| Section / Element | Measured Reference (`1440px`) |
| :--- | :--- |
| **Hero** | `height: 671px`, `ABOUT US` `140px / 151.2px` Ranchers `#fff4e6` centered at `y: 270px`; bottom `#e2e2e2` scallop |
| **Our Story** | Asymmetric 2-col: Left pill `Our Story` (`x: 99px, y: 822px`, `border: 1px solid #dc1425`, `rounded-full`); Right block (`x: 613px, w: 760px`): headline `y: 811px` (`64px/74.24px`), inline pill `86×69px` (`y: 816px`), paragraph `y: 992px` (`gap: 25px`), signature `y: 1158px` (`165×48px`), hairline, `DANIEL CARTER` `y: 1247px`, `Founder & CEO` `y: 1292px` |
| **Two Duo Photos** | `y: 1382px`, 2 equal rounded (`28px`) photos `647×627px` (`x: 53px` & `x: 725px`, `gap: 25px`) |
| **Why Guests Choose Our Table** | Deep green `#005416` (`y ≈ 2150–3000px`) with top/bottom `#e2e2e2` scallops. Top row: white `64px` headline left (`y: 2289px`) + `Reserve a Table` pill right (`y: 2354px`). 3 white cards (`rounded-[28px]`, `y: 2500px`, `gap: 24px`, `padding: 40px 32px`), each with `126×132px` red scalloped badge + `55×55px` white icon, `24px` title, `20px` description |
| **Meet the People Behind the Experience** | Light `#e2e2e2`, centered `64px` headline (`y: 3127px`). 3 columns (`gap: 24px`): oval portrait `424×496px` (`border-radius: 100%`, `border: 2px solid #dc1425`, `y: 3335px`), script signature `y: 3855px` (`h: 40px`), hairline `y: 3915px`, `32px` name `y: 3938px`, `20px` role `y: 3983px` |
| **Make a Reservation Banner** | Full-width photo (`y: 4153px`, `height: 900px`), dark overlay, centered white `64px` `MAKE A RESERVATION` (`y: 4767px`) + red `Book Now →` pill (`y: 4878px`, `gap: 37px`) |
| **FAQ** | Light `#e2e2e2`: Left tall rounded photo `647×809px` (`rounded-[36px]`, `x: 53px, y: 5193px`); Right (`x: 745px, w: 627px`): `EVERYTHING YOU / NEED TO KNOW` (`y: 5223px`), 5 bordered accordion rows (`rounded-[12px]`, `border: 1px solid #111111`, `padding: 24px`, `gap: 16px` between rows, `y: 5403px+`) |

#### `/menu` (Total desktop height: `2,741px`, tablet: `4,721px`, mobile: `5,173px`)

| Section / Element | Measured Reference (`1440px`) |
| :--- | :--- |
| **Header** | Dark variant (`MENU` `#111111`, dark `UMAMI` logo, `Dark Border` `Book a table →` pill) |
| **Headline** | Centered `64px/74.24px` Ranchers `#111111` `CRAFTED DISHES FOR / EVERY CRAVING` (`padding-top: 160px`) |
| **Category Filter Pills** | Centered row (`gap: 12px`, `mt: 40px`): `Main Course`, `Starters`, `Seafood`, `Grill & BBQ`, `Pasta & Pizza`, `Desserts`. Active = `#dc1425` bg + `#ffffff` text + `1px solid #111111` + `2px 2px 0 #111111` shadow; Inactive = `transparent` + `1px solid #414141` + `#111111` text |
| **2-Column Dish Grid** | `max-width: 1380px`, `grid-cols-2`, `gap: 24px`, `mt: 56px`. Card: `#ffffff`, `rounded-[24px]`, `padding: 20px`, `gap: 24px`. Left photo `310×334px` (`rounded-[20px]`), red scalloped badge `84×84px` (`top: 16px, left: 16px`). Right body: `24px` title, `20px` description, `1px` `#dc1425` hairline, `24px` `#dc1425` price, `Grab yours →` `Dark Border` pill |

#### `/reservation` (Total desktop height: `2,275px`, tablet: `2,624px`, mobile: `2,629px`)

| Section / Element | Measured Reference (`1440px`) |
| :--- | :--- |
| **Header** | Dark variant on `#e2e2e2` |
| **Headline** | Centered `80px/86.4px` Ranchers `#111111` `RESERVE YOUR / SEAT TODAY` (`padding-top: 160px`, `mb: 60px`) |
| **Split Layout** | `max-width: 1380px`, `gap: 0`: Left photo `660×798px` (`rounded-[28px]`) with overlapping red card (`bg-[#dc1425]`, `rounded-[24px]`, `padding: 28px`, `bottom: 24px, left: 24px`, `width: 264px`): `WELCOME OFFER` (`16px`), `30% Off` (`80px` Ranchers), `Your fast online reservation` (`16px`). Right white form card (`rounded-[28px]`, `padding: 40px`): `BOOK YOUR TABLE` (`40px` Ranchers) + 5 fields + full-width `RESERVE A TABLE →` |

#### `/event` (Total desktop height: `3,618px`, tablet: `4,158px`, mobile: `4,074px`)

| Section / Element | Measured Reference (`1440px`) |
| :--- | :--- |
| **Hero** | `height: 671px`, `OUR EVENTS` `140px / 151.2px` Ranchers `#fff4e6` centered at `y: 270px`; bottom `#e2e2e2` scallop |
| **Headline** | Centered `64px/74.24px` Ranchers `#111111` `ACOUSTIC EVENINGS / OVER DINNER` (`y: 811px`) |
| **2×2 Event Grid** | `max-width: 1380px`, `grid-cols-2`, `gap: 24px`, `y: 1016px`. Each white card (`rounded-[24px]`, `padding: 20px`): top photo `618×417px` (`rounded-[24px]`) with overlapping red date badge (`bg-[#dc1425]`, `rounded-[16px]`, `w: 98px, h: 98px`, `bottom: 16px, left: 16px`): `05` (`48px` Ranchers white) + `January` (`16px` Nunito white). Below photo: `48px` title, `20px` description, `READ MORE →` `Dark Border` pill |

#### `/contact` (Total desktop height: `4,515px`, tablet: `3,684px`, mobile: `3,940px`)

| Section / Element | Measured Reference (`1440px`) |
| :--- | :--- |
| **Hero** | `height: 671px`, `CONTACT US` `140px / 151.2px` Ranchers `#fff4e6` centered at `y: 270px`; bottom `#e2e2e2` scallop |
| **Step Into Premium Experience** | Centered `80px/86.4px` Ranchers `#111111` (`y: 811px`), paragraph `max-w: 616px` (`y: 1016px`), 2×2 opening-hours grid (`max-w: 648px`, hairline borders `1px solid #c6c6c6`, `padding: 12px 20px`, `y: 1107px`) |
| **3-Photo Trio** | Left tilted (`-10deg`, `492×560px`, `rounded-[24px]`), Center upright (`557×613px`, `rounded-[32px]`), Right tilted (`+10deg`, `492×560px`, `rounded-[24px]`), `overflow-x: clip` |
| **Reserve + 3 Contact Cards** | Dark photo background (`contact-reserve-bg.jpg`) with top/bottom `#e2e2e2` scallops, white `80px` `RESERVE YOUR / SEAT TODAY`, centered white form card (`max-w: 680px`, `rounded-[28px]`, `padding: 40px`), then 3 white contact cards (`rounded-[28px]`, `padding: 36px 24px`, `gap: 24px`) with `107×112px` red scalloped badge + `44×44px` icon, `20px` label (`#414141`), `32px` Ranchers value (`#111111`, hover `#dc1425`) |

---

### 8.2 Inner Pages Motion Table

| Page / Element | Trigger | Initial State | Final State | Duration / Delay / Stagger | Easing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Route Page Transition (`template.tsx`)** | Every route navigation | Grey `#e2e2e2` overlay covering screen + cream/dark page headline masked at `yPercent: 110` | Headline rises (`0.45s`), overlay wipes away (`0.5s`) revealing Hero/page | `0.85s` total | `expo.inOut` / `power4.out` |
| **Inner Heroes (`/about`, `/event`, `/contact`)** | Load | BG `scale: 1.3`; headline `yPercent: 112, rotate: 2.5deg` | BG `scale: 1.12` (+ scrubbed parallax `yPercent: 12`); headline `yPercent: 0, rotate: 0` | BG `3s`, Headline `0.95s` (`delay: 0.2s`, `stagger: 0.06s`) | `expo.out` / `power4.out` |
| **`/about` Duo Photos & Why Choose Cards** | Scroll `top 85%` (once) | Duo: `opacity: 0, scale: 0.94, y: 40`; Cards: `opacity: 0, y: 40` | `opacity: 1, scale: 1, y: 0` | `1.1s`, stagger `0.12s` | `expo.out` |
| **`/about` Team Portraits** | Hover | `scale: 1` inside oval | `scale: 1.08` inside `overflow-hidden` oval | `0.5s` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| **`/about` FAQ Accordion** | Click (one open at a time) | `grid-template-rows: 0fr`, `opacity: 0`, chevron `0deg` | `grid-template-rows: 1fr`, `opacity: 1`, chevron `180deg` | `0.42s` (matches Framer spring `stiffness: 400, damping: 55`) | `cubic-bezier(0.22, 1, 0.36, 1)` |
| **`/menu` Category Filter** | Tab click | Outgoing cards `opacity: 0, scale: 0.96, y: 12` | Incoming cards `opacity: 1, scale: 1, y: 0` + smooth container height | Out `0.18s`, In `0.45s`, stagger `0.06s` | `power3.out` |
| **`/reservation` Photo + Offer Card** | Load / Scroll | Photo `opacity: 0, x: -60`; Offer card `opacity: 0, scale: 0.85, y: 30` | `opacity: 1, x: 0, scale: 1, y: 0` | Photo `1.2s`, Offer `0.9s` (`delay: 0.3s`) | `expo.out` / `back.out(1.4)` |
| **`/contact` Trio Photos** | Scroll `top 85%` (once) + Scrub | Left `x: -60, rotate: -10, opacity: 0`; Center `y: 60, scale: 0.8, opacity: 0`; Right `x: 60, rotate: 10, opacity: 0` | Left `x: 0, rotate: -10`; Center `y: 0, scale: 1`; Right `x: 0, rotate: 10` (+ differential scroll scrub) | `1.2s` | `expo.out` |
| **`/contact` Contact Cards** | Scroll `top 85%` (once) + Hover | `opacity: 0, scale: 0.7, y: 40`; value `#111111` | `opacity: 1, scale: 1, y: 0`; value `#dc1425` on hover | `1.1s`, stagger `0.15s` | `expo.out` |

---

### 8.3 Inner Pages Downloaded Asset Table (`public/`)

| File Path | Intrinsic Dimensions | Page | Role |
| :--- | :---: | :--- | :--- |
| `public/svg/logo-header-dark.svg` | `96×33` | `/menu`, `/reservation` | Dark UMAMI logo on `#e2e2e2` |
| `public/images/about-hero.jpg` | `4096×2736` | `/about` | Hero background |
| `public/images/about-story-inline.png` | `320×256` | `/about` | Inline burger pill |
| `public/svg/sig-daniel.svg` | `165×48` | `/about` | Daniel Carter signature |
| `public/images/about-duo-pizza.png` | `648×628` | `/about` | Duo left pizza photo |
| `public/images/about-duo-hotdog.png` | `648×628` | `/about` | Duo right hotdog photo |
| `public/svg/badge-red-scallop.svg` | `126×132` | `/about` | Red 12-lobe badge |
| `public/svg/icon-why-craft.svg` | `56×56` | `/about` | Chef hat icon |
| `public/svg/icon-why-atmosphere.svg` | `56×56` | `/about` | Cloche table icon |
| `public/svg/icon-why-ingredients.svg` | `56×56` | `/about` | Wheat stalks icon |
| `public/images/team-olivia.png` | `1696×1984` | `/about` | Olivia Bennett portrait |
| `public/images/team-sophia.jpg` | `424×636` (display) | `/about` | Sophia Carter portrait |
| `public/images/team-ethan.jpg` | `2731×4096` | `/about` | Ethan Walker portrait |
| `public/svg/sig-olivia.svg` | `165×40` | `/about` | Olivia Bennett signature |
| `public/svg/sig-ethan-under-sophia.svg` | `147×40` | `/about` | Ethan signature (under Sophia in ref) |
| `public/svg/sig-sophia-under-ethan.svg` | `134×40` | `/about` | Sophia signature (under Ethan in ref) |
| `public/svg/about-team-hairline.svg` | `348×1` | `/about` | Hairline divider |
| `public/images/about-banner-reserve.jpg` | `4096×2731` | `/about` | Make a Reservation banner photo |
| `public/images/about-faq-burger.png` | `652×790` | `/about` | FAQ left photo |
| `public/svg/menu-badge-red-scallop.svg` | `84×84` | `/menu` | Red scalloped badge on menu cards |
| `public/images/menu-margherita-pizza.png` | `600×390` | `/menu` | Woodfire Margherita Pizza |
| `public/images/menu-seafood-platter.png` | `600×390` | `/menu` | Signature Seafood Platter |
| `public/images/menu-spicy-chicken-burger.png` | `600×390` | `/menu` | Spicy Chicken Burger |
| `public/images/menu-calamari-rings.png` | `600×390` | `/menu` | Crispy Calamari Rings |
| `public/images/menu-flame-steak.png` | `600×390` | `/menu` | Flame Grilled Steak |
| `public/images/menu-truffle-pasta.png` | `600×390` | `/menu` | Truffle Mushroom Pasta |
| `public/images/reservation-page-sandwich.png` | `660×841` | `/reservation` | Woman in red eating sandwich |
| `public/images/event-hero-pizza.jpg` | `4096×2731` | `/event` | Top-down pizza hero |
| `public/images/event-page-01-jazz.png` | `2464×1680` | `/event` | Event 1 photo |
| `public/images/event-page-02-recipes.png` | `2464×1680` | `/event` | Event 2 photo |
| `public/images/event-page-04-specials.png` | `2464×1680` | `/event` | Event 4 photo |
| `public/images/contact-hero-burger.jpg` | `4000×4000` | `/contact` | Woman biting burger hero |
| `public/images/contact-trio-left.png` | `1648×1980` | `/contact` | Trio left tilted photo |
| `public/images/contact-trio-center.png` | `560×617` | `/contact` | Trio center upright photo |
| `public/images/contact-trio-right.png` | `824×990` | `/contact` | Trio right tilted photo |
| `public/images/contact-reserve-bg.jpg` | `5472×3648` | `/contact` | Dark reserve/contact background |
| `public/svg/contact-badge-red-scallop.svg` | `107×112` | `/contact` | Red scalloped badge |
| `public/svg/icon-contact-email.svg` | `44×44` | `/contact` | Paper plane icon |
| `public/svg/icon-contact-phone.svg` | `44×44` | `/contact` | Phone icon |
| `public/svg/icon-contact-address.svg` | `44×44` | `/contact` | Map pin icon |
