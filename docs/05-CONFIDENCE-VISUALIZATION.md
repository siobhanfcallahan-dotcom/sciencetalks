# ScienceTalks - Confidence Visualization Framework

## Purpose

The confidence visualization system is the heart of ScienceTalks. Its job is to answer the most important question a user has: **"How much should I trust this finding?"**

This document defines how we visually communicate scientific confidence, uncertainty, and nuance to non-expert users without oversimplifying or misleading.

---

## Core Visualization Components

### 1. Confidence Meter (Primary Indicator)

The main confidence display shown on every finding card and detail page.

```
HIGH CONFIDENCE (75-100%)
┌──────────────────────────────────────┐
│  Confidence                          │
│  ████████████████████░░░░░  78%      │
│  ────────────────────────────────    │
│  Strong evidence from multiple       │
│  high-quality studies                │
│                                      │
│  Color: Green gradient               │
│  Label: "High Confidence"            │
└──────────────────────────────────────┘

MODERATE CONFIDENCE (50-74%)
┌──────────────────────────────────────┐
│  Confidence                          │
│  ██████████████░░░░░░░░░░░  58%      │
│  ────────────────────────────────    │
│  Moderate evidence; some studies     │
│  show mixed results                  │
│                                      │
│  Color: Amber gradient               │
│  Label: "Moderate Confidence"        │
└──────────────────────────────────────┘

LOW CONFIDENCE (25-49%)
┌──────────────────────────────────────┐
│  Confidence                          │
│  ████████░░░░░░░░░░░░░░░░░  32%      │
│  ────────────────────────────────    │
│  Limited or conflicting evidence;    │
│  more research needed                │
│                                      │
│  Color: Red gradient                 │
│  Label: "Low Confidence"             │
└──────────────────────────────────────┘

INSUFFICIENT EVIDENCE (0-24%)
┌──────────────────────────────────────┐
│  Confidence                          │
│  ████░░░░░░░░░░░░░░░░░░░░░  15%      │
│  ────────────────────────────────    │
│  Very limited data; findings are     │
│  preliminary                         │
│                                      │
│  Color: Gray gradient                │
│  Label: "Insufficient Evidence"      │
└──────────────────────────────────────┘
```

**Implementation Notes:**
- Animated fill on page load (Framer Motion, 800ms ease-out)
- Accessible: includes text percentage + label (not just color/bar)
- Tooltip on hover explains what the score means
- Segmented variant available for compact card views

---

### 2. Evidence Tier Badge

Shows study type at a glance. Always appears alongside confidence meter.

```
┌──────────────────────────────────┐
│  ★ META-ANALYSIS    Tier 1      │  → Gold badge
│  ◆ RCT              Tier 2      │  → Emerald badge
│  ● COHORT STUDY     Tier 3      │  → Blue badge
│  ○ CASE-CONTROL     Tier 4      │  → Purple badge
│  · EXPERT OPINION   Tier 5      │  → Gray badge
└──────────────────────────────────┘
```

**Design:**
- Pill-shaped badge with icon + text
- Color-coded by tier (see UI/UX doc)
- Includes tooltip: "Meta-analyses combine results from multiple studies, providing the strongest evidence"

---

### 3. Confidence Breakdown Panel (Detail Page)

Expandable panel showing the five factors that compose the confidence score.

```
┌─── CONFIDENCE BREAKDOWN ─────────────────────────────────┐
│                                                          │
│  Overall: 78% ████████████████████░░░░░ High Confidence  │
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │                                                    │  │
│  │  Study Quality         ████████████████░░░  85%    │  │
│  │  Meta-analysis of 25 RCTs                          │  │
│  │                                                    │  │
│  │  Consistency           █████████████░░░░░░  65%    │  │
│  │  Moderate variation (I² = 67%)                     │  │
│  │                                                    │  │
│  │  Sample Size           ████████████████░░░  80%    │  │
│  │  11,321 participants                               │  │
│  │                                                    │  │
│  │  Effect Magnitude      ███████████████░░░░  75%    │  │
│  │  OR 0.81 — meaningful clinical effect              │  │
│  │                                                    │  │
│  │  Publication Bias      ████████████████░░░  82%    │  │
│  │  Low risk of bias detected                         │  │
│  │                                                    │  │
│  └────────────────────────────────────────────────────┘  │
│                                                          │
│  ⓘ How is this calculated?                               │
│  The confidence score is a weighted combination of five   │
│  factors. Study quality counts most (30%), followed by    │
│  consistency (25%), sample size (20%), effect magnitude    │
│  (15%), and publication bias risk (10%).                  │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

---

### 4. Forest Plot (Interactive Chart)

Visual representation of individual study results within a meta-analysis.

```
┌─── FOREST PLOT ──────────────────────────────────────────┐
│                                                          │
│  Study               Effect (95% CI)          Weight     │
│  ──────────────────────────────────────────────────      │
│                                                          │
│  Camargo 2012   ──────├──●──┤                    8.2%    │
│  Bergman 2012        ──├────●─────┤              5.1%    │
│  Laaksi 2010    ────├●┤                         12.3%    │
│  Murdoch 2012        ───├──●───┤                 7.4%    │
│  Rees 2013      ─────├───●──┤                    9.8%    │
│  Urashima 2010  ──├──●──┤                       10.1%    │
│  Manaseki 2010       ──├─●──┤                    8.9%    │
│  ... (18 more)                                           │
│                                                          │
│  Combined       ═══════◆                        100%     │
│                                                          │
│                 ───────┼──────────                        │
│                 0.5    1.0    1.5                         │
│                                                          │
│           ◄ Favors Treatment    Favors Control ►         │
│                                                          │
│  Hover over any study for details                        │
│  Click to filter/highlight                               │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

**Interactive Features:**
- Hover on any study → tooltip with full details (authors, year, N, exact values)
- Click study → highlight and show sidebar details
- Zoom into a subset of studies
- Toggle between fixed-effect and random-effects model display
- Download as PNG/SVG

**Implementation: D3.js custom component**

---

### 5. Funnel Plot (Bias Detection)

Shows potential publication bias visually.

```
┌─── FUNNEL PLOT ──────────────────────────────────────────┐
│                                                          │
│  Precision                                               │
│  (1/SE)    ·                                             │
│     │     · ·                                            │
│     │    ·   ·                                           │
│     │   · · · ·                                          │
│     │  ·  ·  · ·                                         │
│     │ · ·  ·  · · ·                                      │
│     │·   ·  ·   ·  ·                                     │
│     └────────┼────────►                                  │
│           Effect Size                                    │
│                                                          │
│  Interpretation:                                         │
│  ● Symmetric funnel = low publication bias risk          │
│  ● Asymmetric = possible missing studies                 │
│                                                          │
│  This plot appears: ● Roughly symmetric                  │
│  Publication bias risk: LOW                              │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

---

### 6. Consensus Gauge (Topic Page)

Shows overall scientific agreement on a topic.

```
┌─── WHAT THE EVIDENCE SAYS ───────────────────────────────┐
│                                                          │
│  Scientific Consensus on: "Creatine & Cognitive Function"│
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │          STRONG         MODERATE        LIMITED     │  │
│  │         EVIDENCE        EVIDENCE       EVIDENCE    │  │
│  │                                                    │  │
│  │    ◄━━━━━━━━━━━━━━━▲━━━━━━━━━━━━━━━━━━━━━━━━━━►   │  │
│  │                    │                               │  │
│  │                  HERE                              │  │
│  │                                                    │  │
│  │    Based on 8 meta-analyses and 45 primary studies │  │
│  └────────────────────────────────────────────────────┘  │
│                                                          │
│  ✓ Strong evidence that creatine improves short-term     │
│    memory and reasoning under stress                     │
│                                                          │
│  ~ Moderate evidence for benefits in elderly             │
│    populations                                           │
│                                                          │
│  ? Insufficient evidence for long-term cognitive         │
│    protection                                            │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

---

### 7. Comparison View

Side-by-side comparison of interventions or findings.

```
┌─── COMPARE ──────────────────────────────────────────────┐
│                                                          │
│  ┌──────────────────┐   vs   ┌──────────────────┐       │
│  │   Creatine for   │        │   Caffeine for   │       │
│  │   Cognition      │        │   Cognition      │       │
│  │                  │        │                  │       │
│  │  Tier: ★ Meta    │        │  Tier: ★ Meta    │       │
│  │  Conf: ████░ 78% │        │  Conf: ████░ 85% │       │
│  │  N:    2,847     │        │  N:    4,102     │       │
│  │  Effect: d=0.36  │        │  Effect: d=0.41  │       │
│  │                  │        │                  │       │
│  │  Stronger under  │        │  Acute effects   │       │
│  │  sleep depriv.   │        │  well established│       │
│  └──────────────────┘        └──────────────────┘       │
│                                                          │
│  KEY DIFFERENCES                                         │
│  • Caffeine has stronger acute effects                   │
│  • Creatine benefits may be longer-lasting               │
│  • Creatine has fewer side effects                       │
│  • Both have high-quality evidence supporting them       │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

---

## Confidence Communication Guidelines

### Language Mapping

| Score Range | Label | Language Examples |
|------------|-------|-----------------|
| 90-100% | Very High Confidence | "Research strongly suggests...", "Evidence consistently shows..." |
| 75-89% | High Confidence | "Research indicates...", "Strong evidence supports..." |
| 60-74% | Moderate-High | "Evidence suggests...", "Most studies find..." |
| 45-59% | Moderate | "Some evidence suggests...", "Research is mixed but leans toward..." |
| 30-44% | Low-Moderate | "Limited evidence suggests...", "Some studies indicate but more research is needed..." |
| 15-29% | Low | "Preliminary research hints at...", "Very limited evidence exists for..." |
| 0-14% | Insufficient | "There is not enough evidence to draw conclusions about..." |

### Framing Rules

1. **Never say "proven"** — Science doesn't prove, it provides evidence
2. **Always include sample context** — "Based on 25 studies with 11,321 participants"
3. **Acknowledge uncertainty** — Even high-confidence findings have caveats
4. **Distinguish correlation from causation** — Flag observational studies clearly
5. **Note practical significance** — A statistically significant finding may not be clinically meaningful
6. **Date the evidence** — "As of the most recent meta-analysis (2023)..."

### Visual Accessibility

All confidence visualizations must:
- Include text labels (not just color)
- Use patterns in addition to color (for colorblind users)
- Be screen-reader compatible with aria attributes
- Maintain contrast ratios per WCAG 2.1 AA
- Include "What does this mean?" expandable explanations

---

## Animation Specifications

### Confidence Meter Fill
```
Duration: 800ms
Easing: cubic-bezier(0.16, 1, 0.3, 1)  // "easeOutExpo"
Trigger: On viewport entry (intersection observer)
Sequence: Number counts up alongside bar fill
```

### Forest Plot Entry
```
Duration: 400ms per study (staggered 50ms)
Easing: spring(1, 80, 10)
Trigger: On viewport entry
Sequence: Studies appear top to bottom, then combined diamond
```

### Confidence Breakdown Expand
```
Duration: 300ms
Easing: ease-in-out
Trigger: Click "See breakdown"
Sequence: Panel slides down, bars animate left-to-right
```

---

## Data-to-Visual Mapping Reference

| Data Field | Visual Element | Where Used |
|-----------|---------------|-----------|
| `confidenceScore` | Confidence Meter bar + percentage | Cards, Detail page |
| `evidenceTier` | Evidence Badge (color + icon) | Cards, Detail page, Search results |
| `heterogeneity` (I²) | Consistency bar in breakdown | Detail page |
| `sampleSize` | Sample size bar + number | Breakdown, Cards |
| `studyCount` | Text label + forest plot | Cards, Detail page |
| `effectSize` | Forest plot position, text | Detail page |
| `pValue` | Statistical significance badge | Detail page (technical view) |
| `consensus` items | Consensus gauge + checklist | Topic pages |
