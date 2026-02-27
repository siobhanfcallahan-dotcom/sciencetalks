# ScienceTalks - System Architecture

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                         │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                    Next.js Frontend                        │  │
│  │  ┌─────────┐ ┌──────────┐ ┌────────────┐ ┌────────────┐  │  │
│  │  │ Search  │ │  Topic   │ │  Finding   │ │ Confidence │  │  │
│  │  │  Page   │ │  Pages   │ │  Cards     │ │   Viz      │  │  │
│  │  └─────────┘ └──────────┘ └────────────┘ └────────────┘  │  │
│  │  ┌─────────┐ ┌──────────┐ ┌────────────┐ ┌────────────┐  │  │
│  │  │ Compare │ │ Bookmark │ │   Share    │ │  Profile   │  │  │
│  │  │  Tool   │ │  System  │ │  Engine    │ │   Page     │  │  │
│  │  └─────────┘ └──────────┘ └────────────┘ └────────────┘  │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────┬───────────────────────────────────────┘
                          │ HTTPS / REST + WebSocket
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                       API GATEWAY (Next.js API Routes)          │
│  ┌──────────┐ ┌──────────┐ ┌───────────┐ ┌─────────────────┐   │
│  │  Auth    │ │  Rate    │ │  Cache    │ │  Request        │   │
│  │Middleware│ │ Limiter  │ │  Layer    │ │  Validation     │   │
│  └──────────┘ └──────────┘ └───────────┘ └─────────────────┘   │
└─────────────────────────┬───────────────────────────────────────┘
                          │
          ┌───────────────┼───────────────────┐
          ▼               ▼                   ▼
┌──────────────┐ ┌──────────────┐   ┌──────────────────┐
│   Research   │ │    Search    │   │   AI Summary     │
│   Service    │ │   Service    │   │   Service        │
│              │ │              │   │                  │
│ • CRUD ops   │ │ • Full-text  │   │ • Plain language │
│ • Evidence   │ │ • Filters    │   │   generation     │
│   scoring    │ │ • Ranking    │   │ • Confidence     │
│ • Hierarchy  │ │ • Suggest    │   │   assessment     │
│   tagging    │ │              │   │ • Q&A engine     │
└──────┬───────┘ └──────┬───────┘   └────────┬─────────┘
       │                │                     │
       ▼                ▼                     ▼
┌─────────────────────────────────────────────────────────────────┐
│                       DATA LAYER                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │  PostgreSQL  │  │    Redis     │  │  Elasticsearch /     │   │
│  │              │  │              │  │  Meilisearch         │   │
│  │ • Findings   │  │ • Sessions   │  │                      │   │
│  │ • Topics     │  │ • Cache      │  │ • Full-text search   │   │
│  │ • Sources    │  │ • Rate limits│  │ • Faceted filtering  │   │
│  │ • Users      │  │              │  │ • Fuzzy matching     │   │
│  │ • Bookmarks  │  │              │  │                      │   │
│  └──────────────┘  └──────────────┘  └──────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                  EXTERNAL INTEGRATIONS                           │
│  ┌──────────┐ ┌──────────┐ ┌───────────┐ ┌─────────────────┐   │
│  │ PubMed   │ │ Semantic │ │ Cochrane  │ │  CrossRef /     │   │
│  │ API      │ │ Scholar  │ │ Library   │ │  DOI Resolver   │   │
│  └──────────┘ └──────────┘ └───────────┘ └─────────────────┘   │
│  ┌──────────┐ ┌──────────┐ ┌───────────┐                       │
│  │ OpenAlex │ │ CORE     │ │ Unpaywall │                       │
│  │ API      │ │ API      │ │ API       │                       │
│  └──────────┘ └──────────┘ └───────────┘                       │
└─────────────────────────────────────────────────────────────────┘
```

---

## Technology Stack

### Frontend
| Technology | Purpose | Rationale |
|-----------|---------|-----------|
| **Next.js 14+** | React framework | SSR for SEO, API routes, App Router, ISR for topic pages |
| **TypeScript** | Type safety | Catch errors early, better DX, self-documenting code |
| **Tailwind CSS** | Styling | Rapid prototyping, consistent design system, small bundle |
| **Framer Motion** | Animations | Smooth confidence meter animations, card transitions |
| **D3.js / Recharts** | Data visualization | Forest plots, funnel plots, confidence intervals |
| **Radix UI** | Accessible primitives | WCAG compliance out of the box |
| **Zustand** | State management | Lightweight, simple API for bookmarks/preferences |

### Backend
| Technology | Purpose | Rationale |
|-----------|---------|-----------|
| **Next.js API Routes** | API layer | Co-located with frontend, serverless-ready |
| **Prisma** | ORM | Type-safe queries, migrations, excellent DX |
| **PostgreSQL** | Primary database | JSONB for flexible metadata, full ACID compliance |
| **Redis** | Caching / sessions | Fast reads for search suggestions, rate limiting |
| **Meilisearch** | Search engine | Typo-tolerant, fast, easy to self-host (alt: Elasticsearch) |

### AI / NLP
| Technology | Purpose | Rationale |
|-----------|---------|-----------|
| **Claude API** | Summarization | Best-in-class for nuanced scientific text |
| **LangChain** | AI orchestration | Structured prompts, chain-of-thought for confidence scoring |

### Infrastructure
| Technology | Purpose | Rationale |
|-----------|---------|-----------|
| **Vercel** | Hosting | Native Next.js support, edge functions, preview deploys |
| **Supabase** | Database hosting | Managed Postgres + auth + realtime |
| **Upstash** | Redis hosting | Serverless Redis, pay-per-request |
| **GitHub Actions** | CI/CD | Automated testing, linting, deployment |

---

## Data Flow

### 1. Research Ingestion Pipeline

```
External APIs ──► Fetcher Workers ──► Validator ──► Scorer ──► Database
(PubMed, etc.)    (scheduled cron)    (schema +     (evidence    (PostgreSQL
                                       dedup)       hierarchy)    + search index)
```

**Steps:**
1. Scheduled workers query external APIs for new meta-analyses and systematic reviews
2. Raw results are validated against our schema and deduplicated
3. Evidence scorer assigns tier rating based on study type, journal impact, sample size
4. AI summarizer generates plain-language summary + confidence assessment
5. Data is stored in PostgreSQL and indexed in Meilisearch

### 2. User Search Flow

```
User Query ──► API Route ──► Cache Check ──► Search Engine ──► Rank & Filter ──► Response
                                │                                                    │
                                └──── Cache Hit ─────────────────────────────────────┘
```

### 3. Finding Detail Flow

```
User clicks ──► SSR Page ──► Fetch finding + related ──► Render with:
finding card      load        from DB with caching         • Summary (plain/technical)
                                                           • Confidence visualization
                                                           • Source papers
                                                           • Related findings
```

---

## Key Architectural Decisions

### ADR-001: Next.js App Router over Separate Frontend/Backend
**Decision**: Use Next.js as a full-stack framework instead of separate SPA + API.
**Rationale**: SSR is critical for SEO (people searching health topics), API routes reduce operational complexity, and ISR allows us to pre-render topic pages while keeping them fresh.

### ADR-002: Meilisearch over Elasticsearch
**Decision**: Use Meilisearch for the search engine.
**Rationale**: Much simpler to operate, excellent typo tolerance out of the box, faster for our scale (< 1M documents initially). Can migrate to Elasticsearch if needed.

### ADR-003: Evidence Scoring at Ingestion Time
**Decision**: Pre-compute evidence quality scores during ingestion rather than at query time.
**Rationale**: Scoring is computationally expensive (involves AI assessment). Pre-computing allows instant search results. Scores are re-computed on a schedule to incorporate new methodology improvements.

### ADR-004: Progressive Enhancement for AI Features
**Decision**: Core functionality works without AI. AI enhances but doesn't gate-keep.
**Rationale**: AI summaries are generated asynchronously. If the AI service is down, users still see the structured data and source links. AI is additive, not required.

### ADR-005: PostgreSQL JSONB for Flexible Metadata
**Decision**: Use JSONB columns for study-specific metadata alongside structured columns.
**Rationale**: Different study types have different metadata (RCTs have blinding info, meta-analyses have heterogeneity stats). JSONB lets us store this flexibly while keeping core fields structured.

---

## Security Considerations

- **Authentication**: NextAuth.js with OAuth providers (Google, GitHub) + email magic links
- **Authorization**: Role-based (reader, contributor, admin)
- **API Security**: Rate limiting per IP and per user, CORS configuration
- **Data Integrity**: All external data validated before storage, no raw HTML rendering
- **Privacy**: Minimal data collection, bookmarks stored server-side with encryption
- **Content Security**: CSP headers, sanitized markdown rendering

---

## Scalability Plan

| Phase | Users | Architecture |
|-------|-------|-------------|
| **MVP** | < 1K | Single Vercel deployment, Supabase free tier |
| **Growth** | 1K-50K | Vercel Pro, Supabase Pro, Upstash Pro, CDN for assets |
| **Scale** | 50K-500K | Edge caching, read replicas, dedicated search cluster |
| **Enterprise** | 500K+ | Multi-region, dedicated infrastructure, API partnerships |

---

## Directory Structure

```
sciencetalks/
├── docs/                          # Project documentation
├── architecture/                  # Architecture documents
├── src/
│   ├── app/                       # Next.js App Router
│   │   ├── (auth)/                # Auth routes group
│   │   ├── (main)/                # Main app routes
│   │   │   ├── page.tsx           # Homepage
│   │   │   ├── search/            # Search results page
│   │   │   ├── topic/[slug]/      # Topic detail pages
│   │   │   ├── finding/[id]/      # Individual finding pages
│   │   │   └── compare/           # Comparison tool
│   │   ├── api/                   # API routes
│   │   │   ├── search/            # Search endpoints
│   │   │   ├── findings/          # CRUD for findings
│   │   │   ├── topics/            # Topic endpoints
│   │   │   └── ai/               # AI summary endpoints
│   │   ├── layout.tsx             # Root layout
│   │   └── globals.css            # Global styles
│   ├── components/                # Shared components
│   │   ├── ui/                    # Base UI components (buttons, inputs, etc.)
│   │   ├── cards/                 # Finding cards, topic cards
│   │   ├── confidence/            # Confidence visualization components
│   │   ├── search/                # Search bar, filters, suggestions
│   │   ├── layout/                # Header, footer, sidebar
│   │   └── charts/                # D3/Recharts wrappers
│   ├── lib/                       # Shared utilities
│   │   ├── db/                    # Database client, queries
│   │   ├── api/                   # External API clients
│   │   ├── scoring/               # Evidence scoring logic
│   │   ├── ai/                    # AI service integrations
│   │   └── utils/                 # General utilities
│   ├── types/                     # TypeScript type definitions
│   ├── hooks/                     # Custom React hooks
│   └── styles/                    # Additional style files
├── prisma/                        # Prisma schema & migrations
├── public/                        # Static assets
├── tests/                         # Test files
├── .env.example                   # Environment variables template
├── next.config.js                 # Next.js configuration
├── tailwind.config.ts             # Tailwind configuration
├── tsconfig.json                  # TypeScript configuration
└── package.json                   # Dependencies
```
