# AI-Powered Personal Profile & Developer Portfolio

A modern, responsive personal portfolio website built with **React.js** and **plain CSS** (no Bootstrap or Tailwind CSS) for a Computer Science and Engineering student specializing in Cyber Security at Anna University.

## Features

- **8 Complete Semantic Sections**: Sticky Navbar (with dynamic initials monogram and mobile drawer), Hero with interactive Developer Console, About Me, Categorized Skills + Core Interests, Featured Projects, Education, Contact with frontend validation, and Footer with Back-to-Top navigation.
- **Interactive Portfolio AI Assistant**: Grounded Q&A drawer (`PortfolioAssistant`) and Hero console tab (`ask-ai`) answering visitor and recruiter questions strictly from `src/data/portfolioData.js`.
- **Live GitHub Project & Profile Integration**: Connects BreakLingual and Export Buyer Dashboard directly to their GitHub repositories while gracefully falling back to helpful notices if any custom URL placeholder is left unconfigured.
- **Accessible & Performant**: Semantic landmarks, keyboard navigation (`Escape` closes drawers/menus), `prefers-reduced-motion` support, inline SVG icons, SEO & Open Graph tags in `index.html`, and responsive CSS Grid/Flexbox layouts for mobile, tablet, and desktop.

## Project Structure

```text
personal-portfolio/
├── index.html                        # SEO metadata, Open Graph, fonts, JSON-LD, SVG favicon
├── package.json                      # Scripts and dependencies (React, Vite, Vitest)
├── vite.config.js                    # Vite and Vitest configuration
├── README.md                         # Setup and customization documentation
└── src/
    ├── main.jsx                      # React root entry point
    ├── App.jsx                       # Page composition and state coordination
    ├── setupTests.js                 # Vitest DOM setup
    ├── data/
    │   └── portfolioData.js          # Single configuration file for personal, skill, project & contact data
    ├── hooks/
    │   ├── useActiveSection.js       # Scroll-linked active navigation tracker
    │   └── useReveal.js              # Lightweight IntersectionObserver reveal animation
    ├── utils/
    │   ├── helpers.js                # Initials helper, URL validation, mailto & smooth scroll helpers
    │   └── portfolioAssistant.js     # Deterministic profile Q&A logic
    ├── styles/
    │   ├── tokens.css                # Design palette (#0B1120, #111827, #3B82F6, #06B6D4, #F8FAFC, #94A3B8)
    │   ├── global.css                # Base reset, accessibility utilities, ambient backdrop, shared cards/buttons
    │   └── sections.css              # Responsive section and component styles
    ├── components/
    │   ├── Icons.jsx                 # Custom inline SVG icon set
    │   ├── SectionHeader.jsx         # Reusable section heading component
    │   ├── Navbar.jsx                # Sticky responsive navigation bar
    │   ├── Hero.jsx                  # Hero introduction and CTAs
    │   ├── HeroVisual.jsx            # Interactive developer console preview
    │   ├── About.jsx                 # Professional summary, academic card & goals
    │   ├── Skills.jsx                # Filterable skill cards & Core Interests
    │   ├── Projects.jsx              # BreakLingual & Export Buyer Dashboard cards
    │   ├── Education.jsx             # B.E. CSE (Cyber Security) at Anna University
    │   ├── Contact.jsx               # Contact channels & validated inquiry form
    │   ├── Footer.jsx                # Copyright, social links & back-to-top button
    │   ├── PortfolioAssistant.jsx    # Slide-over AI assistant drawer
    │   └── Toast.jsx                 # Accessible status notifications
    └── __tests__/
        └── App.test.jsx              # Automated component and validation test suite
```

## Setup & Installation

### Prerequisites

- Node.js 18+ and npm

### Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build:
   ```bash
   npm run preview
   ```
5. Run automated tests:
   ```bash
   npm test
   ```

## Hosting on GitHub Pages

The repository includes both a GitHub Actions workflow (`.github/workflows/deploy.yml`) and a prebuilt `gh-pages` branch so you can host at **`https://perumal2008.github.io/Portfolio/`**:

1. Open **Settings → Pages** in your GitHub repository (`https://github.com/perumal2008/Portfolio/settings/pages`).
2. Either set **Source** to **GitHub Actions** (recommended: auto-builds and deploys every push to `main`), or select **Deploy from a branch** → **`gh-pages`** → **`/ (root)`**.

## Customization Guide

Update your personal details in two places before deploying:

1. **`src/data/portfolioData.js`**:
   - Update `personal.name` or `personal.initials` anytime (currently set to `Perumal` / `P`).
   - Update `projects[0].githubUrl` (`https://github.com/perumal2008/break-lingual`) and `projects[1].githubUrl` (`https://github.com/perumal2008/export-buyer-dashboard`) if repository URLs change.
   - Update `contact.email`, `contact.linkedin`, and `contact.github` anytime (currently configured with `perumal192008@gmail.com`, `https://www.linkedin.com/in/perumal2008`, and `https://github.com/perumal2008`).
2. **`index.html`**:
   - Update metadata in `<title>`, `<meta>` description/Open Graph tags, and the JSON-LD schema block if you change your display name.
