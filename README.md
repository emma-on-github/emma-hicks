# Emma Hicks — Data & Systems Administrator Portfolio

Personal portfolio website for **Emma Hicks**, a UK-based Data & Systems Administrator with 20 years' experience delivering accurate data management across the charity, education, and engineering sectors.

## Overview

A modern, responsive, single-page portfolio built with React, TypeScript, Vite, and Tailwind CSS.

### Sections

- **About & Profile:** Executive summary, LinkedIn call-to-action, professional profile links (GitHub, Kaggle, Tableau Public, Credly, myGwork), and an overview of core metrics and memberships.
- **Featured AI & Software Projects:** Showcase of live client-side and web applications:
  - [SQL Path Assessment](https://sql-path-assessment.vercel.app) — Interactive SQL training and certification studio running via SQLite WebAssembly (`sql.js`).
  - [Python Path Assessment](https://python-path-assessment.vercel.app) — Interactive Python training and certification studio running via Pyodide WebAssembly.
  - [Trans Signpost UK](https://trans-signpost-uk.vercel.app) — Independent, privacy-first static resource hub grounded in UK legislation, NHS commissioning pathways, and GOV.UK procedures.
  - [Trans Thrive](https://trans-thrive.vercel.app) — Uplifting, privacy-first monthly digital magazine for transgender and non-binary people.
- **Technical Skills & Professional Memberships:**
  - Core systems expertise in MIS, CRM, Financial Management Systems (FMS), Excel, and Data Governance & Accuracy.
  - Professional memberships with **BCS – The Chartered Institute for IT (MBCS)** and **DAMA UK – The Data Management Association**.
  - Clickable verified programming skill credentials (SQL, MySQL, PostgreSQL, Python, Pandas).
- **Certifications & Digital Badges:** Coursera Professional Certificates (Google Cloud, Google AI, AWS), ACCA specialist certificates, and interactive digital badge previews.
- **Education:** The Open University and Oxford Brookes University academic history with module highlights.
- **Supporting Prostate Cancer UK:** Awareness callout adhering to Prostate Cancer UK's Supporting logo guidelines and charity registration details.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`Plus Jakarta Sans` & `JetBrains Mono`)
- **Icons:** Lucide React

## Project Structure

```text
├── index.html
├── public/
│   └── assets/aistudio/
│       └── Data_and_Systems_Innovation_Banner_151ca9f7.png
├── src/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   ├── components/
│   │   ├── CertificationsSection.tsx
│   │   ├── EducationAndCommunity.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ResilientImage.tsx
│   │   └── SkillsAndMemberships.tsx
│   └── data/
│       └── portfolioData.ts
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Development

### Prerequisites

- Node.js (v20+ recommended)
- npm

### Installation & Running

```bash
# Install dependencies
npm install

# Start the development server on http://localhost:3000
npm run dev
```

### Build & Typecheck

```bash
# Run TypeScript typechecking
npm run lint

# Build for production (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```

## Connect

- **LinkedIn:** [linkedin.com/in/emmahicks01](https://www.linkedin.com/in/emmahicks01)
- **GitHub:** [github.com/emma-on-github](https://github.com/emma-on-github)
- **Kaggle:** [kaggle.com/emmahicks](https://www.kaggle.com/emmahicks)
- **Tableau Public:** [Interactive OSINT Operations Framework](https://public.tableau.com/app/profile/emmahicks/viz/InteractiveOSINTOperationsFramework/Dashboard1)
- **Credly:** [credly.com/users/emma-louise-hicks](https://www.credly.com/users/emma-louise-hicks)
- **myGwork:** [Emma Hicks on myGwork](https://www.mygwork.com/en/members/professionals/emma-hicks/detail)

## License

All rights reserved &copy; Emma Hicks.
