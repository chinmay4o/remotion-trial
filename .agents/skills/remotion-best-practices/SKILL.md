---
name: remotion-best-practices
description: Best practices for Remotion - Video creation in React
metadata:
  tags: remotion, video, react, animation, composition
---

## When to use

Use this skills whenever you are dealing with Remotion code to obtain the domain-specific knowledge.

## SaaS Video Generation (StoryMotion System)

When creating SaaS product launch videos, demo videos, or promotional videos, use the **StoryMotion system** in `src/StoryMotion/`. This is a storytelling-driven approach that creates unique, premium videos.

### Key Principles
1. **Think like a storyteller** - Not a template filler
2. **Emotional arc** - Build tension, create release
3. **Visual variety** - Different compositions, animations per moment
4. **Premium motion graphics** - Kinetic typography, reveals, 3D effects

### Essential Reading for Video Generation
- [rules/storytelling-principles.md](rules/storytelling-principles.md) - Core philosophy and emotional arcs
- [rules/animation-inspiration.md](rules/animation-inspiration.md) - Animation styles by emotional intent
- [rules/composition-principles.md](rules/composition-principles.md) - Layout variety and visual balance
- [rules/visual-metaphors-guide.md](rules/visual-metaphors-guide.md) - Abstract concepts to visuals

### StoryMotion Components
```tsx
import {
  // Primitives
  KineticText, ClipPathReveal, SVGPathAnimator, Transform3D, ColorAnimator,
  // Layouts
  SplitScreen, AsymmetricLayout, GridLayout, OverlappingLayers,
  // Story framework
  MomentType, NARRATIVE_ARCS, VISUAL_METAPHORS,
  // Composition
  Choreographer, Moment, ComposedScene,
} from './StoryMotion';
```

### Video Generation Workflow
1. Scrape website with `scripts/scrapeWebsite.ts` to get brand data
2. Choose narrative arc based on product and duration
3. Define moments by emotional intent (not sections by content)
4. Apply varied visual treatments per moment
5. Use StoryMotion primitives for premium animations

## Captions

When dealing with captions or subtitles, load the [./rules/subtitles.md](./rules/subtitles.md) file for more information.

## Technical Reference

Read individual rule files for detailed explanations and code examples:

- [rules/3d.md](rules/3d.md) - 3D content in Remotion using Three.js and React Three Fiber
- [rules/animations.md](rules/animations.md) - Fundamental animation skills for Remotion
- [rules/assets.md](rules/assets.md) - Importing images, videos, audio, and fonts into Remotion
- [rules/audio.md](rules/audio.md) - Using audio and sound in Remotion - importing, trimming, volume, speed, pitch
- [rules/calculate-metadata.md](rules/calculate-metadata.md) - Dynamically set composition duration, dimensions, and props
- [rules/can-decode.md](rules/can-decode.md) - Check if a video can be decoded by the browser using Mediabunny
- [rules/charts.md](rules/charts.md) - Chart and data visualization patterns for Remotion
- [rules/compositions.md](rules/compositions.md) - Defining compositions, stills, folders, default props and dynamic metadata
- [rules/extract-frames.md](rules/extract-frames.md) - Extract frames from videos at specific timestamps using Mediabunny
- [rules/fonts.md](rules/fonts.md) - Loading Google Fonts and local fonts in Remotion
- [rules/get-audio-duration.md](rules/get-audio-duration.md) - Getting the duration of an audio file in seconds with Mediabunny
- [rules/get-video-dimensions.md](rules/get-video-dimensions.md) - Getting the width and height of a video file with Mediabunny
- [rules/get-video-duration.md](rules/get-video-duration.md) - Getting the duration of a video file in seconds with Mediabunny
- [rules/gifs.md](rules/gifs.md) - Displaying GIFs synchronized with Remotion's timeline
- [rules/images.md](rules/images.md) - Embedding images in Remotion using the Img component
- [rules/lottie.md](rules/lottie.md) - Embedding Lottie animations in Remotion
- [rules/measuring-dom-nodes.md](rules/measuring-dom-nodes.md) - Measuring DOM element dimensions in Remotion
- [rules/measuring-text.md](rules/measuring-text.md) - Measuring text dimensions, fitting text to containers, and checking overflow
- [rules/sequencing.md](rules/sequencing.md) - Sequencing patterns for Remotion - delay, trim, limit duration of items
- [rules/tailwind.md](rules/tailwind.md) - Using TailwindCSS in Remotion
- [rules/text-animations.md](rules/text-animations.md) - Typography and text animation patterns for Remotion
- [rules/timing.md](rules/timing.md) - Interpolation curves in Remotion - linear, easing, spring animations
- [rules/transitions.md](rules/transitions.md) - Scene transition patterns for Remotion
- [rules/transparent-videos.md](rules/transparent-videos.md) - Rendering out a video with transparency
- [rules/trimming.md](rules/trimming.md) - Trimming patterns for Remotion - cut the beginning or end of animations
- [rules/videos.md](rules/videos.md) - Embedding videos in Remotion - trimming, volume, speed, looping, pitch
- [rules/parameters.md](rules/parameters.md) - Make a video parametrizable by adding a Zod schema
- [rules/maps.md](rules/maps.md) - Add a map using Mapbox and animate it
