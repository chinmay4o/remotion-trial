/**
 * STORYMOTION
 * ===========
 * Storytelling-driven video generation system.
 *
 * This replaces the template-driven approach with one where:
 * 1. Narrative drives structure (story arc determines visuals)
 * 2. Each video is UNIQUE (different visual treatments per product)
 * 3. Advanced motion graphics (kinetic typography, reveals, 3D)
 * 4. Elements choreographed together (not independently animated)
 *
 * Usage:
 * ```tsx
 * import {
 *   // Primitives
 *   KineticText, ClipPathReveal, SVGPathAnimator, Transform3D, ColorAnimator,
 *
 *   // Layouts
 *   SplitScreen, AsymmetricLayout, GridLayout, OverlappingLayers,
 *
 *   // Story
 *   MomentType, NARRATIVE_ARCS, VISUAL_METAPHORS,
 *
 *   // Composition
 *   Choreographer, ComposedScene, Moment,
 * } from './StoryMotion';
 * ```
 */

// ============================================
// PRIMITIVES
// ============================================
// Advanced animation building blocks

export * from "./primitives";

// ============================================
// LAYOUTS
// ============================================
// Varied compositional layouts

export * from "./layouts";

// ============================================
// STORY
// ============================================
// Storytelling framework

export * from "./story";

// ============================================
// COMPOSITION
// ============================================
// Orchestration and coordination

export * from "./composition";
