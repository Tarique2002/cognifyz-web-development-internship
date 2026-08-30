# Cognifyz Technologies Web Development Internship
## Level 2 – Task 2: Responsive Design & Mobile Navigation

### 1. Task Overview
The objective of this task is to create a complete, responsive frontend webpage that adapts fluidly across **Desktop (1440px/1280px)**, **Laptop (1024px)**, **Tablet (768px)**, and **Mobile (480px/375px)** viewports without horizontal scrolling, overlapping elements, or clipped content.

---

### 2. Technologies Used
- **HTML5**: Semantic elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<form>`), ARIA accessibility attributes (`aria-expanded`, `aria-controls`, `aria-label`, `role="alert"`).
- **CSS3**: Fluid design system using custom properties (`:root`), flexbox, responsive CSS grid, `clamp()` fluid typography, and structured media queries (`@media (max-width: 1024px)`, `@media (max-width: 768px)`, `@media (max-width: 480px)`).
- **Vanilla JavaScript**: Lightweight interactive navigation controller handling hamburger toggle, `aria-expanded` state, Escape key dismissal, click-outside detection, scroll-triggered sticky elevation, scrollspy active link highlights, and client-side contact form validation.

---

### 3. Page Structure & Components
1. **Accessible Header & Navigation**:
   - Desktop: Horizontal navigation links with animated bottom indicator and CTA button.
   - Mobile: Accessible animated hamburger button (`.hamburger.is-active`) toggling a frosted slide-down drawer (`.nav-menu.is-active`) with click-outside and Escape key closing.
2. **Hero Section**:
   - Fluid typography headline, value proposition lead text, dual CTA buttons, live stats counter, and multi-device preview graphic with floating badge.
3. **About Section**:
   - 3-card responsive grid highlighting CSS Media Queries, Fluid Clamp Typography, and Accessible Navigation Architecture.
4. **Services Section**:
   - 3 responsive service cards with 16:9 media headers, category badges, descriptions, and interactive callout links.
5. **Projects Section**:
   - 4 responsive project cards showcasing design systems, analytics dashboards, mobile e-commerce storefronts, and cloud telemetry portals.
6. **Contact Section**:
   - 2-column layout pairing contact metadata (email, location, response SLA) with an interactive, validated contact form.
7. **Footer**:
   - Brand summary, quick navigation links, internship metadata, copyright notices, and verified breakpoint tags.

---

### 4. Breakpoint Testing & Verification Matrix

| Target Viewport | Resolution | Navigation Mode | Grid Layout Configuration |
| :--- | :--- | :--- | :--- |
| **Ultra-Wide / Desktop** | `1440px` / `1280px` | Horizontal top bar | 3-column about/services, 2-column projects, side-by-side hero & contact |
| **Laptop / Small Desktop** | `1024px` | Horizontal top bar | 2-column about/services, 2-column projects, fluid hero |
| **Tablet** | `768px` | Mobile hamburger activated | 1-column hero, 1-column about/services/projects, stacked contact |
| **Mobile Large** | `480px` | Animated drawer | Full width stacked elements, vertical buttons |
| **Mobile Compact** | `375px` | Animated drawer | Zero overflow, optimized touch targets, fluid typography |

---

### 5. How to Run the Project
1. Navigate to the `Level-2/Task-2/` directory.
2. Open `index.html` directly in any modern browser (Chrome, Firefox, Safari, Edge).
3. Open Developer Tools (`F12` -> `Ctrl+Shift+M`) to test all target resolutions (`1440px`, `1280px`, `1024px`, `768px`, `480px`, `375px`).
