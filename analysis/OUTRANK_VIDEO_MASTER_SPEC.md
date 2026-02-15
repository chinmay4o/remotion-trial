# OUTRANK VIDEO - MASTER SPECIFICATION

## Document Purpose
This is the DEFINITIVE reference for recreating the Outrank promotional video. Every scene, every frame, every animation is documented here. Follow this spec exactly and you will produce an identical video.

---

## VIDEO METADATA

| Property | Value |
|----------|-------|
| **Duration** | 98.57 seconds |
| **Total Frames** | 2957 frames |
| **Frame Rate** | 30fps |
| **Resolution** | 1280x720 (720p) |
| **Aspect Ratio** | 16:9 |

---

## BRAND IDENTITY

### Product
- **Name:** Outrank
- **URL:** Outrank.so (Note: Capital O in display)
- **Tagline:** "Grow Organic Traffic on Auto-Pilot"
- **Value Prop:** Get done-for-you Blog Posts, Backlinks and Free Tools while you sleep

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Pure Black | `#000000` | Primary dark background |
| Pure White | `#FFFFFF` | Primary light background, text |
| Brand Purple | `#9B5DE5` | Accent, highlights, brand |
| Light Purple | `#C77DFF` | Gradients, glows |
| Pink/Magenta | `#EC4899` | "RA" highlight in OUTRANK |
| Teal | `#14B8A6` | CTA buttons |
| Off-White | `#F8F8F8` | UI backgrounds |
| Dark Purple | `#1a1a2e` | Gradient backgrounds |

### Typography
- **Font Family:** Inter (or system sans-serif fallback)
- **Weights:** Regular (400), Bold (700), Black (900)
- **Sizes:** Hero: 100-150px | Headlines: 60-80px | Body: 50-60px | Small: 36px

---

## NARRATIVE STRUCTURE

### The Story Arc
This video follows a classic **Problem → Solution → Proof → Action** structure:

```
ACT 1: THE PROBLEM (0-5s)
"Getting traffic is hard" - Establish pain point

ACT 2: THE QUESTION (5-12s)
"What if you could..." - Spark curiosity

ACT 3: THE SOLUTION (12-16s)
"Meet OUTRANK" - Reveal the product

ACT 4: THE HOW (16-56s)
"Here's how it works" - Show the process

ACT 5: THE PROOF (56-86s)
"Look at these results" - Social proof & outcomes

ACT 6: THE ACTION (86-98.6s)
"Start ranking today" - Clear CTA
```

---

## COMPLETE SCENE BREAKDOWN

### SECTION 1: THE HOOK (Frames 0-150, 0.0s-5.0s)
**Purpose:** Grab attention by stating a pain point every target customer feels.

#### Scene 1.1: Black Intro
| Property | Value |
|----------|-------|
| Frames | 0-3 (0.00s-0.10s) |
| Duration | 4 frames |
| Background | Pure black `#000000` |
| Content | Empty with subtle purple gradient line at top edge (5px height) |
| Animation | None - establishes darkness before light |

#### Scene 1.2: "Getting traffic" + Line Graph
| Property | Value |
|----------|-------|
| Frames | 4-50 (0.13s-1.67s) |
| Duration | 47 frames |
| Background | Pure black `#000000` |
| Text | "Getting traffic" |
| Font | Inter, 110px, Bold, White |
| Position | Center |

**Text Animation:**
- Frame 4: "Getting" appears at 60% opacity
- Frame 5-8: "Getting" fades to 100%, "traffic" appears at 60%
- Frame 9: Both words at 100% white

**Line Graph Animation:**
- Frame 6: Purple dot appears at bottom-left (origin point)
- Frame 6-25: Line draws with zigzag upward pattern
- Frame 10-20: Motion blur trails visible (4-6 ghost lines with decreasing opacity)
- Frame 21-24: White end-dot appears
- Frame 25-50: Motion blur settles, clean line with two white dots

**Graph Path Points (for SVG):**
```
M 80 530 L 180 480 L 280 510 L 380 420 L 480 460 L 580 350 L 680 390 L 780 280 L 880 320 L 980 220 L 1080 260 L 1180 180
```

#### Scene 1.3: Black Transition Frame
| Property | Value |
|----------|-------|
| Frame | 51 |
| Duration | 1 frame |
| Background | Pure black |
| Purpose | Hard cut separator |

#### Scene 1.4: "IS HAAARD!"
| Property | Value |
|----------|-------|
| Frames | 52-76 (1.73s-2.53s) |
| Duration | 25 frames |
| Background | Pure black `#000000` |
| Text | "IS HAAARD!" |
| Font | Inter, 120px, Black (900), White, ALL CAPS |
| Rotation | -3° counterclockwise tilt |
| Position | Center |

**Character Reveal Animation:**
- Frame 52: "IS H" (4 chars)
- Frame 53: "IS HAA" (+2 chars)
- Frame 55: "IS HAAA" (+1)
- Frame 56: "IS HAAAR" (+1)
- Frame 57: "IS HAAARD" (+1)
- Frame 60: "IS HAAARD!" (complete with !)
- Frames 61-76: Hold with rotation

**Rate:** ~1.5 characters per frame

#### Scene 1.5: "INSANELY HARD." + 3D Zoom
| Property | Value |
|----------|-------|
| Frames | 77-109 (2.57s-3.63s) |
| Duration | 33 frames |
| Background | Pure WHITE `#FFFFFF` (COLOR INVERSION!) |
| Text | "INSANELY HARD." |
| Font | Inter, 90px, Black (900), Black text, ALL CAPS |
| Position | Center |

**Animation Phases:**
1. **Word Fade (Frames 77-80):** "HARD." fades from 60% to 100% opacity
2. **Static Hold (Frames 80-94):** Text holds steady
3. **3D Perspective Zoom (Frames 95-109):**
   - rotateY: 0° → 50°
   - scale: 1 → 0.4
   - translateZ: 0 → -500px (implied by perspective)
   - CSS perspective: 800px

#### Scene 1.6: Logo Transition
| Property | Value |
|----------|-------|
| Frames | 110-149 (3.67s-4.97s) |
| Duration | 40 frames |
| Background | Light lavender `#F5E6F5` with white center glow |

**Logo Animation:**
- Frame 110: Star logo appears at 80x80px
- Frame 115-135: Logo scales up exponentially
- Frame 140-149: Logo fills screen, transitions to purple

**Floating Particles:**
- 6-7 purple dots (`#9B5DE5`)
- Size: 8-10px each
- Animation: Slight sinusoidal floating movement
- Positions: Scattered across frame

**Logo Shape:** 4-pointed star with concave curved edges
```svg
<path d="M 50 0 Q 55 45 100 50 Q 55 55 50 100 Q 45 55 0 50 Q 45 45 50 0" />
```

---

### SECTION 2: THE QUESTION (Frames 150-360, 5.0s-12.0s)
**Purpose:** Spark curiosity. Make them imagine a better world.

#### Scene 2.1: "What if you could"
| Property | Value |
|----------|-------|
| Frames | 150-184 (5.0s-6.13s) |
| Duration | 35 frames |
| Background | Solid purple `#9B5DE5` |
| Text | "What if you could" |
| Font | Inter, 60px, Regular (400), White |
| Position | Center |

**Background Elements:**
- Left wave: Lighter purple triangle/wave shape
- Right wave: Mirror of left
- Animation: Subtle breathing shift (±5px oscillation)

**Text Animation:**
- Frames 150-165: Text fades in and scales from 0.85 to 1.0
- Frames 165-184: Subtle breathing scale (1 ± 0.015)

#### Scene 2.2: "spot" + Animated Arrows
| Property | Value |
|----------|-------|
| Frames | 185-219 (6.17s-7.30s) |
| Duration | 35 frames |
| Background | Pure black `#000000` |
| Text | "spot" (lowercase) |
| Font | Inter, 150px, Bold, White |
| Position | Center |

**Arrow Animation:**
- 6 hand-drawn purple arrows from corners
- Converge toward center over 20 frames
- Style: Sketchy, imperfect strokes
- Color: Purple `#9B5DE5`

**Small Particles:** 5-6 purple dots scattered in background

#### Scene 2.3: "exactly what your customers"
| Property | Value |
|----------|-------|
| Frames | 210-259 (7.0s-8.63s) |
| Duration | 50 frames |
| Background | Purple `#9B5DE5` |
| Text | "exactly what your customers" |
| Font | Inter, 50px, Bold, White |
| Position | **LEFT-ALIGNED** at X: 220px |

**CRITICAL:** White glow effect from left edge
- Radial gradient from left (0-350px)
- Color: White with falloff to transparent
- Creates "light source" illumination effect

**Word-by-Word Reveal:**
- Frame 210: "exactly"
- Frame 220: "exactly what"
- Frame 230: "exactly what your"
- Frame 240: "exactly what your customers"
- Frames 241-259: Hold with subtle breathing

#### Scene 2.4: "are searching for,"
| Property | Value |
|----------|-------|
| Frames | 260-289 (8.67s-9.63s) |
| Duration | 30 frames |
| Background | Purple `#9B5DE5` |
| Text | "are searching for," |
| Font | Inter, 60px, Bold, White |
| Position | Center |

**Animation:**
- Pop scale from 0.8 to 1.0 over 15 frames
- Breathing scale continues after

**Background:** Pulsing white glow in center

#### Scene 2.5: Search Bar UI
| Property | Value |
|----------|-------|
| Frames | 290-359 (9.67s-11.97s) |
| Duration | 70 frames |
| Background | Off-white `#F8F8F8` |

**Search Bar Element:**
- White rounded rectangle
- Width: 700px, Height: 60px
- Border-radius: 30px
- Box-shadow with purple glow

**Typewriter Animation:**
- Text: "and appear at the top automatically"
- Rate: 2 characters per frame
- Starts at frame 295
- Duration: ~20 frames for full text

---

### SECTION 3: THE SOLUTION (Frames 360-480, 12.0s-16.0s)
**Purpose:** Reveal OUTRANK as the answer to their problems.

#### Scene 3.1: Purple "!"
| Property | Value |
|----------|-------|
| Frames | 360-374 (12.0s-12.47s) |
| Duration | 15 frames |
| Background | Pure black `#000000` |
| Content | "!" exclamation mark |
| Font | 200px, Black weight, Purple `#9B5DE5` |
| Position | Center |

**Animation:** Pop scale 0.8 → 1.05 → 1.0

#### Scene 3.2: "Meet!"
| Property | Value |
|----------|-------|
| Frames | 375-409 (12.5s-13.63s) |
| Duration | 35 frames |
| Background | Pure black `#000000` |
| Text | "Meet!" |
| Font | Inter, 100px, Bold, White |
| Position | Center |

**Animation:** Character reveal at 2 chars/frame

#### Scene 3.3: "OUTRANK" Brand Pill
| Property | Value |
|----------|-------|
| Frames | 410-479 (13.67s-15.97s) |
| Duration | 70 frames |
| Background | Black with animated purple glow |

**Pill Element:**
- Shape: Rounded rectangle
- Size: 900x250px
- Background: Black `#000000`
- Border-radius: 80px
- Border: 3px solid purple (30% opacity)

**Text:**
- "OUTRANK"
- Font: Inter, 80px, Black weight
- Color: White, **EXCEPT "RA" which is PINK `#EC4899`**

**Glow Sweep Animation:**
- Purple glow sweeps left to right behind pill
- Duration: 50 frames
- Creates dramatic reveal effect

---

### SECTION 4: THE HOW - Part 1 (Frames 480-720, 16.0s-24.0s)
**Purpose:** Show them HOW the product works. This is where we explain the workflow.

#### Scene 4.1: "Scale your traffic on autopilot."
| Property | Value |
|----------|-------|
| Frames | 480-539 (16.0s-17.97s) |
| Duration | 60 frames |
| Background | Dark purple gradient (top: `#1a1a2e`, bottom: `#000000`) |

**Text (two lines, centered):**
- Line 1: "Scale your"
- Line 2: "traffic on autopilot."
- Font: Inter, 60px, Bold, White

**Animation:** Word-by-word reveal across both lines
**Background:** Floating purple particles (4 particles)

#### Scene 4.2: "Tell us what your business is about."
| Property | Value |
|----------|-------|
| Frames | 540-599 (18.0s-19.97s) |
| Duration | 60 frames |
| Background | Pure black `#000000` |
| Text | "Tell us what your business is about." |
| Font | Inter, 50px, Bold, White |
| Position | Center |

**Animation:** Word-by-word reveal (8 frames per word)
**Background:** Floating particles + pulsing purple glow

#### Scene 4.3: Product Hero Screenshot
| Property | Value |
|----------|-------|
| Frames | 600-719 (20.0s-23.97s) |
| Duration | 120 frames (4 seconds) |
| Background | Off-white `#F8F8F8` |

**REPLACES OLD STATIC MOCKUP - NOW USES REAL SCREENSHOT**

**Animation Sequence:**
1. **Frames 600-630 (1s):** Hero screenshot fades in with Ken Burns slow zoom (scale 1.0 → 1.05)
2. **Frames 630-660 (1s):** Continue zoom, add spotlight effect on headline
3. **Frames 660-690 (1s):** Pan down slightly to show CTAs
4. **Frames 690-719 (1s):** Zoom into "Get Started" button area

**Screenshot Source:** `public/screenshots/outrank-hero.png`

**Overlay Elements:**
- Subtle purple vignette on edges
- Animated cursor moving toward CTA
- Breathing shadow on the screenshot card

---

### SECTION 5: THE HOW - Part 2 (Frames 720-1200, 24.0s-40.0s)
**Purpose:** Show keyword discovery and content generation flow.

#### Scene 5.1: "Let Outrank automatically"
| Property | Value |
|----------|-------|
| Frames | 720-779 (24.0s-25.97s) |
| Duration | 60 frames |
| Background | White `#FFFFFF` |
| Text | "Let Outrank automatically" |
| Font | Inter, 60px, Bold |
| Colors | Black text, "Outrank" in Purple `#9B5DE5` |
| Position | Center |

**Animation:**
- Entry scale 0.85 → 1.0 over 15 frames
- "Outrank" word has extra pulse animation
- Subtle purple glow behind "Outrank"

#### Scene 5.2: "find the relevant KEYWORDS for you,"
| Property | Value |
|----------|-------|
| Frames | 780-839 (26.0s-27.97s) |
| Duration | 60 frames |
| Background | White `#FFFFFF` |
| Text | "find the relevant KEYWORDS for you," |
| Font | Inter, 50px, Bold |
| Colors | Black text, "KEYWORDS" emphasized (uppercase, slight scale pulse) |
| Position | Center |

#### Scene 5.3: Keyword Discovery Animation
| Property | Value |
|----------|-------|
| Frames | 840-959 (28.0s-31.97s) |
| Duration | 120 frames (4 seconds) |
| Background | White with subtle grid |

**Animation Sequence (replacing old 12-second static SEO graph):**

**Phase 1 - Keyword Cards Fly In (Frames 840-899, 2s):**
- 5 keyword cards fly in from different directions
- Each card shows: keyword text, volume number, difficulty score
- Cards have purple accent colors
- Staggered entry (6 frames apart)

**Example Cards:**
```
Card 1: "how to grow organic traffic" | Vol: 2400 | Diff: 23
Card 2: "SEO content automation" | Vol: 1800 | Diff: 18
Card 3: "AI blog writing" | Vol: 890 | Diff: 12
Card 4: "backlink building tools" | Vol: 3200 | Diff: 31
Card 5: "rank on Google faster" | Vol: 1200 | Diff: 15
```

**Phase 2 - Cards Organize (Frames 900-959, 2s):**
- Cards smoothly arrange into a grid/list
- One card highlights (scale up, glow)
- Cursor clicks the highlighted card
- Satisfying "selected" animation

#### Scene 5.4: Traffic Growth Graph
| Property | Value |
|----------|-------|
| Frames | 960-1079 (32.0s-35.97s) |
| Duration | 120 frames (4 seconds) |
| Background | White with subtle grid |

**Graph Animation:**
- Upward trending line draws from left to right
- Purple line with white dots at data points
- Starting value badge: "21" visits
- Ending value badge: "12,847" visits
- Text below: "From no visits to high SEO traffic."

**Continuous Animation:**
- Data points pulse subtly
- Line has subtle glow
- Numbers have counting animation

#### Scene 5.5: "From no visit to high SEO traffic."
| Property | Value |
|----------|-------|
| Frames | 1080-1199 (36.0s-39.97s) |
| Duration | 120 frames (4 seconds) |
| Background | White |

**Content:**
- SEO graph with continuous point pulsing
- Text below with word-by-word reveal
- Word "traffic." fades in last with emphasis

---

### SECTION 6: THE HOW - Part 3 (Frames 1200-1680, 40.0s-56.0s)
**Purpose:** Show the content workflow - approve, schedule, publish.

#### Scene 6.1: "Approve it"
| Property | Value |
|----------|-------|
| Frames | 1200-1319 (40.0s-43.97s) |
| Duration | 120 frames (4 seconds) |
| Background | White `#FFFFFF` |
| Text | "Approve it" |
| Font | Inter, 80px, Bold, Black |
| Position | Center |

**Animation:**
- Pop scale 0.3 → 1.1 → 1.0 (bouncy)
- Continuous breathing after pop
- Subtle Y-axis float
- Purple glow pulse in background

#### Scene 6.2: Content Calendar Animation
| Property | Value |
|----------|-------|
| Frames | 1320-1499 (44.0s-49.97s) |
| Duration | 180 frames (6 seconds) - REDUCED FROM 12 SECONDS |
| Background | Purple `#9B5DE5` with white card |

**REPLACES OLD 12-SECOND STATIC CALENDAR**

**Animation Sequence:**

**Phase 1 - Calendar Appears (Frames 1320-1380, 2s):**
- White card scales in from 0.9 to 1.0
- "Content Calendar" header visible
- 3 day columns appear with stagger

**Phase 2 - Posts Fill In (Frames 1380-1440, 2s):**
- Blog post cards drop into each day slot
- Each post shows title preview
- Staggered animation (10 frames apart)

**Phase 3 - Published Badge (Frames 1440-1499, 2s):**
- Green "Published" badge pops onto first post
- Confetti burst animation
- Other posts show "Scheduled" in gray

**Calendar Data:**
```
Fri 8: "how to see worldwide trends on twitter" [Published - Green]
Sat 9: "twitter bookmarks guide" [Scheduled]
Sun 10: "historical tweets search" [Scheduled]
```

#### Scene 6.3: Article Results List
| Property | Value |
|----------|-------|
| Frames | 1500-1679 (50.0s-55.97s) |
| Duration | 180 frames (6 seconds) |
| Background | White with purple border frame |

**Content:**
- List of published articles with metrics
- Columns: Thumbnail | Title | Keyword | Position | Volume | Date

**Animation:**
- Rows slide in from left with stagger
- Position badges pulse (1, 3, 5 rankings)
- Continuous subtle row floating

**Example Rows:**
```
[img] "Mastering Twitter Bookmarks" | twitter bookmarks | #1 | 2,400 | Nov 15
[img] "How to See Worldwide Trends" | twitter trends | #3 | 3,100 | Nov 14
[img] "Decoding Influencer Tweets" | twitter analysis | #5 | 890 | Nov 13
```

---

### SECTION 7: THE PROOF (Frames 1680-2580, 56.0s-86.0s)
**Purpose:** Show results, testimonials, social proof.

#### Scene 7.1: "uncovers hidden"
| Property | Value |
|----------|-------|
| Frames | 1680-1829 (56.0s-60.97s) |
| Duration | 150 frames (5 seconds) |
| Background | Purple `#9B5DE5` |
| Text | "uncovers hidden" |
| Font | Inter, 70px, Bold, White |
| Position | Center |

**Animation:**
- Word-by-word reveal (20 frames apart)
- Floating white particles
- Pulsing central glow
- Each word has individual breathing after reveal

#### Scene 7.2: "EXPLORE NOW!" + Image Gallery
| Property | Value |
|----------|-------|
| Frames | 1830-1979 (61.0s-65.97s) |
| Duration | 150 frames (5 seconds) |
| Background | Split - Purple banner top, White bottom |

**Banner:**
- Text: "EXPLORE NOW!"
- Font: Inter, 70px, Black weight, White
- Pulsing glow effect

**Image Gallery:**
- 5 placeholder image cards
- Staggered pop-up animation
- Continuous floating movement
- Each card has subtle shadow pulse

#### Scene 7.3: "With your"
| Property | Value |
|----------|-------|
| Frames | 1980-2129 (66.0s-70.97s) |
| Duration | 150 frames (5 seconds) |
| Background | Pure black `#000000` |
| Text | "With your" |
| Font | Inter, 80px, Bold, White |
| Position | Center |

**Animation:**
- Word-by-word reveal
- Floating purple particles
- Pulsing purple glow
- Individual word breathing

#### Scene 7.4: Blog Articles Display
| Property | Value |
|----------|-------|
| Frames | 2130-2279 (71.0s-75.97s) |
| Duration | 150 frames (5 seconds) |
| Background | White with purple border |

**Content:**
- 3 blog article rows with thumbnails
- Position ranking badges (purple circles with numbers)
- Staggered entry animation

**Animation:**
- Rows slide in from left
- Badges pop with scale
- Continuous subtle floating

#### Scene 7.5: "PUBLISHED"
| Property | Value |
|----------|-------|
| Frames | 2280-2429 (76.0s-80.97s) |
| Duration | 150 frames (5 seconds) |
| Background | Purple `#9B5DE5` |
| Text | "PUBLISHED" |
| Font | Inter, 120px, Black weight, White, ALL CAPS |
| Position | Center |

**Animation:**
- Entry scale 0.7 → 1.0 with bounce
- Continuous breathing scale
- Subtle rotation wobble
- Floating white particles
- Pulsing glow with text shadow

#### Scene 7.6: "YEP!" Celebration
| Property | Value |
|----------|-------|
| Frames | 2430-2579 (81.0s-85.97s) |
| Duration | 150 frames (5 seconds) |
| Background | Radial gradient (white center → purple edges) |
| Text | "YEP!" |
| Font | Inter, 120px, Black weight, Purple |
| Position | Center |

**Animation:**
- Bouncy pop 0.3 → 1.2 → 1.0
- Animated burst rays rotating behind
- Continuous breathing + rotation wobble
- Dynamic gradient pulse

**Burst Rays:**
- 8 rays at 45° intervals
- Slow rotation (0.3° per frame)
- Purple with gradient to transparent

---

### SECTION 8: THE ACTION (Frames 2580-2957, 86.0s-98.57s)
**Purpose:** Strong call to action. Get them to visit the site.

#### Scene 8.1: "Start ranking today."
| Property | Value |
|----------|-------|
| Frames | 2580-2679 (86.0s-89.30s) |
| Duration | 100 frames (~3.3 seconds) |
| Background | Pure black `#000000` |
| Text | "Start ranking today." |
| Font | Inter, 70px, Bold, White |
| Position | Center |

**Animation:**
- Text entry scale 0.85 → 1.0
- Continuous breathing
- Floating purple particles

**Animated Arrow:**
- Purple hand-drawn arrow
- Curves down from top-right toward text
- Drawing animation over 30 frames
- Wobbles after complete

#### Scene 8.2: Counter + Progress Arc
| Property | Value |
|----------|-------|
| Frames | 2680-2829 (89.33s-94.30s) |
| Duration | 150 frames (5 seconds) |
| Background | Pure black `#000000` |

**Counter:**
- Numbers roll up from 0 to 997,952
- Font: Inter, 90px, Black weight, White
- Duration: 120 frames

**Progress Arc:**
- SVG circle stroke
- Radius: 250px
- Stroke width: 30px
- Color: Purple `#9B5DE5`
- Animates from 0% to 75% fill

**Subtext:**
- "Get traffic on auto-pilot."
- Font: 36px, Regular, White

#### Scene 8.3: "Start your FREE trial now."
| Property | Value |
|----------|-------|
| Frames | 2830-2909 (94.33s-96.97s) |
| Duration | 80 frames (~2.7 seconds) |
| Background | Pure black `#000000` |
| Text | "Start your FREE trial now." |
| Font | Inter, 60px, Bold |
| Colors | White, **"FREE" in Purple `#9B5DE5`** |
| Position | Center |

**Animation:**
- Entry scale 0.8 → 1.0
- "FREE" has extra pulse animation
- Glowing text shadow on "FREE"
- Continuous breathing

#### Scene 8.4: "outrank.so" - Final
| Property | Value |
|----------|-------|
| Frames | 2910-2957 (97.0s-98.57s) |
| Duration | 47 frames (~1.6 seconds) |
| Background | Pure black `#000000` |
| Text | "outrank.so" |
| Font | Inter, 80px, Regular (400), White, lowercase |
| Position | Center |

**Animation:**
- Fade in over 15 frames
- Scale 0.9 → 1.0
- Subtle breathing
- Subtle Y-axis float

---

## TRANSITION RULES

**CRITICAL:** All transitions are HARD CUTS (instant, 1 frame)
- NO fades
- NO crossfades
- NO wipes
- NO morph transitions

This creates the punchy, energetic rhythm of the video.

---

## ANIMATION TIMING REFERENCE

| Animation Type | Duration | Notes |
|----------------|----------|-------|
| Word opacity fade | 3-4 frames | 60% → 100% |
| Word-by-word reveal | 10 frames/word | Sequential |
| Character reveal | 1-2 chars/frame | Typewriter style |
| Line graph draw | 25-30 frames | With motion blur |
| Motion blur settle | 15-20 frames | Ghost lines fade |
| 3D perspective zoom | 10-15 frames | rotateY + scale |
| Logo scale | 25 frames | 80px → fullscreen |
| Counter roll | 100-150 frames | Number animation |
| Arrow converge | 20 frames | Inward movement |
| Glow sweep | 40 frames | Left to right |
| Pop scale | 15-25 frames | With overshoot |
| Breathing | Continuous | 1 ± 0.015-0.02 scale |

---

## CONTINUOUS ANIMATION REQUIREMENTS

Every scene MUST have continuous micro-animation. Never let a frame sit completely static.

**Breathing Scale Pattern:**
```typescript
const breathingScale = 1 + Math.sin(frame * 0.08) * 0.015;
```

**Floating Y Pattern:**
```typescript
const floatY = Math.sin(frame * 0.1) * 3;
```

**Glow Pulse Pattern:**
```typescript
const glowOpacity = 0.15 + Math.sin(frame * 0.06) * 0.08;
```

**Particle Float Pattern:**
```typescript
const x = baseX + Math.sin(frame * 0.05 + offset) * 3;
const y = baseY + Math.sin(frame * 0.07 + offset) * 2;
```

---

## SCREENSHOT ASSETS

| Asset | Path | Usage |
|-------|------|-------|
| Hero Screenshot | `public/screenshots/outrank-hero.png` | Scene 4.3 Product reveal |
| Full Page | `public/screenshots/outrank-full.png` | Reference only |
| Brand Data | `public/screenshots/outrank-data.json` | Content extraction |

---

## IMPLEMENTATION CHECKLIST

- [ ] Section 1: Hook scenes with line graph and 3D zoom
- [ ] Section 2: Value proposition with left-aligned text and glow
- [ ] Section 3: Product reveal with brand pill and glow sweep
- [ ] Section 4: Product hero with Ken Burns zoom
- [ ] Section 5: Keyword discovery with flying cards
- [ ] Section 6: Calendar with staggered posts and published badge
- [ ] Section 7: Results with article list and "PUBLISHED" celebration
- [ ] Section 8: CTA with counter arc and final URL

---

## VERIFICATION

To verify the video is correct:
1. Total duration should be 98.57 seconds (2957 frames)
2. Every scene has continuous micro-animation
3. All transitions are hard cuts
4. Text positioning matches spec exactly
5. Color palette matches spec exactly
6. Animation timings match spec exactly

---

## ISSUES IDENTIFIED AND FIXED (v1.1)

### Issue 1: CharReveal Uppercase Transform
- **Problem:** All text rendered via CharReveal was forced to uppercase via `textTransform: "uppercase"`
- **Affected Scenes:** Search bar text, "Meet!" reveal
- **Fix:** Removed `textTransform: "uppercase"` from CharReveal component (line 149)
- **Result:** Text now respects original casing - "and appear at the top automatically" and "Meet!" display correctly

### Issue 2: Word Spacing in UncoversHiddenAnimated
- **Problem:** "uncovers hidden" displayed as "uncovershidden" (no space)
- **Cause:** Flexbox `gap` property not working with inline-block spans
- **Fix:** Added `marginRight: "0.35em"` to each word span (except last)
- **Result:** Words now have proper spacing

### Issue 3: Word Spacing in WithYourAnimated
- **Problem:** "With your" displayed as "Withyour" (no space)
- **Cause:** Same as Issue 2
- **Fix:** Added `marginRight: "0.35em"` to each word span (except last)
- **Result:** Words now have proper spacing

### Typography Rules (CRITICAL)
1. **CharReveal:** NO automatic uppercase - pass text with intended casing
2. **Word reveal animations:** Must include `marginRight` spacing between words
3. **Text that SHOULD be uppercase:** Pass as uppercase in text prop (e.g., "IS HAAARD!")
4. **Text that SHOULD be mixed case:** Pass as-is (e.g., "Meet!")

---

### Issue 4: Brand Name Capitalization
- **Problem:** Final frame showed "outrank.so" (lowercase o) instead of "Outrank.so"
- **Cause:** `textTransform: "lowercase"` was applied to the brand URL
- **Fix:** Removed `textTransform: "lowercase"` from OutrankSoAnimated component
- **Result:** Brand name now displays as "Outrank.so" with proper capitalization

### Issue 5: Fake Product UI Mockups
- **Problem:** Several scenes used fake product UI mockups (calendar, keyword cards, blog lists) that looked artificial
- **Solution:** Replaced ALL mockup components with text-driven storytelling animations

**Components Replaced:**

1. **KeywordCardsAnimation** (frames 840-960)
   - Old: Fake keyword cards flying in with volume/difficulty numbers
   - New: Text-driven animation showing "2,400+" → "Keywords" → "Found in seconds" → "Ready to rank."

2. **CalendarImproved** (frames 1320-1500)
   - Old: Fake calendar UI with scheduled posts
   - New: Text-driven animation showing "Published ✓" → "While you sleep" → "Every single day."

3. **BlogListAnimated** (frames 1500-1680, 2130-2280)
   - Old: Fake blog article list with position badges
   - New: Text-driven animation showing "#1 #3 #5" → "Your articles" → "Top positions."

4. **ExploreNowWithContinuousAnimation** (frames 1830-1980)
   - Old: Image gallery with gray placeholder boxes
   - New: Text-driven animation showing "opportunities" → "waiting" → "for you."

---

## DESIGN PHILOSOPHY: TEXT-DRIVEN STORYTELLING

### Why Text-Driven?
- **Authenticity:** Text animations feel intentional, not fake
- **Brand Focus:** Every frame reinforces the message
- **Reusability:** Works for ANY brand without needing fake UI screenshots
- **Emotion:** Text can convey feeling directly (urgency, relief, excitement)

### When to Use Product Screenshots
- **ProductHeroKenBurns:** Uses REAL screenshot from `/public/screenshots/outrank-hero.png`
- Only use real screenshots that genuinely represent the product
- Never create fake UI mockups - use text-driven animations instead

### Narrative-First Approach
Each scene answers: "What should the viewer FEEL at this moment?"
- Pain (frames 0-150): Frustrated, stuck
- Curiosity (frames 150-360): Intrigued, hopeful
- Relief (frames 360-480): "This is the answer!"
- Trust (frames 480-2130): Confident, impressed
- Action (frames 2580-2957): Excited, ready to try

---

## CHANGELOG

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-02-15 | Initial complete specification |
| 1.1 | 2026-02-15 | Fixed CharReveal uppercase issue, word spacing in animated reveals |
| 1.2 | 2026-02-15 | Fixed brand name capitalization (Outrank.so), replaced all fake UI mockups with text-driven animations, removed dead code |

