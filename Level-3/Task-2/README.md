# Cognifyz Technologies Web Development Internship
## Level 3 – Task 2: Web Developer Internship Landing Page

### 1. Project Overview
This project delivers a responsive landing page for the **Web Developer Internship Opportunities at Cognifyz Technologies**, fulfilling all specific requirements outlined in the Cognifyz internship program guidelines:
- **Mandatory Headline**: *"Web Developer Internship Opportunities at Cognifyz Technologies"*
- **Accurate Program Overview & Duration**: Stating duration as *"As specified in your official internship communication"* without fabricating dates or unsupported claims.
- **Internship Highlights & Benefits**: Real-world experience, mentorship, practical projects, skill development, and professional portfolio deliverables.
- **Qualifications & Technologies**: HTML5, CSS3, JavaScript, Responsive Web Design, Bootstrap 5, and Bulma CSS.
- **Curriculum Flow**: Practical task progression matching the actual internship roadmap (Level 1, Level 2, Level 3).
- **Official Contact Channels**: `contact@cognifyz.com` and `www.cognifyz.com`.

---

### 2. Technologies Used
- **HTML5**: Semantic document layout (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<form>`), ARIA accessibility landmarks (`aria-expanded`, `aria-controls`, `aria-label`).
- **CSS3**: Custom properties (`:root`), clamp typography (`clamp(2.15rem, 4.2vw, 3.35rem)`), CSS Grid, Flexbox, glassmorphism headers, scroll reveal animation classes, and structured media queries.
- **Vanilla JavaScript (`script.js`)**: Clean, dependency-free controller managing accessible mobile navigation, sticky header elevation, scrollspy active indicators, IntersectionObserver scroll animations, and application form submission.

---

### 3. File Structure
```
Level-3/
└── Task-2/
    ├── index.html     # Semantic landing page structure
    ├── style.css      # Custom styling, responsive breakpoints & micro-interactions
    ├── script.js      # Vanilla JS for navigation, animations & form handling
    ├── assets/        # Local high-resolution optimized images
    └── README.md      # Documentation and execution guide
```

---

### 4. Breakpoint Testing & Verification Matrix

| Target Viewport | Screen Resolution | Layout & Grid Reflow Behavior | Navigation State |
| :--- | :--- | :--- | :--- |
| **Desktop Ultra** | `1440 × 900` | 3-column benefits/skills, side-by-side hero & CTA layout | Horizontal top bar with active indicator & CTA button |
| **Desktop Standard** | `1280 × 800` | Contained max-width `1200px` container, zero overflow | Horizontal top bar |
| **Laptop** | `1024 × 768` | 2-column balanced grid reflow for overview, benefits, and skills | Horizontal top bar |
| **Tablet** | `768 × 1024` | 1-column stacked sections, full-width visual cards | **Accessible Hamburger Toggle Activated** (`#navToggle`) |
| **Mobile Large** | `480 × 800` | Fluid touch buttons, stacked stat pills, full-width CTA form | Frosted slide-down mobile drawer (`.nav-menu.is-active`) |
| **Mobile Compact** | `375 × 667` | 100% viewport width, zero text clipping or horizontal scroll | Animated hamburger with smooth scroll & auto-close |

---

### 5. How to Run
1. Open [`Level-3/Task-2/index.html`](file:///C:/Users/itsta/.gemini/antigravity-ide/scratch/Level-3/Task-2/index.html) directly in any modern browser.
2. Or serve locally via terminal:
   ```bash
   python -m http.server 8083
   ```
   and navigate to `http://localhost:8083/index.html`.
