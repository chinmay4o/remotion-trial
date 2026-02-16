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

## 4. MASTER TIMELINE (3000 FRAMES / 100 SECONDS)
*Every 100-second video MUST contain 30-45 unique scenes.*

| Scene Type | Target Duration | Logic |
|:--- |:--- |:--- |
| **Hook** | 60 - 75 frames | Rapid, punchy problem statements. |
| **Solve** | 60 - 75 frames | Quick transitions to the solution. |
| **Intro** | 75 - 90 frames | High-fidelity product reveal. |
| **Features** | 60 - 90 frames | Dense, rapid-fire feature showcases. |
| **Proof** | 75 - 90 frames | Metric reveals and social proof. |
| **CTA** | 75 - 90 frames | Clear call to action. |
| **Outro** | 60 - 75 frames | Final brand hold. |

### ⚡ Fast-Pace Continuity (SRICT RULE)
1. **Scene Limit:** NO scene shall exceed **90 frames (3 seconds)**. 
2. **Mean Duration:** The target average duration is **75 frames (2.5 seconds)**. 
3. **Dynamic Variation:** Use varied durations (e.g., 60, 75, 80) to keep the rhythm unpredictable and engaging.
4. **Transition Count:** For a 3000-frame video, you must generate at least **35-40 unique layouts/scenes**.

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
