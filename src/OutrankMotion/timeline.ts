/**
 * OUTRANK MOTION - TIMELINE SYSTEM
 * ==================================
 * Automatically calculates frame ranges for sections with OVERLAP support.
 * Sections overlap to ensure smooth transitions with no blank screens.
 */

import { ANIMATION } from "./designSystem";

// ============================================
// TYPES
// ============================================

export interface SectionDefinition {
    id: string;
    duration: number; // Duration in seconds
}

export interface SectionTiming {
    id: string;
    startFrame: number;
    endFrame: number;
    duration: number; // in frames
    // Content should enter after this frame (after buffer)
    contentEnterStart: number;
    // Content should START exiting before this frame
    contentExitStart: number;
    // The next section starts at this frame (overlap)
    overlapStartFrame: number;
}

export interface TimelineConfig {
    fps: number;
    sections: SectionDefinition[];
    // Overlap time between sections (in seconds) - next section starts this much before current ends
    overlap?: number;
    // Time for content to enter at start of section (in seconds)
    enterTime?: number;
    // Time for content to exit at end of section (in seconds)
    exitTime?: number;
    // Legacy: buffer time between sections (use overlap instead)
    sectionBuffer?: number;
}

// ============================================
// TIMELINE CALCULATOR
// ============================================

/**
 * Calculates frame timing for all sections with OVERLAP support
 *
 * With overlap, sections start before the previous one ends:
 * Section A: |=======EXIT====|
 * Section B:       |====ENTER=======|
 *                  ↑ overlap zone
 *
 * This ensures no blank screens between sections.
 */
export function calculateTimeline(config: TimelineConfig): SectionTiming[] {
    const {
        fps,
        sections,
        overlap = 0.5,            // 0.5s overlap (next starts before current ends)
        enterTime = 0.2,          // 0.2s for elements to enter
        exitTime = 0.6,           // 0.6s for elements to exit
        sectionBuffer,            // Legacy support
    } = config;

    // If sectionBuffer is provided, use old behavior (for backward compatibility)
    const useOverlap = sectionBuffer === undefined;
    const overlapFrames = Math.round(overlap * fps);
    const bufferFrames = sectionBuffer ? Math.round(sectionBuffer * fps) : 0;
    const enterFrames = Math.round(enterTime * fps);
    const exitFrames = Math.round(exitTime * fps);

    const timeline: SectionTiming[] = [];
    let currentFrame = 0;

    for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        const durationFrames = Math.round(section.duration * fps);
        const isLastSection = i === sections.length - 1;

        // Calculate when the next section will start (overlap point)
        const overlapStartFrame = currentFrame + durationFrames - (useOverlap ? overlapFrames : 0);

        timeline.push({
            id: section.id,
            startFrame: currentFrame,
            endFrame: currentFrame + durationFrames,
            duration: durationFrames,
            // Content enters after a small buffer from section start
            contentEnterStart: currentFrame + enterFrames,
            // Content should START exiting before the overlap begins
            // This ensures elements exit as the next section enters
            contentExitStart: useOverlap
                ? overlapStartFrame - (exitFrames - overlapFrames)
                : currentFrame + durationFrames - exitFrames,
            // When the next section starts overlapping
            overlapStartFrame: isLastSection ? currentFrame + durationFrames : overlapStartFrame,
        });

        // Move to next section
        if (useOverlap) {
            // With overlap, next section starts before current ends
            currentFrame = overlapStartFrame;
        } else {
            // Legacy: buffer between sections
            currentFrame += durationFrames + bufferFrames;
        }
    }

    return timeline;
}

/**
 * Calculate timeline with overlap (preferred method)
 */
export function calculateTimelineWithOverlap(
    fps: number,
    sections: SectionDefinition[],
    overlapSeconds: number = 0.5
): SectionTiming[] {
    return calculateTimeline({
        fps,
        sections,
        overlap: overlapSeconds,
        enterTime: 0.2,
        exitTime: 0.6,
    });
}

/**
 * Get a specific section's timing
 */
export function getSection(
    timeline: SectionTiming[],
    sectionId: string
): SectionTiming | undefined {
    return timeline.find((s) => s.id === sectionId);
}

/**
 * Get total duration of timeline in frames
 */
export function getTotalFrames(timeline: SectionTiming[]): number {
    const lastSection = timeline[timeline.length - 1];
    return lastSection ? lastSection.endFrame : 0;
}

// ============================================
// ELEMENT TIMING HELPERS
// ============================================

export interface ElementTiming {
    startFrame: number;
    exitFrame: number;
}

/**
 * Calculate element timing within a section
 *
 * @param section - The section this element belongs to
 * @param enterDelay - Delay after section content start (in frames)
 * @param exitEarly - How many frames before section exit to start exiting (0 = exit with section)
 */
export function getElementTiming(
    section: SectionTiming,
    enterDelay: number = 0,
    exitEarly: number = 0
): ElementTiming {
    return {
        startFrame: section.startFrame + enterDelay,
        exitFrame: section.contentExitStart - exitEarly,
    };
}

/**
 * Calculate staggered timing for multiple elements
 *
 * @param section - The section these elements belong to
 * @param count - Number of elements
 * @param staggerDelay - Delay between each element (in frames)
 * @param initialDelay - Delay for first element (in frames)
 */
export function getStaggeredTiming(
    section: SectionTiming,
    count: number,
    staggerDelay: number = ANIMATION.duration.stagger,
    initialDelay: number = 0
): ElementTiming[] {
    const timings: ElementTiming[] = [];

    for (let i = 0; i < count; i++) {
        const enterDelay = initialDelay + i * staggerDelay;
        // Elements exit in reverse order (last in, first out) or together
        // Here we exit together for cleaner transitions
        timings.push({
            startFrame: section.startFrame + enterDelay,
            exitFrame: section.contentExitStart,
        });
    }

    return timings;
}

// ============================================
// OUTRANK VIDEO TIMELINE
// ============================================

/**
 * Pre-defined timeline for the Outrank motion video
 */
export const OUTRANK_SECTIONS: SectionDefinition[] = [
    { id: "intro", duration: 3.5 },
    { id: "problem", duration: 4 },
    { id: "solution", duration: 3 },
    { id: "feature1", duration: 3 },
    { id: "feature2", duration: 3 },
    { id: "feature3", duration: 3 },
    { id: "integrations", duration: 3.5 },
    { id: "benefits", duration: 4 },
    { id: "audience", duration: 4 },
    { id: "cta", duration: 4 },
];

/**
 * Create the Outrank timeline with smooth overlapping transitions
 */
export function createOutrankTimeline(fps: number = 30): SectionTiming[] {
    return calculateTimeline({
        fps,
        sections: OUTRANK_SECTIONS,
        overlap: 0.5,        // 0.5s overlap between sections (no gaps!)
        enterTime: 0.2,      // 0.2s for enter buffer
        exitTime: 0.6,       // 0.6s for exit animations
    });
}

// ============================================
// DEBUG HELPER
// ============================================

/**
 * Print timeline for debugging (shows overlap zones)
 */
export function printTimeline(timeline: SectionTiming[], fps: number): void {
    console.log("\n=== TIMELINE WITH OVERLAP ===\n");
    for (let i = 0; i < timeline.length; i++) {
        const section = timeline[i];
        const startSec = (section.startFrame / fps).toFixed(2);
        const endSec = (section.endFrame / fps).toFixed(2);
        const exitStartSec = (section.contentExitStart / fps).toFixed(2);
        const overlapSec = (section.overlapStartFrame / fps).toFixed(2);

        console.log(`${section.id}:`);
        console.log(`  Range: ${startSec}s - ${endSec}s (frames ${section.startFrame}-${section.endFrame})`);
        console.log(`  Exit starts: ${exitStartSec}s | Next enters: ${overlapSec}s`);

        if (i < timeline.length - 1) {
            const nextSection = timeline[i + 1];
            const overlapDuration = section.endFrame - nextSection.startFrame;
            if (overlapDuration > 0) {
                console.log(`  Overlap with ${nextSection.id}: ${(overlapDuration / fps).toFixed(2)}s`);
            }
        }
        console.log("");
    }
    console.log(`Total: ${getTotalFrames(timeline)} frames (${(getTotalFrames(timeline) / fps).toFixed(2)}s)\n`);
}
