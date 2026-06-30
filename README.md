# King Sukh Guest House Website - Premium Redesign

### 🎓 Innobyte Services Internship Project
- **Project ID**: `78GRB6TY2D`
- **Task Description**: Redesign the existing website of King Sukh Guest House to enhance its visual aesthetics, layout, UX, and ensure 100% responsiveness across all screen sizes.
- **Tech Stack**: HTML5, CSS3, Tailwind CSS (optimized CDN configuration), ES6 JavaScript.

---

## 🌟 Key Features
- **Luxury Theme**: High-end aesthetic with a curated **Dark / Gold / White** color scheme.
- **Preloader**: Elegant luxury preloader screen on startup.
- **Sticky Navbar**: Translucent glassmorphism navbar that collapses/blurs on scroll.
- **Dark/Light Mode**: Full theme toggle with persistent preferences in `localStorage`.
- **Pre-filled Booking Modal**: Interactive reservation inquiry modal that auto-fills room choices or quick-check dates.
- **Image Lightbox**: Fast category-filtered masonry gallery (All, Rooms, Nature, Activities) with an integrated responsive Lightbox slider.
- **FAQ Accordion**: Smoothly animated questions and answers with rotating gold indicators.
- **Scroll Reveal Animations**: Viewport intersection observer that animates text slide-ins and statistic counters.
- **Custom Cursor**: Desktop-only tracking cursor with magnetic reactions on interactive objects (automatically hidden on mobile/touch interfaces).
- **Floating Communication Bar**: Direct links to WhatsApp and Call lines.
- **Custom 404 Page**: Elegant error landing page matching the general luxury styling.
- **Accessibility & SEO**: WCAG color contrast, descriptive aria-labels, structured semantic elements, and social OpenGraph tags.

---

## 📂 Project Structure
```
project/
├── index.html                 # Main website layout
├── 404.html                   # Custom error page
├── css/
│   └── styles.css             # Standalone custom luxury stylesheet (preloader, animations)
├── js/
│   └── main.js                # Core JS logic for all interactive features
├── assets/
│   └── favicon.ico            # Site favicon
└── README.md                  # Project documentation
```

---

## 🚀 Setup & Launch

1. **Locally run in browser**:
   No local server or build tools are required. Since Tailwind CSS is configured via the optimized script loader, simply double-click `index.html` on any machine or host it in any static web directory.
   
2. **Local Development (Tailwind Compilation)**:
   If you wish to compile Tailwind CSS locally using node and package files (already included in the repo: `package.json` and `tailwind.config.js`):
   ```bash
   # Install dependencies
   npm install
   
   # Run Tailwind CSS build (compiled output is minified)
   npm run build:css
   
   # Run in watch mode for development modifications
   npm run watch:css
   ```

---

## 🎨 Design Theme Parameters
- **Obsidian / Black** (`#0a0a0a` / `#121212`): Base backgrounds in dark mode.
- **Luxury Cream** (`#faf8f5`): Base background in light mode.
- **Gold Accent** (`#c5a880` / `#a3845b` / `#d4af37`): Primary details, borders, buttons, and text highlights.
- **Playfair Display**: Google Fonts serif font for elegant luxury headings.
- **Outfit**: Google Fonts clean sans-serif font for readable descriptions, labels, and form fields.

---

## 👥 Contact & Support
- **Address**: Beside Barshal Water Tank, Manpur, Barhanti, Purulia, West Bengal 723156
- **Phone**: +91 9007062180, +91 9679532585
- **Email**: kkghosh0099@gmail.com
- **Website Reference**: [King Sukh Guest House](https://www.kingsukhguesthouse.com/)
