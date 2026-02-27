# ScienceTalks - Step-by-Step Implementation Guide

> **Living Document** — This guide is updated as implementation progresses.
> Last updated: 2026-02-27

---

## Overview

This guide walks through building ScienceTalks from zero to production. Each phase builds on the previous one. Steps marked with ✅ are complete, 🔄 are in progress, and ⬚ are pending.

---

## Phase 0: Planning & Documentation ✅

- [x] Define project vision and mission (`docs/01-PROJECT-VISION.md`)
- [x] Identify target users and core domains
- [x] Design system architecture (`architecture/02-SYSTEM-ARCHITECTURE.md`)
- [x] Create UI/UX design document (`docs/03-UI-UX-DESIGN.md`)
- [x] Define data models and API spec (`architecture/04-DATA-MODELS.md`)
- [x] Design confidence visualization framework (`docs/05-CONFIDENCE-VISUALIZATION.md`)
- [x] Brainstorm additional features (`docs/06-ADDITIONAL-FEATURES.md`)
- [x] Create this implementation guide

---

## Phase 1: Project Scaffolding ⬚

### Step 1.1: Initialize Next.js Project
```bash
npx create-next-app@latest sciencetalks --typescript --tailwind --eslint --app --src-dir
```

**Checklist:**
- [ ] Next.js 14+ with App Router
- [ ] TypeScript configured
- [ ] Tailwind CSS configured
- [ ] ESLint + Prettier configured
- [ ] Directory structure matches architecture doc

### Step 1.2: Install Core Dependencies
```bash
# UI & Styling
npm install @radix-ui/react-* framer-motion clsx tailwind-merge
npm install @fontsource/inter @fontsource/newsreader

# Database
npm install prisma @prisma/client
npm install -D prisma

# Authentication
npm install next-auth @auth/prisma-adapter

# Data Visualization
npm install d3 recharts
npm install -D @types/d3

# State Management
npm install zustand

# Utilities
npm install zod date-fns slugify
```

### Step 1.3: Configure Environment
- [ ] Create `.env.example` with all required variables
- [ ] Set up `.env.local` for development
- [ ] Configure `next.config.js` (images, headers, redirects)
- [ ] Set up `tailwind.config.ts` with custom design tokens

### Step 1.4: Initialize Database
- [ ] Create Prisma schema (from architecture doc)
- [ ] Run initial migration
- [ ] Create seed script with sample data
- [ ] Verify database connection

### Step 1.5: Set Up Development Tooling
- [ ] Configure ESLint rules (Next.js + accessibility)
- [ ] Set up Prettier with consistent formatting
- [ ] Add Husky pre-commit hooks
- [ ] Configure TypeScript strict mode
- [ ] Set up path aliases (`@/components`, `@/lib`, etc.)

---

## Phase 2: Core UI Components ⬚

### Step 2.1: Design System Foundation
- [ ] Set up Tailwind design tokens (colors, spacing, typography)
- [ ] Create base UI components:
  - [ ] `Button` (primary, secondary, ghost, link variants)
  - [ ] `Input` (text, search variants)
  - [ ] `Card` (base card with hover states)
  - [ ] `Badge` (evidence tier badges)
  - [ ] `Tooltip` (for explaining terms)
  - [ ] `Skeleton` (loading placeholders)
  - [ ] `Toggle` (plain/technical switch)

### Step 2.2: Layout Components
- [ ] `Header` — Logo, navigation, search bar, auth
- [ ] `Footer` — Links, methodology, about
- [ ] `Sidebar` — Related topics, filters
- [ ] `PageContainer` — Max-width wrapper with responsive padding
- [ ] `MobileNav` — Hamburger menu for mobile

### Step 2.3: Confidence Visualization Components
- [ ] `ConfidenceMeter` — Animated bar with percentage
  - Props: `score: number`, `size: 'sm' | 'md' | 'lg'`, `showLabel: boolean`
  - Animated fill with Framer Motion
  - Color mapped to confidence level
  - Accessible (aria-label, text fallback)
- [ ] `EvidenceBadge` — Tier indicator
  - Props: `tier: EvidenceTier`, `size: 'sm' | 'md'`
  - Color-coded pill with icon
- [ ] `ConfidenceBreakdown` — Expandable 5-factor panel
  - Props: `breakdown: ConfidenceBreakdown`
  - Collapsible panel with animated bars
- [ ] `ConsensusGauge` — Topic-level consensus indicator
  - Props: `position: number`, `statements: ConsensusStatement[]`

### Step 2.4: Data Visualization Components
- [ ] `ForestPlot` — Interactive D3.js forest plot
  - Hover tooltips, click to highlight
  - Responsive sizing
  - Export to PNG/SVG
- [ ] `FunnelPlot` — Publication bias visualization
  - D3.js scatter plot with confidence region
- [ ] `EffectSizeChart` — Bar chart for effect sizes
  - Recharts-based, with confidence intervals

### Step 2.5: Content Components
- [ ] `FindingCard` — Search result card
  - Title, summary, confidence meter, evidence badge
  - Hover expansion for more details
  - Bookmark button
- [ ] `TopicCard` — Topic browsing card
  - Name, icon, article count, top findings preview
- [ ] `SourceReference` — Paper citation display
  - Authors, journal, year, DOI link, PubMed link
- [ ] `SummaryToggle` — Plain language / technical switch
  - Smooth content transition between views
- [ ] `ComparisonTable` — Side-by-side finding comparison

---

## Phase 3: Core Pages ⬚

### Step 3.1: Homepage
- [ ] Hero section with search bar
- [ ] Popular search terms
- [ ] "How it works" section
- [ ] Trending findings carousel/grid
- [ ] Browse topics section
- [ ] SEO metadata

### Step 3.2: Search Results Page
- [ ] Search input with real-time suggestions
- [ ] Results list with FindingCards
- [ ] Filter sidebar (evidence tier, confidence, year, topic)
- [ ] Sort options (relevance, confidence, date, sample size)
- [ ] Pagination (infinite scroll or numbered pages)
- [ ] "No results" state with suggestions
- [ ] URL-based search state (shareable URLs)

### Step 3.3: Finding Detail Page
- [ ] Full finding display with all metadata
- [ ] Confidence dashboard (meter + breakdown)
- [ ] Plain language / technical toggle
- [ ] Key takeaways section
- [ ] Limitations section
- [ ] Forest plot (when available)
- [ ] Source papers section
- [ ] Related findings
- [ ] Bookmark and share buttons
- [ ] SEO metadata with structured data (schema.org)

### Step 3.4: Topic Page
- [ ] Topic header with description and stats
- [ ] "What the evidence says" consensus panel
- [ ] Subtopics navigation
- [ ] Top findings list
- [ ] Related topics
- [ ] ISR (Incremental Static Regeneration) for performance

### Step 3.5: Static Pages
- [ ] About page — Mission, methodology, team
- [ ] Methodology page — How we score evidence
- [ ] Contact page
- [ ] Privacy policy & Terms of service

---

## Phase 4: Backend & API ⬚

### Step 4.1: Database Layer
- [ ] Prisma client setup with connection pooling
- [ ] CRUD operations for findings
- [ ] CRUD operations for topics
- [ ] CRUD operations for sources
- [ ] Query builders for search with filtering
- [ ] Pagination utilities

### Step 4.2: API Routes
- [ ] `GET /api/search` — Full-text search with filters
- [ ] `GET /api/findings/:id` — Finding detail
- [ ] `GET /api/findings/:id/related` — Related findings
- [ ] `GET /api/topics` — List topics
- [ ] `GET /api/topics/:slug` — Topic detail with consensus
- [ ] Request validation with Zod
- [ ] Error handling middleware
- [ ] Response caching headers

### Step 4.3: Search Implementation
- [ ] Set up Meilisearch (or PostgreSQL full-text as MVP)
- [ ] Index findings with searchable fields
- [ ] Configure ranking rules (evidence tier, confidence, relevance)
- [ ] Implement faceted filtering
- [ ] Search suggestions / autocomplete
- [ ] Typo tolerance configuration

### Step 4.4: Authentication
- [ ] NextAuth.js setup with Prisma adapter
- [ ] Google OAuth provider
- [ ] Email magic link provider
- [ ] Session management
- [ ] Protected API routes
- [ ] User preferences storage

### Step 4.5: Bookmark System
- [ ] `POST /api/bookmarks` — Add bookmark
- [ ] `DELETE /api/bookmarks/:findingId` — Remove bookmark
- [ ] `GET /api/bookmarks` — List bookmarks
- [ ] `PATCH /api/bookmarks/:findingId` — Update notes
- [ ] Optimistic UI updates on frontend

---

## Phase 5: Data Pipeline ⬚

### Step 5.1: Research Ingestion
- [ ] PubMed API client (E-utilities)
  - Search for meta-analyses and systematic reviews
  - Fetch abstracts and metadata
  - Handle rate limiting
- [ ] Semantic Scholar API client
  - Enrich with citation counts, influence scores
- [ ] OpenAlex API client
  - Open access links, institutional data
- [ ] CrossRef/DOI resolver
  - Resolve DOIs to full metadata

### Step 5.2: Evidence Scoring Engine
- [ ] Implement confidence score algorithm (see architecture doc)
- [ ] Study quality scorer
- [ ] Consistency scorer (I² interpretation)
- [ ] Sample size scorer (logarithmic scale)
- [ ] Effect magnitude normalizer
- [ ] Publication bias assessor
- [ ] Composite score calculator with weighted factors

### Step 5.3: AI Summary Generation
- [ ] Claude API integration
- [ ] Prompt engineering for:
  - Plain language summaries
  - Key takeaway extraction
  - Limitation identification
  - Context notes
- [ ] Summary quality validation
- [ ] Rate limiting and cost management
- [ ] Fallback behavior when AI unavailable

### Step 5.4: Ingestion Pipeline Orchestration
- [ ] Scheduled cron jobs (Vercel Cron or external)
- [ ] Deduplication logic (DOI-based + fuzzy title matching)
- [ ] Status workflow: DRAFT → REVIEW → PUBLISHED
- [ ] Error handling and retry logic
- [ ] Ingestion monitoring and alerts

---

## Phase 6: Polish & Testing ⬚

### Step 6.1: Testing
- [ ] Unit tests for scoring algorithm
- [ ] Unit tests for API route handlers
- [ ] Component tests with React Testing Library
- [ ] Integration tests for search flow
- [ ] E2E tests with Playwright (search → results → detail)
- [ ] Accessibility audit with axe-core
- [ ] Performance audit with Lighthouse

### Step 6.2: Performance Optimization
- [ ] Image optimization (next/image, WebP)
- [ ] Font optimization (next/font)
- [ ] Code splitting and lazy loading
- [ ] ISR for topic pages
- [ ] API response caching (Redis)
- [ ] Search result caching
- [ ] Core Web Vitals targets: LCP < 2.5s, FID < 100ms, CLS < 0.1

### Step 6.3: SEO
- [ ] Dynamic metadata for all pages
- [ ] Open Graph tags for social sharing
- [ ] Schema.org structured data (ScholarlyArticle, MedicalScholarlyArticle)
- [ ] Sitemap generation
- [ ] robots.txt
- [ ] Canonical URLs

### Step 6.4: Accessibility
- [ ] WCAG 2.1 AA compliance audit
- [ ] Keyboard navigation testing
- [ ] Screen reader testing (VoiceOver, NVDA)
- [ ] Focus management for dynamic content
- [ ] Color contrast verification
- [ ] Reduced motion support

---

## Phase 7: Deployment ⬚

### Step 7.1: Infrastructure Setup
- [ ] Vercel project setup
- [ ] Supabase database provisioned
- [ ] Upstash Redis provisioned
- [ ] Environment variables configured
- [ ] Custom domain setup
- [ ] SSL certificate

### Step 7.2: CI/CD Pipeline
- [ ] GitHub Actions workflow:
  - Lint on PR
  - Type check on PR
  - Unit tests on PR
  - E2E tests on PR
  - Preview deploy on PR
  - Production deploy on merge to main
- [ ] Database migration automation
- [ ] Monitoring setup (Vercel Analytics, Sentry)

### Step 7.3: Launch
- [ ] Seed database with initial findings (50-100)
- [ ] Smoke test all pages and flows
- [ ] Performance benchmark
- [ ] Security checklist review
- [ ] Soft launch to beta users
- [ ] Gather feedback and iterate
- [ ] Public launch

---

## Phase 8: Post-Launch (Phase 2 Features) ⬚

- [ ] AI-powered Q&A
- [ ] Claim checker
- [ ] Research literacy guides
- [ ] Personal dashboard
- [ ] Evidence timeline
- [ ] Practitioner mode

---

## Technical Debt & Notes

_This section tracks known shortcuts, tech debt, and things to revisit:_

| Item | Description | Priority |
|------|-------------|----------|
| _(none yet)_ | | |

---

## Changelog

| Date | Change | Phase |
|------|--------|-------|
| 2026-02-27 | Initial planning and documentation complete | Phase 0 |
