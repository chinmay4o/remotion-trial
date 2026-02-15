# SaaS Promo Video Generation Workflow

## Overview

When generating a SaaS promo video from a user prompt, Claude MUST follow this workflow to ensure professional, narrative-driven output.

## Step 1: Scrape the Website

When the user provides a website URL in their prompt:

```bash
bun run scripts/scrapeWebsite.ts <url>
```

This will:
1. **Take screenshots** of the hero section and full page (saved to `public/screenshots/`)
2. **Extract brand data**:
   - Brand name, headline, tagline
   - Brand colors (primary, secondary, accent)
   - Features list with descriptions
   - Benefits/value propositions
   - Social proof/testimonials
3. **Generate a storyline prompt** (saved as `<domain>-storyline.md`)

## Step 2: Analyze the Scraped Data

Review the generated JSON and storyline to understand:
- What problem does the SaaS solve?
- Who is the target audience?
- What are the key differentiators?
- What emotions should the video evoke?

## Step 3: Build the Narrative Structure

Every SaaS promo video MUST follow this narrative arc:

### 1. HOOK (3-4 seconds)
- **Purpose**: Grab attention with a relatable pain point
- **Content**: A statement that resonates with the target audience's struggle
- **Emotion**: Curiosity, recognition ("that's me!")
- **Example**: "Your expertise deserves more than just likes and comments."

### 2. PROBLEM (3-4 seconds)
- **Purpose**: Amplify the pain to create urgency
- **Content**: 2-3 specific problems the audience faces
- **Emotion**: Frustration, urgency
- **Example**: "10 different tools to manage", "Revenue slipping through the cracks"
- **Animations**: Use `slideLeft`/`slideRight` alternating, exit with `collapse`

### 3. SOLUTION REVEAL (3-4 seconds)
- **Purpose**: Introduce the product as the answer
- **Content**: Brand name + hero screenshot + tagline
- **Emotion**: Relief, hope, excitement
- **Visual**: Show the scraped hero screenshot as platform reveal
- **Example**: "MEET SUPERLINKS" + screenshot + "Turn Knowledge Into Income"

### 4. FEATURES (2-3 seconds each, 3 features)
- **Purpose**: Show key capabilities
- **Content**: Feature name + one-line benefit
- **Structure**: Tag (CREATE/LAUNCH/MONETIZE) + Headline + Description
- **Icons**: Use relevant Lucide icons (filled style for emphasis)

### 5. BENEFITS (3-4 seconds)
- **Purpose**: Social proof and transformation
- **Content**: 4 benefit cards with emojis
- **Animation**: Staggered `scaleInSubtle` entry
- **Data source**: Use actual benefits scraped from website

### 6. CTA (4-5 seconds)
- **Purpose**: Clear call to action
- **Content**: Main headline + URL + celebratory icons
- **Animation**: `hold` exit (stays on screen)
- **Data source**: Use actual tagline/headline from website

## Step 4: Use Brand Assets

### Screenshots
- Hero screenshot should be used in the SOLUTION REVEAL section
- Use `Img` component with `staticFile("screenshots/<domain>-hero.png")`
- Add shadow and border-radius for professional look

### Colors
- Use scraped colors in the design system
- Primary for CTAs and emphasis
- Accent for secondary elements
- Success (green) for monetization/growth sections

### Typography
- Use actual headlines from the website
- Keep descriptions concise (one line max)

## Step 5: Animation Rules

### Enter Animations by Content Type
| Content | Animation | Emotion |
|---------|-----------|---------|
| Hook headline | `scaleIn` | Attention |
| Problem statements | `slideLeft`/`slideRight` | Frustration |
| Solution headline | `expand` | Relief |
| Feature titles | `scaleIn` | Excitement |
| Benefits cards | `scaleInSubtle` (staggered) | Trust |
| CTA | `scaleIn` + pulse | Urgency |

### Exit Animations
| Content | Animation | Why |
|---------|-----------|-----|
| Problem text | `collapse` | Dismissing the old way |
| Most content | `fadeUp` | Clean transition |
| CTA | `hold` | Stay visible at end |
| Icons (negative) | `blur` | Fade away |
| Icons (positive) | `shrink` | Quick exit |

### Overlapping Transitions
- Sections overlap by 0.5 seconds
- Previous section exits while next section enters
- Never have blank screen between sections

## File Structure

```
src/
├── [ProductName]Launch/
│   ├── index.tsx          # Main video component
│   └── designSystem.ts    # Brand colors
public/
└── screenshots/
    ├── [domain]-hero.png       # Hero screenshot
    ├── [domain]-full.png       # Full page screenshot
    ├── [domain]-data.json      # Scraped data
    └── [domain]-storyline.md   # Generated storyline
```

## Example Usage

User prompt:
> "Create a promo video for superlinks.ai - an AI platform for creators"

Claude should:
1. Run `bun run scripts/scrapeWebsite.ts https://superlinks.ai`
2. Read the generated storyline and data
3. Create `src/SuperlinksLaunch/` with proper narrative
4. Use the hero screenshot in solution reveal
5. Use actual features/benefits from scraped data
6. Register in `Root.tsx`

## Checklist Before Generating

- [ ] Website scraped with screenshots
- [ ] Brand colors extracted
- [ ] Headline and tagline identified
- [ ] 3 key features selected
- [ ] 4 benefits for cards
- [ ] Narrative follows HOOK → PROBLEM → SOLUTION → FEATURES → BENEFITS → CTA
- [ ] Hero screenshot integrated in solution section
- [ ] Overlapping transitions configured (0.5s overlap)
- [ ] CTA uses `hold` animation (stays on screen)
