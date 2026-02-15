---
name: animation-vocabulary
description: Complete animation library for SaaS demo videos - enter/exit animations with selection rules
metadata:
  tags: animations, motion, springs, transitions
---

# Animation Vocabulary

This document defines ALL available animations for motion graphics videos. **Reference these animations when generating video code.**

## Enter Animations

| Animation | Motion | Use When |
|-----------|--------|----------|
| `scaleIn` | Scale 0→1 with bounce | Headlines, primary content, icons, "wow" moments |
| `scaleInSubtle` | Scale 0.9→1 gently | Secondary content, cards, supporting elements |
| `slideUp` | Y: +80→0, fade in | Body text, descriptions, lists |
| `slideDown` | Y: -60→0, fade in | Tags, labels, section markers from top |
| `slideLeft` | X: +100→0, fade in | List items (alternate with slideRight) |
| `slideRight` | X: -100→0, fade in | List items (alternate with slideLeft) |
| `fadeIn` | Opacity 0→1 only | Background elements, subtle content |
| `fadeBlur` | Opacity + blur dissolve | Decorative shapes, gradient orbs |
| `popBounce` | Scale with overshoot | Success icons, checkmarks, positive moments |
| `expand` | Scale 0.5→1 + spread | Reveals, "aha" moments, solutions |
| `typeReveal` | Width reveal left→right | Text meant to be read letter-by-letter |

## Exit Animations

| Animation | Motion | Use When |
|-----------|--------|----------|
| `fadeUp` | Y: 0→-50, opacity out | Standard exit for most elements |
| `fadeDown` | Y: 0→+50, opacity out | Dismissed/rejected content |
| `shrink` | Scale 1→0 | Icons, small elements, "done" state |
| `collapse` | Fast scale + opacity | Problem statements being dismissed |
| `blur` | Blur increase + opacity | Soft transitions, decorative elements |
| `slideOutLeft` | X: 0→-200 | Making room for incoming content |
| `slideOutRight` | X: 0→+200 | Making room for incoming content |
| `hold` | No animation (stays) | Final CTA, URL that should remain |

## Spring Configurations

```typescript
// Use these exact configs for consistency
const SPRING_CONFIGS = {
    // Enter animations
    bouncy: { damping: 10, stiffness: 100 },     // scaleIn, popBounce
    smooth: { damping: 20, stiffness: 80 },      // scaleInSubtle, expand
    snappy: { damping: 15, stiffness: 120 },     // slideUp/Down/Left/Right
    slow: { damping: 25, stiffness: 50 },        // fadeIn, fadeBlur
    veryBouncy: { damping: 8, stiffness: 120 },  // popBounce (extra bounce)

    // Exit animations
    exit: { damping: 20, stiffness: 150 },       // Standard exits
    quickExit: { damping: 25, stiffness: 180 },  // collapse, shrink
};
```

## Animation Selection Rules

### By Content Type

| Content Type | Enter Animation | Exit Animation |
|--------------|-----------------|----------------|
| Headline (positive) | `scaleIn` | `fadeUp` |
| Headline (negative) | `slideUp` | `collapse` |
| Body text | `slideUp` | `fadeUp` |
| Tag / Label | `slideDown` | `fadeUp` |
| Icon (positive) | `popBounce` | `shrink` |
| Icon (negative) | `fadeIn` | `blur` |
| Decorative shape | `fadeBlur` | `blur` |
| Card | `scaleInSubtle` | `shrink` |
| List item (odd) | `slideLeft` | `fadeUp` |
| List item (even) | `slideRight` | `fadeUp` |
| CTA (final) | `scaleIn` + pulse | `hold` |

### By Section Emotion

| Section | Emotion | Preferred Animations |
|---------|---------|---------------------|
| Intro | Confident | `scaleIn`, `popBounce` |
| Problem | Frustrated | `slideUp`, `fadeIn` (muted), `collapse` exit |
| Solution | Relief | `expand`, `popBounce` |
| Features | Impressive | `scaleIn`, `slideUp` |
| Benefits | Trust | `scaleInSubtle`, `slideUp` |
| CTA | Exciting | `scaleIn` + pulse, `popBounce` |

## Animation Code Patterns

### Enter Animation Implementation

```tsx
// scaleIn - For headlines and primary content
const scaleIn = (frame: number, startFrame: number, fps: number) => {
    const progress = spring({
        frame: frame - startFrame,
        fps,
        config: { damping: 10, stiffness: 100 },
    });
    return {
        scale: progress,
        opacity: progress,
        translateY: (1 - progress) * 30,
    };
};

// slideUp - For body text
const slideUp = (frame: number, startFrame: number, fps: number) => {
    const progress = spring({
        frame: frame - startFrame,
        fps,
        config: { damping: 15, stiffness: 120 },
    });
    return {
        scale: 1,
        opacity: progress,
        translateY: (1 - progress) * 80,
    };
};

// slideDown - For tags and labels
const slideDown = (frame: number, startFrame: number, fps: number) => {
    const progress = spring({
        frame: frame - startFrame,
        fps,
        config: { damping: 15, stiffness: 120 },
    });
    return {
        scale: 1,
        opacity: progress,
        translateY: (1 - progress) * -60,
    };
};

// popBounce - For icons and positive moments
const popBounce = (frame: number, startFrame: number, fps: number) => {
    const progress = spring({
        frame: frame - startFrame,
        fps,
        config: { damping: 8, stiffness: 120 },
    });
    return {
        scale: progress,
        opacity: Math.min(progress * 1.5, 1),
        rotation: (1 - progress) * -15,
    };
};

// expand - For reveals and solutions
const expand = (frame: number, startFrame: number, fps: number) => {
    const progress = spring({
        frame: frame - startFrame,
        fps,
        config: { damping: 20, stiffness: 80 },
    });
    return {
        scale: 0.5 + progress * 0.5,
        opacity: progress,
        translateY: (1 - progress) * 20,
    };
};
```

### Exit Animation Implementation

```tsx
// fadeUp - Standard exit
const fadeUp = (frame: number, exitFrame: number, fps: number) => {
    const progress = spring({
        frame: frame - exitFrame,
        fps,
        config: { damping: 20, stiffness: 150 },
    });
    return {
        scale: 1 - progress * 0.1,
        opacity: 1 - progress,
        translateY: -progress * 50,
    };
};

// shrink - For icons and small elements
const shrink = (frame: number, exitFrame: number, fps: number) => {
    const progress = spring({
        frame: frame - exitFrame,
        fps,
        config: { damping: 25, stiffness: 180 },
    });
    return {
        scale: 1 - progress,
        opacity: 1 - progress,
        translateY: 0,
    };
};

// collapse - For problem statements
const collapse = (frame: number, exitFrame: number, fps: number) => {
    const progress = spring({
        frame: frame - exitFrame,
        fps,
        config: { damping: 25, stiffness: 180 },
    });
    return {
        scale: 1 - progress * 0.3,
        opacity: 1 - progress,
        translateY: progress * 30,
    };
};
```

## Stagger Timing

When multiple elements animate in sequence:

```typescript
const STAGGER = {
    fast: 6,      // Icons, small elements
    normal: 10,   // Standard text elements
    slow: 15,     // Cards, large elements
};

// Example: 4 benefit cards entering
// Card 1: startFrame + 0
// Card 2: startFrame + 10
// Card 3: startFrame + 20
// Card 4: startFrame + 30
```

## Usage in Components

```tsx
<FlyingText
    startFrame={s + 12}
    exitFrame={e}
    enterAnimation="scaleIn"    // Animation type
    exitAnimation="fadeUp"      // Exit type
    variant="h1"
    color={COLORS.black}
>
    Main Headline
</FlyingText>

<FloatingIcon
    icon="rocket"
    startFrame={s + 15}
    exitFrame={e - 5}
    enterAnimation="popBounce"
    exitAnimation="shrink"
    x={-520}
    y={-230}
/>
```

## Anti-Patterns

1. **Never use same animation for everything** - Vary animations by content type
2. **Never skip exit animations** - Always animate out before next section
3. **Never use harsh/jerky movements** - Always use spring physics
4. **Never animate too many things at once** - Stagger entries by 8-15 frames
5. **Never use CSS transitions** - Only Remotion's `spring()` and `interpolate()`

## Checklist

- [ ] Each element has appropriate enter animation for its type
- [ ] Each element has appropriate exit animation
- [ ] Headlines use `scaleIn` (positive) or `slideUp` (negative)
- [ ] Tags use `slideDown`
- [ ] Icons use `popBounce` (positive) or `fadeIn` (negative)
- [ ] Cards use `scaleInSubtle`
- [ ] Final CTA uses `hold` exit (stays on screen)
- [ ] Elements are staggered, not all starting at same frame
