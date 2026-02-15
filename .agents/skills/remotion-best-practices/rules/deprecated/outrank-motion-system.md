---
name: outrank-motion-system
description: Design system and timeline rules for motion graphics videos
metadata:
  tags: design-system, typography, animation, timing
---

# Outrank Motion System

This document defines the rules for creating motion graphics videos using the Outrank design system. **Always reference these rules before generating video code.**

## Typography Scale

All text MUST use one of these predefined variants. **Never use arbitrary font sizes.**

| Variant     | Size  | Weight | Use Case                           |
|-------------|-------|--------|-----------------------------------|
| `display`   | 96px  | 800    | Hero headlines, brand name         |
| `h1`        | 72px  | 700    | Section headlines, main titles     |
| `h2`        | 56px  | 700    | Feature titles, sub-headlines      |
| `h3`        | 42px  | 600    | Card titles, smaller headlines     |
| `bodyLarge` | 32px  | 500    | Taglines, descriptions             |
| `body`      | 24px  | 400    | Standard text, subtitles           |
| `label`     | 20px  | 600    | Tags, categories, small labels     |
| `small`     | 16px  | 500    | Fine print, metadata               |

### Usage Example

```tsx
<FlyingText variant="h1" color={COLORS.black}>
    Main Headline Here
</FlyingText>

<FlyingText variant="bodyLarge" color={COLORS.gray}>
    Supporting description text
</FlyingText>
```

## Color Palette

Only use colors from the design system:

```typescript
COLORS.primary      // #570df8 - Brand purple (CTAs, accents)
COLORS.primaryLight // #7c3aed - Lighter purple
COLORS.accent       // #a855f7 - Accent purple
COLORS.black        // #0f0f0f - Primary text
COLORS.gray         // #666666 - Secondary text
COLORS.lightGray    // #a0a0a0 - Muted text
COLORS.white        // #ffffff - Background
```

## Timeline System

**NEVER manually calculate frame numbers.** Always use the timeline system to prevent animation overlaps.

### Defining Sections

```typescript
const SECTIONS: SectionDefinition[] = [
    { id: "intro", duration: 3.5 },      // Duration in SECONDS
    { id: "problem", duration: 4 },
    { id: "solution", duration: 3 },
    // ... more sections
];
```

### Creating Timeline

```typescript
const timeline = calculateTimeline({
    fps: 30,
    sections: SECTIONS,
    sectionBuffer: 0.4,   // Gap between sections (seconds)
    enterTime: 0.2,       // Buffer at section start
    exitTime: 0.6,        // Time for exit animations
});
```

### Using Section Timing

Each section provides:
- `startFrame` - When section begins
- `endFrame` - When section ends
- `contentExitStart` - When elements should START exiting

```tsx
const MySection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const s = section.startFrame;
    const e = section.contentExitStart;  // Use this for exitFrame!

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            <FlyingText startFrame={s + 10} exitFrame={e}>
                Content Here
            </FlyingText>
        </Section>
    );
};
```

## Element Timing Rules

### Entry Delays (from section start)

| Element Type | Delay (frames) |
|--------------|----------------|
| Tag/Label    | +5             |
| Main Title   | +12 to +15     |
| Subtitle     | +22 to +28     |
| Supporting   | +30 to +35     |
| Emojis       | Stagger +15, +22, +30 |
| Cards        | Stagger +25, +35, +45 |

### Exit Timing

- Always use `contentExitStart` (e) as the base exit frame
- Emojis and decorative elements: `exitFrame={e - 5}`
- Text elements: `exitFrame={e}`
- This ensures all elements exit BEFORE the next section enters

## Component Usage

### FlyingText

```tsx
<FlyingText
    startFrame={s + 12}
    exitFrame={e}
    variant="h1"           // Typography variant (required concept)
    color={COLORS.black}   // From color palette
    y={0}                  // Vertical position from center
    fromDirection="bottom" // Entry direction: left, right, top, bottom
    gradient={false}       // Set true for gradient text
>
    Text Content
</FlyingText>
```

### FlyingEmoji

**IMPORTANT:** Emojis render BEHIND text by default to avoid overlap.

```tsx
<FlyingEmoji
    emoji="🚀"
    startFrame={s + 15}
    exitFrame={e - 5}      // Exit slightly earlier than text
    x={-450}               // MINIMUM 350px from center horizontally
    y={-80}                // Keep away from text vertical positions
    size="large"           // Use preset: "small" | "medium" | "large" | "hero"
    rotation={-15}         // Initial rotation degrees
    behind={true}          // Default: renders behind text (z-index)
/>
```

**Emoji Size Presets:**
| Preset | Size |
|--------|------|
| `small` | 36px |
| `medium` | 48px |
| `large` | 64px |
| `hero` | 80px |

**Positioning Rules:**
- Minimum X distance from center: **±350px** (ideally ±400-500px)
- Keep Y positions away from text: avoid -50 to +150 range
- Place in corners and edges of frame

### BenefitCard

```tsx
<BenefitCard
    emoji="⚡"
    text="10x Faster Content"
    startFrame={s + 25}
    exitFrame={e - 5}
    x={-200}               // Horizontal position
    y={-60}                // Vertical position
/>
```

### Tag (for section labels)

```tsx
<Tag startFrame={s + 5} exitFrame={e} y={-140}>
    Feature 01
</Tag>
```

### AnimatedLine (underlines)

```tsx
<AnimatedLine
    startFrame={s + 20}
    exitFrame={e - 5}
    y={70}                 // Position below text
    width={160}            // Line width in pixels
    color={COLORS.primary} // Optional, defaults to primary
/>
```

### MorphingWord (cycling text)

```tsx
<MorphingWord
    words={["Founders", "Marketers", "Agencies"]}
    frameDuration={50}     // Frames per word
    startFrame={s + 12}
    endFrame={e - 10}      // Stop morphing before section exit
    y={20}
    variant="h1"
    color={COLORS.primary}
/>
```

## Decorative Shape Components

**Use these instead of (or alongside) emojis for variety.**

### GradientBlob (soft background glow)

Place at start of section for ambient background color.

```tsx
<GradientBlob
    startFrame={s}           // Start immediately with section
    exitFrame={e}
    x={-400}                 // Far from center
    y={-150}
    size={300}               // Large, soft blur
    color={COLORS.primary}
/>
```

### FloatingCircle (geometric accent)

```tsx
<FloatingCircle
    startFrame={s + 8}
    exitFrame={e - 5}
    x={-500}                 // Corners/edges
    y={-180}
    size={40}
    filled={false}           // false = ring/outline, true = solid
    color={COLORS.primary}
/>
```

### FloatingDot (small accent)

```tsx
<FloatingDot
    startFrame={s + 15}
    exitFrame={e - 5}
    x={480}
    y={-120}
    size={12}                // Small: 8-16px
    color={COLORS.primary}
/>
```

### PlusSign (decorative symbol)

```tsx
<PlusSign
    startFrame={s + 20}
    exitFrame={e - 5}
    x={-380}
    y={-80}
    size={28}
    rotation={45}            // Optional rotation
    color={COLORS.primary}
/>
```

## Professional Decorative Elements (PREFERRED)

**Use these instead of emojis for professional, meaningful visuals.**

### FloatingIcon (Lucide icons)

Professional icons that convey meaning. Available icons:
- **SEO**: `search`, `target`, `trending`, `barChart`, `lineChart`
- **Content**: `fileText`, `pen`, `sparkles`, `type`, `alignLeft`
- **Publishing**: `globe`, `zap`, `link`, `share`, `send`
- **Growth**: `rocket`, `arrowUp`, `trophy`, `star`, `check`
- **Tech**: `cpu`, `brain`, `workflow`, `settings`, `database`

```tsx
<FloatingIcon
    icon="rocket"           // Icon name from Lucide
    startFrame={s + 15}
    exitFrame={e - 5}
    x={-520}                // SAFE ZONE: ±480px minimum
    y={-230}                // SAFE ZONE: outside -200 to +200
    size={56}               // 48-64px recommended
    color={COLORS.primary}  // Optional, defaults to primary
    filled={true}           // Adds circular background
    pulse={true}            // Subtle pulsing animation
    spin={false}            // Slow rotation (for settings/loading icons)
/>
```

### IconBadge (Icon with label - for cards)

```tsx
<IconBadge
    icon="zap"
    label="10x Faster"
    startFrame={s + 20}
    exitFrame={e - 5}
    x={-200}
    y={60}
/>
```

### GradientOrb (Soft background glow)

```tsx
<GradientOrb
    startFrame={s}
    exitFrame={e}
    x={-450}
    y={-180}
    size={400}
    color={COLORS.primary}
    secondaryColor={COLORS.accent}
/>
```

### AnimatedRing (Expanding circle outline)

```tsx
<AnimatedRing
    startFrame={s + 8}
    exitFrame={e - 5}
    x={-550}
    y={-250}
    size={100}
    color={COLORS.primary}
/>
```

### ConnectorLine (Animated line between points)

```tsx
<ConnectorLine
    startFrame={s + 10}
    exitFrame={e - 5}
    x1={-200}
    y1={0}
    x2={200}
    y2={0}
    dashed={true}
/>
```

## Icon Selection by Section Type

| Section Type | Recommended Icons |
|-------------|-------------------|
| **Intro/Hero** | `rocket`, `trending`, `target`, `barChart` |
| **Problem** | `search`, `fileText`, `settings` (gray color) |
| **Solution** | `sparkles`, `check`, `zap` |
| **Features** | Match feature: `search` for search, `pen` for content |
| **CTA** | `rocket`, `trophy`, `star`, `arrowUp` |

## Layering Order

Elements render in this order (back to front):

1. `GradientOrb` - z-index: 0 (furthest back, blurred)
2. `AnimatedRing`, `FloatingIcon` - z-index: 1
3. **Text content** (`FlyingText`, `Tag`) - z-index: 10
4. `IconBadge`, `BenefitCard` - z-index: 10

## Vertical Positioning Guide

Standard Y positions (relative to center):

| Position | Y Value | Use Case |
|----------|---------|----------|
| Top      | -180 to -140 | Tags, labels |
| Above    | -80 to -50   | Secondary headlines |
| Center   | -10 to 20    | Main content |
| Below    | 60 to 80     | Subtitles, descriptions |
| Bottom   | 120 to 160   | CTAs, cards |

## Section Template

Use this template for new sections:

```tsx
const NewSection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const { startFrame, contentExitStart } = section;
    const s = startFrame;
    const e = contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            {/* Tag at top */}
            <Tag startFrame={s + 5} exitFrame={e} y={-140}>
                Section Label
            </Tag>

            {/* Main headline */}
            <FlyingText
                startFrame={s + 12}
                exitFrame={e}
                variant="h1"
                color={COLORS.black}
                y={0}
            >
                Main Headline
            </FlyingText>

            {/* Description */}
            <FlyingText
                startFrame={s + 22}
                exitFrame={e}
                variant="bodyLarge"
                color={COLORS.gray}
                y={70}
            >
                Supporting text here
            </FlyingText>

            {/* Decorative emojis */}
            <FlyingEmoji emoji="🎯" startFrame={s + 15} exitFrame={e - 5} x={-300} y={0} size={48} />
            <FlyingEmoji emoji="✨" startFrame={s + 25} exitFrame={e - 5} x={320} y={20} size={44} />
        </Section>
    );
};
```

## Anti-Patterns (NEVER DO)

1. **Never use arbitrary font sizes** - Always use typography variants
2. **Never manually calculate frame numbers** - Use the timeline system
3. **Never have elements exit after section ends** - Use `contentExitStart`
4. **Never skip the Section wrapper** - It prevents rendering outside bounds
5. **Never use CSS transitions** - Only use Remotion's `spring()` and `interpolate()`
6. **Never overlap sections** - The timeline system handles spacing

## Checklist Before Generating

- [ ] All text uses `variant` prop from typography scale
- [ ] All colors from `COLORS` constant
- [ ] Timeline defined with section durations
- [ ] Each section uses `Section` wrapper
- [ ] Exit frames use `contentExitStart`, not `endFrame`
- [ ] Elements have staggered entry delays
- [ ] Emojis exit slightly earlier than text (`e - 5`)
