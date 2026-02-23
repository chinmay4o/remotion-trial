# SCENE FLOW PRINCIPLES: Making Videos Feel Like Motion Graphics

This document teaches the fundamental principles of scene flow - how to make a video feel like fluid motion graphics rather than a slideshow.

---

## THE DIFFERENCE

**Slideshow:** Scene appears → holds → disappears → next scene appears
**Motion Graphics:** Scene flows into next scene → visual continuity → unified experience

The difference is NOT about adding more animations. It's about how scenes RELATE to each other.

---

## PRINCIPLE 1: The Video is One Continuous Piece

Think of the entire video as ONE continuous camera shot through a designed space, not as separate "slides" being swapped.

### Mental Model
```
SLIDES:        [Slide 1] | [Slide 2] | [Slide 3]
               (separate)  (separate)  (separate)

MOTION:        [===== ONE CONTINUOUS FLOW =====]
               Scene 1 → Scene 2 → Scene 3
               (connected) (connected) (connected)
```

### How This Changes Your Approach
- Don't design scenes in isolation
- Consider what comes BEFORE and AFTER each scene
- Think about the "journey" through the video

---

## PRINCIPLE 2: Visual Threads

A "visual thread" is something that persists or transforms across scenes, creating continuity.

### Types of Visual Threads

**1. Persistent Elements**
Something that stays constant while other things change:
- A logo that remains in the corner
- A color accent that appears in every scene
- A shape that's present throughout

**2. Transforming Elements**
Something that changes form but maintains identity:
- A circle that becomes a button
- Text that rearranges into a new message
- A line that redraws to form new shapes

**3. Motion Threads**
Motion that carries across scene boundaries:
- A rightward pan that continues into next scene
- An upward movement that flows through multiple scenes
- A zoom that spans several transitions

---

## PRINCIPLE 3: Scene Boundaries Are Soft

In motion graphics, the exact moment one scene "ends" and another "begins" is often blurred.

### Hard Boundary (Slideshow Feel)
```
Frame 89: Scene A fully visible
Frame 90: Scene A gone, Scene B appears
```

### Soft Boundary (Motion Graphics Feel)
```
Frame 75-90: Scene A begins exit
Frame 80-95: Scene B begins entry
Frame 80-90: OVERLAP - both visible, transitioning
```

### Implementation
```tsx
// Instead of sequential
<Sequence from={0} durationInFrames={90}><SceneA /></Sequence>
<Sequence from={90} durationInFrames={90}><SceneB /></Sequence>

// Use overlapping
<Sequence from={0} durationInFrames={95}><SceneA /></Sequence>
<Sequence from={80} durationInFrames={95}><SceneB /></Sequence>
// Overlap window: frames 80-95
```

---

## PRINCIPLE 4: Content vs Container

Separate what CHANGES from what PERSISTS.

### The Container (Persists)
- Background gradients
- Ambient motion (particles, drift)
- Frame/canvas animations
- Brand elements

### The Content (Changes)
- Text
- Featured elements (mockups, screenshots)
- Scene-specific graphics

### Why This Matters
If the CONTAINER persists while CONTENT changes, transitions feel natural.
If EVERYTHING resets at scene boundaries, it feels like slides.

```tsx
// Container outside sequences (continuous)
<AbsoluteFill>
  <ContinuousBackground />
  <AmbientParticles />

  {/* Content inside sequences (changes per scene) */}
  <Sequence from={0} durationInFrames={90}>
    <SceneAContent />
  </Sequence>
  <Sequence from={90} durationInFrames={90}>
    <SceneBContent />
  </Sequence>
</AbsoluteFill>
```

---

## PRINCIPLE 5: Match the Energy

Each scene has an "energy level" - fast/slow, intense/calm, dramatic/subtle.

### Energy Transitions

**Matched Energy:** Scene A is fast → Scene B is fast
- Transition should be quick, punchy
- Momentum carries through

**Building Energy:** Scene A is slow → Scene B is fast
- Transition should accelerate
- Creates excitement, tension build

**Releasing Energy:** Scene A is fast → Scene B is slow
- Transition should decelerate
- Creates resolution, calm

**Jarring Change:** Scene A is slow → Scene B is fast (instantly)
- Hard cut works here
- Creates surprise, dramatic shift

---

## PRINCIPLE 6: Directional Consistency

Motion has direction. Honor that direction across scenes.

### Consistent Direction
Scene A has rightward motion → Scene B continues rightward
Creates: Flow, momentum, journey

### Opposing Direction
Scene A exits right → Scene B enters from left
Creates: Handoff, exchange, dialogue

### Contradicting Direction (Avoid)
Scene A exits right → Scene B enters from right
Creates: Confusion, broken flow

---

## PRINCIPLE 7: Less Animation, Better Flow

Common mistake: Animate everything to make it "dynamic"
Better approach: Animate purposefully to create flow

### What NOT to Animate
- Every word appearing with effects
- Constant pulsing/breathing on everything
- Decorative animations that don't serve flow

### What TO Animate
- Elements that create scene transitions
- Motion that carries visual threads
- Movements that guide attention

**Rule: If an animation doesn't serve the flow, remove it.**

---

## PRACTICAL APPLICATION

### Designing a 3-Scene Sequence

**Scene 1: Hook**
- Content enters from bottom (establishes upward direction)
- Holds for reading time
- Content exits upward (continues direction)

**Scene 2: Feature**
- Content enters from bottom (matches direction from Scene 1)
- Feature element scales up (adds energy)
- Holds for demonstration
- Content exits scaling down (energy release)

**Scene 3: CTA**
- Content enters scaling up (matches exit of Scene 2)
- Button pulses (draws attention)
- Holds until end

The three scenes share:
- Directional consistency (upward flow, scale-based transitions)
- Energy arc (build → peak → resolve)
- Visual thread (scale motion)

---

## DECISION FRAMEWORK

When designing a scene transition, ask:

1. **What visual thread can connect these scenes?**
   - Shared element? Motion direction? Color? Shape?

2. **What's the energy relationship?**
   - Building, releasing, or maintaining?

3. **What should persist vs change?**
   - Background continuous? Content swapping?

4. **Is a hard cut better here?**
   - Topic change? Dramatic shift? Sometimes yes.

---

## ANTI-PATTERNS TO AVOID

### The Slideshow
Every scene: Fade in → Hold → Fade out
Problem: No flow, no visual threads, no momentum

### The Overload
Every element: Bounces, pulses, floats, glows
Problem: No focus, no hierarchy, exhausting to watch

### The Reset
Every scene: Background restarts, particles reset, animations restart from 0
Problem: Breaks continuity, screams "new slide"

### The Disconnect
Scene A has nothing visually related to Scene B
Problem: Feels like separate videos spliced together

---

## SUMMARY

1. Think of the video as ONE continuous piece
2. Create visual threads that connect scenes
3. Use soft boundaries (overlapping transitions)
4. Separate persistent containers from changing content
5. Match or intentionally shift energy levels
6. Maintain directional consistency
7. Animate for flow, not for "dynamics"

**The goal: A viewer should not be able to pinpoint exactly where one scene ends and another begins.**
