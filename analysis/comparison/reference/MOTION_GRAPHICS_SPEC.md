# MOTION GRAPHICS VIDEO SPECIFICATION
## After Effects-Style Animated Videos with Remotion

**THIS IS THE CORE REFERENCE FILE FOR VIDEO GENERATION.**

The goal is to create videos that feel like **professional motion graphics** - fluid, dynamic, and visually rich. NOT PowerPoint slides. NOT static text on backgrounds. Every frame must have MOVEMENT.

---

## 1. CORE PHILOSOPHY: EVERYTHING MOVES

### The Problem We're Solving
❌ **Current videos look like:** Slide decks, PowerPoint presentations, static text appearing
✅ **Videos should look like:** After Effects motion graphics, fluid word animations, seamless transitions

### The Golden Rule
**If an element is on screen, it MUST be animating.**
- Text must animate IN, hold with subtle effects (shimmer, wave), and animate OUT
- Backgrounds must have subtle continuous motion
- Transitions are MORPHS, not cuts
- Words flow, scale, blur, split, wave - they don't just "appear"

---

## 2. BRAND INTEGRATION

### Color Usage
Use `brandData.colors` throughout:
- **Primary Color:** Hero text, accents, glows, highlights
- **Secondary Color:** Complementary elements, gradients
- **Background:** Gradient from black → brand color (subtle) OR brand color → darker shade

### Brand Assets
- **Hero Screenshot:** Use in `BrowserFrame` for product reveal scenes
- **Logo:** Appears in intro/outro with scale + glow animation
- **URL:** Animated reveal in final CTA

---

## 3. BACKGROUND SYSTEM (TWO OPTIONS ONLY)

Every scene uses ONE of these two background types:

### Option A: Grid + Gradient Background
```tsx
<AbsoluteFill>
  {/* Gradient base */}
  <div style={{
    position: 'absolute',
    inset: 0,
    background: `linear-gradient(135deg, #000000 0%, ${brandColor}15 50%, #000000 100%)`
  }} />

  {/* Animated grid overlay */}
  <div style={{
    position: 'absolute',
    inset: 0,
    backgroundImage: `
      linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
    `,
    backgroundSize: '50px 50px',
    transform: `translate(${frame * 0.3}px, ${frame * 0.3}px)`,
    opacity: 0.5
  }} />
</AbsoluteFill>
```

### Option B: Pure Gradient Background
```tsx
<AbsoluteFill style={{
  background: `radial-gradient(ellipse at center, ${brandColor}30 0%, #000000 70%)`
}} />
```

### Background Text Decoration (RECOMMENDED)
Add subtle, large text in the background using ReactBits for depth:
```tsx
{/* Background decorative text - very subtle */}
<div style={{
  position: 'absolute',
  fontSize: 300,
  fontWeight: 900,
  opacity: 0.03,
  color: brandColor,
  transform: `rotate(-15deg) translate(-20%, 20%)`
}}>
  <WaveText text={brandName} frame={frame} />
</div>
```

---

## 4. CORNER ROTATING TEXT (SIGNATURE ELEMENT)

Every video should have a **rotating text circle** in the bottom-right corner:
```tsx
{/* Bottom-right rotating text badge */}
<div style={{
  position: 'absolute',
  bottom: -60,
  right: -60,
  width: 200,
  height: 200
}}>
  <RotatingText
    texts={[brandName, "Premium", "Quality", brandTagline.split(' ')[0]]}
    frame={frame}
    rotationInterval={2000}
    style={{
      fontSize: 14,
      fontWeight: 700,
      color: brandColor,
      opacity: 0.6
    }}
  />
</div>
```
This runs CONTINUOUSLY throughout the entire video, creating a subtle but professional touch.

---

## 5. WORD ANIMATION COMPONENTS (PRIMARY TOOLS)

These are your MAIN tools. Every text element should use one of these:

### BlurText - For Elegant Reveals
```tsx
<BlurText
  text="Your headline here"
  frame={frame}
  animateBy="words"
  direction="top"
  staggerDelay={6}
  animationDuration={25}
  blurAmount={12}
  style={{ fontSize: 80, fontWeight: 700 }}
/>
```
**Use for:** Brand reveals, headlines, elegant statements
**Timing:** ~30-50 frames per reveal

### SplitText - For Impactful Entries
```tsx
<SplitText
  text="BREAK THE LIMITS"
  frame={frame}
  splitType="chars"
  direction="up"
  staggerDelay={2}
  animationDuration={15}
  distance={60}
  style={{ fontSize: 100, fontWeight: 900 }}
/>
```
**Use for:** Bold statements, feature titles, CTAs
**Timing:** ~25-40 frames

### WaveText - For Continuous Motion
```tsx
<WaveText
  text="Flowing text here"
  frame={frame}
  amplitude={10}
  frequency={0.5}
  style={{ fontSize: 60, fontWeight: 600 }}
/>
```
**Use for:** Background decoration, ambient text, continuous scenes
**Timing:** Any duration (continuous)

### TypewriterText - For Descriptions
```tsx
<TypewriterText
  text="Type out your message character by character"
  frame={frame}
  typeSpeed={2}
  showCursor={true}
  style={{ fontSize: 40, fontFamily: 'monospace' }}
/>
```
**Use for:** Feature descriptions, quotes, explanations
**Timing:** text.length × typeSpeed frames

### ShinyText - For Highlights
```tsx
<ShinyText
  text="Premium Feature"
  frame={frame}
  shimmerWidth={150}
  shimmerSpeed={3}
  style={{ fontSize: 50, fontWeight: 700, color: brandColor }}
/>
```
**Use for:** Accented words, brand names, premium feel
**Timing:** Any duration (continuous shimmer)

### RotatingText - For Dynamic Lists
```tsx
<RotatingText
  texts={["Fast", "Easy", "Powerful", "Reliable"]}
  frame={frame}
  rotationInterval={1500}
  style={{ fontSize: 80, fontWeight: 800 }}
/>
```
**Use for:** Feature cycling, value props, corner decoration
**Timing:** Continuous rotation

---

## 6. COMPONENTS TO AVOID

Do NOT use these components:
- ❌ **DecryptedText** - Too gimmicky, doesn't fit motion graphics style
- ❌ **CountingText** - Rarely needed, breaks visual flow
- ❌ **GlitchText** - Too aggressive, feels like a different style

---

## 7. SCENE TRANSITION PHILOSOPHY

### NO HARD CUTS
Instead of instant scene changes, use these transition patterns:

#### Pattern 1: Scale Out → Scale In
```tsx
// Outgoing scene: scale up and fade
const exitProgress = interpolate(frame, [sceneEnd - 15, sceneEnd], [1, 1.3]);
const exitOpacity = interpolate(frame, [sceneEnd - 15, sceneEnd], [1, 0]);

// Incoming scene: scale from small
const enterProgress = interpolate(frame, [0, 20], [0.8, 1]);
const enterOpacity = interpolate(frame, [0, 20], [0, 1]);
```

#### Pattern 2: Blur Transition
```tsx
// Outgoing: blur increases
const exitBlur = interpolate(frame, [sceneEnd - 20, sceneEnd], [0, 20]);

// Incoming: blur decreases
const enterBlur = interpolate(frame, [0, 20], [20, 0]);
```

#### Pattern 3: Slide + Fade
```tsx
// Text slides up while fading out, new text slides up while fading in
const exitY = interpolate(frame, [sceneEnd - 20, sceneEnd], [0, -50]);
const enterY = interpolate(frame, [0, 20], [50, 0]);
```

---

## 8. CONTINUOUS ANIMATION REQUIREMENTS

### Every Scene Must Have:

1. **Background Motion** (grid drift - subtle and professional)
```tsx
// Grid drift - moves slowly across the screen
transform: `translate(${frame * 0.2}px, ${frame * 0.2}px)`
```

2. **At Least One ReactBits Component**
Never use plain `<div>` with static text. Always wrap in BlurText, SplitText, etc.

3. **Corner RotatingText** (global element)
Runs throughout entire video duration.

### DO NOT USE:
- ❌ **Breathing scale** (zoom in/out pulsing) - looks cheap and amateurish
- ❌ **Gradient pulse** (expanding/contracting gradients) - distracting
- ❌ **Floating/bobbing** elements - unprofessional

---

## 9. SCENE STRUCTURE TEMPLATES

### Template A: Hero Text Scene (Hook/CTA)
```tsx
const HeroScene: React.FC<{frame: number}> = ({ frame }) => {
  return (
    <AbsoluteFill>
      {/* Gradient background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(ellipse at center, ${BRAND.primary}20 0%, #000 70%)`
      }} />

      {/* Background decorative text */}
      <div style={{
        position: 'absolute',
        fontSize: 400,
        fontWeight: 900,
        opacity: 0.02,
        transform: 'rotate(-10deg) translateY(-20%)'
      }}>
        <WaveText text={BRAND.name} frame={frame} />
      </div>

      {/* Main headline - uses ReactBits for animation */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%'
      }}>
        <BlurText
          text="Your Powerful Headline"
          frame={frame}
          animateBy="words"
          style={{ fontSize: 90, fontWeight: 800, color: '#fff' }}
        />
        <ShinyText
          text="with a shiny accent"
          frame={frame - 30}
          style={{ fontSize: 50, color: BRAND.primary, marginTop: 20 }}
        />
      </div>

      {/* Corner rotating text */}
      <CornerRotatingBadge frame={frame} />
    </AbsoluteFill>
  );
};
```

### Template B: Product Reveal Scene
```tsx
const ProductRevealScene: React.FC<{frame: number}> = ({ frame }) => {
  const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 }});

  return (
    <AbsoluteFill>
      {/* Grid background */}
      <GridBackground frame={frame} brandColor={BRAND.primary} />

      {/* Intro text that exits */}
      {frame < 40 && (
        <BlurText
          text={`Introducing ${BRAND.name}`}
          frame={frame}
          style={{ fontSize: 60, position: 'absolute', top: 100 }}
        />
      )}

      {/* Browser frame scales in */}
      <div style={{
        transform: `scale(${browserScale})`,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%'
      }}>
        <BrowserFrame title={BRAND.url}>
          <Img src={staticFile(BRAND.heroScreenshot)} />
        </BrowserFrame>
      </div>

      <CornerRotatingBadge frame={frame} />
    </AbsoluteFill>
  );
};
```

### Template C: Feature Scene
```tsx
const FeatureScene: React.FC<{frame: number, feature: string, description: string}> = ({ frame, feature, description }) => {
  return (
    <AbsoluteFill>
      <GradientBackground brandColor={BRAND.primary} />

      {/* Feature title with split animation */}
      <div style={{ position: 'absolute', top: '30%', width: '100%', textAlign: 'center' }}>
        <SplitText
          text={feature}
          frame={frame}
          splitType="chars"
          direction="up"
          style={{ fontSize: 80, fontWeight: 800, color: '#fff' }}
        />
      </div>

      {/* Description with typewriter */}
      <div style={{ position: 'absolute', top: '55%', width: '100%', textAlign: 'center', padding: '0 100px' }}>
        <TypewriterText
          text={description}
          frame={frame - 25}
          typeSpeed={2}
          style={{ fontSize: 36, color: 'rgba(255,255,255,0.8)' }}
        />
      </div>

      <CornerRotatingBadge frame={frame} />
    </AbsoluteFill>
  );
};
```

---

## 10. GLOBAL COMPONENTS (ALWAYS PRESENT)

### CornerRotatingBadge
```tsx
const CornerRotatingBadge: React.FC<{frame: number}> = ({ frame }) => (
  <div style={{
    position: 'absolute',
    bottom: -80,
    right: -80,
    width: 200,
    height: 200,
    opacity: 0.4
  }}>
    <RotatingText
      texts={[BRAND.name, "★", "PREMIUM", "★"]}
      frame={frame}
      rotationInterval={1800}
      style={{ fontSize: 12, fontWeight: 800, letterSpacing: 4 }}
    />
  </div>
);
```

### GridBackground
```tsx
const GridBackground: React.FC<{frame: number, brandColor: string}> = ({ frame, brandColor }) => (
  <AbsoluteFill>
    <div style={{
      position: 'absolute',
      inset: 0,
      background: `linear-gradient(180deg, #000 0%, ${brandColor}10 100%)`
    }} />
    <div style={{
      position: 'absolute',
      inset: 0,
      backgroundImage: `
        linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
      `,
      backgroundSize: '60px 60px',
      transform: `translate(${frame * 0.2}px, ${frame * 0.2}px)`
    }} />
  </AbsoluteFill>
);
```

### GradientBackground
```tsx
const GradientBackground: React.FC<{brandColor: string}> = ({ brandColor }) => (
  <AbsoluteFill style={{
    background: `radial-gradient(ellipse 150% 100% at 50% 0%, ${brandColor}25 0%, #000 70%)`
  }} />
);
```

---

## 11. TYPOGRAPHY

### Font
**Outfit** (or Inter fallback) - Modern, clean, works great with animations

### Sizes
| Element | Size | Weight |
|---------|------|--------|
| Hero Headlines | 90-120px | 800-900 |
| Section Headlines | 60-80px | 700-800 |
| Body/Descriptions | 36-48px | 400-500 |
| Captions/Labels | 24-32px | 500-600 |
| Corner Badge | 12-14px | 700-800 |

### Safe Zones
- Horizontal padding: 120px minimum
- Vertical padding: 80px minimum

---

## 12. TIMING GUIDELINES

### Scene Durations (30fps)
| Scene Type | Duration | Notes |
|------------|----------|-------|
| Hook/Problem | 45-70 frames | Quick, impactful |
| Brand Reveal | 60-90 frames | Give it presence |
| Feature | 50-75 frames | Time for text animations |
| Product Demo | 90-120 frames | Show the UI |
| CTA | 60-90 frames | Clear, memorable |

### Animation Timing
- BlurText reveal: 25-40 frames
- SplitText entry: 20-35 frames
- TypewriterText: 2 frames per character
- Transitions: 15-25 frames overlap

---

## 13. QUALITY CHECKLIST

Before considering a video complete, verify:

- [ ] Every text element uses a ReactBits component (no plain text)
- [ ] Background has continuous motion (grid drift OR gradient pulse)
- [ ] Corner RotatingText badge is present throughout
- [ ] Brand colors are used consistently
- [ ] Hero screenshot appears in BrowserFrame
- [ ] No hard cuts - all transitions have animation
- [ ] NO breathing scale or pulsing zoom effects
- [ ] Text has proper safe zone padding
- [ ] Scenes vary in length (rhythm)
- [ ] Video feels like motion graphics, NOT slides
- [ ] **Every scene scores 3+ on Visual Intent (see Section 14)**
- [ ] **No plain text on plain background - ever**

---

## 14. VISUAL INTENT FRAMEWORK (CRITICAL)

### The Professional Standard
**In professional motion graphics, there are NO "text-only" scenes.**

Every frame has intentional visual design. The question isn't "does this scene need visuals?" - it's "what level of visual richness does this scene need?"

### Visual Density Levels

| Level | % of Video | Description | Use For |
|-------|------------|-------------|---------|
| **High Visual** | 35% | Device mockups, UI screens, icon grids, product shots | Features, product reveals, benefits |
| **Medium Visual** | 40% | Animated shapes, abstract visuals, data elements that RELATE to message | Transitions, audience scenes, explanations |
| **Kinetic Text** | 25% | Text IS the visual - sophisticated animation, depth, multiple layers | Hooks, CTAs, emphasis moments |

**0% plain text on plain background** - This is the slideshow zone. Never acceptable.

### Visual Intent Score (Every Scene Must Score 3+)

| Element | Points |
|---------|--------|
| Animated background (grid drift, gradient) | 1 |
| Supporting visual that RELATES to message | 1 |
| Text with ReactBits animation | 1 |
| Depth layer (blurred shapes, large faded text) | 1 |
| Accent elements (particles, corner badge, glow) | 1 |

**Score Guide:**
- **5 points**: Hero scenes, product reveals, key moments
- **4 points**: Feature scenes, benefits, social proof
- **3 points**: Transitions, supporting scenes
- **2 or below**: ❌ SLIDESHOW - needs more visual work - UNACCEPTABLE

### The 4-Layer Scene Structure

```
┌─────────────────────────────────────────────────┐
│  Layer 4: ACCENTS                               │
│  (corner badge, particles, subtle glow)         │
├─────────────────────────────────────────────────┤
│  Layer 3: PRIMARY CONTENT                       │
│  (animated text with ReactBits)                 │
├─────────────────────────────────────────────────┤
│  Layer 2: SUPPORTING VISUAL                     │
│  (mockup, icons, shapes that RELATE to message) │
├─────────────────────────────────────────────────┤
│  Layer 1: BACKGROUND + DEPTH                    │
│  (gradient + grid + large faded elements)       │
└─────────────────────────────────────────────────┘
```

**Critical Rule:** Layer 2 must RELATE to the message, not be generic decoration.

### Message → Visual Mapping (Required)

| Message Type | Required Visual Context |
|--------------|------------------------|
| Feature ("AI-Powered") | Dashboard/UI showing AI in action |
| Audience ("For Coaches") | Growth chart, progress arrow, coaching metaphor |
| Benefit ("Save 10 hrs") | Clock, time visual, before/after comparison |
| Product ("Link-in-Bio") | Phone mockup with the product UI |
| Social Proof ("10K users") | Avatar grid, counter animation, ratings |
| Action ("Start Free") | Button mockup, pathway visual, arrow |
| Problem ("Struggling with X") | Error state, frustrated UI, chaos visual |
| Solution ("Finally, Y") | Clean UI, checkmarks, resolved state |

### Scene Archetypes

#### HIGH VISUAL Scenes (35%)

**Feature Showcase:**
- Layout: Left visual (60%) + Right text (40%)
- Visual: Browser/dashboard mockup showing the feature
- Score: 5/5

**Product Reveal:**
- Layout: Center device mockup + floating text
- Visual: Phone/browser with actual product UI
- Score: 5/5

**Benefit Grid:**
- Layout: Icon grid (2x3 or 3x3) + center/bottom text
- Visual: Icons representing each benefit
- Score: 5/5

#### MEDIUM VISUAL Scenes (40%)

**Audience Scene:**
- Layout: Abstract visual + text
- Visual: Visual metaphor (coaches → growth chart, creators → tools)
- Score: 4/5

**Concept Illustration:**
- Layout: Animated shapes + text
- Visual: Abstract shapes (speed → flowing lines, growth → expanding circles)
- Score: 4/5

#### KINETIC TEXT Scenes (25%)

**Hook/Impact:**
- Layout: Full-width text as visual centerpiece
- Required elements (NOT plain):
  - Text container with gradient border
  - Multiple text layers at different opacities
  - Animated underline or highlight
  - Background glow pulsing with text
- Score: 3-4/5

**CTA Scene:**
- Layout: Text with button mockup
- Required elements:
  - Fake button/CTA element
  - Arrow or directional element
- Score: 3-4/5

### Inline Visual Examples

**Phone Mockup (create inline):**
```tsx
<div style={{
  width: 280, height: 560, borderRadius: 40,
  background: '#1a1a1a', border: '4px solid #333',
  padding: 12, boxShadow: `0 20px 60px ${BRAND.primary}40`
}}>
  {/* Notch */}
  <div style={{ width: 60, height: 6, background: '#333', borderRadius: 3, margin: '0 auto 12px' }} />
  {/* App content inside */}
  <div style={{ background: '#0d0d0d', borderRadius: 28, height: 'calc(100% - 18px)', padding: 16 }}>
    {/* Fake app UI here */}
  </div>
</div>
```

**Browser Window (create inline):**
```tsx
<div style={{
  width: 800, height: 500, borderRadius: 12,
  background: '#1a1a1a', border: '1px solid #333',
  overflow: 'hidden'
}}>
  {/* Title bar with dots */}
  <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8 }}>
    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41' }} />
  </div>
  {/* Dashboard content */}
  <div style={{ padding: 20 }}>
    {/* Fake dashboard UI here */}
  </div>
</div>
```

**Icon Grid (create inline):**
```tsx
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
  {['📊', '💰', '🚀', '⚡', '🎯', '✨'].map((icon, i) => (
    <div key={i} style={{
      width: 80, height: 80, borderRadius: 16,
      background: `${BRAND.primary}15`, border: `1px solid ${BRAND.primary}30`,
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36
    }}>{icon}</div>
  ))}
</div>
```

**Kinetic Text Frame (for text-focused scenes):**
```tsx
<div style={{
  padding: '32px 64px', borderRadius: 20,
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.1)',
  boxShadow: `0 0 60px ${BRAND.primary}20`
}}>
  <SplitText text="Your headline" frame={frame} ... />
</div>
```

### Visual Intent Audit Checklist

For EVERY scene, verify:
- [ ] Does the visual RELATE to the message? (not generic decoration)
- [ ] Is there visual context that helps viewer understand the concept?
- [ ] Score ≥ 3 on Visual Intent?

**If a scene fails:**
1. Identify what's missing from the 4 layers
2. Add appropriate visual based on message type
3. Never leave plain text on gradient
