# Animation Inspiration Guide

## Philosophy

This is NOT a prescription of "use X animation for Y content." Instead, it's inspiration for different emotional intents. Choose animations that serve the story, not the content type.

## Kinetic Typography

Character-by-character control creates premium feel.

### Wave Effect
Characters ripple like a wave. Good for:
- Flowing, organic feeling
- Continuous motion backgrounds
- Relaxed, confident energy

```tsx
<KineticText text="Your message" mode="wave" startFrame={0} />
```

### Cascade Effect
Characters fall/rise in sequence. Good for:
- Lists of features
- Building momentum
- Dramatic reveals

```tsx
<KineticText text="Transform your workflow" mode="cascade" startFrame={0} />
```

### Scatter Effect
Characters explode from/converge to a point. Good for:
- Impact moments
- "Before chaos" → "After order" transitions
- Attention-grabbing headlines

```tsx
<KineticText text="IMPACT" mode="scatter" startFrame={0} />
```

### Typewriter Effect
Characters appear with cursor. Good for:
- Technical/code feel
- AI/automation contexts
- Building anticipation

```tsx
<KineticText text="Generating..." mode="typewriter" startFrame={0} />
```

### Glitch Effect
Random offset/flicker. Good for:
- Tech/cyberpunk aesthetics
- Showing "problems" or "errors"
- Edgy brand personalities

```tsx
<KineticText text="ERROR" mode="glitch" startFrame={0} />
```

## Reveal Transitions

Content clips in through animated masks.

### Wipe Reveal
Slides in from direction. Good for:
- Clean, professional transitions
- Section changes
- Before/after comparisons

### Circle Reveal
Expands from a point. Good for:
- Drawing attention to center
- "Spotlight" moments
- Product reveals

### Diagonal Reveal
Angled wipe. Good for:
- Dynamic energy
- Modern aesthetic
- Breaking monotony

### Blinds Reveal
Horizontal/vertical slats. Good for:
- Retro feel
- Multiple simultaneous reveals
- Unique visual interest

## SVG Path Animations

Self-drawing lines for premium graphics.

### Line Drawing
Path draws itself. Perfect for:
- Underlines appearing under text
- Arrows pointing to features
- Connection lines between elements
- Checkmarks completing

### Trace Animation
Dot follows path. Good for:
- Guiding attention
- Process flows
- Journey visualization

### Path Morphing
Shape transforms to another. Good for:
- Logo reveals
- Concept transformations
- Visual metaphors

## 3D Transforms

Depth and dimension through CSS 3D.

### Tilt Effects
Subtle 3D rotation. Good for:
- Cards and panels
- Hover-like states
- Depth without complexity

### Card Flip
Front/back reveal. Perfect for:
- Before/after
- Feature comparisons
- Surprise reveals

### Floating Animation
Gentle hovering motion. Good for:
- Product mockups
- Feature cards
- Dreamy/premium feel

### Perspective Push
Elements recede or approach. Good for:
- Layered compositions
- Focus transitions
- Dramatic entrances

## Color Animations

Dynamic color creates energy and mood.

### Gradient Animation
Moving color stops. Good for:
- Backgrounds
- Energy and vibrancy
- Modern SaaS aesthetic

### Color Morphing
Smooth transitions between colors. Good for:
- State changes
- Mood shifts in narrative
- Brand color showcases

### Shimmer Effect
Metallic/glossy sweep. Good for:
- Premium feel
- Drawing attention
- Highlighting CTAs

### Pulse Glow
Breathing intensity. Good for:
- Active states
- Drawing attention
- Urgency without harshness

## Composition Patterns

### Staggered Cascade
Elements appear in quick succession with overlap.
Creates rhythm and flow.

### Simultaneous Burst
Multiple elements appear at once.
Creates impact and energy.

### Leader/Follower
Main element leads, supporting elements follow.
Creates clear hierarchy.

### Reverse Exit
Last in, first out.
Creates satisfying closure.

## Mixing Techniques

The magic is in combination:

```tsx
// Kinetic text with clip-path reveal
<ClipPathReveal type="circle" startFrame={0}>
  <KineticText text="Revealed" mode="cascade" startFrame={5} />
</ClipPathReveal>

// 3D card with gradient background
<Transform3D mode="tilt" startFrame={0}>
  <ColorAnimator mode="gradient" colors={["#667eea", "#764ba2"]}>
    <FeatureCard />
  </ColorAnimator>
</Transform3D>

// SVG underline with text
<div>
  <KineticText text="Important" mode="bounce" startFrame={0} />
  <DrawingUnderline startFrame={15} color="#3b82f6" />
</div>
```

## Emotional Intent → Animation Ideas

| Feeling | Consider These Animations |
|---------|---------------------------|
| **Power/Impact** | Scatter text, screen shake, bold scale |
| **Speed/Efficiency** | Quick cascade, racing lines, fast wipes |
| **Trust/Reliability** | Smooth fades, gentle tilts, clean reveals |
| **Innovation/Tech** | Glitch text, circuit traces, data streams |
| **Growth/Success** | Ascending motion, expansion rings, checkmarks |
| **Simplicity/Clarity** | Fog clearing, pieces assembling, clean grid |
| **Urgency** | Pulse glow, countdown, rapid sequence |
| **Celebration** | Confetti burst, color explosion, bounce |

## Remember

- **Variety is key** - Don't use the same animation twice in a row
- **Serve the story** - Animation should enhance meaning, not distract
- **Less is more** - One well-executed animation beats three mediocre ones
- **Timing matters** - The same animation at different speeds feels different
- **Exit as important as enter** - How elements leave affects pacing
