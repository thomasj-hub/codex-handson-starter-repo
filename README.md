# LogoForge

LogoForge is a Next.js (App Router) web app that helps founders generate AI-powered logo concepts with a guided brief, strong prompt builder, and transparent downloads. All OpenAI calls run server-side; the browser never sees your API key.

## Features
- Guided logo brief with React Hook Form + Zod validation
- Policy guardrails to deter brand-copy prompts
- Prompt builder tuned for flat/vector-like logos
- `/api/logo/generate` route powered by `gpt-image-1`
- Results grid with quick iteration hints, PNG + ZIP exports (multi-size)
- Local history (per browser session) with reopen support
- Basic rate limiting and structured error states
- Tests: Vitest unit for the prompt builder + Playwright smoke E2E

## Getting started
1. Install dependencies
   ```bash
   cd frontend
   npm install
   ```
2. Create an environment file
   ```bash
   cp ../.env.example .env.local
   # add your OpenAI API key
   ```
3. Run the dev server
   ```bash
   npm run dev
   ```
   The app runs at http://localhost:3000.

## Environment variables
- `OPENAI_API_KEY` (required): OpenAI API key used by the server route
- `LOGO_FORGE_RATE_LIMIT` (optional): requests per IP per minute (default 20)

## Testing
- Unit tests (Vitest):
  ```bash
  npm test
  ```
- E2E smoke (Playwright):
  ```bash
  npm run test:e2e
  ```
  The suite mocks `/api/logo/generate` to avoid real API calls.

## Notes
- History is stored in `localStorage` and capped at 30 generations.
- Downloads are client-side; ZIP bundles include multiple favicon-ready sizes.
- Disclaimers remind users to avoid trademarked brands and to run their own trademark searches.

## Legacy backend
The `backend/` directory contains a simple Python utility for image generation and remains untouched by the Next.js app. The UI and API described above live entirely in `frontend/`.
