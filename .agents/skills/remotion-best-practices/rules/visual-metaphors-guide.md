# Visual Metaphors Guide

## Why Visual Metaphors?

Abstract concepts need concrete representation. Instead of saying "Our product is fast," show speed through visuals.

## Concept → Visual Mapping

### Speed & Performance

| Metaphor | Description | Components |
|----------|-------------|------------|
| Racing Lines | Horizontal streaks flying past | SVGPathAnimator, KineticText:cascade |
| Blur Streak | Motion blur trailing effect | Transform3D, ClipPathReveal:wipe |
| Countdown | Numbers ticking down rapidly | KineticText:typewriter |
| Lightning | Quick flash and strike | ColorAnimator:pulse, fast reveals |

**Usage:**
```tsx
// For "instant" or "fast" claims
<SVGPathAnimator path={PATHS.arrowRight} mode="draw" drawDuration={10} />
<KineticText text="Instant results" mode="cascade" characterDelay={1} />
```

### Growth & Scale

| Metaphor | Description | Components |
|----------|-------------|------------|
| Ascending Graph | Line drawing upward | SVGPathAnimator:draw |
| Expansion Rings | Circles expanding outward | ClipPathReveal:circle |
| Stacking Blocks | Elements building up | KineticText:cascade (bottom-up) |
| Growing Tree | Branches extending | SVGPathAnimator custom paths |

**Usage:**
```tsx
// For "growth" or "scale" claims
<ClipPathReveal type="circle" circleOrigin={{x: 50, y: 50}} />
```

### Problems & Pain Points

| Metaphor | Description | Components |
|----------|-------------|------------|
| Scattered Chaos | Elements in disarray | KineticText:scatter |
| Tangled Lines | Overlapping, messy paths | SVGPathAnimator |
| Weight Pressing | Elements pushed down | Transform3D (negative Y transform) |
| Noise/Static | Visual interference | KineticText:glitch |

**Usage:**
```tsx
// For showing the "problem" state
<KineticText text="Overwhelmed?" mode="scatter" startFrame={0} />
// Later, the same text assembles
<KineticText text="Organized." mode="scatter" reverseOnEnter startFrame={60} />
```

### Solutions & Clarity

| Metaphor | Description | Components |
|----------|-------------|------------|
| Fog Lifting | Blur clearing to sharp | ClipPathReveal + blur transition |
| Path Illuminating | Light revealing the way | SVGPathAnimator:trace |
| Pieces Assembling | Scattered→organized | KineticText:scatter (reverse) |
| Knot Untying | Complex→simple | SVG path morphing |

**Usage:**
```tsx
// Revelation moment
<ClipPathReveal type="circle" startFrame={0}>
  <ClearSolution />
</ClipPathReveal>
```

### Connection & Integration

| Metaphor | Description | Components |
|----------|-------------|------------|
| Lines Linking | Paths connecting points | SVGPathAnimator:draw |
| Puzzle Pieces | Fitting together | Transform3D, ClipPathReveal:polygon |
| Bridge Forming | Spanning a gap | SVGPathAnimator + SplitScreen |
| Network Nodes | Connected dots lighting | SVG circles with connecting lines |

**Usage:**
```tsx
// For "integrations" or "connections"
<SVGPathAnimator
  path={PATHS.connectionCurve(100, 50, 300, 150)}
  mode="draw"
  strokeColor="#3b82f6"
/>
```

### Success & Achievement

| Metaphor | Description | Components |
|----------|-------------|------------|
| Checkmark Drawing | Check completing | DrawingCheckmark |
| Trophy Reveal | Prize appearing | ClipPathReveal:circle + KineticText:bounce |
| Confetti Burst | Celebration particles | KineticText:scatter (many small elements) |
| Stars/Sparkles | Twinkling accents | Transform3D:float + ColorAnimator:pulse |

**Usage:**
```tsx
// Success state
<DrawingCheckmark size={60} color="#22c55e" startFrame={0} />
```

### Technology & AI

| Metaphor | Description | Components |
|----------|-------------|------------|
| Circuit Trace | Electronic pattern | SVGPathAnimator:trace |
| Data Stream | Flowing particles | KineticText:wave + rapid sequence |
| Neural Network | Connected, pulsing nodes | SVG + ColorAnimator:pulse |
| Code Typing | Text appearing like code | KineticText:typewriter |

**Usage:**
```tsx
// AI/automation feel
<KineticText
  text="Processing..."
  mode="typewriter"
  characterDelay={3}
  fontFamily="monospace"
/>
```

### Time & Efficiency

| Metaphor | Description | Components |
|----------|-------------|------------|
| Clock Speedup | Hands spinning fast | Transform3D:rotate |
| Hourglass | Sand flowing | SVGPathAnimator |
| Calendar Pages | Flipping rapidly | CardFlip rapid sequence |
| Shrinking Timeline | Bar compressing | ClipPathReveal:wipe (reverse) |

## Applying Metaphors

### Step 1: Identify the Concept
What abstract idea are you communicating?
- "Save time" → Time efficiency
- "Grow revenue" → Growth
- "Simplify workflow" → Clarity/Order

### Step 2: Choose a Metaphor
Pick from the options above, or create your own. Consider:
- Brand personality (playful vs professional)
- Target audience expectations
- Video tone and energy

### Step 3: Implement with Components
```tsx
// Concept: "Simplify complex workflows"
// Metaphor: Tangled → Untangled

// Problem state
<Moment type="conflict" startFrame={0}>
  <KineticText text="Complex" mode="glitch" />
</Moment>

// Solution state
<Moment type="revelation" startFrame={90}>
  <KineticText text="Simple" mode="reveal" />
  <DrawingCheckmark startFrame={110} />
</Moment>
```

### Step 4: Reinforce Through Motion
The animation style should match the metaphor:
- **Speed** → Fast animations, quick transitions
- **Growth** → Expanding motions, upward movement
- **Clarity** → Revealing animations, sharpening focus
- **Success** → Celebratory, energetic movements

## Color Associations

Reinforce metaphors with color:

| Concept | Color Direction |
|---------|----------------|
| Problems/Pain | Dark, muted, desaturated |
| Speed/Energy | Vibrant, saturated |
| Growth/Success | Warm (gold, green) |
| Trust/Reliability | Cool (blue) |
| Innovation/Tech | Cool with accents (purple, cyan) |
| Clarity/Simplicity | Light, clean, high contrast |

## Metaphor Combinations

Layer metaphors for richer storytelling:

```tsx
// Growth + Success
<ClipPathReveal type="circle"> {/* Expansion */}
  <GradientText colors={["#22c55e", "#16a34a"]}> {/* Success color */}
    <KineticText text="10x Growth" mode="cascade" /> {/* Building up */}
  </GradientText>
</ClipPathReveal>
<DrawingCheckmark /> {/* Achievement */}
```

## Avoid

- **Mixed metaphors** - Don't show "speed" with slow animations
- **Overused clichés** - Find fresh representations
- **Literal interpretations** - Abstract is often more powerful
- **Inconsistent styling** - Maintain visual language throughout
