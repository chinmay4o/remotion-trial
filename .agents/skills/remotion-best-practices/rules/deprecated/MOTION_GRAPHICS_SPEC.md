# MOTION GRAPHICS VIDEO SPECIFICATION
## Professional After Effects-Style Videos with Remotion

**THIS IS THE CORE REFERENCE FILE FOR VIDEO GENERATION.**

---

## 1. VISUAL INTENT FRAMEWORK (CRITICAL - READ FIRST)

### The Professional Standard
**In professional motion graphics, there are NO "text-only" scenes.**
Every frame has intentional visual design. 0% plain text on plain background.

### Visual Density Levels (MUST FOLLOW)

| Level | % of Video | What to Include |
|-------|------------|-----------------|
| **HIGH VISUAL** | 35% | Device mockups (phone/browser), UI screens, icon grids |
| **MEDIUM VISUAL** | 40% | Animated shapes, visual metaphors, data elements |
| **KINETIC TEXT** | 25% | Framed text with depth, glow, borders (NOT plain) |

### Scene Type → Required Visual (MANDATORY)

| Scene Type | Visual Element (MUST INCLUDE) |
|------------|-------------------------------|
| Feature ("AI-Powered") | Browser/dashboard mockup showing the feature |
| Product | Phone mockup with app UI inside |
| Benefit | Icon grid (2x3 or 3x3) with relevant icons |
| Audience ("For Coaches") | Visual metaphor: growth chart, progress, tools |
| Social Proof | Avatar grid, counter animation, ratings |
| Hook/CTA | Framed text container with border + glow |
| Problem | Error state UI, chaos visual |
| Solution | Clean UI, checkmarks, resolved state |

### 4-Layer Scene Structure (EVERY SCENE)

```
Layer 4: ACCENTS (corner badge, particles, glow)
Layer 3: PRIMARY TEXT (ReactBits animated)
Layer 2: SUPPORTING VISUAL (mockup, icons, shapes - RELATES to message)
Layer 1: BACKGROUND + DEPTH (gradient + grid + faded elements)
```

**CRITICAL: Layer 2 must RELATE to the message, not be generic decoration.**

---

## 2. INLINE VISUAL PATTERNS (Copy these into scenes)

### Phone Mockup
```tsx
<div style={{ width: 280, height: 560, borderRadius: 40, background: '#1a1a1a', border: '4px solid #333', padding: 12, boxShadow: `0 20px 60px ${BRAND.primary}40` }}>
  <div style={{ width: 60, height: 6, background: '#333', borderRadius: 3, margin: '0 auto 12px' }} />
  <div style={{ background: '#0d0d0d', borderRadius: 28, height: 'calc(100% - 18px)', padding: 16 }}>
    {/* Fake app UI: profile circle, text bars, buttons */}
    <div style={{ width: 50, height: 50, borderRadius: '50%', background: BRAND.primary, margin: '20px auto' }} />
    <div style={{ width: '80%', height: 12, background: '#333', borderRadius: 4, margin: '16px auto' }} />
    <div style={{ width: '60%', height: 8, background: '#222', borderRadius: 4, margin: '8px auto' }} />
  </div>
</div>
```

### Browser Window
```tsx
<div style={{ width: 800, height: 500, borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden', boxShadow: `0 20px 60px ${BRAND.primary}30` }}>
  <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8 }}>
    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41' }} />
  </div>
  <div style={{ padding: 20, background: '#0d0d0d' }}>
    {/* Fake dashboard: sidebar + content area */}
    <div style={{ display: 'flex', gap: 16 }}>
      <div style={{ width: 200, background: '#1a1a1a', borderRadius: 8, padding: 16 }}>
        <div style={{ width: '80%', height: 12, background: BRAND.primary, borderRadius: 4, marginBottom: 12 }} />
        <div style={{ width: '60%', height: 8, background: '#333', borderRadius: 4, marginBottom: 8 }} />
      </div>
      <div style={{ flex: 1, background: '#1a1a1a', borderRadius: 8, padding: 16 }}>
        <div style={{ width: '100%', height: 150, background: `linear-gradient(135deg, ${BRAND.primary}40, #1a1a1a)`, borderRadius: 8 }} />
      </div>
    </div>
  </div>
</div>
```

### Icon Grid
```tsx
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
  {['⚡', '🚀', '💰', '🎯', '✨', '📊'].map((icon, i) => (
    <div key={i} style={{ width: 80, height: 80, borderRadius: 16, background: `${BRAND.primary}15`, border: `1px solid ${BRAND.primary}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>{icon}</div>
  ))}
</div>
```

### Kinetic Text Frame (for text-focused scenes - NOT plain)
```tsx
<div style={{ padding: '40px 80px', borderRadius: 24, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: `0 0 60px ${BRAND.primary}30` }}>
  <SplitText text="Your Text Here" frame={frame} splitType="chars" direction="up" style={{ fontSize: 72, fontWeight: 800, color: '#fff' }} />
</div>
```

---

## 3. EXAMPLE SCENES (Follow these patterns)

### HIGH VISUAL: Feature with Browser (35% of scenes)
```tsx
const Scene_Feature: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
  return (
    <AbsoluteFill>
      <GridBackground frame={frame} />
      <DepthLayer frame={frame} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
        {/* LEFT: Browser mockup 55% */}
        <div style={{ flex: '0 0 55%', transform: `scale(${scale})` }}>
          {/* Browser window code from above */}
        </div>
        {/* RIGHT: Text 40% */}
        <div style={{ flex: '0 0 40%' }}>
          <SplitText text="Feature Name" frame={frame} ... />
          <TypewriterText text="Description" frame={frame - 20} ... />
        </div>
      </div>
      <CornerBadge frame={frame} />
    </AbsoluteFill>
  );
};
```

### HIGH VISUAL: Product with Phone (35% of scenes)
```tsx
const Scene_Product: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = spring({ frame, fps: 30, config: { stiffness: 80, damping: 12 } });
  return (
    <AbsoluteFill>
      <GridBackground frame={frame} />
      <DepthLayer frame={frame} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <div style={{ transform: `scale(${scale})`, marginBottom: 40 }}>
          {/* Phone mockup code from above */}
        </div>
        <BlurText text="Product Name" frame={frame - 15} ... />
      </div>
      <CornerBadge frame={frame} />
    </AbsoluteFill>
  );
};
```

### HIGH VISUAL: Benefits with Icons (35% of scenes)
```tsx
const Scene_Benefits: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <GridBackground frame={frame} />
      <DepthLayer frame={frame} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        {/* Icon grid code from above with staggered spring animations */}
        <SplitText text="Everything You Need" frame={frame - 30} ... />
      </div>
      <CornerBadge frame={frame} />
    </AbsoluteFill>
  );
};
```

### KINETIC TEXT: Framed Hook (25% of scenes - NOT plain text)
```tsx
const Scene_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const glow = Math.sin(frame * 0.1) * 0.3 + 0.7;
  return (
    <AbsoluteFill>
      <GridBackground frame={frame} />
      <DepthLayer frame={frame} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        {/* Framed container - NOT plain text */}
        <div style={{ padding: '40px 80px', borderRadius: 24, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: `0 0 ${60 * glow}px ${BRAND.primary}30` }}>
          <SplitText text="Bold Statement" frame={frame} splitType="chars" ... />
        </div>
      </div>
      <CornerBadge frame={frame} />
    </AbsoluteFill>
  );
};
```

---

## 4. CORE PHILOSOPHY

### The Problem We're Solving
❌ **Current videos look like:** PowerPoint slides, static text appearing
✅ **Videos should look like:** After Effects motion graphics, fluid animations

### The Golden Rule
**If an element is on screen, it MUST be animating.**

---

## 5. BACKGROUND SYSTEM

### GridBackground (use in every scene)
```tsx
const GridBackground: React.FC<{frame: number}> = ({ frame }) => (
  <AbsoluteFill>
    <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, #000 0%, ${BRAND.primary}15 100%)` }} />
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '60px 60px', transform: `translate(${frame * 0.2}px, ${frame * 0.2}px)` }} />
  </AbsoluteFill>
);
```

### DepthLayer (large faded brand text)
```tsx
const DepthLayer: React.FC<{frame: number}> = ({ frame }) => (
  <div style={{ position: 'absolute', top: '20%', left: '-10%', fontSize: 400, fontWeight: 900, opacity: 0.03, color: BRAND.primary, transform: 'rotate(-15deg)' }}>
    <WaveText text={BRAND.name} frame={frame} amplitude={5} frequency={0.3} />
  </div>
);
```

### CornerBadge (runs entire video)
```tsx
const CornerBadge: React.FC<{frame: number}> = ({ frame }) => (
  <div style={{ position: 'absolute', bottom: -80, right: -80, width: 200, height: 200, opacity: 0.4 }}>
    <RotatingText texts={[BRAND.name, "★", "PREMIUM", "★"]} frame={frame} rotationInterval={1800} style={{ fontSize: 12, fontWeight: 800, letterSpacing: 4 }} />
  </div>
);
```

---

## 6. REACTBITS COMPONENTS (Use for ALL text)

| Component | Use For | Example |
|-----------|---------|---------|
| **BlurText** | Elegant reveals, brand names | `<BlurText text="..." frame={frame} animateBy="words" />` |
| **SplitText** | Bold statements, headlines | `<SplitText text="..." frame={frame} splitType="chars" direction="up" />` |
| **WaveText** | Background decoration, continuous | `<WaveText text="..." frame={frame} amplitude={10} />` |
| **TypewriterText** | Descriptions, explanations | `<TypewriterText text="..." frame={frame} typeSpeed={2} />` |
| **ShinyText** | CTAs, highlights | `<ShinyText text="..." frame={frame} shimmerSpeed={3} />` |
| **RotatingText** | Corner badge, cycling values | `<RotatingText texts={[...]} frame={frame} />` |

**NEVER use plain `<div>` or `<p>` for text. ALWAYS use ReactBits.**

---

## 7. TYPOGRAPHY

| Element | Size | Weight |
|---------|------|--------|
| Hero Headlines | 90-120px | 800-900 |
| Section Headlines | 60-80px | 700-800 |
| Body/Descriptions | 36-48px | 400-500 |
| Corner Badge | 12-14px | 700-800 |

---

## 8. QUALITY CHECKLIST

Before considering a video complete, verify:
- [ ] Every scene has a SUPPORTING VISUAL (mockup, icons, shapes) - not just text
- [ ] 35% scenes have HIGH visual (phone/browser/icons)
- [ ] 40% scenes have MEDIUM visual (shapes, metaphors)
- [ ] 25% scenes have KINETIC TEXT (framed, not plain)
- [ ] 0% scenes are plain text on gradient
- [ ] Every text uses ReactBits component
- [ ] Background has grid + gradient with drift animation
- [ ] Corner RotatingText badge present throughout
- [ ] DepthLayer (large faded brand text) in every scene
- [ ] Brand colors used consistently
- [ ] NO breathing scale or pulsing zoom effects
