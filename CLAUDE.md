# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Remotion-based AI-powered video generation system for creating premium motion graphics videos. Uses Claude for script generation and Gemini for React component code generation.

## Commands

```bash
# Install dependencies
bun install

# Start Remotion preview studio (development)
bun run dev

# Start video generation server (port 3001)
bun run server
bun run server:watch  # with auto-reload

# Bundle for rendering
bun run build

# Lint and type-check
bun run lint
```

## Architecture

### Core Structure

```
src/
├── Root.tsx                    # Composition registry - add new videos here
├── schema/Script.ts            # Scene types (hook, intro, feature, product, benefits, proof, cta)
├── VideoEngine/                # Professional motion graphics system
│   ├── RemotionVideo.tsx
│   ├── SceneRouter.tsx
│   └── Scenes/                 # Scene components
└── [ComponentName]-[YYYYMMDD].tsx  # Timestamped video compositions

server/
├── index.ts                    # Bun HTTP server entry
├── pipeline/
│   ├── orchestrator.ts         # Main runPipeline() - Scrape → Script → Code → Render
│   ├── scriptGenerator.ts      # Claude-based script generation
│   ├── codeGenerator.ts        # Gemini-based component generation
│   └── validation.ts           # Schema validation
├── pipelineManager.ts          # SSE progress tracking
└── logger.ts                   # Pino structured logging
```

### Video Generation Flow

1. Server scrapes website/context
2. Claude generates video script (scenes with timing)
3. Gemini generates React/Remotion component code
4. Remotion renders at 30fps
5. Optional frame validation and polishing

### Composition Pattern

New video compositions use timestamped naming (`Superlinks-20260226.tsx`) and are registered in `Root.tsx`:

```typescript
import MyComponent, { MY_COMPONENT_DURATION } from "./MyComponent-20260226";

<Composition
  id="MyComponent-20260226"
  component={MyComponent}
  durationInFrames={MY_COMPONENT_DURATION}
  fps={30}
  width={1920}
  height={1080}
/>
```

## Critical Rules

### 11-Frame Rule
All video scripts provied to you will have have exactly 11 scenes that is 1500 frames @30fps. anythng longer that 11 scenes in the script you will throw warning saying platform was designed for 11 scene scripts only

### Layout (Flexbox Container)
NEVER use separate absolute positioning for text and SVG. Always use centered flexbox:

```typescript
<div style={{
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',  // Auto-balances top/bottom margins
    padding: '60px 0',
}}>
    <div style={{ textAlign: 'center' }}>{/* Text */}</div>
    <div style={{ marginTop: 50 }}>{/* SVG */}</div>
</div>
```

### Remotion interpolate()
Input range MUST be monotonically increasing:

```typescript
// WRONG - will crash
interpolate(progress, [1, 0], [100, 0])

// CORRECT - output can be any order
interpolate(progress, [0, 1], [100, 0])
```

### useCurrentFrame() Inside Sequence
Inside a `<Sequence>`, `useCurrentFrame()` ALREADY returns the local frame (starting from 0). Do NOT subtract startFrame:

```typescript
// WRONG - gives negative values, breaks animations
const Scene: React.FC<{ startFrame: number }> = ({ startFrame }) => {
    const frame = useCurrentFrame();
    const localFrame = frame - startFrame;  // BUG! -136 when startFrame=136
};

// CORRECT - use frame directly
const Scene: React.FC<{ duration: number }> = ({ duration }) => {
    const frame = useCurrentFrame();  // Already 0 to duration inside Sequence
};
```

### SVG Animations
- NO emoji - use actual SVG shapes (`<path>`, `<circle>`, `<rect>`)
- Contextual animations that explain content, not just decorative
- Thin strokes (1-3px), subtle glow filters (stdDeviation 3-6)

### Typography
- Font: DM Sans via `@remotion/google-fonts/DMSans`
- Headlines: Title Case, weight 700-800
- Load in Root.tsx: `loadFont("normal", { weights: ["400", "500", "600", "700", "800"] })`

## Video Analysis Rules

See `.claude/VIDEO_ANALYSIS_RULES.md` for strict rules on analyzing reference videos:
- Extract audio first, transcribe with timestamps
- Analyze ALL frames systematically at 30fps
- Complete full specification before writing code
- Generated video duration MUST match reference

## Environment Variables

Required in `.env.local`:
- `ANTHROPIC_API_KEY` - Claude API
- `GEMINI_API_KEY` - Google Gemini API
- `ELEVENLABS_API_KEY` - Text-to-speech (optional)

## Key Dependencies

- `remotion` v4.x - Video framework
- `@anthropic-ai/sdk` - Claude API
- `@google/genai` - Gemini API
- `@remotion/google-fonts` - Font loading
- `tailwindcss` v4 - Styling
- `pino` - Structured logging
