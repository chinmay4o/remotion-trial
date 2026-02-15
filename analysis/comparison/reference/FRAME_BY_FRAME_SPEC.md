# OUTRANK VIDEO - FRAME-BY-FRAME SPECIFICATION (30fps DETAILED)

## Video Metadata
- **Duration:** 98.57 seconds (2957 frames at 30fps)
- **Resolution:** 1280x720 (720p)
- **Frame Rate:** 30fps (extracted), 60fps (source)
- **Audio:** Music-driven with minimal voice ("Get it on!", "Yeah!")

---

## COLOR PALETTE

| Color | Hex | Usage |
|-------|-----|-------|
| Pure Black | `#000000` | Primary dark background |
| Pure White | `#FFFFFF` | Primary light background, text |
| Purple | `#9B5DE5` | Accent, highlights, brand |
| Light Purple | `#C77DFF` | Gradients, glows |
| Pink/Magenta | `#EC4899` | "RA" in OUTRANK highlight |
| Dark Purple | `#1a1a2e` | Gradient backgrounds |
| Gray | `#888888` | Fading text states |

---

## TYPOGRAPHY

- **Font Family:** Inter (or similar sans-serif)
- **Weights:** Regular (400), Bold (700), Black (900)
- **Sizes:**
  - Hero text: 100-150px
  - Headlines: 60-80px
  - Body: 50-60px
  - Small: 36px

---

## ANIMATION PATTERNS DISCOVERED

### 1. Word-by-Word Reveal
- Words appear sequentially
- ~10 frames per word (0.33 seconds)
- New words start at ~60% opacity, fade to 100% over 3-4 frames
- Text position: Can be LEFT-ALIGNED or CENTERED

### 2. Character-by-Character Reveal (Typewriter)
- 1-2 characters per frame
- Used for impact statements ("IS HAAARD!")
- ~8-10 frames for complete word

### 3. Line Graph Animation with Motion Blur
- Draws from origin point (bottom-left)
- ~25 frames to complete draw
- Motion blur trails: 4-6 ghost lines with decreasing opacity
- Purple line (#9B5DE5) with white dot markers
- Zigzag upward pattern representing "growth"
- Blur settles over 15-20 frames after draw completes

### 4. 3D Perspective Zoom
- rotateY: 0° → ~50° over 10-15 frames
- scale: 1 → 0.5
- translateZ: 0 → -500px
- Creates "flying away" effect
- CSS: perspective: 800px

### 5. Logo Scale Animation
- Starts at ~80x80px
- Grows to fill entire screen (~1280x720)
- ~25 frames duration
- Star-shaped logo with concave edges

### 6. Counter Animation
- Numbers count up rapidly
- Purple arc/progress ring animates around
- Final value: 934,967 or similar

### 7. Hand-Drawn Arrows
- Sketchy/imperfect style
- Purple (#9B5DE5)
- Animate inward toward text
- 4-6 arrows from corners

---

## COMPLETE SCENE BREAKDOWN WITH FRAME-LEVEL DETAIL

### SCENE 1: BLACK INTRO (Frames 1-3, 0.00s-0.10s)
```
Frame 1-2: Pure black (#000000)
- Top edge: Subtle dark purple gradient line (~5px)
- Content: Empty

Frame 3: Very faint text beginning (5% opacity)
Duration: 3 frames (0.10s)
```

### SCENE 2: "Getting traffic" + LINE GRAPH (Frames 4-50, 0.13s-1.67s)
```
Background: Pure black (#000000)
Top gradient: Purple, expands from 5px to ~60px height

TEXT ANIMATION FRAME-BY-FRAME:
- Frame 4: "Getting" appears at ~60% opacity, centered
- Frame 5: "Getting" at 100% + purple dot appears at X:40, Y:605
- Frame 6: "traffic" appears at ~50% opacity
- Frame 7: "traffic" at ~75% opacity
- Frame 8: "traffic" at ~92% opacity
- Frame 9: Both words at 100% white

LINE GRAPH ANIMATION:
- Frame 10: Purple dot at X:70, Y:570, line starting to draw
- Frame 11-13: Line zigzag pattern forming, 2-3 turns visible
- Frame 14-16: 5 peaks/valleys, motion blur heavy
- Frame 17-20: Line extends to ~75% width, looping curves
- Frame 21-24: Line extends to edge, white end-dot appears at frame 23
- Frame 25-35: Motion blur trails fading (6→4→2 ghost lines)
- Frame 36-50: Clean settled line with two white dots

Font: Inter, ~100-120px, Bold
Text color: White (#FFFFFF)
Position: Centered (Y: ~360px)
```

### SCENE 3: BLACK TRANSITION (Frame 51, 1.70s)
```
Single frame of pure black - instant cut
```

### SCENE 4: "IS HAAARD!" (Frames 52-76, 1.73s-2.53s)
```
Background: Pure black (#000000)

CHARACTER-BY-CHARACTER REVEAL:
- Frame 52: "IS H" (4 characters)
- Frame 53: "IS HAA" (6 characters) [+2]
- Frame 54: Hold
- Frame 55: "IS HAAA" (7 characters) [+1]
- Frame 56: "IS HAAAR" (8 characters) [+1]
- Frame 57: "IS HAAARD" (9 characters) [+1]
- Frame 58-59: Hold
- Frame 60: "IS HAAARD!" (complete with !)
- Frames 61-76: Hold with rotation

Font: Inter, ~120-130px, Bold, ALL CAPS
Text color: White (#FFFFFF)
Rotation: ~-3° counterclockwise tilt applied
Position: Centered
```

### SCENE 5: "INSANELY HARD." with 3D ZOOM (Frames 77-109, 2.57s-3.63s)
```
** INSTANT COLOR INVERSION at frame 77! **
Background: WHITE (#FFFFFF)

WORD FADE-IN:
- Frame 77: "INSANELY" black, "HARD." gray (~60% opacity)
- Frame 78: "HARD." at ~80% opacity
- Frame 79-80: "HARD." reaches 100% black
- Frames 80-94: Static hold

3D PERSPECTIVE ZOOM (Frames 95-109):
- Frame 95: rotateY starts (0° → 10°), scale ~0.95
- Frame 100: rotateY ~25°, scale ~0.8, translateZ -200px
- Frame 105: rotateY ~40°, scale ~0.6, translateZ -400px
- Frame 109: rotateY ~50°, scale ~0.4, text nearly off-screen

CSS for 3D effect:
  perspective: 800px
  rotateY: interpolate(frame, [95,109], [0, 50])
  scale: interpolate(frame, [95,109], [1, 0.4])

Font: Inter, ~90-100px, Bold, ALL CAPS
Text color: Black (#000000)
```

### SCENE 6: LOGO TRANSITION (Frames 110-140, 3.67s-4.67s)
```
BACKGROUND:
- Frame 110: Light pink/lavender gradient (#F5E6F5)
- White glow in center

FLOATING PARTICLES (6-7 dots):
- Positions: scattered across frame
- Color: Purple (#9B5DE5)
- Size: ~8-10px each
- Animation: Slight random floating movement

LOGO SCALE ANIMATION:
- Frame 115: Logo appears at ~80x80px
- Frame 120: Logo at ~200x200px
- Frame 125: Logo at ~400x400px
- Frame 130: Logo at ~600x600px (star shape clearly visible)
- Frame 135: Logo fills screen → becomes purple background
- Frame 140: Fully purple with wave elements

Logo shape: 4-pointed star with concave curved edges
Logo color: Purple (#9B5DE5)
Easing: ease-out (fast start, slow end)
```

### SCENE 7: "What if you could" (Frames 135-175, 4.50s-5.83s)
```
Background: Solid purple (#9B5DE5)

WAVE/RIBBON ELEMENTS:
- Left side: Lighter purple triangular wave (~#B794F4)
- Right side: Mirror of left
- Animation: Subtle shift/breathing (±5px per second)

Text: "What if you could"
Font: Inter, ~60px, Regular weight (400) - NOT bold
Text color: White (#FFFFFF)
Position: Centered
Duration: ~40 frames hold
```

### SCENE 8: "spot" WITH ANIMATED ARROWS (Frames 176-209, 5.87s-6.97s)
```
Background: Pure black (#000000)

Text: "spot" (lowercase)
Font: Inter, ~150px, Bold
Text color: White (#FFFFFF)
Position: Centered

HAND-DRAWN ARROWS ANIMATION:
- Frame 180: 4 arrows visible at corners
- Frame 185: Arrows moving inward
- Frame 190: 6 arrows visible, closer
- Frame 195: Arrows very close
- Frame 200-209: Arrows at final close position

Arrow style: Sketchy, imperfect hand-drawn lines
Arrow color: Purple (#9B5DE5)
Arrow size: ~150px length, 30px wide strokes

Small purple particles (~5-6 dots) scattered in background
```

### SCENE 9: "exactly what your customers" (Frames 210-260, 7.00s-8.67s)
```
Background: Purple (#9B5DE5)

** WHITE GLOW EFFECT ** (critical detail):
- Radial gradient from left edge
- Position: X: 0-150px, Y: centered
- Color: White (#FFFFFF) → Purple falloff
- Creates "light source" effect

WORD-BY-WORD BUILD (LEFT-ALIGNED!):
- Frame 210: "exactly" (100% opacity)
- Frame 220: "exactly what" (+10 frames)
- Frame 230: "exactly what your" (+10 frames)
- Frame 240: "exactly what your customers" (+10 frames)
- Frames 241-260: Hold

Font: Inter, ~50px, Bold
Text color: White (#FFFFFF)
Position: LEFT-ALIGNED at X: ~220px (NOT centered!)
Word reveal: ~10 frames per word (0.33s)
```

### SCENE 10: "are searching for," (Frames 261-290, 8.70s-9.67s)
```
Background: Purple (#9B5DE5)
Text: "are searching for,"
Font: Inter, ~60px
Text color: White (#FFFFFF)
Position: Centered
Duration: ~30 frames
```

### SCENE 11: Search Bar UI (Frames 291-360, 9.70s-12.00s)
```
Background: Off-white (#F8F8F8)

SEARCH BAR ELEMENT:
- White rounded rectangle card
- Width: ~800px, Height: ~60px
- Border-radius: 30px
- Box-shadow: 0 4px 20px rgba(0,0,0,0.1)
- Purple glow/blur around edges

TYPEWRITER ANIMATION:
- Text types into search bar: "and appear at the top automatically"
- Rate: ~2 characters per frame
- Duration: ~30 frames for full text

Text color: Black (#000000) in input field
```

### SCENE 12: Purple "!" Exclamation (Frames 361-375, 12.03s-12.50s)
```
Background: Pure black (#000000)
Element: "!" exclamation mark
Font size: ~200px
Color: Purple (#9B5DE5)
Position: Centered
Duration: 15 frames
Animation: Pop/scale from 0.8 → 1.05 → 1.0
```

### SCENE 13: "Meet!" (Frames 376-410, 12.53s-13.67s)
```
Background: Pure black (#000000)
Text: "Meet!"
Font: Inter, ~100px, Bold
Text color: White (#FFFFFF)
Position: Centered
Animation: Scale pop 0.9 → 1.0
Duration: ~35 frames
```

### SCENE 14: "OUTRANK" Brand Pill (Frames 411-480, 13.70s-16.00s)
```
Background: Black with animated purple glow

PILL ELEMENT:
- Shape: Rounded rectangle (pill)
- Size: ~900x250px
- Color: Black (#000000)
- Border-radius: 125px
- Position: Centered

PURPLE GLOW ANIMATION:
- Glow sweeps left to right behind pill
- Color: Purple (#9B5DE5) with 40px blur
- Duration: ~40 frames for full sweep

TEXT INSIDE PILL:
- "OUTRANK"
- Font: Inter, ~80px, Bold
- Color: White (#FFFFFF)
- ** EXCEPTION: "RA" letters are PINK (#EC4899)! **
- Kerning: Slightly loose
```

### SCENE 15: "Scale your traffic on autopilot." (Frames 481-540, 16.03s-18.00s)
```
Background: Dark purple gradient
- Top: #1a1a2e
- Bottom: #000000

TEXT (two lines, centered):
Line 1: "Scale your" (Y: ~300px)
Line 2: "traffic on autopilot." (Y: ~400px)

Font: Inter, ~60px, Bold
Text color: White (#FFFFFF)
Animation: Word-by-word reveal across both lines
```

### SCENE 16-20: PRODUCT UI SEQUENCES (Frames 541-700)
```
Multiple product screenshot scenes showing:
- Business onboarding form
- Keyword research interface
- Content calendar views
- Article lists with metrics

Common elements:
- Light gray background (#F8F8F8)
- Mouse cursor visible and moving
- Purple border frames around screenshots
- Green "Published" badges
- Dark "Add Keyword" / "Visit Article" buttons
```

### SCENE 21: Keyword Highlight Texts (Various)
```
Pattern: Some words highlighted in PURPLE (#9B5DE5)

Examples:
- "Get a 30-day content plan." → "plan" in purple
- "Let Outrank automatically" → "Outrank" in purple
- "Start your FREE trial now." → "FREE" in purple

Rest of text: Black on white, or White on black/purple
```

### SCENE 22: Typewriter in Purple Search Bar (Frames 1950-2050)
```
Background: Purple (#9B5DE5)

WHITE SEARCH BAR:
- Rounded rectangle
- Width: full width minus padding
- Height: ~100px
- Background: White (#FFFFFF)
- Border-radius: 12px on left, straight on right

TYPEWRITER TEXT:
- Characters appear one by one
- "Generate..." or similar
- Rate: 1-2 chars per frame
- Font: Inter, ~50px
- Color: Black (#000000)
```

### SCENE 23: "Start ranking today." with Arrow (Frames 2600-2700)
```
Background: Pure black (#000000)

Text: "Start ranking today."
Font: Inter, ~70px, Bold
Text color: White (#FFFFFF)
Position: Centered

PURPLE ARROW:
- Style: Hand-drawn, thick strokes
- Path: Curves down from top-right corner toward text
- Color: Purple (#9B5DE5)
- Size: ~200px length
```

### SCENE 24: Animated Counter + Progress Arc (Frames 2701-2850)
```
Background: Black (#000000)

ANIMATED COUNTER:
- Start value: 0
- End value: ~997,952
- Font: Inter, ~100px, Bold
- Color: White (#FFFFFF)
- Animation: Numbers roll up over ~100 frames

PURPLE PROGRESS ARC:
- SVG circle stroke
- Radius: ~250px
- Stroke width: 30px
- Color: Purple (#9B5DE5)
- Animation: stroke-dashoffset 100% → 25% (fills 75%)

Subtext: "Get traffic on auto-pilot."
- Font: ~40px
- Position: Below counter
```

### SCENE 25: "Start your FREE trial now." (Frames 2851-2900)
```
Background: Black (#000000)

Text: "Start your FREE trial now."
- "FREE" in PURPLE (#9B5DE5)
- Rest in White (#FFFFFF)

Font: Inter, ~60px
Position: Centered
```

### SCENE 26: "outrank.so" - FINAL (Frames 2901-2957)
```
Background: Pure black (#000000)

Text: "outrank.so"
- All lowercase
- Font: Inter, ~80px, Regular (400)
- Color: White (#FFFFFF)
- Position: Centered

Duration: Hold until end (~56 frames)
```

---

## TRANSITION TYPES

**ALL transitions are HARD CUTS** (instant, 0-1 frame)
- No fades
- No crossfades
- No wipes

Creates punchy, energetic rhythm

---

## KEY ANIMATION TIMINGS

| Animation | Frames | Seconds | Notes |
|-----------|--------|---------|-------|
| Word opacity fade | 3-4 | 0.10-0.13 | 60%→100% |
| Word-by-word reveal | 10/word | 0.33/word | Sequential |
| Character reveal | 1-2 chars/frame | varies | Typewriter |
| Line graph draw | 25-30 | 0.83-1.00 | With motion blur |
| Motion blur settle | 15-20 | 0.50-0.67 | Ghost lines fade |
| 3D perspective zoom | 10-15 | 0.33-0.50 | rotateY+scale |
| Logo scale | 25 | 0.83 | 80px→fullscreen |
| Counter roll | 100-150 | 3.33-5.00 | Number animation |
| Arrow converge | 20 | 0.67 | Inward movement |
| Glow sweep | 40 | 1.33 | Left to right |

---

## REMOTION IMPLEMENTATION NOTES

### 1. Text Opacity Transitions
```typescript
const opacity = interpolate(frame, [startFrame, startFrame + 4], [0.6, 1], {
  extrapolateRight: 'clamp'
});
```

### 2. Motion Blur Effect (Line Graph)
```typescript
// Render 4-6 paths with decreasing opacity
{[0.4, 0.3, 0.2, 0.1].map((opacity, i) => (
  <path
    d={pathData}
    stroke="#9B5DE5"
    strokeOpacity={opacity}
    transform={`translate(${-i * 10}, ${i * 5})`}
  />
))}
```

### 3. 3D Perspective Zoom
```typescript
const rotateY = interpolate(frame, [95, 109], [0, 50]);
const scale = interpolate(frame, [95, 109], [1, 0.4]);

<div style={{
  perspective: '800px',
  transform: `rotateY(${rotateY}deg) scale(${scale})`
}}>
```

### 4. Character-by-Character Reveal
```typescript
const text = "IS HAAARD!";
const charsPerFrame = 1.5;
const visibleChars = Math.floor(frame * charsPerFrame);
const displayText = text.substring(0, visibleChars);
```

### 5. Counter Animation
```typescript
const count = Math.round(interpolate(
  frame,
  [startFrame, endFrame],
  [0, 997952]
));
const formatted = count.toLocaleString();
```

### 6. Progress Arc (SVG)
```typescript
const circumference = 2 * Math.PI * 250;
const progress = interpolate(frame, [start, end], [100, 25]);
const dashOffset = (progress / 100) * circumference;

<circle
  r={250}
  strokeDasharray={circumference}
  strokeDashoffset={dashOffset}
/>
```

### 7. Glow Effect
```typescript
<div style={{
  boxShadow: `0 0 40px 20px rgba(155, 93, 229, 0.6)`,
  filter: 'blur(20px)'
}}>
```

---

## COMMON MISTAKES TO AVOID

1. **Static frames for 3-4 seconds** - Every scene has micro-animations
2. **Centered when should be left-aligned** - Check spec for each scene
3. **Missing motion blur** - Line graph needs ghost trail effect
4. **Wrong text case** - Some lowercase ("spot", "outrank.so"), some ALL CAPS
5. **Missing keyword highlights** - Specific words in purple
6. **Fade transitions** - ALL transitions are hard cuts
7. **Wrong rotation** - "IS HAAARD!" has -3° tilt
8. **Missing glow effects** - Brand pill has sweeping purple glow
9. **Static arrows** - Arrows animate inward over ~20 frames
10. **Missing particles** - Logo transition has floating purple dots
