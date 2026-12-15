<div align="center">
  <a href="https://ashwanikatoch.github.io/MyPortfolio/">
    <img src=".github/assets/readme-hero.svg" alt="Ashwani Chand Katoch — Business With Insight | Editorial Portfolio 2026" width="100%" />
  </a>
</div>

<br />

<div align="center">
  <a href="https://ashwanikatoch.github.io/MyPortfolio/">
    <img src="https://img.shields.io/badge/LIVE%20PORTFOLIO-ashwanikatoch.github.io-D52E2E?style=flat-square&labelColor=171717" alt="Live Portfolio" />
  </a>
  <a href="https://github.com/ashwanikatoch/MyPortfolio/actions/workflows/deploy.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/ashwanikatoch/MyPortfolio/deploy.yml?branch=main&style=flat-square&label=DEPLOY&labelColor=171717&color=D52E2E" alt="GitHub Pages Deploy Status" />
  </a>
  <img src="https://img.shields.io/badge/REACT-19-171717?style=flat-square&logo=react&logoColor=F3F1EA" alt="React 19" />
  <img src="https://img.shields.io/badge/VITE-8-171717?style=flat-square&logo=vite&logoColor=F3F1EA" alt="Vite 8" />
  <img src="https://img.shields.io/badge/TAILWIND-v4-171717?style=flat-square&logo=tailwindcss&logoColor=F3F1EA" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/FIREBASE-FIRESTORE-D52E2E?style=flat-square&logo=firebase&logoColor=F3F1EA&labelColor=171717" alt="Firebase Firestore" />
</div>

<br />

<div align="center">
  <img src=".github/assets/readme-ticker.svg" alt="Think Clearly. Question Deeply. Create Value." width="100%" />
</div>

<br />

## `01 /` EDITORIAL OVERVIEW

Personal editorial portfolio for **Ashwani Chand Katoch** — MBA student focused on **Finance, Business Analytics, Marketing, and Management**. Built with a Swiss-editorial design system (**Ivory `#F3F1EA`**, **Charcoal Ink `#171717`**, and **Crimson `#D52E2E`**), interactive motion typography, live **Cloud Firestore** content sync, and a hash-routed **`#/admin`** CMS workspace.

- **Live Site:** [ashwanikatoch.github.io/MyPortfolio](https://ashwanikatoch.github.io/MyPortfolio/)
- **Admin CMS:** [ashwanikatoch.github.io/MyPortfolio/#/admin](https://ashwanikatoch.github.io/MyPortfolio/#/admin)
- **Design System:** `Anton` display headlines · `Plus Jakarta Sans` editorial copy · `IBM Plex Mono` metadata

---

## `02 /` KEY FEATURES & SECTIONS

| Index | Section | Highlights |
| :--- | :--- | :--- |
| **`00`** | **Hero & Identity** | Oversized display typography, live Firestore profile sync, `ACK / 2026` framing, and smooth infinite marquee ticker. |
| **`01`** | **About & Education** | Editorial bio alongside chronological academic timeline (MBA at LPU, BBA at Sri Sai University, Kendriya Vidyalaya). |
| **`02`** | **Leadership & Certifications** | Sticky leadership manifesto, Rotaract Club & Business Club roles, and dark-contrast `ALWAYS LEARNING.` certification showcase. |
| **`03`** | **Selected Work** | Custom geometric SVG cover artwork (`ProjectVisuals.tsx`) and accessible detail modals for all 4 studies. |
| **`04`** | **Tools & Power Skills** | Structured 2-column capability matrix: **01 Tools and Analytics** (Excel, Power BI, Tableau) & **02 Power Skills**. |
| **`05`** | **Interactive Headings** | Hover-on-desktop / tap-on-mobile heading icon triggers (`InteractiveHeading.tsx`) with smooth staggered slide animations. |
| **`06`** | **Admin Studio (`#/admin`)** | Protected by Firebase Authentication (`ADMIN_UID` gated) for live CRUD updates across every portfolio collection. |

### Featured Case Studies

1. **FDI & GDP Relationship** — *Financial & Macroeconomic Analysis* (`fdi-gdp`)
2. **IRFC Cost of Capital** — *Corporate Finance & WACC Valuation* (`irfc-wacc`)
3. **Un Brand to Brand** — *Product Identity & Positioning Strategy* (`unibrand`)
4. **Guppy Moms Affiliate Marketing** — *Brand Communication & Campaign Execution* (`guppy-moms`)

---

## `03 /` SYSTEM ARCHITECTURE

<div align="center">
  <img src=".github/assets/readme-architecture.svg" alt="React 19 + Cloud Firestore + Admin Dashboard Architecture" width="100%" />
</div>

- **Resilient Data Layer:** Every public section reads live data from Cloud Firestore (`portfolio`, `education`, `leadership`, `certifications`, `projects`, `skills`) and falls back seamlessly to `src/data/portfolioData.ts`.
- **Iframe & Proxy Friendly:** Firestore initializes with `experimentalAutoDetectLongPolling: true` and sanitized `VITE_FIREBASE_*` environment configuration in `src/firebase.ts`.

---

## `04 /` PROJECT STRUCTURE

```text
MyPortfolio/
├── .github/
│   ├── assets/                 # Animated SVG banners & architecture graphics for README
│   └── workflows/deploy.yml    # Automated GitHub Pages CI/CD pipeline
├── public/
│   └── images/                 # Profile photography served via BASE_URL
├── src/
│   ├── admin/
│   │   ├── AdminDashboard.tsx  # Live Firestore CRUD editor
│   │   └── AdminLogin.tsx      # Firebase Auth sign-in gate
│   ├── components/
│   │   ├── InteractiveHeading.tsx  # Hover & touch-reactive editorial heading system
│   │   ├── ProjectVisuals.tsx      # Bespoke geometric SVG artwork per case study
│   │   ├── Hero.tsx · About.tsx · Education.tsx · Leadership.tsx
│   │   └── Certifications.tsx · SelectedWork.tsx · Skills.tsx · Contact.tsx · Footer.tsx
│   ├── data/portfolioData.ts   # Typed fallback content & navigation config
│   ├── firebase.ts             # Firebase app, Auth, Firestore & Storage setup
│   └── App.tsx                 # Hash-routed switch (#/admin vs public portfolio)
├── index.html
├── package.json
└── vite.config.ts              # Configured with base: '/MyPortfolio/'
```

---

## `05 /` LOCAL DEVELOPMENT

```bash
# 1. Clone the repository
git clone https://github.com/ashwanikatoch/MyPortfolio.git
cd MyPortfolio

# 2. Install dependencies
npm install

# 3. Start the local dev server (http://localhost:3000/MyPortfolio/)
npm run dev

# 4. Type-check & build for production
npm run lint
npm run build
```

---

## `06 /` DEPLOYMENT

Pushing to `main` automatically triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Installs exact dependencies on **Node.js 22** via `npm ci` (backed by `package-lock.json`).
2. Builds the Vite bundle with `base: '/MyPortfolio/'` into `./dist`.
3. Publishes to **GitHub Pages** at `https://ashwanikatoch.github.io/MyPortfolio/`.

---

<div align="center">
  <sub>CRAFTED BY <strong>ASHWANI CHAND KATOCH</strong> · <a href="https://linkedin.com/in/ashwani-chand-katoch">LINKEDIN</a> · <a href="mailto:ashwanichand04@gmail.com">EMAIL</a></sub>
</div>
