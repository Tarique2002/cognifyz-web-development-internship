# Cognifyz Technologies Web Development Internship
## Level 3 – Task 1: Image Manipulation (Gallery & Slideshow)

### 1. Task Overview
This project delivers an interactive, responsive frontend application satisfying all requirements for Level 3 Task 1:
1. **Interactive Responsive Image Gallery**: A fluid thumbnail grid allowing users to click any image to enlarge it in an accessible, interactive **modal Lightbox** with keyboard controls, caption details, counter indices, and Next/Previous traversal.
2. **Automatic Image Slideshow**: An automated continuous carousel featuring smooth crossfade transitions, synchronized progress tracking, manual Prev/Next buttons, active slide indicator pills, and automatic hover/focus pause & resume mechanics.

---

### 2. Technologies Used
- **HTML5**: Semantic elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<button>`, `<figure>`, `<figcaption>`) and full ARIA accessibility roles (`role="dialog"`, `aria-modal="true"`, `aria-roledescription="carousel"`, `role="tablist"`).
- **CSS3**: Modern custom properties (`:root`), flexbox, responsive CSS grid, aspect-ratio containment, smooth cubic-bezier transitions, and structured media queries.
- **Vanilla JavaScript (`script.js`)**: Modular controller managing automated timer intervals, progress bar synchronization, modal lightbox activation, keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`), focus management, and touch/mouse interaction handlers.

---

### 3. Key Components & Architecture

```
Level-3/
└── Task-1/
    ├── index.html     # Semantic HTML5 markup with slideshow, thumbnail gallery & lightbox
    ├── style.css      # Custom styling, responsive grid reflows, and transitions
    ├── script.js      # Vanilla JavaScript logic for slideshow & lightbox controls
    ├── assets/        # Project media assets directory
    └── README.md      # Task documentation and testing guide
```

---

### 4. Multi-Breakpoint Testing Matrix

| Target Viewport | Screen Resolution | Slideshow Configuration | Gallery Grid Reflow | Lightbox Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop Ultra** | `1440 × 900` | 16:9 widescreen, full caption | **3 columns per row** | Centered 1000px dialog, side navigation arrows |
| **Desktop Standard** | `1280 × 800` | Fluid 1200px container | **3 columns per row** | Full modal backdrop with blur |
| **Laptop** | `1024 × 768` | Fluid container | **2 columns per row** | Balanced margins & touch targets |
| **Tablet** | `768 × 1024` | 4:3 aspect ratio, stacked layout | **1 column per row** | Responsive full-width dialog, touch-friendly close button |
| **Mobile Large** | `480 × 800` | Compact indicators, auto-pause | **1 column per row** | Contained 60vh image, vertical layout |
| **Mobile Compact** | `375 × 667` | Scaled navigation buttons | **1 column per row** | Zero horizontal overflow, full viewport scaling |

---

### 5. Accessibility & Keyboard Navigation
- `Escape`: Closes the active Lightbox modal and returns focus to the triggering thumbnail card.
- `ArrowRight`: Navigates to the next image in the Lightbox.
- `ArrowLeft`: Navigates to the previous image in the Lightbox.
- `Tab` / `Shift+Tab`: Keyboard focus management inside interactive buttons.
- `Hover / Focus`: Pauses automatic slideshow interval to allow comfortable user inspection.

---

### 6. How to Run
1. Open [`Level-3/Task-1/index.html`](file:///C:/Users/itsta/.gemini/antigravity-ide/scratch/Level-3/Task-1/index.html) directly in any web browser.
2. Or serve locally via terminal:
   ```bash
   python -m http.server 8082
   ```
   and navigate to `http://localhost:8082/index.html`.
