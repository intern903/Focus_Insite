# Soulful Labs — Business Advisor

A premium, AI-powered business advisor web app. Drop in a website or Google
Business Profile URL, answer a few quick questions, and get an interactive,
consultant-grade growth report in ~30 seconds.

Styled to match the **Soulful Labs** brand — warm, editorial, and soulful:
a cream canvas, the coral / amber / sage / blush palette, **Fraunces** display
serif with italic accent words, **Instrument Sans** body, the four-point star
mark, pill buttons, and subtle motion instead of walls of text.

## Brand system

- Palette: cream `#f7ede2`, coral `#f28482`, amber `#f6bd60`, blush `#f5cac3`,
  sage `#84a59d`, ink `#2b211b`, clay `#5a4a42`, warm-white cards `#fffdfa`
- Fonts: Fraunces (display, with `SOFT`/`WONK` axes) + Instrument Sans (body)
- Accents: `.text-gradient` coral→amber headings, `.bg-brand-gradient`,
  `.hero-glow`, `.ink-underline`, film `.grain`, four-point `StarMark`

## Stack

- **Next.js 14** (App Router) · **React 18** · **TypeScript**
- **Tailwind CSS** + **shadcn/ui** primitives
- **Framer Motion** for micro-interactions & transitions
- **Lucide** icons
- **jsPDF** + **html2canvas** for PDF export

## Flow

1. **Website** — enter a website or Google Business Profile URL
2. **Business** — industry, business type, primary goal, biggest challenges (multi-select)
3. **Analysis** — animated loading experience with changing status messages
4. **Report** — an interactive dashboard, not a document:
   - **Business Snapshot** — stage, animated AI & digital maturity ring, strengths, bottlenecks
   - **Top 3 Growth Opportunities** — icon cards with impact badges
   - **Recommended Soulful Labs Service** — featured card with outcomes + CTA

The report can be **downloaded as PDF** and **shared** via a link (Web Share API
with clipboard fallback). Shared links encode the report, so recipients see the
exact same dashboard.

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000
```

Production build:

```bash
npm run build && npm run start
```

## AI / analysis engine

Analysis runs server-side at `POST /api/analyze`. It is powered by a
deterministic, consultant-grade engine (`lib/analyzer.ts`) that maps the user's
inputs to a specific, scannable report — so the app always returns a great
result with no external dependency.

To layer an LLM on top for even sharper copy, set a valid Anthropic key:

```bash
# .env.local
ANTHROPIC_API_KEY=sk-ant-...
```

When present, the API asks the model to refine the copy while preserving the
exact report structure; any failure falls back to the built-in engine.

> The provided integration key is stored in `.env.local` as `AI_API_KEY` for
> reference. `.env*.local` files are gitignored.

## Project structure

```
app/
  page.tsx            # flow orchestrator + shared-link loading
  api/analyze/route.ts
components/
  steps/              # StepUrl, StepBusinessInfo, StepAnalysis
  report/             # Report, BusinessSnapshot, GrowthOpportunities, RecommendedService
  animated/           # CountUp, CircularProgress
  ui/                 # shadcn primitives
lib/
  analyzer.ts         # consultant engine
  export.ts           # PDF + share helpers
  types.ts, options.ts
```
