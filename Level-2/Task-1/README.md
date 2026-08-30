# Cognifyz Technologies Web Development Internship
## Level 2 – Task 1: Front-End Frameworks

### 1. Task Objective
The objective of this task is to demonstrate practical proficiency with modern CSS front-end frameworks by:
1. Creating a responsive **card component** featuring an image, metadata, and structured content using **Bulma CSS**.
2. Implementing a multi-breakpoint **responsive grid layout** using **Bootstrap 5's 12-column grid system**.

---

### 2. Frameworks & Technologies Used
- **HTML5**: Semantic markup (`<header>`, `<main>`, `<section>`, `<figure>`, `<footer>`, `<time>`, ARIA attributes).
- **Bulma CSS (v0.9.4)**: Used exclusively for the responsive card component and its child sub-components.
- **Bootstrap 5 (v5.3.3 Grid)**: Used exclusively for the multi-breakpoint responsive 12-column grid system.
- **Custom CSS3 (`style.css`)**: Non-intrusive scoped styles for modern typography (Plus Jakarta Sans, Fira Code), subtle hover animations, custom color variables, and polished container presentation without overriding framework classes.

---

### 3. Implementation Details

#### Part 1: Bulma Responsive Card Component
- **Location in Code**: `<section id="bulma-card-section">`
- **Classes Utilized**:
  - `.card`: Base container establishing elevation and containment.
  - `.card-image` & `.image.is-16by9`: Responsive 16:9 image wrapper maintaining aspect ratio across all screen widths.
  - `.card-content`: Padding and internal spacing wrapper.
  - `.media`, `.media-left`, `.media-content`, `.media-right`: Flexbox media layout for author avatar (`.is-48x48.is-rounded`), title, subtitle, and badges (`.tag.is-primary.is-light`).
  - `.title.is-4`, `.title.is-5`, `.subtitle.is-6`: Native Bulma typography scaling.
  - `.content`: Semantic body text styling and tag list container (`.tags`, `.tag.is-info.is-light`, etc.).
  - `.card-footer` & `.card-footer-item`: Multi-action footer buttons with interactive states.

#### Part 2: Bootstrap Responsive Grid System
- **Location in Code**: `<section id="bootstrap-grid-section">`
- **Classes Utilized**:
  - `.container-fluid`: Full-width wrapper preventing horizontal overflow.
  - `.row`: Flexbox row wrapper.
  - `.g-4`: Bootstrap gutter utility providing consistent 1.5rem spacing between columns.
  - `.col-12.col-md-6.col-lg-4`: Responsive multi-breakpoint column layout:
    - **Desktop (&ge;992px)**: 3 columns per row (`col-lg-4`).
    - **Tablet (768px – 991px)**: 2 columns per row (`col-md-6`).
    - **Mobile (<768px)**: 1 column per row (`col-12`).

---

### 4. Project Structure
```
Level-2/
└── Task-1/
    ├── index.html     # Main markup with Bulma Card & Bootstrap Grid sections
    ├── style.css      # Scoped styling, layout polish, and responsive enhancements
    └── README.md      # Comprehensive task documentation and verification details
```

---

### 5. How to Run the Project
1. Navigate to the `Level-2/Task-1/` directory.
2. Open `index.html` directly in any modern web browser (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari).
3. Resize the browser window or use Chrome DevTools (Device Mode: `F12` -> `Ctrl+Shift+M`) to observe the responsive card scaling and Bootstrap grid transitions across desktop, tablet, and mobile breakpoints.
