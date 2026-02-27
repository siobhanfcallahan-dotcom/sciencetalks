# ScienceTalks - Data Models & API Specification

## Database Schema (Prisma)

### Entity Relationship Diagram

```
┌──────────────┐     ┌──────────────┐     ┌──────────────────┐
│    Topic     │────<│ TopicFinding │>────│     Finding      │
│              │     │  (junction)  │     │                  │
│ id           │     │              │     │ id               │
│ name         │     │ topicId      │     │ title            │
│ slug         │     │ findingId    │     │ plainSummary     │
│ description  │     │ relevance    │     │ technicalSummary │
│ parentId?    │     └──────────────┘     │ evidenceTier     │
│ icon         │                          │ confidenceScore  │
│ articleCount │     ┌──────────────┐     │ sampleSize       │
│ createdAt    │     │ FindingSource│     │ studyCount       │
│ updatedAt    │     │  (junction)  │     │ effectSize       │
└──────────────┘     │              │     │ heterogeneity    │
                     │ findingId    │     │ metadata (JSON)  │
                     │ sourceId     │     │ status           │
                     │ role         │     │ publishedDate    │
                     └──────┬───────┘     │ createdAt        │
                            │             │ updatedAt        │
                            ▼             └────────┬─────────┘
                     ┌──────────────┐              │
                     │    Source    │              │
                     │              │     ┌────────▼─────────┐
                     │ id           │     │   AISummary      │
                     │ title        │     │                  │
                     │ authors      │     │ id               │
                     │ journal      │     │ findingId        │
                     │ year         │     │ plainText        │
                     │ doi          │     │ keyTakeaways     │
                     │ pubmedId     │     │ limitations      │
                     │ url          │     │ contextNotes     │
                     │ abstract     │     │ generatedAt      │
                     │ impactFactor │     │ modelVersion     │
                     │ studyType    │     └──────────────────┘
                     │ metadata     │
                     └──────────────┘

┌──────────────┐     ┌──────────────┐     ┌──────────────────┐
│    User      │────<│  Bookmark    │>────│     Finding      │
│              │     │              │     │    (above)       │
│ id           │     │ userId       │     └──────────────────┘
│ email        │     │ findingId    │
│ name         │     │ notes        │
│ role         │     │ createdAt    │
│ preferences  │     └──────────────┘
│ createdAt    │
│ updatedAt    │     ┌──────────────┐
│              │────<│ SearchHistory│
└──────────────┘     │              │
                     │ userId       │
                     │ query        │
                     │ resultCount  │
                     │ createdAt    │
                     └──────────────┘
```

---

### Prisma Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ─── ENUMS ───────────────────────────────────────────────

enum EvidenceTier {
  TIER_1_META_ANALYSIS      // Meta-analyses & Systematic Reviews
  TIER_2_RCT                // Randomized Controlled Trials
  TIER_3_COHORT             // Cohort & Longitudinal Studies
  TIER_4_CASE_CONTROL       // Case-Control Studies
  TIER_5_EXPERT_OPINION     // Expert Opinion & Case Reports
}

enum FindingStatus {
  DRAFT                     // Being processed
  REVIEW                    // Awaiting human review
  PUBLISHED                 // Live on site
  ARCHIVED                  // No longer displayed
  RETRACTED                 // Source paper retracted
}

enum UserRole {
  READER                    // Default user
  CONTRIBUTOR               // Can submit findings
  REVIEWER                  // Can approve findings
  ADMIN                     // Full access
}

enum SourceRole {
  PRIMARY                   // Main source paper
  SUPPORTING                // Supporting evidence
  CONTRADICTING             // Contradictory evidence
  CONTEXT                   // Background/context
}

// ─── MODELS ──────────────────────────────────────────────

model User {
  id            String          @id @default(cuid())
  email         String          @unique
  name          String?
  image         String?
  role          UserRole        @default(READER)
  preferences   Json            @default("{}")
  bookmarks     Bookmark[]
  searchHistory SearchHistory[]
  createdAt     DateTime        @default(now())
  updatedAt     DateTime        @updatedAt

  @@map("users")
}

model Topic {
  id           String          @id @default(cuid())
  name         String
  slug         String          @unique
  description  String
  icon         String?         // emoji or icon identifier
  parentId     String?
  parent       Topic?          @relation("TopicHierarchy", fields: [parentId], references: [id])
  children     Topic[]         @relation("TopicHierarchy")
  findings     TopicFinding[]
  articleCount Int             @default(0)
  sortOrder    Int             @default(0)
  createdAt    DateTime        @default(now())
  updatedAt    DateTime        @updatedAt

  @@index([slug])
  @@index([parentId])
  @@map("topics")
}

model Finding {
  id                String          @id @default(cuid())
  title             String
  slug              String          @unique
  plainSummary      String          // Human-readable summary
  technicalSummary  String          // Technical/academic summary
  evidenceTier      EvidenceTier
  confidenceScore   Float           // 0.0 - 1.0
  sampleSize        Int?            // Total participants across studies
  studyCount        Int?            // Number of studies analyzed
  effectSize        String?         // e.g., "OR 0.81 (95% CI 0.72-0.91)"
  heterogeneity     Float?          // I² statistic (0.0 - 1.0)
  pValue            String?         // e.g., "< 0.001"
  metadata          Json            @default("{}")  // Flexible additional data
  status            FindingStatus   @default(DRAFT)
  publishedDate     DateTime?       // Date of source publication
  topics            TopicFinding[]
  sources           FindingSource[]
  aiSummary         AISummary?
  bookmarks         Bookmark[]
  createdAt         DateTime        @default(now())
  updatedAt         DateTime        @updatedAt

  @@index([slug])
  @@index([evidenceTier])
  @@index([confidenceScore])
  @@index([status])
  @@map("findings")
}

model Source {
  id            String          @id @default(cuid())
  title         String
  authors       String[]        // Array of author names
  journal       String?
  year          Int
  doi           String?         @unique
  pubmedId      String?         @unique
  url           String?
  abstract      String?
  impactFactor  Float?
  studyType     EvidenceTier
  metadata      Json            @default("{}")
  findings      FindingSource[]
  createdAt     DateTime        @default(now())
  updatedAt     DateTime        @updatedAt

  @@index([doi])
  @@index([pubmedId])
  @@map("sources")
}

model TopicFinding {
  topicId    String
  findingId  String
  relevance  Float       @default(1.0) // 0.0-1.0, how relevant to this topic
  topic      Topic       @relation(fields: [topicId], references: [id], onDelete: Cascade)
  finding    Finding     @relation(fields: [findingId], references: [id], onDelete: Cascade)

  @@id([topicId, findingId])
  @@map("topic_findings")
}

model FindingSource {
  findingId String
  sourceId  String
  role      SourceRole  @default(PRIMARY)
  finding   Finding     @relation(fields: [findingId], references: [id], onDelete: Cascade)
  source    Source      @relation(fields: [sourceId], references: [id], onDelete: Cascade)

  @@id([findingId, sourceId])
  @@map("finding_sources")
}

model AISummary {
  id            String    @id @default(cuid())
  findingId     String    @unique
  plainText     String    // AI-generated plain language explanation
  keyTakeaways  String[]  // Bullet point takeaways
  limitations   String[]  // Known limitations
  contextNotes  String?   // Additional context
  generatedAt   DateTime  @default(now())
  modelVersion  String    // Which AI model generated this
  finding       Finding   @relation(fields: [findingId], references: [id], onDelete: Cascade)

  @@map("ai_summaries")
}

model Bookmark {
  id        String    @id @default(cuid())
  userId    String
  findingId String
  notes     String?
  user      User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  finding   Finding   @relation(fields: [findingId], references: [id], onDelete: Cascade)
  createdAt DateTime  @default(now())

  @@unique([userId, findingId])
  @@map("bookmarks")
}

model SearchHistory {
  id          String    @id @default(cuid())
  userId      String?
  query       String
  resultCount Int       @default(0)
  user        User?     @relation(fields: [userId], references: [id], onDelete: SetNull)
  createdAt   DateTime  @default(now())

  @@index([userId])
  @@index([query])
  @@map("search_history")
}
```

---

## API Specification

### Base URL
```
Production:  https://sciencetalks.app/api
Development: http://localhost:3000/api
```

### Authentication
- Bearer token via NextAuth.js session
- Public endpoints: search, findings (read), topics (read)
- Protected endpoints: bookmarks, user preferences, submit findings

---

### Endpoints

#### Search

```
GET /api/search
```

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `q` | string | yes | Search query |
| `tier` | EvidenceTier[] | no | Filter by evidence tier |
| `topic` | string | no | Filter by topic slug |
| `minConfidence` | number | no | Minimum confidence (0-1) |
| `sort` | string | no | `relevance`, `confidence`, `date`, `sample_size` |
| `page` | number | no | Page number (default: 1) |
| `limit` | number | no | Results per page (default: 20, max: 50) |

**Response:**
```json
{
  "results": [
    {
      "id": "clx1234...",
      "title": "Vitamin D supplementation reduces...",
      "plainSummary": "Taking vitamin D...",
      "evidenceTier": "TIER_1_META_ANALYSIS",
      "confidenceScore": 0.78,
      "sampleSize": 11321,
      "studyCount": 25,
      "effectSize": "OR 0.81 (95% CI 0.72-0.91)",
      "publishedDate": "2017-02-15",
      "topics": ["nutrition", "immune-system"],
      "source": {
        "title": "Vitamin D supplementation to prevent...",
        "journal": "BMJ",
        "year": 2017
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 42,
    "totalPages": 3
  },
  "facets": {
    "tiers": { "TIER_1": 12, "TIER_2": 18, "TIER_3": 8, "TIER_4": 3, "TIER_5": 1 },
    "topics": { "nutrition": 28, "immune-system": 14 }
  }
}
```

---

#### Findings

```
GET    /api/findings/:id          # Get single finding with full details
GET    /api/findings/:id/related  # Get related findings
POST   /api/findings              # Submit new finding (contributor+)
PATCH  /api/findings/:id          # Update finding (reviewer+)
DELETE /api/findings/:id          # Delete finding (admin)
```

**GET /api/findings/:id Response:**
```json
{
  "id": "clx1234...",
  "title": "Vitamin D supplementation reduces...",
  "slug": "vitamin-d-reduces-respiratory-infections",
  "plainSummary": "...",
  "technicalSummary": "...",
  "evidenceTier": "TIER_1_META_ANALYSIS",
  "confidenceScore": 0.78,
  "confidenceBreakdown": {
    "studyQuality": 0.85,
    "consistency": 0.65,
    "sampleSize": 0.80,
    "effectMagnitude": 0.75,
    "publicationBias": 0.82
  },
  "sampleSize": 11321,
  "studyCount": 25,
  "effectSize": "OR 0.81 (95% CI 0.72-0.91)",
  "heterogeneity": 0.67,
  "pValue": "< 0.001",
  "publishedDate": "2017-02-15",
  "topics": [
    { "name": "Nutrition", "slug": "nutrition" },
    { "name": "Immune System", "slug": "immune-system" }
  ],
  "sources": [
    {
      "role": "PRIMARY",
      "title": "Vitamin D supplementation to prevent acute respiratory tract infections...",
      "authors": ["Martineau AR", "Jolliffe DA", "..."],
      "journal": "BMJ",
      "year": 2017,
      "doi": "10.1136/bmj.i6583",
      "pubmedId": "28202713"
    }
  ],
  "aiSummary": {
    "plainText": "Taking vitamin D supplements regularly...",
    "keyTakeaways": [
      "Daily or weekly supplementation was more effective than large single doses",
      "People with lowest baseline levels saw greatest benefit",
      "Overall risk reduction was about 19%"
    ],
    "limitations": [
      "Moderate heterogeneity between studies",
      "Most studies in temperate climates",
      "Optimal dosage not established"
    ],
    "contextNotes": "This is one of the largest meta-analyses on vitamin D..."
  },
  "isBookmarked": false
}
```

---

#### Topics

```
GET /api/topics                   # List all top-level topics
GET /api/topics/:slug             # Get topic with summary & findings
GET /api/topics/:slug/consensus   # Get evidence consensus for topic
```

**GET /api/topics/:slug Response:**
```json
{
  "id": "clx5678...",
  "name": "Sleep Science",
  "slug": "sleep-science",
  "description": "Everything we know from high-quality research...",
  "icon": "moon",
  "articleCount": 148,
  "subtopics": [
    { "name": "Sleep Hygiene", "slug": "sleep-hygiene", "articleCount": 34 },
    { "name": "Sleep & Mental Health", "slug": "sleep-mental-health", "articleCount": 28 }
  ],
  "consensus": {
    "highConfidence": [
      { "statement": "CBT-I is effective for chronic insomnia", "confidenceScore": 0.92 },
      { "statement": "7-9 hours is optimal for most adults", "confidenceScore": 0.88 }
    ],
    "moderateConfidence": [
      { "statement": "Melatonin helps with jet lag", "confidenceScore": 0.68 }
    ],
    "activeDebate": [
      { "statement": "Optimal room temperature varies by individual", "confidenceScore": 0.45 }
    ]
  },
  "topFindings": [ /* Finding objects */ ]
}
```

---

#### Bookmarks

```
GET    /api/bookmarks              # List user's bookmarks
POST   /api/bookmarks              # Add bookmark
DELETE /api/bookmarks/:findingId   # Remove bookmark
PATCH  /api/bookmarks/:findingId   # Update bookmark notes
```

---

#### AI Endpoints

```
POST /api/ai/question     # Ask a question about a topic
POST /api/ai/summarize    # Generate summary for a finding
POST /api/ai/compare      # Compare two or more findings
```

**POST /api/ai/question:**
```json
// Request
{
  "question": "Is creatine safe for long-term use?",
  "context": { "topicSlug": "supplements" }
}

// Response
{
  "answer": "Based on multiple meta-analyses...",
  "confidence": 0.82,
  "supportingFindings": ["clx1234...", "clx5678..."],
  "caveats": ["Most studies < 5 years duration", "..."],
  "disclaimer": "This is an AI-generated summary of published research..."
}
```

---

## Evidence Scoring Algorithm

### Confidence Score Calculation

The confidence score (0.0 - 1.0) is a composite of five factors:

```
confidence = (
  studyQuality   * 0.30 +   // Study design quality
  consistency    * 0.25 +   // Agreement between studies
  sampleSize     * 0.20 +   // Total participants
  effectMagnitude * 0.15 +   // Size of the effect
  publicationBias * 0.10    // Risk of publication bias
)
```

#### Factor Calculations

**Study Quality (0-1):**
| Study Type | Base Score |
|-----------|-----------|
| Meta-analysis (Cochrane) | 0.95 |
| Meta-analysis (other) | 0.90 |
| Systematic Review | 0.85 |
| RCT (large, multicenter) | 0.80 |
| RCT (small) | 0.70 |
| Cohort study | 0.55 |
| Case-control | 0.40 |
| Case report | 0.20 |
| Expert opinion | 0.15 |

**Consistency (0-1):**
| I² Value | Score |
|----------|-------|
| 0-25% | 0.95 (low heterogeneity) |
| 25-50% | 0.75 (moderate) |
| 50-75% | 0.50 (substantial) |
| 75-100% | 0.25 (considerable) |

**Sample Size (0-1):**
```
score = min(1.0, log10(sampleSize) / 5)
// 10 participants → 0.20
// 100 → 0.40
// 1,000 → 0.60
// 10,000 → 0.80
// 100,000 → 1.00
```

**Effect Magnitude (0-1):**
Normalized based on effect type (OR, RR, Cohen's d, etc.) and domain norms.

**Publication Bias (0-1):**
Based on funnel plot symmetry, Egger's test, or stated risk of bias.
