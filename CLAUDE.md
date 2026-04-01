# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start Vite dev server on port 3000
pnpm build        # Build frontend (Vite) + bundle server (esbuild) → dist/
pnpm start        # Run production server from dist/index.js
pnpm check        # TypeScript type checking (no emit)
pnpm format       # Prettier formatting
```

No test runner is configured (Vitest is installed but no test files exist yet).

## Architecture

**Medina Painting Inc** — a professional painting contractor website. Static SPA with a minimal Express server.

### Stack
- **Frontend**: React 19 + Vite 7 + TypeScript, client-side routing via `wouter`
- **Backend**: Express (serves `dist/public/` static files + SPA fallback on `*`)
- **Styling**: Tailwind CSS v4 with custom OKLch design tokens, shadcn/ui components
- **UI**: 60+ shadcn/ui primitives in `client/src/components/ui/`, Radix UI underneath
- **Animations**: Framer Motion + custom `useScrollAnimation` hook
- **Forms**: React Hook Form + Zod

### Build Pipeline
1. `vite build` → compiles React to `dist/public/`
2. `esbuild server/index.ts` → bundles Express to `dist/index.js`
3. Production: `node dist/index.js` serves the SPA

### Key Directories
- `client/src/pages/` — 7 route pages (Home, About, Services, Gallery, Reviews, Contact, NotFound)
- `client/src/components/` — Layout, Navbar, Footer, Map, ErrorBoundary, SectionHeading
- `client/src/components/ui/` — shadcn/ui primitives (do not edit directly)
- `client/src/lib/data.ts` — all site content (company info, services, testimonials, images) is hardcoded here
- `client/src/contexts/` — ThemeContext (light/dark mode)
- `client/src/hooks/` — useScrollAnimation, useMobile, useComposition, usePersistFn
- `shared/const.ts` — constants shared between client and server (COOKIE_NAME, ONE_YEAR_MS)
- `server/index.ts` — entire backend; no API endpoints exist

### Routing
Defined in `client/src/App.tsx` via wouter: `/`, `/services`, `/gallery`, `/reviews`, `/contact`, `/about`, `*` (404).

### Design System
**Pacific Northwest Architectural** theme. Key tokens in `client/src/index.css`:
- Navy `oklch(0.30 0.06 260)`, Gold `oklch(0.73 0.10 85)`
- Typography: DM Serif Display (headings) + Inter (body)
- Utilities: `.gold-line` (60×3px gold accent), `.section-number` (large watermark numerals)
- shadcn/ui configured with "new-york" style, neutral base color, CSS variables

### Path Aliases
- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`

### Environment Variables
- `VITE_OAUTH_PORTAL_URL`, `VITE_APP_ID` — OAuth integration (client/src/const.ts)
- `VITE_ANALYTICS_ENDPOINT`, `VITE_ANALYTICS_WEBSITE_ID` — Umami analytics (index.html)
- `PORT` — server port, defaults to 3000

### No Database
All content is static TypeScript in `client/src/lib/data.ts`. The Express server has zero API routes.
