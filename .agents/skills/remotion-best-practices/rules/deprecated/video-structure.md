---
name: video-structure
description: How to analyze prompts and structure SaaS demo videos with proper flow and timing
metadata:
  tags: structure, flow, timing, planning
---

# Video Structure Guide

This document explains how to analyze a product prompt and create a well-structured SaaS demo video. **Follow this process when generating any video.**

## Step 1: Analyze the Product Prompt

When given a prompt like *"Create a video for [Product] - [description]"*, extract:

### Key Information to Identify

| Information | Example | Used For |
|-------------|---------|----------|
| Product Name | "Outrank.so" | Intro, CTA |
| Product Category | "AI-powered SEO platform" | Intro tag |
| Target Audience | "founders, marketers" | Tone, language |
| Core Value Prop | "write content that ranks" | Intro subtitle |
| Key Features | "keyword research, SERP analysis" | Feature sections |
| Pain Points | "hours researching keywords" | Problem section |
| Benefits | "10x faster", "higher rankings" | Benefits section |
| Integrations | "WordPress, Webflow" | Integrations section |
| URL/CTA | "outrank.so" | CTA section |

### Prompt Analysis Template

```
Product: _______________
Category: _______________
Audience: _______________
Core Value: _______________
Features (3-4): _______________
Pain Points (2-3): _______________
Benefits (4-5): _______________
Integrations (if any): _______________
CTA URL: _______________
```

---

## Step 2: Choose Video Structure

### Standard SaaS Demo (Recommended)

**Duration**: 30-45 seconds | **Sections**: 6-8

```
1. INTRO (3.5s)     → Hook, brand introduction
2. PROBLEM (3.5s)   → Pain points
3. SOLUTION (2.5s)  → Introduce product as answer
4. FEATURE 1 (2.5s) → Key feature
5. FEATURE 2 (2.5s) → Key feature
6. BENEFITS (3.5s)  → Value cards
7. CTA (3.5s)       → Call to action
```

### Feature-Heavy Structure

**Duration**: 45-60 seconds | **Sections**: 9-11

```
1. INTRO (3s)
2. PROBLEM (3s)
3. SOLUTION (2s)
4. FEATURE 1 (2.5s)
5. FEATURE 2 (2.5s)
6. FEATURE 3 (2.5s)
7. FEATURE 4 (2.5s)
8. BENEFITS (3s)
9. INTEGRATIONS (2.5s)
10. CTA (3.5s)
```

### Quick Promo Structure

**Duration**: 15-25 seconds | **Sections**: 4-5

```
1. INTRO (3s)       → Brand + value prop
2. FEATURES (4s)    → Quick feature showcase
3. BENEFITS (3s)    → Key benefits
4. CTA (3s)         → Call to action
```

### Problem-Focused Structure

**Duration**: 30-40 seconds | **Sections**: 6-7

```
1. PROBLEM 1 (3s)   → First pain point
2. PROBLEM 2 (3s)   → Second pain point
3. SOLUTION (3s)    → Product introduction
4. FEATURE (3s)     → Key differentiator
5. BENEFITS (3s)    → Outcomes
6. CTA (3s)         → Call to action
```

---

## Step 3: Define Timeline with Overlap

### Timeline Configuration

```typescript
const SECTIONS: SectionDefinition[] = [
    { id: "intro", duration: 3.5 },
    { id: "problem", duration: 3.5 },
    { id: "solution", duration: 2.5 },
    { id: "feature1", duration: 2.5 },
    { id: "feature2", duration: 2.5 },
    { id: "benefits", duration: 3.5 },
    { id: "cta", duration: 3.5 },
];

const timeline = calculateTimeline({
    fps: 30,
    sections: SECTIONS,
    overlap: 0.5,        // 0.5 seconds overlap between sections
    enterBuffer: 0.2,    // Time before first element enters
    exitBuffer: 0.6,     // Time for exit animations
});
```

### Overlap Rules

**Critical**: Sections MUST overlap to avoid blank screens.

```
Section A: |=======EXIT====|
Section B:       |====ENTER=======|
                 ↑
          Overlap zone (0.5s / 15 frames)
```

- **Overlap duration**: 0.5 seconds (15 frames at 30fps)
- **Exit timing**: Previous section starts exiting as next enters
- **No gaps**: There should never be blank screen between sections

### Frame Calculation Example

At 30fps with 0.5s overlap:

```
Section 1 (3.5s):  frames 0-105,   exit starts at 90
Section 2 (3.5s):  frames 90-195,  exit starts at 180
Section 3 (2.5s):  frames 180-255, exit starts at 240
...
```

---

## Step 4: Select Animations by Section

Reference `animation-vocabulary.md` and `section-templates.md` for complete details.

### Quick Reference

| Section | Headline Animation | Icon Animation | Emotion |
|---------|-------------------|----------------|---------|
| Intro | `scaleIn` | `popBounce` | Confident |
| Problem | `slideUp` | `fadeIn` (muted) | Frustrated |
| Solution | `expand` | `popBounce` | Relief |
| Feature | `scaleIn` | `popBounce` | Impressive |
| Benefits | `scaleInSubtle` | `scaleInSubtle` | Trust |
| CTA | `scaleIn` + pulse | `popBounce` | Exciting |

---

## Step 5: Content Guidelines

### Headlines (h1, h2)

- **Max 5-6 words** for readability
- **Action verbs** preferred: "Discover", "Create", "Dominate"
- **Benefits over features**: "Rank Higher" vs "SEO Tool"

### Subtitles (bodyLarge)

- **Max 8-10 words**
- Support the headline, add context
- Can include specific numbers: "in seconds", "10x faster"

### Tags (label)

- **2-4 words**
- Section markers: "Feature 01", "The Problem", "Get Started"
- Product category: "AI-Powered SEO", "Content Platform"

### Pain Points

- Start with the struggle: "Hours of...", "Content that never..."
- Keep brief - 4-6 words each
- Use gray/muted colors

### Benefits

- Start with outcome: "10x Faster", "Higher Rankings"
- Pair with relevant icon
- Keep to 2-3 words

---

## Step 6: Icon Selection

Match icons to content meaning:

| Content | Recommended Icons |
|---------|------------------|
| SEO / Search | `search`, `target`, `trending` |
| Content / Writing | `fileText`, `pen`, `type`, `alignLeft` |
| Speed / Performance | `zap`, `rocket` |
| Success / Growth | `trending`, `arrowUp`, `trophy`, `star` |
| Verification / Quality | `check`, `sparkles` |
| Publishing / Web | `globe`, `link`, `share`, `send` |
| AI / Technology | `cpu`, `brain`, `sparkles` |
| Analytics | `barChart`, `lineChart` |

---

## Step 7: Full Code Structure

### Main Composition File

```tsx
import { Composition } from "remotion";
import {
    COLORS,
    TYPOGRAPHY,
    calculateTimeline,
    Section,
    FlyingText,
    Tag,
    FloatingIcon,
    IconBadge,
    GradientOrb,
} from "./OutrankMotion";

// 1. Define sections with durations
const SECTIONS: SectionDefinition[] = [
    { id: "intro", duration: 3.5 },
    { id: "problem", duration: 3.5 },
    { id: "solution", duration: 2.5 },
    { id: "feature1", duration: 2.5 },
    { id: "feature2", duration: 2.5 },
    { id: "benefits", duration: 3.5 },
    { id: "cta", duration: 3.5 },
];

// 2. Calculate timeline
const timeline = calculateTimeline({
    fps: 30,
    sections: SECTIONS,
    overlap: 0.5,
    enterBuffer: 0.2,
    exitBuffer: 0.6,
});

// 3. Get section timing helpers
const getSection = (id: string) => timeline.find(s => s.id === id)!;

// 4. Main composition
export const ProductVideo: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
            <IntroSection section={getSection("intro")} />
            <ProblemSection section={getSection("problem")} />
            <SolutionSection section={getSection("solution")} />
            <FeatureSection section={getSection("feature1")} ... />
            <FeatureSection section={getSection("feature2")} ... />
            <BenefitsSection section={getSection("benefits")} />
            <CTASection section={getSection("cta")} />
        </AbsoluteFill>
    );
};

// 5. Register composition
export const RemotionRoot: React.FC = () => {
    const totalFrames = timeline[timeline.length - 1].endFrame;

    return (
        <Composition
            id="ProductVideo"
            component={ProductVideo}
            durationInFrames={totalFrames}
            fps={30}
            width={1920}
            height={1080}
        />
    );
};
```

---

## Duration Guidelines

| Video Type | Duration | Sections | Notes |
|------------|----------|----------|-------|
| Quick promo | 15-20s | 4-5 | Social media, ads |
| Standard demo | 30-45s | 6-8 | Landing page, pitch |
| Full showcase | 45-60s | 9-12 | Product page, deep dive |

### Per-Section Duration

| Section Type | Duration | Notes |
|--------------|----------|-------|
| Intro | 3-4s | Don't rush brand intro |
| Problem | 3-4s | Keep brief, don't dwell |
| Solution | 2-3s | Quick transition |
| Feature | 2-3s | One concept per section |
| Benefits | 3-4s | Let cards breathe |
| CTA | 3-4s | Memorable close |

---

## Final Checklist

Before generating video code:

- [ ] Product information extracted from prompt
- [ ] Video structure selected (standard/feature-heavy/quick)
- [ ] Section durations defined
- [ ] Timeline calculated with overlap
- [ ] Animations selected per section type
- [ ] Content written (headlines, subtitles, tags)
- [ ] Icons selected to match content meaning
- [ ] Exit frames use `contentExitStart`
- [ ] CTA elements have extended exit frames or `hold`

---

## Example: Full Prompt Analysis

**Prompt**: "Create a video for Outrank.so - an AI-powered SEO platform that helps founders and marketers create content that ranks. Features include keyword research, SERP analysis, AI content writing, and one-click publishing to WordPress and Webflow."

**Analysis**:
- Product: Outrank.so
- Category: AI-powered SEO platform
- Audience: Founders, marketers
- Value: Create content that ranks
- Features: Keyword research, SERP analysis, AI writing, publishing
- Pain points: Manual keyword research, content that doesn't rank, publishing complexity
- Benefits: Faster content, higher rankings, SEO best practices, instant publishing
- Integrations: WordPress, Webflow
- CTA: outrank.so

**Structure**: Standard SaaS Demo (7 sections, ~30s)

**Sections**:
1. Intro: "Outrank.so" + "Write SEO content that actually ranks"
2. Problem: Pain points with muted icons
3. Solution: "Meet Outrank" + relief
4. Feature 1: Keyword Research
5. Feature 2: AI Content Writing
6. Benefits: 4 benefit cards
7. CTA: "outrank.so" with gradient, celebratory icons
