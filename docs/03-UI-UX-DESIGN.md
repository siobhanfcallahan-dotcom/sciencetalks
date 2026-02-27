# ScienceTalks - UI/UX Design Document

## Design Philosophy

**"Scientific rigor meets human warmth."**

The interface should feel trustworthy and authoritative without being cold or intimidating. Think: a brilliant professor who explains things with patience and clarity, not a sterile medical journal.

---

## Design System

### Color Palette

```
Primary Colors:
┌─────────────────────────────────────────────────────────┐
│  Deep Indigo     #1E3A5F  — Authority, trust, depth     │
│  Bright Teal     #0EA5E9  — Science, clarity, freshness │
│  Warm White      #FAFBFC  — Clean, open, breathable     │
└─────────────────────────────────────────────────────────┘

Evidence Tier Colors:
┌─────────────────────────────────────────────────────────┐
│  Gold            #F59E0B  — Tier 1: Meta-analyses       │
│  Emerald         #10B981  — Tier 2: RCTs                │
│  Blue            #3B82F6  — Tier 3: Cohort studies      │
│  Purple          #8B5CF6  — Tier 4: Case-control        │
│  Gray            #6B7280  — Tier 5: Expert opinion      │
└─────────────────────────────────────────────────────────┘

Confidence Gradient:
┌─────────────────────────────────────────────────────────┐
│  High Confidence   #059669 → #10B981  (Green spectrum)  │
│  Moderate          #D97706 → #F59E0B  (Amber spectrum)  │
│  Low Confidence    #DC2626 → #F87171  (Red spectrum)    │
│  Insufficient      #9CA3AF → #D1D5DB  (Gray spectrum)   │
└─────────────────────────────────────────────────────────┘

Semantic Colors:
┌─────────────────────────────────────────────────────────┐
│  Success          #10B981                                │
│  Warning          #F59E0B                                │
│  Error            #EF4444                                │
│  Info             #3B82F6                                │
└─────────────────────────────────────────────────────────┘
```

### Typography

```
Headings:     Inter (Variable) — Clean, modern, excellent readability
Body:         Inter (Variable) — Consistent family, optimized for screens
Monospace:    JetBrains Mono — For statistical data, p-values, etc.
Accent:       Newsreader (Serif) — For pull quotes and key findings
```

**Scale:**
| Level | Size | Weight | Use |
|-------|------|--------|-----|
| H1 | 36px / 2.25rem | 700 | Page titles |
| H2 | 28px / 1.75rem | 600 | Section headers |
| H3 | 22px / 1.375rem | 600 | Card titles |
| Body | 16px / 1rem | 400 | Main text |
| Small | 14px / 0.875rem | 400 | Metadata, captions |
| Micro | 12px / 0.75rem | 500 | Badges, labels |

### Spacing & Layout

- **Grid**: 12-column grid, 1280px max content width
- **Spacing scale**: 4px base unit (4, 8, 12, 16, 24, 32, 48, 64, 96)
- **Border radius**: 8px default, 12px for cards, 16px for modals, full for badges
- **Shadows**: Subtle, layered (avoid heavy drop shadows)

---

## Page Designs

### 1. Homepage

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo]  ScienceTalks        [Topics ▾]  [About]  [Sign In]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│           What does the research actually say?              │
│                                                             │
│    ┌─────────────────────────────────────────────────┐      │
│    │ 🔍 Search any health or science topic...        │      │
│    └─────────────────────────────────────────────────┘      │
│                                                             │
│    Popular: Sleep  Creatine  Meditation  Vitamin D  HIIT   │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  HOW IT WORKS                                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │  1. Search  │  │  2. Review  │  │ 3. Understand│         │
│  │  Find your  │  │  See ranked │  │ Know how     │         │
│  │  topic      │  │  evidence   │  │ confident    │         │
│  │             │  │             │  │ the science  │         │
│  │             │  │             │  │ is           │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  TRENDING FINDINGS                                          │
│  ┌───────────────────┐  ┌───────────────────┐               │
│  │ ★ META-ANALYSIS   │  │ ★ META-ANALYSIS   │               │
│  │                   │  │                   │               │
│  │ Creatine improves │  │ Meditation reduces│               │
│  │ cognitive function│  │ anxiety symptoms  │               │
│  │ in healthy adults │  │ by 30-40%         │               │
│  │                   │  │                   │               │
│  │ Confidence: ████░ │  │ Confidence: ███░░ │               │
│  │ 87% · 12 studies  │  │ 72% · 28 studies  │               │
│  └───────────────────┘  └───────────────────┘               │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  BROWSE TOPICS                                              │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐    │
│  │Nutri-│ │Exer- │ │Mental│ │Sleep │ │Cogni-│ │Pharma│    │
│  │tion  │ │cise  │ │Health│ │      │ │tion  │ │      │    │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘    │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  © ScienceTalks · About · Methodology · API · Contact      │
└─────────────────────────────────────────────────────────────┘
```

**Key Elements:**
- Hero with prominent search bar (primary action)
- Social proof through trending findings
- Quick topic browsing
- "How it works" for first-time visitors

---

### 2. Search Results Page

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo]  [Search: "vitamin d supplementation"    🔍]  [≡]  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  42 findings for "vitamin d supplementation"                │
│                                                             │
│  Filters: [Evidence Type ▾] [Confidence ▾] [Year ▾] [Sort]│
│                                                             │
│  ┌─────────────────────────────────────────────────────┐    │
│  │ ★ META-ANALYSIS · Tier 1                            │    │
│  │                                                     │    │
│  │ Vitamin D supplementation reduces risk of acute     │    │
│  │ respiratory infections                              │    │
│  │                                                     │    │
│  │ ┌─────────────────────────────────────┐             │    │
│  │ │ Confidence  ████████░░  78%         │             │    │
│  │ │ Studies     25 RCTs analyzed        │             │    │
│  │ │ Subjects    11,321 participants     │             │    │
│  │ └─────────────────────────────────────┘             │    │
│  │                                                     │    │
│  │ "Daily or weekly vitamin D supplementation reduced  │    │
│  │  risk of ARI by 19% (OR 0.81, 95% CI 0.72-0.91)"  │    │
│  │                                                     │    │
│  │ BMJ · 2017 · Martineau et al.        [Read More →] │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐    │
│  │ SYSTEMATIC REVIEW · Tier 1                          │    │
│  │                                                     │    │
│  │ Vitamin D and bone health: limited evidence for     │    │
│  │ fracture prevention in general population           │    │
│  │                                                     │    │
│  │ ┌─────────────────────────────────────┐             │    │
│  │ │ Confidence  ██████░░░░  62%         │             │    │
│  │ │ Studies     33 trials reviewed      │             │    │
│  │ │ Subjects    51,145 participants     │             │    │
│  │ └─────────────────────────────────────┘             │    │
│  │                                                     │    │
│  │ Lancet · 2018 · Bolland et al.       [Read More →] │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                             │
│  [Load More Results]                                        │
│                                                             │
├──────────────────────────────────────────────── ────────────┤
│  SIDEBAR: Related Topics                                    │
│  • Calcium supplementation                                  │
│  • Bone density                                             │
│  • Sun exposure & health                                    │
│  • Immune system support                                    │
└─────────────────────────────────────────────────────────────┘
```

---

### 3. Finding Detail Page

```
┌─────────────────────────────────────────────────────────────┐
│  [← Back to results]                     [Bookmark] [Share]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ★ META-ANALYSIS                                           │
│                                                             │
│  Vitamin D supplementation reduces risk of                  │
│  acute respiratory infections                               │
│                                                             │
│  Martineau et al. · BMJ · February 2017                    │
│  DOI: 10.1136/bmj.i6583                                    │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─── CONFIDENCE DASHBOARD ──────────────────────────────┐  │
│  │                                                       │  │
│  │  Overall Confidence          Evidence Quality          │  │
│  │  ┌────────────────┐         ┌────────────────┐        │  │
│  │  │                │         │ Study Type:    │        │  │
│  │  │    ████████░░  │         │ Meta-Analysis  │        │  │
│  │  │      78%       │         │ (Highest Tier) │        │  │
│  │  │                │         │                │        │  │
│  │  │   MODERATE-    │         │ Journal:       │        │  │
│  │  │     HIGH       │         │ BMJ (IF: 93.6) │        │  │
│  │  └────────────────┘         └────────────────┘        │  │
│  │                                                       │  │
│  │  Sample: 11,321    Studies: 25 RCTs   I²: 67%        │  │
│  │  ──────────────────────────────────────────────       │  │
│  │                                                       │  │
│  │  ⓘ What does this mean?                               │  │
│  │  This finding is based on strong evidence from        │  │
│  │  multiple high-quality studies, though there is       │  │
│  │  moderate variation between study results.            │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  [Plain Language ●] [Technical ○]                          │
│                                                             │
│  PLAIN LANGUAGE SUMMARY                                     │
│  ─────────────────────                                      │
│  Taking vitamin D supplements regularly appears to          │
│  help protect against common respiratory infections         │
│  like colds and flu. The benefit was strongest in           │
│  people who were vitamin D deficient to begin with.        │
│                                                             │
│  KEY TAKEAWAYS                                              │
│  • Daily or weekly supplementation was more effective       │
│    than large single doses                                  │
│  • People with the lowest baseline vitamin D levels         │
│    saw the greatest benefit (up to 70% reduction)          │
│  • The overall risk reduction was about 19%                │
│  • The protective effect was consistent across ages        │
│                                                             │
│  LIMITATIONS                                                │
│  • Moderate heterogeneity between studies (I² = 67%)       │
│  • Most studies conducted in temperate climates            │
│  • Optimal dosage not firmly established                   │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  FOREST PLOT (Interactive)                                  │
│  ─────────────────────────                                  │
│  Study 1     ├──●──┤                                       │
│  Study 2         ├───●────┤                                │
│  Study 3     ├●┤                                           │
│  Study 4          ├──●───┤                                 │
│  ...                                                        │
│  Combined    ◆                                              │
│              ─────┼─────────                                │
│              0.5  1.0  1.5   ← Odds Ratio                  │
│              Favors   Favors                                │
│              Treatment Control                              │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  SOURCE PAPER                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ "Vitamin D supplementation to prevent acute           │  │
│  │  respiratory tract infections: systematic review       │  │
│  │  and meta-analysis of individual participant data"     │  │
│  │                                                       │  │
│  │  [View on PubMed] [View on DOI] [PDF if available]   │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                             │
│  RELATED FINDINGS                                           │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐       │
│  │ Vitamin D &  │ │ Zinc for    │ │ Vitamin C &  │       │
│  │ immune func- │ │ cold        │ │ respiratory  │       │
│  │ tion         │ │ duration    │ │ infections   │       │
│  └──────────────┘ └──────────────┘ └──────────────┘       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

### 4. Topic Page

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo]  ScienceTalks        [Topics ▾]  [About]  [Sign In]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  TOPIC                                                      │
│  ───────────────────                                        │
│  Sleep Science                                              │
│                                                             │
│  Everything we know from high-quality research about        │
│  sleep, sleep disorders, and their effects on health.       │
│                                                             │
│  148 findings · 23 meta-analyses · Last updated: Feb 2026  │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  WHAT THE EVIDENCE SAYS                                     │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  High Confidence Findings:                            │  │
│  │  ✓ CBT-I is effective for chronic insomnia            │  │
│  │  ✓ 7-9 hours is optimal for most adults              │  │
│  │  ✓ Blue light exposure delays sleep onset             │  │
│  │                                                       │  │
│  │  Moderate Confidence:                                 │  │
│  │  ~ Melatonin helps with jet lag, less clear for       │  │
│  │    general insomnia                                   │  │
│  │  ~ Weighted blankets may reduce anxiety at bedtime    │  │
│  │                                                       │  │
│  │  Active Debate:                                       │  │
│  │  ? Optimal room temperature varies by individual      │  │
│  │  ? Polyphasic sleep long-term effects unclear         │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                             │
│  SUBTOPICS                                                  │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │ Sleep    │ │ Sleep &  │ │ Sleep    │ │ Chrono-  │      │
│  │ Hygiene  │ │ Mental   │ │ Aids &   │ │ biology  │      │
│  │          │ │ Health   │ │ Supps    │ │          │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                                                             │
│  TOP FINDINGS                                               │
│  [Finding cards sorted by confidence, same as search]      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Library

### Core Components

| Component | Description | States |
|-----------|-------------|--------|
| `ConfidenceMeter` | Animated bar/gauge showing confidence % | High, Moderate, Low, Insufficient |
| `EvidenceBadge` | Tier indicator badge | Tier 1-5 with colors |
| `FindingCard` | Summary card for search results | Default, Hover, Expanded, Bookmarked |
| `TopicChip` | Clickable topic tag | Default, Active, Hover |
| `SearchBar` | Autocomplete search input | Empty, Typing, Loading, Results |
| `ToggleSwitch` | Plain/Technical language toggle | Plain, Technical |
| `ForestPlot` | Interactive forest plot chart | Static, Hover (show details) |
| `SourceLink` | Paper reference with external links | Default, Hover |
| `ConsensusPanel` | "What the evidence says" summary | Expandable |
| `ComparisonTable` | Side-by-side finding comparison | 2-4 columns |

### Interaction Patterns

1. **Progressive Disclosure**: Click to expand details, hover for tooltips
2. **Smooth Transitions**: Framer Motion for card expansions, page transitions
3. **Skeleton Loading**: Content-shaped loading placeholders (not spinners)
4. **Optimistic UI**: Bookmarks save immediately with undo option
5. **Keyboard Navigation**: Full keyboard support for accessibility

---

## Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|-----------|-------|----------------|
| Mobile | < 640px | Single column, stacked cards, hamburger menu |
| Tablet | 640-1024px | Two-column grid, condensed sidebar |
| Desktop | 1024-1280px | Full layout with sidebar |
| Wide | > 1280px | Max-width container, extra whitespace |

---

## Accessibility Requirements (WCAG 2.1 AA)

- All interactive elements have visible focus indicators
- Color is never the sole indicator of meaning (icons + labels accompany colors)
- Confidence meters include text values, not just visual bars
- All images have alt text
- Minimum contrast ratio: 4.5:1 for normal text, 3:1 for large text
- Screen reader announcements for dynamic content updates
- Skip navigation links
- Proper heading hierarchy
- aria-live regions for search results updates

---

## Dark Mode

Full dark mode support using Tailwind's `dark:` variant:
- Background: `#0F172A` (Slate 900)
- Surface: `#1E293B` (Slate 800)
- Text: `#F1F5F9` (Slate 100)
- Confidence colors maintain same hue with adjusted brightness
- Evidence tier colors brightened for dark backgrounds
