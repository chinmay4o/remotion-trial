# SCENE TRANSITIONS: Connected Flow Principles

This guide teaches how to create **connected, flowing transitions** between scenes. The goal is motion graphics that feel like ONE continuous video, not separate slides.

---

## THE CORE PRINCIPLE

**Scene transitions are not about how scenes END - they're about how scenes CONNECT.**

When scene A changes to scene B, the viewer should feel visual continuity. The transition itself becomes part of the storytelling.

---

## I. Visual Momentum

Motion has direction and energy. When something moves in scene A, that energy should carry into scene B.

### Directional Continuity
If scene A has motion going LEFT, scene B should acknowledge that direction:
- Continue the leftward motion
- Or receive from the right (opposing entry)
- Or transform the direction meaningfully

```
Scene A: Text exits LEFT →
Scene B: New content enters from RIGHT ←
Result: Visual "handoff" - momentum carries across
```

### Energy Matching
Match the energy level across transitions:
- Fast scene → Fast entry (maintain energy)
- Slow scene → Gradual transition (maintain calm)
- Energy CHANGE should be intentional (building tension, releasing tension)

---

## II. Transition Techniques

### A. Position-Based Transitions

**Slide Handoff**
Scene A content slides out, scene B content slides in from opposite direction.
```tsx
// Scene A exit (last 15-20 frames)
const exitX = interpolate(frame, [exitStart, duration], [0, -200]);
const exitOpacity = interpolate(frame, [exitStart, duration], [1, 0]);

// Scene B entry (first 15-20 frames)
const entryX = interpolate(frame, [0, 20], [200, 0]);
const entryOpacity = interpolate(frame, [0, 15], [0, 1]);
```

**Push Transition**
Scene B "pushes" scene A out of frame - both visible during transition.
```tsx
// Both scenes move together
const offset = interpolate(frame, [transitionStart, transitionEnd], [0, -1920]);
// Scene A at position: offset
// Scene B at position: offset + 1920
```

### B. Scale-Based Transitions

**Zoom Through**
Scene A zooms in (camera moving forward), scene B emerges from the zoom.
```tsx
// Scene A: Scale up and fade
const scaleA = interpolate(frame, [exitStart, duration], [1, 1.5]);
const opacityA = interpolate(frame, [exitStart, duration], [1, 0]);

// Scene B: Start scaled up, settle to normal
const scaleB = interpolate(frame, [0, 25], [1.3, 1]);
const opacityB = interpolate(frame, [0, 20], [0, 1]);
```

**Scale Match**
Scene A scales down, scene B scales up - they "pass" each other.
```tsx
// Scene A shrinks away
const scaleA = interpolate(frame, [exitStart, duration], [1, 0.7]);

// Scene B grows in
const scaleB = interpolate(frame, [0, 25], [0.7, 1]);
```

### C. Shared Element Transitions

**Persistent Element**
One element stays on screen while everything else changes.
- Logo stays centered, content changes around it
- A shape morphs from scene A context to scene B context
- Background continues while foreground swaps

**Morph Transition**
An element in scene A transforms into an element in scene B.
```tsx
// Shape in Scene A (position A, size A)
// Same shape in Scene B (position B, size B)
// During transition: interpolate position and size
```

### D. Camera Movement Transitions

**Continuous Pan**
Camera appears to pan from scene A content to scene B content.
```tsx
// Both scenes exist in a wider "world"
// Camera position moves from A to B
const cameraX = interpolate(frame, [panStart, panEnd], [0, 1920]);

// Scene A visible when cameraX near 0
// Scene B visible when cameraX near 1920
```

**Dolly/Zoom**
Camera moves forward/backward, content changes during the move.

---

## III. When to Use What

### Connected Transitions (USE THESE)
- Between scenes with related content
- When building a narrative
- When you want smooth, professional feel
- When scenes are part of the same "thought"

### Hard Cuts (USE SPARINGLY)
- For dramatic impact (unexpected change)
- When changing topic completely
- For emphasis (bang! new scene)
- When mimicking video editing style intentionally

**Rule: Hard cuts should be a CHOICE, not a default.**

---

## IV. Implementation Pattern

### Scene-Aware Components
Each scene should know:
1. Its duration
2. When to start exit animation (last ~20 frames)
3. Its entry animation (first ~20 frames)

```tsx
const SceneComponent: React.FC<{
  durationInFrames: number;
  isFirst?: boolean;
  isLast?: boolean;
}> = ({ durationInFrames, isFirst, isLast }) => {
  const frame = useCurrentFrame();

  // Entry phase (first 20 frames, unless first scene)
  const entryProgress = isFirst ? 1 : Math.min(1, frame / 20);

  // Exit phase (last 20 frames, unless last scene)
  const framesUntilEnd = durationInFrames - frame;
  const exitProgress = isLast ? 0 : Math.max(0, 1 - (framesUntilEnd / 20));

  // Use entryProgress and exitProgress for animations
  const x = interpolate(entryProgress, [0, 1], [100, 0]) +
            interpolate(exitProgress, [0, 1], [0, -100]);

  return (
    <div style={{ transform: `translateX(${x}px)` }}>
      {/* Content */}
    </div>
  );
};
```

### Overlapping Sequences
For smooth transitions, scenes can overlap:
```tsx
// Scene A: frames 0-90
// Scene B: frames 75-165 (starts 15 frames before A ends)
// Overlap: frames 75-90 (both visible, crossfading)

<Sequence from={0} durationInFrames={90}>
  <SceneA exitFrame={75} />
</Sequence>
<Sequence from={75} durationInFrames={90}>
  <SceneB />
</Sequence>
```

---

## V. Continuous Background

For smoother feel, background elements can be OUTSIDE scene sequences:

```tsx
// Continuous background (never resets)
<ContinuousBackground /> {/* Uses absolute frame */}

// Scene content (changes per scene)
<Sequence from={0} durationInFrames={90}>
  <SceneAContent />
</Sequence>
<Sequence from={90} durationInFrames={90}>
  <SceneBContent />
</Sequence>
```

This prevents the "reset" feeling where background animations restart each scene.

---

## VI. Principles Checklist

Before finalizing a video:
- [ ] Do scenes feel connected or like separate slides?
- [ ] Is there visual momentum carrying across transitions?
- [ ] Are hard cuts intentional choices, not defaults?
- [ ] Do entry/exit animations complement each other?
- [ ] Is the transition style consistent throughout?
- [ ] Does the transition serve the storytelling?

---

## VII. What NOT to Do

- Don't animate every text element in AND out (boring, slow)
- Don't use the same transition for every scene (repetitive)
- Don't ignore the flow between scenes
- Don't let scenes feel isolated from each other
- Don't reset all animations at scene boundaries (creates "slide" feel)
