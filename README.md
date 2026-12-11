# Daniel Giagio — Portfolio

Dark-only obsidian monochrome portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, ready for zero-config deployment on **Vercel**.

## Highlights

- **Obsidian Monochrome Theme**: Near-black canvas (`#09090B`), `#111113` surfaces, crisp `1px` hairline borders, Geist Sans + Geist Mono typography, and a restrained emerald availability indicator.
- **Scalable Single-File Content Model**: Edit projects, education, experience, and skills in [`src/data/portfolio.ts`](src/data/portfolio.ts):
  - Adding a second project automatically transitions the home page from the full-width flagship showcase into a 2-column grid and enables Previous/Next navigation on `/projects/[slug]`.
  - Adding entries to `portfolio.experience` automatically renders the Experience Timeline section and adds `Experience` to the top nav.
- **Project Deep-Dives & Custom SVG Schematics**: Dedicated `/projects/[slug]` pages with metrics, architectural breakdown, key technical decisions, and outcomes (currently featuring **Deenoh's RL Overlay** with links to its live Vercel demo & video and GitHub repo).
- **SEO & Dynamic Social Cards**: Auto-generated OpenGraph PNGs for Home (`/opengraph-image`) and every project (`/projects/[slug]/opengraph-image`), plus `sitemap.xml`, `robots.txt`, canonical metadata, and JSON-LD `Person` schema.
- **ATS-Friendly Resume PDF**: Served directly at [`public/resume.pdf`](public/resume.pdf).

## Updating Content Later

1. **Add new projects**: Append an entry to `portfolio.projects` in [`src/data/portfolio.ts`](src/data/portfolio.ts). Use `previewVariant` (`"rl-overlay" | "systems" | "web" | "api"`) or set `previewImage: "/images/your-screenshot.png"` for a static image.
2. **Add work / co-op experience**: Append an entry to `portfolio.experience` in [`src/data/portfolio.ts`](src/data/portfolio.ts).
3. **Update your resume**: Replace `public/resume.pdf` whenever you update your resume.
4. **Custom domain (optional)**: Set `NEXT_PUBLIC_SITE_URL` in Vercel **Project Settings → Environment Variables** if you attach a custom domain later (otherwise Vercel resolves `VERCEL_PROJECT_PRODUCTION_URL` automatically).

## Local Development & Verification

```bash
npm install
npm run dev
```

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub (e.g., `DanielGiagio/portfolio-web`).
2. Import the repo at [vercel.com/new](https://vercel.com/new) — Next.js is detected automatically with zero extra config.
