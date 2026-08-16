# Thejaswini S.V. — Interactive Portfolio

Next.js 15 · React 19 · TypeScript · Tailwind · Framer Motion. All copy lives in `/content` (JSON + Markdown) — edit content without touching components.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Sections

- `/` — Choose Your Perspective (role cards personalize the site; choice persists in localStorage)
- `/browse` — streaming-style rows with cinematic detail pages
- `/player` — music-player career experience
- `/hire` — Hire Me marketplace with recruiter Hiring Shortlist
- `/menu` — projects by specialty (Dashboard Kitchen, SQL Café, AI Studio…)
- `/assistant` — AI resume assistant (`/api/assistant`)
- `/dashboard`, `/about`, `/contact`, `/community`

## RAG Assistant

The assistant is a full retrieval pipeline (`src/lib/rag.ts`): markdown files in `content/knowledge/` are split into heading/bullet chunks and ranked with BM25 per question; the top chunks become the LLM's only context, and cited section headings are returned as sources. Add more `.md` files to `content/knowledge/` to grow the knowledge base — no code changes needed.

## AI Assistant setup

Set `ANTHROPIC_API_KEY` in `.env.local` to enable full LLM answers (knowledge base: `content/knowledge/profile.md`). Without a key it automatically falls back to a built-in FAQ mode. Optional: `ASSISTANT_MODEL` to override the model.

## TODO (your input)

- Replace `public/resume-placeholder.txt` with `public/resume.pdf`
- Add project screenshots under `public/projects/` (paths in `content/projects.json`)
- Confirm LinkedIn/GitHub URLs in `content/profile.json`

## Adding project images, code and LinkedIn links

Each project in `content/projects.json` supports:

- `image` — screenshot path, e.g. `/projects/bi360.png` (put the file in `public/projects/`)
- `github` — repo link
- `demo` — live dashboard/app link
- `linkedin` — the LinkedIn post about that project

Leave any of them as `""` and the button simply won't render. Missing images fall back to a styled title card, so nothing looks broken.
