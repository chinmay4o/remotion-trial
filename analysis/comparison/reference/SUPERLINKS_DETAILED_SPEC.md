# SUPERLINKS MASTER BLUEPRINT: HIGH-FIDELITY VIDEO SPECIFICATION (30FPS)

## 1. CORE BRAND IDENTITY
This specification defines the "Superlinks Style" - a premium, high-energy motion graphics system driven by ambient particle systems, morphing SVG paths, and spring-based typography.

### 🎨 Color Palette (Mandatory Constants)
| Layer | Hex / RGB | Variable | Usage |
|:---|:---|:---|:---|
| Branding | `rgb(245, 107, 61)` | `COLORS.primary` | Hero text, logos, primary buttons, highlights |
| Success | `#14B8A6` | `COLORS.accent` | Secondary glows, success badges, "Teal" highlights |
| Dark | `rgb(9, 9, 11)` | `COLORS.secondary` | Deep backgrounds, primary text contrast |
| Text | `rgb(250, 250, 250)` | `COLORS.text` | Secondary text, high-contrast readable elements |
| UI Glass | `rgba(255, 255, 255, 0.03)`| `COLORS.glass` | Background for Browser/Phone frames |
| UI Border | `rgba(245, 107, 61, 0.2)` | `COLORS.border` | Subtle glows around cards and inputs |

### 🖋️ Typography Rules
- **Font Family:** `Outfit, sans-serif` (Universal standard)
- **Weights:** Light (300), Regular (400), Bold (700), Black (900)
- **Sizing Hierarchy:**
  - **Mega Hero:** 150px - 200px (Used for Brand reveal/Logo end)
  - **H1 / Hook:** 100px - 140px (Bold/Black weight)
  - **Subheadline:** 60px - 80px
  - **UI / Captions:** 36px - 50px

---

## 2. THE GLOBAL MOTION ENGINE (Continuous Systems)
*Every single frame must execute these three systems to maintain fluidity.*

### A. Ambient Particle System (`AmbientParticles`)
- **Quantity:** 80 Particles
- **Logic:** Drifts upward with sine-wave X-jitter.
- **Physics:** `y = (baseY - frame * speed) % 110`.
- **Visuals:** Mix of White and Primary Orange, sizes 1-4px, opacity 0.05-0.15.

### B. Morphing Wiggly Stream (`MorphingWigglyStream`)
A dynamic SVG path (`M ... L ...`) that evolves through 4 developmental stages:
1. **HOOK PHASE (0-350):** A central horizontal wavy line.
2. **LOGO MORPH (350-550):** Smooth interpolation into a circular path (Radius: 400px).
3. **UTILITY STREAM (550-2500):** Becomes a sleek horizontal indicator at the bottom (Y: 900px).
4. **OUTRO MORPH (2500+):** Returns to the central wavy line.
- **Rendering:** Two paths (Core 2px 40% opacity + Glow 8px 30px blur 10% opacity).

### C. The Dolly Zoom (`useMotionTiming`)
- **Action:** A constant, slow forward camera move.
- **Formula:** `driftScale = 1 + (frame * 0.0003)`.
- **Application:** Applied to the `transform: scale()` of every `SceneWrapper`.

---

## 3. COMPONENT BLUEPRINTS

### 📦 SceneWrapper (The Entry Logic)
- **Entry Physics:** `spring({ stiffness: 60, damping: 15 })`.
- **Motion:** `Opacity: 0 -> 1`, `Scale: 0.95 -> 1.0`, `TranslateY: 20px -> 0px`.

### 📦 PremiumText (The Typography Engine)
- **Logic:** Word-by-word reveal.
- **Rhythm:** 6-frame stagger between words.
- **Physics:** `spring({ stiffness: 100, damping: 15 })` per word.

### 📦 GlassCard & Frames
- **GlassCard:** `backdrop-filter: blur(20px)`, `border: 1px solid rgba(255,255,255,0.1)`.
- **BrowserFrame:** Rounded title bar (40px) with Mac-style (Red/Yellow/Green) window controls.
- **PhoneFrame:** 320x640 dimensions, 48px border-radius, 12px dark bezel.

---

## 4. SCENE-BY-SCENE IMPLEMENTATION (Master Timeline)

| Scene | Frame Range | Duration | Type | Cinematic Logic |
|:--- |:--- |:--- |:--- |:--- |
| **0** | 0 - 3 | 3 | INTRO | Pure black intro. |
| **1** | 3 - 50 | 47 | HOOK | "Struggling to monetize..." Hero text reveal. |
| **2** | 50 - 130 | 80 | PAIN | "IT'S EXHAUSTING!" 140px Black weight, Orange text with `Math.sin(frame * 0.8) * 8` shake. |
| **3** | 130 - 190 | 60 | PROBLEM | 3-Step logic: Typewriter "Too many tools" -> Pop "Zero growth" -> 3D Zoom Out (RotateY 50deg). |
| **4** | 190 - 250 | 60 | SOLVE | Teal background transition: "What if you could automate it all?". |
| **5** | 250 - 350 | 100 | SEARCH | Search Bar UI reveal. Typewriter: "Best way to sell my knowledge". |
| **6** | 350 - 450 | 100 | REVEAL | Morph Stream -> Circle. Big GlassCard reveal: "Meet Superlinks." |
| **7** | 450 - 550 | 100 | VALUE | Orange Pill reveal: "Turn Knowledge Into Income." |
| **8** | 550 - 650 | 100 | UI (Dashboard) | Browser reveal showing the AI Content Engine. Grid layout. |
| **9** | 650 - 750 | 100 | UI (Course) | Animated list building: "Building Curriculum..." etc (Stiffness 100). |
| **10** | 750 - 850 | 100 | UI (Phone) | Phone reveal: Link-in-Bio builder demonstration. |
| **11** | 850 - 950 | 100 | STATS | GrowthGraph drawing (`strokeDashoffset`) + Large Teal "+482%" text. |
| **12-15** | 950 - 1350 | 400 | FEATURES | Rapid sequence: Emails, List Ownership, Payments, Workflows. |
| **16-17** | 1350 - 1550 | 200 | SOCIAL | Vertical GlassCards rotating (2deg / -2deg) for Coaches/Designers. |
| **18-20** | 1550 - 1850 | 300 | HUB | Icon grid (📚 📈 💰) + Progress Arc SVG (filling to 85%). |
| **21** | 1850 - 1950 | 100 | PROOF | Rapid counter roll: 6,500 -> 10,000+ (Exponential Easing). |
| **22-23** | 1950 - 2150 | 200 | QUOTES | GlassCard testimonials with 5-star ratings (Primary Orange icons). |
| **24-26** | 2150 - 2350 | 200 | SUMMARY | "Create. Link. Sell. Automate." Sequential text sequence. |
| **27** | 2350 - 2550 | 200 | CTA | Massive button pulse with `glowPulse` shadow radius (up to 80px). |
| **28** | 2550 - 2750 | 200 | URL | Branding sequence showing "superlinks.ai". |
| **29** | 2750 - 2850 | 100 | LOGO | Final Brand Name reveal: 200px Black weight, Orange text. |
| **30** | 2850 - 2950 | 100 | OUTRO | Tagline finale. |
| **31** | 2950 - 2957 | 7 | END | Fade to black at frame 2950. |

---

## 5. REPRODUCTION RULES
1. **NO FADES:** All transitions between scenes are 1-frame hard cuts.
2. **BOUNCE PHYSICS:** Use `spring` instead of `interpolate` for all character/word entries.
3. **HI-RES:** Output must be strictly 1920x1080.
4. **MUSIC:** Must include `BackgroundMusic` component linked to a `.mp3` file named after the project.
5. **MICRO-MOVEMENTS:** If a frame is static, it is a FAILURE. Ensure `driftScale` or `glowPulse` is always active.
