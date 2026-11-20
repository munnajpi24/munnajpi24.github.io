# Implementation Plan: Maniruzzaman Munna — Portfolio Website

**Role:** Data-Driven Digital Marketing Expert | Paid Ads, Conversion Tracking & Analytics  
**Tech Stack:** Raw HTML5, CSS3, and Vanilla JavaScript (ES6+) — zero frameworks, zero build steps, zero third-party JS dependencies.  
**Source Specification:** `Portfolio Website Info.pdf`

---

## 1. Architecture & Directory Structure

To keep the codebase clean, modular, and maintainable without a bundler, the project will follow a strict separation of concerns:

```text
munna-portfolio/
├── Portfolio Website Info.pdf
├── IMPLEMENTATION_PLAN.md
├── index.html                  # Semantic HTML5 document & section landmarks
├── assets/
│   ├── images/
│   │   ├── profile-headshot.jpg    # Extracted from PDF Page 1 (Header/About)
│   │   ├── hero-workspace.jpg      # Extracted from PDF Page 2 (Hero/Slider)
│   │   └── favicon.svg             # Minimal monogram/analytics SVG icon
│   └── icons/                      # Clean inline/SVG sprites for ad & analytics platforms
├── css/
│   ├── tokens.css              # CSS custom properties (PDF color palette, typography, spacing)
│   ├── base.css                # Modern CSS reset, typography, focus-visible, utilities
│   ├── layout.css              # Container, grid helpers, responsive breakpoints, header/footer
│   └── sections.css            # Section-specific styling (Hero, Services, About, Portfolio, etc.)
└── js/
    ├── data.js                 # Structured data (Services, Portfolio items, Testimonials, Blog posts)
    ├── ui.js                   # Reusable DOM helpers, modal controller, toast notifications
    └── main.js                 # App bootstrap: nav, hero slider, filters, carousel, form validation
```

> **Note on ES Modules vs. Classic Scripts:** Using `<script type="module" src="js/main.js">` works cleanly over any local/production HTTP server. If the site also needs to work when opened directly via `file://`, we can either bundle into ordered `<script defer>` tags (`data.js` → `ui.js` → `main.js`) using an IIFE namespace (`window.PortfolioApp`) so there are zero CORS errors on `file://`. **Recommended:** Ordered `<script defer>` with IIFE/namespace for universal compatibility (`file://` and HTTP).

---

## 2. Design System & Color Token Mapping

All primary and secondary colors are mapped directly from `Portfolio Website Info.pdf`, paired with high-contrast foreground tokens (WCAG AA compliant) harmonized with the navy suit photography.

| Section | PDF Primary | PDF Secondary | Usage in UI |
| :--- | :--- | :--- | :--- |
| **1. Header** | `#FFFFFF` | — | Sticky top navigation bar with subtle bottom border & backdrop blur |
| **2. Hero / Slider** | `#F3F8FD` | `#70ACD0` | Soft ice-blue section background; `#70ACD0` for accent borders, badges & CTAs |
| **3. About Me** | `#F3F8FD` | `#70ACD0` | Light surface with `#70ACD0` highlight bar, experience badge & stat pills |
| **4. Services** | `#B2DAF1` | `#F3F8FD` | `#F3F8FD` card surfaces with `#B2DAF1` hover/active accents & icon badges |
| **5. Pricing** *(Added)* | `#FFFFFF` | `#70ACD0` | Clean white section with `#F3F8FD` / `#70ACD0` featured package card |
| **6. Portfolio** | `#E5EFF5` | `#E5EFF5` | Clean cool-slate background with white cards & `#70ACD0` active filter pills |
| **7. Testimonials** | `#E5EFF5` | `#E5EFF5` | Cool-slate section with elevated white quote cards |
| **8. Blog** | `#F3F8FD` | `#AED7F0` | `#F3F8FD` section background with `#AED7F0` category tags & card accents |
| **9. Contact** | `#AED7F0` | `#F3F8FD` | `#F3F8FD` form container framed on `#AED7F0` section accent |
| **10. Footer** | `#0F2942` | `#70ACD0` | High-contrast dark navy footer with quick links & contact shortcuts |

### Typography & Contrast Tokens (in `css/tokens.css`)
- **Headings / Primary Text:** `#0F2942` (deep navy — provides >10:1 contrast on `#F3F8FD` and `#FFFFFF`)
- **Body Text:** `#334E68` (slate navy)
- **Muted / Meta Text:** `#627D98`
- **Primary Action / CTA:** `#1D6FA5` (accessible darker derivative of `#70ACD0` for white-text buttons) with `#70ACD0` highlights
- **Font Stack:** System UI / Google Fonts `Plus Jakarta Sans` (headings) + `Inter` (body) with clean system fallbacks (`-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`).

---

## 3. Asset Preparation

Before building the UI:
1. Extract the two embedded photographs from `Portfolio Website Info.pdf` using `pdfimages` / `pdftoppm` (or Python `pypdf`/`fitz`) and crop cleanly:
   - `assets/images/profile-headshot.jpg` (Page 1: formal navy suit portrait — used in Header avatar/About section).
   - `assets/images/hero-workspace.jpg` (Page 2: seated office desk portrait — used in Hero/Slider).
2. Optimize images (appropriate dimensions & compression) and include explicit `width` and `height` attributes to prevent Cumulative Layout Shift (CLS).

---

## 4. Section-by-Section Implementation Plan

### 4.1 Header & Navigation (`#FFFFFF`)
- **Left:** Profile thumbnail (`profile-headshot.jpg`) + Brand Name (`Maniruzzaman Munna`) + subtle role subtitle.
- **Center/Right:** Single-row navigation links (`Home`, `Services`, `About`, `Portfolio`, `Testimonials`, `Blog`, `Contact`).
- **CTA Button:** `"Hire Me"` / `"Book a Consultation"` scrolling smoothly to `#contact`.
- **Mobile:** Accessible hamburger toggle (`aria-expanded`, `aria-controls`) opening a clean slide-down/drawer menu, closing on link click or `Escape`.
- **JS Behavior:** Active section highlighting via `IntersectionObserver` as the user scrolls.

### 4.2 Hero / Slider Section (`#F3F8FD` / `#70ACD0`)
- **Layout:** Two-column responsive split — copy & CTAs on the left, `hero-workspace.jpg` framed with `#70ACD0` accent geometry on the right.
- **Exact Copy from PDF:**
  - Greeting: *"Hello, I'm Maniruzzaman Munna."*
  - Headline: *"Data-Driven Digital Marketing Expert | Paid Ads, Conversion Tracking & Analytics"*
  - Subheadline: *"I help businesses grow through Google Ads, Meta Ads, TikTok Ads, YouTube Ads, GA4, GTM, Conversion Tracking, Server-Side Tracking and CRO."*
  - Goal Statement: *"My goal is to generate quality leads, increase sales, improve ROAS and help businesses scale profitably."*
- **Interactive Slider Feature:** Since the PDF labels this `"Slider info:"`, implement a lightweight, accessible 2–3 slide hero highlight switcher (or key-focus carousel: *Paid Ads Scaling*, *Server-Side Tracking & GA4*, *CRO & ROAS Optimization*) with prev/next controls, dot indicators, and `prefers-reduced-motion` support, keeping the main headline & photo anchored.

### 4.3 About Me Section (`#F3F8FD` / `#70ACD0`)
- **Layout:** Asymmetric 2-column layout with `profile-headshot.jpg` + credential card (`Senior Executive at SM Technology`) on the left, and the 5-paragraph bio from the PDF on the right.
- **Highlights:** Key expertise pills (`Google Ads`, `Meta Ads`, `GA4`, `GTM`, `Server-Side Tracking`, `CRM Operations`, `Project Management`) and a `"View Portfolio"` / `"Contact Me"` action row.

### 4.4 Services Section — *"Service Provide for you"* (`#B2DAF1` / `#F3F8FD`)
- **Layout:** Responsive CSS Grid (3 columns desktop, 2 columns tablet, 1 column mobile) rendering all **11 services** from `js/data.js`:
  1. Google Ads
  2. Meta Ads
  3. TikTok Ads
  4. LinkedIn Ads
  5. Pinterest Ads
  6. ChatGPT Ads
  7. Google Tag Manager
  8. Google Analytics (GA4)
  9. Campaign Audit and Optimization
  10. Conversion Tracking
  11. Google Merchant Center
- **UI Details:** Each card includes a clean inline SVG icon, title, concise description, and subtle `#B2DAF1` hover elevation. Optional filter tabs (`All`, `Paid Ads`, `Tracking & Analytics`) for quick scanning.

### 4.5 Pricing Section (`#FFFFFF` / `#70ACD0`) *(Added per user request)*
- **Layout:** 3-tier responsive pricing card grid with an optional Monthly / One-Time toggle or clear engagement model labels:
  1. **Tracking & Analytics Setup** (One-Time) — GTM, GA4, Pixel & Server-Side CAPI, Conversion Verification.
  2. **Growth Paid Ads Management** *(Featured / Most Popular)* — Multi-channel campaign setup & optimization (Google, Meta, TikTok), weekly reporting, A/B testing.
  3. **Full-Funnel Scale & Audit** (Custom / Enterprise) — Cross-platform ads, Merchant Center, CRO & CRM funnel alignment.
- **CTA:** Clicking any tier pre-selects that package in the `#contact` form and scrolls smoothly to it.

### 4.6 Portfolio Section (`#E5EFF5` / `#E5EFF5`)
- **Category Filter Bar:** Interactive filter buttons matching all **11 sections** specified in the PDF:
  - `All`
  - `Google Ads`
  - `Meta Ads`
  - `TikTok Ads`
  - `LinkedIn Ads`
  - `Pinterest Ads`
  - `ChatGPT Ads`
  - `Browser & Server Tracking`
  - `Pixel and Conversions API`
  - `Google Tag Manager (GTM)`
  - `Google Analytics 4 (GA4)`
  - `Google Merchant Center`
- **Portfolio Grid & Case Study Modal:**
  - Cards display category badge, campaign/tracking title, key metric highlight (e.g., ROAS / CPA / Tracking Accuracy), and summary.
  - Clicking a card opens an accessible `<dialog>` / modal with full breakdown (Challenge, Strategy, Tracking Setup, Results).
- **Portfolio Documents Link:** Prominent banner/button linking directly to the provided Google Drive folder (`https://drive.google.com/drive/u/0/folders/1T51NvtheHHP0vETK05ilcaKi6OtpV-aa`, opened safely with `target="_blank" rel="noopener noreferrer"`).

### 4.7 Testimonials Section (`#E5EFF5` / `#E5EFF5`)
- **Layout:** Accessible horizontal carousel / card grid with previous/next controls and dot pagination.
- **Structure:** Client name, role/company, platform tag (e.g., Google Ads / GTM), 5-star rating SVG, and quote.

### 4.8 Blog / Insights Section (`#F3F8FD` / `#AED7F0`)
- **Layout:** 3-column article card grid with `#AED7F0` category badges, reading time, title, and excerpt.
- **Reader Modal:** Clicking *"Read Article"* opens a clean reader modal populated from `js/data.js` so visitors can read full marketing/tracking insights without leaving the single-page site.

### 4.9 Contact Section & Footer (`#AED7F0` / `#F3F8FD`)
- **Two-Column Layout:**
  - **Left (Direct Info):**
    - Address: `Banashree, Dhaka, Bangladesh`
    - WhatsApp: `01993 722582` (clickable `https://wa.me/8801993722582` button + copy-to-clipboard button)
    - Email: `munnajpi24@gmail.com` (clickable `mailto:` + copy-to-clipboard button)
  - **Right (Contact Form):**
    - Fields: Name, Email, Service Interested In (dropdown populated from the 11 services), Budget/Goal (optional), Message.
    - Client-side validation with accessible inline error messages (`aria-live="polite"`).
    - Submission handling: Since this is a static HTML/CSS/JS site with no backend, offer a clean `mailto:` fallback + WhatsApp pre-filled message option + confirmation toast notification (ready to plug into Formspree/Web3Forms if desired later).
- **Footer:** Quick navigation links, social/contact links, and copyright notice.

---

## 5. Content Gaps & Notes from PDF Review

During inspection of `Portfolio Website Info.pdf`, the following items were identified and should be addressed during implementation:
1. **Google Merchant Center Description (Page 4):** In the PDF, the text under *Google Merchant Center* is an exact duplicate of *Conversion tracking* (*"Track conversions across Google, Meta , and TikTok..."*). During implementation, we will write a dedicated Google Merchant Center description (product feed setup, Shopping Ads compliance, and feed optimization) while keeping it easy to edit in `js/data.js`.
2. **Testimonials & Blog Content (Page 6):** The PDF specifies the color palettes for Testimonials and Blog but does not include copy. We will create realistic, domain-accurate sample entries in `js/data.js` clearly marked for easy replacement with real client quotes and articles.
3. **Portfolio Case Studies (Page 5):** The PDF provides the 11 category names and a Google Drive link. We will populate structured case-study cards mapped to all 11 categories and prominently feature the Google Drive link for full proof documents.

---

## 6. Quality, Accessibility & Verification Checklist

- **Semantic HTML5:** Proper `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, and single `<h1>`.
- **Accessibility:** Keyboard-navigable tabs, filters, carousel, and modals (`Escape` to close, focus management); `alt` text on all photos; `aria-label` on icon buttons; `prefers-reduced-motion` respected.
- **Responsive Testing:** Verify layout at `375px` (mobile), `768px` (tablet), `1024px` (laptop), and `1440px` (desktop) with zero horizontal overflow.
- **Functional Verification:**
  - All 11 service cards render cleanly.
  - All 11 portfolio category filters update the visible grid accurately.
  - Case study modal and blog reader modal open/close cleanly.
  - Contact form validates required fields and triggers WhatsApp/`mailto:`/toast feedback.
  - Zero console errors in browser DevTools.

