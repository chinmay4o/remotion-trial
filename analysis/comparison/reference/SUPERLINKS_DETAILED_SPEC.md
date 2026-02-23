# PREMIUM VIDEO MASTER BLUEPRINT: HIGH-FIDELITY DYNAMIC SYSTEM (30FPS)

## 1. DYNAMIC BRAND INTEGRATION
*This system iterates on "Superlinks Style" but adapts COMPLETELY to the provided Brand Data.*

### 🎨 Color & Aesthetic Logic
Do NOT hardcode colors. Use the provided `brandData.colors` and `brandData.name` context.
- **Primary Background:** Absolute Black (`rgb(9, 9, 11)`) for core contrast.
- **Brand Highlights:** Use `brandData.colors.primary` for hero text and high-energy accents.
- **Success/Secondary:** Use secondary brand colors or Teal (`#14B8A6`) for trust/success metrics.
- **Dynamic Background Frames:** Occasionally use the **Full Brand Color** as a background (`backgroundColor: brandData.colors.primary`) with high-contrast text (Black/White) for variety.
- **Unique Scenes ONLY:** Every scene MUST be unique. DO NOT loop or duplicate scenes (e.g. `Feature1` followed by `Feature1` again) just to fill duration.
- **Storyline Driven:** The video must follow a logical narrative (Problem -> Agitate -> Solution -> Proof -> CTA). Each step must have fresh visual layouts.

### 🖋️ Typography (Outfit Sans-Serif)
- **Global Setting:** The font family `Outfit, sans-serif` is **MANDATORY** for all text in the video.
- **Inheritance:** Every frame (`BrowserFrame`, `PhoneFrame`) and custom UI mockup MUST explicitly set or inherit `fontFamily: "Outfit, sans-serif"`.
- **Scale:**
  - **Mega Hero:** 150px - 200px (Brand reveal)
  - **Hook Headlines:** 100px - 140px (Bold/Black weight)
  - **Subheadline:** 60px - 70px
  - **Captions:** 40px

---

## 2. THE GLOBAL MOTION ENGINE (Continuous Systems)
*Every single frame must execute these systems to maintain a premium "alive" feel.*

### A. Subtle Ambient Physics
- **Ambient Particles (`AmbientParticles`):** 80 particles drifting upwards.
  - Mix with `backgroundColor` and `brandData.colors.primary` glow.
  - Opacity should be subtle (0.03 - 0.1).
- **Infinite Background Grid:** A subtle, moving grid line overlay (`opacity: 0.05`).
  - Animates slowly: `transform: translate(frame * 0.5px, frame * 0.5px)`.

### B. Morphing Wiggly Stream (`MorphingWigglyStream`)
- **Placement:** Must NEVER overlap text content. 
- **Role:** Design element. Use as a border, a divider, or a background texture.
- **Evolution:** Smoothly morphs from hook line -> circle -> footer stream.

### C. The Dolly Zoom (`useMotionTiming`)
- **Formula:** `driftScale = 1 + (frame * 0.0003)`.
- **Global Application:** Every `SceneWrapper` must apply this scale.

---

## 3. PROACTIVE ASSET UTILIZATION
*Authenticity requires using the scraped visual assets.*

- **Hero Reveal (Transition):** Use the `brand-hero.png` (Hero Screenshot) inside a `BrowserFrame` when first introducing the product name.
- **Feature Mockups:** Use additional screenshots in `staticFile("/screenshots/...")` for feature demos.
- **Logo Presence:** The brand logo should appear in the corner or center for the final "Logo Sequence".

---

## 4. MASTER TIMELINE (ADAPTIVE - SEE SECTION 9)
*Video duration is AUTO-DETECTED based on content density. See Section 9 for tier details.*

**Duration ranges by tier:**
- MINIMAL: 900-1350 frames (30-45s) with 8-15 scenes
- STANDARD: 1500-2250 frames (50-75s) with 15-25 scenes
- RICH: 2400-3000 frames (80-100s) with 25-35 scenes

| Scene Type | Target Duration | Logic |
|:--- |:--- |:--- |
| **Hook** | 45 - 75 frames | Rapid, punchy problem statements. |
| **Solve** | 45 - 75 frames | Quick transitions to the solution. |
| **Intro** | 60 - 90 frames | High-fidelity product reveal. |
| **Features** | 50 - 90 frames | Dense, rapid-fire feature showcases. |
| **Proof** | 60 - 90 frames | Metric reveals and social proof. |
| **CTA** | 60 - 90 frames | Clear call to action. |
| **Outro** | 45 - 75 frames | Final brand hold. |

### ⚡ Fast-Pace Continuity (STRICT RULE)
1. **Scene Limit:** NO scene shall exceed **90 frames (3 seconds)**.
2. **Mean Duration:** The target average duration is **60-75 frames (2-2.5 seconds)**.
3. **Dynamic Variation:** Use varied durations (e.g., 45, 60, 75, 80) to keep the rhythm unpredictable and engaging.
4. **Transition Count:** Scene count is determined by the content tier (see Section 9).

## 5. UI SAFETY & POLISH (CRITICAL)
1. **Safe Zones:** Text element must NEVER touch the edges of the video. 
   - **Horizontal Padding:** Minimum 150px (e.g., `padding: "0 150px"`).
   - **Vertical Padding:** Minimum 100px.
2. **Standard Asset Naming:** The scraper saves screenshots as `{domain}-hero.png` and `{domain}-full.png`. 
   - Always verify the file exist or use the `domain` variable dynamically: `staticFile("/screenshots/${domain}-hero.png")`.
3. **Typography Clipping:** Ensure `lineHeight` and `overflow` are managed so descenders (y, g, q) aren't cut off.

## 6. ZERO SHORTCUT POLICY (STRICT ENFORCEMENT)
1. **No Looping:** Never repeat a scene (e.g., `Feature1` then `Feature1` again).
2. **Storyline Fidelity:** You MUST generate a unique visual layout for every single text content entry in the `script.json`. If the script has 40 lines of text, the video must have 40 unique scenes.
3. **No Duration Buffing:** Do not artificially extend scene durations to fill time. If the video needs to be longer, increase the scene count/density from the script.
4. **Layout Variety:** Alternate between `BrowserFrame`, `GlassCard`, `PhoneFrame`, and `FullColor` backgrounds to prevent visual fatigue.
5. **Asset Integrity:** Every screenshot and logo mentioned in the brand data MUST be featured at least once.

---

## 7. CODE REPRODUCTION RULES
1. **NO FADES:** 1-frame hard cuts only.
2. **NO STATIC FRAMES:** If it doesn't move, it's a bug.
3. **BRAND OVERRIDE:** Use `brandData` props. NEVER hardcode "Superlinks" colors or strings for other brands.
4. **GRID LINES:** Mandatory subtle background grid.
5. **ASSET WRAPPING:** Always use `staticFile()` for images.
6. **TEXT SAFETY:** Enforce the 150px horizontal padding for all `PremiumText` instances.
7. **FIDELITY:** Every unique scene from `script.json` must be represented.

---

## 8. REACTBITS COMPONENT TIMING (CRITICAL FOR SCENE DURATION)

**When using ReactBits components, the scene `durationInFrames` MUST accommodate the full animation.**
All ReactBits components are frame-based and require the `frame` prop from `useCurrentFrame()`.

### 🎯 MANDATORY RULE
```
Scene durationInFrames = componentAnimationFrames + 10 (buffer)
```
Always add **10 buffer frames** after animation completes for visual breathing room.

---

### 📊 Text Reveal Components - TIMING FORMULAS

| Component | Formula | Default Values | Example |
|-----------|---------|----------------|---------|
| **TypewriterText** | `startDelay + (text.length × typeSpeed)` | typeSpeed=2, startDelay=0 | "Hello World" (11 chars) = 22 frames |
| **DecryptedText** | `(text.length × staggerDelay) + revealDuration` | staggerDelay=2, revealDuration=20 | 10 chars = 40 frames |
| **SplitText** | `startDelay + (elements.length × staggerDelay) + animationDuration` | staggerDelay=2, animationDuration=15 | "Hello World" chars (11) = 37 frames |
| **BlurText** | `startDelay + (elements.length × staggerDelay) + animationDuration` | staggerDelay=5, animationDuration=20 | "Hello World" words (2) = 30 frames |
| **FallingText** | `(elements.length × staggerDelay) + 30` | staggerDelay=3 | 5 words = 45 frames |
| **ScrambledText** | `(text.length × scrambleSpeed) + settleFrames` | scrambleSpeed=2, settleFrames=10 | 10 chars = 30 frames |

### 🔄 Continuous Effect Components (No Minimum Duration)
These components loop/continue indefinitely - use any scene duration:

| Component | Description | Usage |
|-----------|-------------|-------|
| **GlitchText** | Continuous RGB split glitch | Any duration, frame-driven randomness |
| **ShinyText** | Shimmer sweep across text | Cycles every ~100 frames |
| **WaveText** | Sine wave distortion | Continuous, frame-driven |
| **GradientText** | Static animated gradient | Instant render, no animation time needed |

### 🔢 Counter & Rotating Components

| Component | Formula | Example |
|-----------|---------|---------|
| **CountingText** | `duration` prop (directly in frames) | duration=60 = 60 frames |
| **RotatingText** | `(rotationInterval / 1000) × 30` per rotation | 2000ms interval = 60 frames per word |

---

### 💡 USAGE EXAMPLES

#### Example 1: TypewriterText Scene
```tsx
// Text: "Welcome to the future" (21 characters)
// typeSpeed: 2 frames/char, startDelay: 10 frames
// Calculation: 10 + (21 × 2) = 52 frames
// With buffer: 52 + 10 = 62 frames

<Sequence from={0} durationInFrames={62}>
  <TypewriterText
    text="Welcome to the future"
    typeSpeed={2}
    startDelay={10}
    frame={frame}
  />
</Sequence>
```

#### Example 2: SplitText Scene
```tsx
// Text: "Break the limits" (3 words, split by words)
// staggerDelay: 5, animationDuration: 20, startDelay: 0
// Calculation: 0 + (3 × 5) + 20 = 35 frames
// With buffer: 35 + 10 = 45 frames

<Sequence from={62} durationInFrames={45}>
  <SplitText
    text="Break the limits"
    splitType="words"
    staggerDelay={5}
    animationDuration={20}
    frame={frame - 62}
  />
</Sequence>
```

#### Example 3: BlurText Scene
```tsx
// Text: "Powered by AI" (3 words)
// staggerDelay: 6, animationDuration: 25, startDelay: 0
// Calculation: 0 + (3 × 6) + 25 = 43 frames
// With buffer: 43 + 10 = 53 frames

<Sequence from={107} durationInFrames={53}>
  <BlurText
    text="Powered by AI"
    animateBy="words"
    staggerDelay={6}
    animationDuration={25}
    frame={frame - 107}
  />
</Sequence>
```

---

### ⚠️ COMMON MISTAKES TO AVOID

1. **Scene too short:** Animation gets cut off mid-reveal
   - ❌ `durationInFrames={30}` for 40-frame animation
   - ✅ `durationInFrames={50}` (40 + 10 buffer)

2. **Forgetting frame offset:** Component receives wrong frame number
   - ❌ `frame={frame}` in nested Sequence
   - ✅ `frame={frame - sequenceStart}` to get local frame

3. **Using continuous components with short durations:** Wastes potential
   - ❌ `<GlitchText />` in 20-frame scene (barely visible effect)
   - ✅ `<GlitchText />` in 60+ frame scene (full glitch cycles)

4. **Mixing time-based values:** All timing must be in FRAMES at 30fps
   - ❌ `duration={2}` (ambiguous - seconds or frames?)
   - ✅ `animationDuration={60}` (explicitly 60 frames = 2 seconds)

---

### 📐 QUICK REFERENCE CALCULATOR

**For any staggered text animation:**
```
Total Frames = startDelay + (elementCount × staggerDelay) + animationDuration + 10
```

**Element counts:**
- Characters: `text.length`
- Words: `text.split(' ').length`
- Lines: `text.split('\n').length`

**Time conversion:**
- Frames to seconds: `frames / 30`
- Seconds to frames: `seconds × 30`

---

## 9. ADAPTIVE DURATION SYSTEM (AUTO-DETECTED)

**Video length is NOT fixed.** The system automatically analyzes scraped content to determine the optimal video duration tier.

### 📊 Content Density Tiers

| Tier | Content Signals | Duration | Frames | Scene Count |
|------|-----------------|----------|--------|-------------|
| **MINIMAL** | 0-2 features, < 500 chars content | 30-45s | 900-1350 | 8-15 |
| **STANDARD** | 3-5 features, 500-2000 chars | 50-75s | 1500-2250 | 15-25 |
| **RICH** | 6+ features, 2000+ chars, multiple benefits | 80-100s | 2400-3000 | 25-35 |

### 🎯 Core Principle
**Video QUALITY > Video LENGTH**

A captivating 35-second video is better than a boring 100-second video. When content is sparse:
- Use fewer scenes with higher motion density
- Prioritize visual impact over information density
- Let ReactBits components shine with longer scene durations

### 📐 Tier Detection Algorithm

The system calculates a content score (0-120 points):
```
score += min(featureCount × 10, 60)    // Features (max 60 pts)
score += min(benefitCount × 5, 30)     // Benefits (max 30 pts)
score += min(contentLength / 100, 20)  // Raw content (max 20 pts)
score += screenshotBonus               // Visual assets (max 10 pts)

if (score < 30)  → MINIMAL tier
if (score < 70)  → STANDARD tier
if (score >= 70) → RICH tier
```

### 🎬 Act Structure by Tier

#### MINIMAL (30-45 seconds)
```
ACT 1: HOOK (0-200 frames, ~7s) - 3-4 scenes
  → Bold problem with GlitchText
  → Amplify with WaveText/SplitText

ACT 2: SOLUTION (200-600 frames, ~13s) - 3-5 scenes
  → Brand reveal with BlurText
  → Tagline with ShinyText
  → Key value props with TypewriterText

ACT 3: CTA (600-900+ frames, ~10s) - 2-4 scenes
  → Call to action with pulsing glow
  → URL hold with particles
```

#### STANDARD (50-75 seconds)
```
ACT 1: HOOK (0-300 frames, ~10s) - 4-5 scenes
ACT 2: BRAND REVEAL (300-600 frames, ~10s) - 3-4 scenes
ACT 3: FEATURES (600-1500 frames, ~30s) - 5-10 scenes
ACT 4: CTA (1500-2000+ frames, ~15s) - 3-5 scenes
```

#### RICH (80-100 seconds)
```
ACT 1: HOOK (0-400 frames, ~13s) - 5-6 scenes
ACT 2: BRAND INTRO (400-800 frames, ~13s) - 4-5 scenes
ACT 3: PRODUCT SHOWCASE (800-2000 frames, ~40s) - 12-18 scenes
ACT 4: SOCIAL PROOF (2000-2500 frames, ~17s) - 4-5 scenes
ACT 5: CTA (2500-3000 frames, ~17s) - 3-4 scenes
```

---

## 10. MOTION-FIRST APPROACH (Content-Sparse Strategy)

When content is limited, **compensate with visual sophistication**. The video must feel premium regardless of information density.

### 🌟 Mandatory Motion Layers (ALL TIERS)

Every scene MUST have these continuous systems running:

1. **Ambient Particles** - 80 particles drifting upward
   ```tsx
   <AmbientParticles count={80} color={brandColor} opacity={0.06} />
   ```

2. **Background Grid** - Subtle moving grid
   ```tsx
   style={{
     backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)',
     transform: `translate(${frame * 0.5}px, ${frame * 0.5}px)`
   }}
   ```

3. **Dolly Zoom** - Imperceptible forward motion
   ```tsx
   const driftScale = 1 + (frame * 0.0001);
   style={{ transform: `scale(${driftScale})` }}
   ```

4. **Breathing Scale** - Micro-pulsing on elements
   ```tsx
   const breathe = 1 + Math.sin(frame * 0.08) * 0.015;
   ```

### 🎭 Scene Templates for Minimal Content

When you have limited text/features, use these high-impact scene patterns:

#### Template 1: Bold Statement Scene
```tsx
<AbsoluteFill style={{ backgroundColor: brandColor }}>
  <GlitchText
    text="ONE POWERFUL LINE"
    frame={frame}
    glitchIntensity={10}
    style={{ fontSize: 120, fontWeight: 900, color: '#FFFFFF' }}
  />
</AbsoluteFill>
```
**Duration:** 60-80 frames | **Impact:** High | **Use:** Hooks, CTAs

#### Template 2: Kinetic Typography Scene
```tsx
<AbsoluteFill style={{ backgroundColor: '#000000' }}>
  <SplitText
    text="BREAK THE LIMITS"
    frame={frame}
    splitType="chars"
    direction="up"
    staggerDelay={3}
  />
  <WaveText
    text="BREAK THE LIMITS"
    frame={frame}
    style={{ position: 'absolute', opacity: 0.3 }}
  />
</AbsoluteFill>
```
**Duration:** 45-60 frames | **Impact:** Medium-High | **Use:** Transitions, reveals

#### Template 3: Breathing Brand Scene
```tsx
<AbsoluteFill>
  <div style={{
    background: `radial-gradient(circle, ${brandColor}40 0%, transparent 70%)`,
    transform: `scale(${1 + Math.sin(frame * 0.05) * 0.1})`,
    filter: 'blur(60px)'
  }} />
  <Img src={logo} style={{ transform: `scale(${breathe})` }} />
  <ShinyText text={brandTagline} frame={frame} />
</AbsoluteFill>
```
**Duration:** 75-90 frames | **Impact:** Premium | **Use:** Brand intro, outro

#### Template 4: Counter Reveal Scene
```tsx
<AbsoluteFill>
  <CountingText
    from={0}
    to={10000}
    duration={90}
    frame={frame}
    style={{ fontSize: 150 }}
  />
  <ProgressArc progress={frame / 90} radius={200} />
  <BlurText text="users served" frame={frame - 60} />
</AbsoluteFill>
```
**Duration:** 90-120 frames | **Impact:** High | **Use:** Social proof, stats

---

## 11. MOTION INTENSITY LEVELS

Match animation intensity to scene purpose. Not every scene needs maximum motion.

### 🔥 Intensity Scale

| Level | Use Cases | ReactBits Components | Background Effects |
|-------|-----------|---------------------|-------------------|
| **LOW** | Reading text, testimonials, descriptions | BlurText (slow), ShinyText | Subtle particles only |
| **MEDIUM** | Features, benefits, value props | SplitText, FallingText, TypewriterText | Particles + grid |
| **HIGH** | Hook, CTA, brand reveal, problem statements | GlitchText, WaveText, rapid TypewriterText | Full motion engine |

### 📈 Intensity Curve Through Video

```
Intensity
    ▲
HIGH│    ██                              ██████
    │   ████                            ████████
MED │  ██████  ████████████████████████████████
    │ ████████████████████████████████████████████
LOW │████████████████████████████████████████████████
    └──────────────────────────────────────────────────► Time
      HOOK    INTRO    FEATURES      PROOF      CTA
```

Recommended pattern:
- **START HIGH** - Grab attention with GlitchText/WaveText
- **DIP TO MEDIUM** - Allow information absorption
- **PULSE HIGH** - Key feature reveals, brand moments
- **END HIGH** - Strong CTA finish

### 🎚️ Component Intensity Reference

| Component | Intensity | Best For |
|-----------|-----------|----------|
| GlitchText | 🔥🔥🔥 HIGH | Hooks, problems, urgency |
| WaveText | 🔥🔥🔥 HIGH | Emphasis, brand reveals |
| SplitText | 🔥🔥 MEDIUM | Features, value props |
| FallingText | 🔥🔥 MEDIUM | Lists, benefits |
| TypewriterText | 🔥🔥 MEDIUM | Descriptions, quotes |
| BlurText | 🔥 LOW-MED | Elegant reveals, intros |
| ShinyText | 🔥 LOW-MED | Accents, highlights |
| GradientText | 🔥 LOW | Static brand text |

---

## 12. COMPONENT LAYERING STRATEGIES

Combine multiple ReactBits components for visual depth without overwhelming the viewer.

### 🎨 Layering Rules

#### Rule 1: Primary + Echo Pattern
One main animation with a ghosted/delayed copy behind it.
```tsx
{/* Echo layer - 30% opacity, slight offset */}
<WaveText
  text="TRANSFORM"
  frame={frame - 10}
  style={{ position: 'absolute', opacity: 0.3, filter: 'blur(2px)' }}
/>
{/* Primary layer */}
<SplitText
  text="TRANSFORM"
  frame={frame}
  style={{ position: 'relative' }}
/>
```

#### Rule 2: Contrast Directions
When stacking animations, use opposing directions.
```tsx
<SplitText text="Line One" direction="up" />
<SplitText text="Line Two" direction="down" />
```

#### Rule 3: Stagger the Staggers
Don't start all animations at frame 0.
```tsx
<BlurText text="First" frame={frame} />           {/* Starts at 0 */}
<SplitText text="Second" frame={frame - 20} />    {/* Starts 20 frames later */}
<TypewriterText text="Third" frame={frame - 50} /> {/* Starts 50 frames later */}
```

#### Rule 4: Continuous + Reveal Combo
Pair a continuous effect with a reveal animation.
```tsx
<ShinyText text="PREMIUM" frame={frame} />  {/* Continuous shimmer */}
<BlurText text="PREMIUM" frame={frame} style={{ position: 'absolute' }} />  {/* One-time reveal */}
```

### 🚫 Anti-Patterns (AVOID THESE)

1. **Too Many Reveals at Once**
   - ❌ 3+ SplitText components starting simultaneously
   - ✅ Stagger start times by 15-30 frames

2. **Competing Intensities**
   - ❌ GlitchText + WaveText + FallingText (visual noise)
   - ✅ GlitchText + subtle ShinyText (complementary)

3. **Static Background + Single Animation**
   - ❌ Plain black background with just TypewriterText
   - ✅ Particles + grid + TypewriterText (depth)

4. **Same Animation Type Repeated**
   - ❌ BlurText → BlurText → BlurText (monotonous)
   - ✅ BlurText → SplitText → TypewriterText (variety)

### 📋 Recommended Combos by Scene Type

| Scene Type | Primary | Secondary | Background |
|------------|---------|-----------|------------|
| **Hook** | GlitchText | WaveText echo | Full motion |
| **Problem** | SplitText (chars) | - | Particles + red tint |
| **Solution** | BlurText | ShinyText highlight | Particles + brand glow |
| **Feature** | TypewriterText | SplitText label | Grid + particles |
| **Stat/Proof** | CountingText | BlurText label | Progress arc + particles |
| **CTA** | ShinyText | SplitText subtitle | Pulsing glow + particles |
| **Brand Hold** | GradientText | - | Logo + particles |
