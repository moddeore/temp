# Mod Deore — Portfolio Website

Modern dark-glassmorphism portfolio built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173/` in your browser.

## Production Build

```bash
npx tsc --noEmit
npm run build
npm run preview
```

## Customize Content & Assets

- **All text, links, skills, projects, hackathons, events, certifications, and socials:** `src/data/portfolio.ts`
- **Hero portraits (desktop 16:9 & mobile 9:16):** `public/hero/hero-desktop.jpg` and `public/hero/hero-mobile.jpg`
- **Project, hackathon & event galleries:** `public/media/`
- **Resume PDF:** `public/Mod_Resume.pdf`
- **Theme colors & glassmorphism tokens:** `src/index.css`

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. Import the repository into [Vercel](https://vercel.com/new) (framework preset: **Vite**).
3. Deploy — `vercel.json` is already configured for SPA routing.

## Optional Next Steps

- Add individual GitHub repository URLs (and live URLs where deployed) inside `PROJECTS` in `src/data/portfolio.ts`.
- Review/update `NexusGuard`'s drafted description and exact tech stack in `src/data/portfolio.ts`.
- If you'd like in-page email delivery instead of `mailto:`, wire up EmailJS inside `src/components/ContactSection.tsx` with your Service ID, Template ID, and Public Key.
