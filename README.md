# Esakki Durai — Developer Portfolio & AWS Serverless Backend

Personal developer portfolio for **Esakki Durai** (BCA Candidate, Expected 2027 · Rathinam Global University), redesigned with a bright ice-blue/electric-blue/violet default light theme, matching midnight-navy dark mode, all verified original GitHub projects, and two independent AWS serverless services for Contact Email and Resume Downloads.

**Live Portfolio:** https://esakkidurai5602.github.io/My_Portfolio/

---

## Highlights

- **Design System:** Bright Light Mode default (white, ice blue, sky, cyan, subtle lavender) + dedicated Midnight Navy Dark Mode with zero-flash initial load script and `localStorage` persistence.
- **Verified Profile & Assets:** Reuses Esakki's actual portrait (`client/src/assets/profile.webp`), real live screenshots for **PlaceTrack**, **EdKart**, and **Portfolio Generator**, and clearly labeled CSS visual previews for non-deployed repositories.
- **Complete Project Showcase (8 Original Projects):** Flagship case studies for **PlaceTrack** and **EdKart**, dynamic category filters (`All Projects`, `Full Stack`, `Backend`, `Cloud & DevOps`, `AI & Machine Learning`, `Academic & Hackathon`, `Frontend`), and deep-dive project pages (`#/project/:id`).
- **Independent AWS Serverless Services (`aws-portfolio-service/`):**
  - **Contact Service (`POST /contact`):** `esakki-portfolio-contact-handler` (Node.js 22 ARM64) → Amazon SES → `esakkidurai5600@gmail.com` (`Reply-To`: visitor email).
  - **Resume Download Service (`GET /resume`):** `esakki-portfolio-resume-handler` (Node.js 22 ARM64) → Private Amazon S3 (`BlockPublicAccess`, SSE-S3 `AES256`, HTTPS-only) → 60-second presigned PDF URL (`Esakki_Durai_Resume.pdf`).
- **SEO, Performance & Accessibility:** Semantic HTML, Open Graph/Twitter tags with `og-image.png`, WebP optimized media, skip link, keyboard-accessible mobile drawer, and `prefers-reduced-motion` support.

---

## Project Structure

```text
My_Portfolio/
├── client/                        # React 18 + Vite + Tailwind CSS frontend (GitHub Pages)
│   ├── public/
│   │   ├── og-image.png           # Social sharing preview card
│   │   └── resume/                # Legacy static copy (frontend uses AWS S3 presigned URL)
│   ├── src/
│   │   ├── assets/
│   │   │   ├── profile.webp       # Optimized portrait photograph
│   │   │   └── screenshots/       # Real live captures (PlaceTrack, EdKart, Portfolio Generator)
│   │   ├── components/            # Navbar, Hero, About, Skills, Projects, ExperienceEducation, Achievements, Contact, Footer, etc.
│   │   ├── config/api.js          # Public API Gateway endpoint config (zero secrets)
│   │   ├── data/portfolioData.js  # Verified profile, skills, certifications & all 8 projects
│   │   ├── hooks/                 # useTheme, useActiveSection, useResumeDownload
│   │   └── pages/                 # Home & ProjectDetails
│   ├── eslint.config.js
│   ├── index.html
│   └── vite.config.js             # base: '/My_Portfolio/'
├── aws-portfolio-service/         # Independent AWS SAM serverless backend
│   ├── template.yaml              # HTTP API, 2 separate Lambdas/roles/logs/alarms, private S3
│   ├── samconfig.toml
│   ├── contact-service/           # POST /contact (SES + validation + spam protection + unit tests)
│   ├── resume-service/            # GET /resume (private S3 presigned URL + unit tests)
│   ├── scripts/                   # deploy.ps1, upload-resume.ps1, smoke-test.ps1
│   └── README.md
└── .github/workflows/
    ├── node.js.yml                # CI: Frontend lint/build + AWS service unit tests
    └── deploy-pages.yml           # Manual GitHub Pages deployment workflow
```

---

## Local Development

```powershell
# Frontend
npm run install-client
npm run dev
npm run lint
npm run build

# AWS Serverless Unit Tests
npm run test:aws
```

See [aws-portfolio-service/README.md](aws-portfolio-service/README.md) for deployment, resume PDF upload, SES sandbox notes, and cost breakdown.
