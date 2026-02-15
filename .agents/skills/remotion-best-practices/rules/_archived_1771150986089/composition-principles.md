# Composition Principles for Video

## Break Free from Center

The default tendency is to center everything. This creates monotonous, predictable videos. Use compositional principles to create visual interest.

## The Rule of Thirds

Divide the frame into a 3x3 grid. Place key elements at intersections.

```
┌─────────┬─────────┬─────────┐
│         │         │         │
│    ●────┼─────────┼────●    │  ← Top intersections
│         │         │         │
├─────────┼─────────┼─────────┤
│         │         │         │
│         │         │         │
│         │         │         │
├─────────┼─────────┼─────────┤
│         │         │         │
│    ●────┼─────────┼────●    │  ← Bottom intersections
│         │         │         │
└─────────┴─────────┴─────────┘
```

Use `RuleOfThirdsLayout` with quadrant 1-4.

## Golden Ratio

Position key elements at ~61.8% from the edge. Creates natural, pleasing balance.

```
┌────────────────────────────────┐
│                                │
│     ┃                          │
│     ┃ ← Golden ratio line      │
│     ┃   (38.2% from left)      │
│                                │
└────────────────────────────────┘
```

Use `GoldenLeftLayout` or `GoldenRightLayout`.

## Split Screen Compositions

Break the monotony of single-focus frames.

### 50/50 Split
Equal weight, good for comparisons or dual focus.

### 70/30 Split
Primary content gets more space, secondary supports.

### Vertical Split
Top/bottom division, good for before/after or headlines + details.

```tsx
<SplitScreen direction="horizontal" ratio="70-30">
  <MainContent />
  <SupportingVisual />
</SplitScreen>
```

## Asymmetric Balance

Elements don't need to be symmetrically placed to feel balanced.

### Visual Weight Factors:
- **Size** - Larger = heavier
- **Color** - Bright/saturated = heavier
- **Contrast** - High contrast = heavier
- **Isolation** - Alone in space = heavier

A small, bright element can balance a large, muted one.

## Layering and Depth

### Z-Depth Composition
Stack elements with slight offsets for depth:

```tsx
<OverlappingLayers>
  <Layer zIndex={1} offsetX={-20} scale={0.95} blur={2}>
    <BackgroundElement />
  </Layer>
  <Layer zIndex={2} offsetX={0}>
    <MainContent />
  </Layer>
  <Layer zIndex={3} offsetX={20} scale={1.05}>
    <Accent />
  </Layer>
</OverlappingLayers>
```

### Parallax Effect
Layers move at different speeds, creating depth perception.

## White Space

White space is not empty space—it's breathing room.

### Functions of White Space:
- **Focus** - Draws attention to content
- **Elegance** - Premium feel
- **Readability** - Prevents overwhelm
- **Pacing** - Creates visual pauses

### Don't Fill Every Pixel
A headline with generous margins has more impact than one cramped with decorations.

## Grid Layouts

For multiple elements, use intentional grid structures.

### Feature Grids
```tsx
<GridLayout columns={3} gap={30} staggerDelay={8}>
  <Feature1 />
  <Feature2 />
  <Feature3 />
</GridLayout>
```

### Bento Grid
Mixed cell sizes for visual interest:
```
┌──────────────┬───────┐
│              │       │
│   2x2 cell   │  1x1  │
│              │       │
├───────┬──────┼───────┤
│  1x1  │ 1x1  │  1x1  │
└───────┴──────┴───────┘
```

## Movement and Flow

### Leading Lines
Use visual elements to guide the eye:
- Arrows pointing to CTAs
- Lines connecting related elements
- Diagonal compositions that flow

### Reading Patterns
Western audiences read left-to-right, top-to-bottom.
- Important info: top-left quadrant
- CTA: often bottom-right
- Flow: follows natural eye movement

### Animation Direction
- **Left to right** - Progress, forward motion
- **Right to left** - Flashback, going back
- **Bottom to top** - Growth, aspiration
- **Top to bottom** - Grounding, settling

## Frame-by-Frame Variety

Across a video, vary your compositions:

| Frame | Composition | Why |
|-------|-------------|-----|
| 1 | Centered impact | Grab attention |
| 2 | Golden left | Establish asymmetry |
| 3 | Split screen | Show contrast |
| 4 | Grid layout | Multiple features |
| 5 | Full bleed visual | Dramatic product shot |
| 6 | Centered CTA | Clear final action |

## Component Usage

```tsx
// Asymmetric positioning
<AsymmetricLayout position="golden-left" slideFrom="left">
  <Content />
</AsymmetricLayout>

// Dual element composition
<DualElementLayout
  primary={<MainMessage />}
  secondary={<SupportingVisual />}
  primaryPosition="rule-of-thirds-1"
  secondaryPosition="rule-of-thirds-4"
/>

// Layered depth
<ParallaxLayers
  background={<GradientBg />}
  midground={<Decorations />}
  foreground={<Text />}
/>
```

## Anti-Patterns

### DON'T:
- Center everything
- Use same layout for every frame
- Ignore margins and padding
- Cram too many elements
- Use symmetry exclusively

### DO:
- Mix centered with asymmetric
- Vary layouts throughout video
- Use generous white space
- Create clear hierarchy
- Balance through visual weight
