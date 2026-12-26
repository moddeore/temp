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
3. *(Optional)* Add `GEMINI_API_KEY` (and optional `GEMINI_MODEL`, default `gemini-2.5-flash`) under **Project Settings → Environment Variables** to enable live Google Gemini tool-calling inside `/api/agent`. Without it, the site runs seamlessly using the built-in local MCP tool-calling engine.
4. Deploy — `vercel.json` is configured so `/api/*` routes directly to Vercel Functions while all other paths serve the SPA.

## MCP Portfolio Agent & Server

This portfolio includes both an **in-site interactive AI chat agent** (floating bottom-right drawer + `#mcp-agent` section) and a **real MCP Server endpoint** (`/api/mcp`, Streamable HTTP JSON-RPC 2.0):

- **Shared MCP Registry:** `src/mcp/tools.ts` (10 tools — 8 data tools exposed externally + 2 client UI action tools, plus 5 resources & 3 prompts)
- **Local Fallback Agent:** `src/mcp/localAgent.ts`
- **External MCP Server:** `api/mcp.ts` (`GET` manifest, `POST` JSON-RPC 2.0: `initialize`, `ping`, `tools/list`, `tools/call`, `resources/list`, `resources/read`, `prompts/list`, `prompts/get`)
- **Gemini Tool-Calling Agent Route:** `api/agent.ts`

Connect Claude Desktop, Cursor, or VS Code to `https://<your-domain>/api/mcp` using the ready-to-copy snippets inside the **MCP Portfolio Agent** section on the site.

## Optional Next Steps

- Add individual GitHub repository URLs (and live URLs where deployed) inside `PROJECTS` in `src/data/portfolio.ts`.
- Review/update `NexusGuard`'s drafted description and exact tech stack in `src/data/portfolio.ts`.
- If you'd like in-page email delivery instead of `mailto:`, wire up EmailJS inside `src/components/ContactSection.tsx` with your Service ID, Template ID, and Public Key.
