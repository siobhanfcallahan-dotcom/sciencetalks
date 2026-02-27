# ScienceTalks

**Making peer-reviewed science accessible to everyone.**

ScienceTalks surfaces findings from meta-analyses, systematic reviews, and literature reviews — the gold standard of scientific evidence — and presents them with clear confidence indicators so you know how much to trust each finding.

## What is this?

A web application that helps people understand what the scientific research actually says about topics they care about (health, nutrition, exercise, sleep, mental health, and more), prioritizing the highest quality evidence and communicating uncertainty honestly.

## Key Features

- **Evidence-ranked search** — Results sorted by research quality, not popularity
- **Confidence visualization** — Intuitive meters show how strong the evidence is
- **Plain language summaries** — Every finding explained in accessible terms
- **Source transparency** — Every claim links back to its peer-reviewed source
- **Interactive data viz** — Forest plots, funnel plots, and consensus gauges

## Documentation

| Document | Description |
|----------|-------------|
| [Project Vision](docs/01-PROJECT-VISION.md) | Mission, target users, feature brainstorm |
| [System Architecture](architecture/02-SYSTEM-ARCHITECTURE.md) | Tech stack, data flow, architecture decisions |
| [UI/UX Design](docs/03-UI-UX-DESIGN.md) | Design system, page layouts, component library |
| [Data Models & API](architecture/04-DATA-MODELS.md) | Database schema, API specification, scoring algorithm |
| [Confidence Visualization](docs/05-CONFIDENCE-VISUALIZATION.md) | How we visualize scientific confidence |
| [Additional Features](docs/06-ADDITIONAL-FEATURES.md) | Feature roadmap and suggestions |
| [Implementation Guide](IMPLEMENTATION-GUIDE.md) | Step-by-step build plan (living document) |

## Tech Stack

- **Frontend**: Next.js 14+, TypeScript, Tailwind CSS, Framer Motion, D3.js
- **Backend**: Next.js API Routes, Prisma, PostgreSQL
- **Search**: Meilisearch
- **AI**: Claude API for summaries and Q&A
- **Infrastructure**: Vercel, Supabase, Upstash Redis

## Getting Started

_Coming soon — project scaffolding in Phase 1._

```bash
# Clone the repository
git clone https://github.com/your-org/sciencetalks.git
cd sciencetalks

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

## License

MIT
