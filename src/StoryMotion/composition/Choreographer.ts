/**
 * CHOREOGRAPHER
 * =============
 * Orchestrates multiple elements with coordinated timing.
 * Elements animate in relation to each other, not independently.
 *
 * Key concepts:
 * - Leader/follower relationships
 * - Staggered sequences
 * - Synchronized groups
 * - Cascading animations
 */

// ============================================
// TYPES
// ============================================

export type TimingRelationship =
    | "simultaneous"   // All start together
    | "sequential"     // One after another
    | "staggered"      // Overlapping sequence
    | "cascade"        // Quick successive starts
    | "alternate"      // Every other element
    | "random";        // Random delays (within bounds)

export type DurationMode =
    | "fixed"          // All same duration
    | "proportional"   // Duration based on content
    | "variable";      // Each element different

export interface ChoreographyConfig {
    startFrame: number;
    relationship: TimingRelationship;

    // Timing
    staggerDelay?: number;      // frames between starts
    overlapPercent?: number;    // for staggered (0-100)
    totalDuration?: number;     // frames for entire sequence

    // Duration
    durationMode?: DurationMode;
    baseDuration?: number;      // base duration per element

    // Animation style
    easeIn?: boolean;           // slow start
    easeOut?: boolean;          // slow end

    // Exit timing
    exitFrame?: number;
    exitStagger?: number;
    exitReverse?: boolean;      // last in, first out
}

export interface ElementTiming {
    startFrame: number;
    duration: number;
    exitFrame?: number;
    index: number;
    total: number;
}

// ============================================
// CHOREOGRAPHER CLASS
// ============================================

export class Choreographer {
    private config: ChoreographyConfig;
    private elementCount: number;

    constructor(config: ChoreographyConfig, elementCount: number) {
        this.config = {
            staggerDelay: 5,
            overlapPercent: 50,
            durationMode: "fixed",
            baseDuration: 30,
            easeIn: false,
            easeOut: false,
            exitReverse: true,
            ...config,
        };
        this.elementCount = elementCount;
    }

    /**
     * Get timing for a specific element
     */
    getElementTiming(index: number): ElementTiming {
        const { startFrame, relationship, exitFrame, exitStagger, exitReverse } = this.config;

        let elementStart: number;
        let duration = this.config.baseDuration!;

        switch (relationship) {
            case "simultaneous":
                elementStart = startFrame;
                break;

            case "sequential":
                elementStart = startFrame + index * duration;
                break;

            case "staggered": {
                const overlap = (this.config.overlapPercent! / 100) * duration;
                elementStart = startFrame + index * (duration - overlap);
                break;
            }

            case "cascade":
                elementStart = startFrame + index * this.config.staggerDelay!;
                break;

            case "alternate":
                // Even indices first, then odd
                const isEven = index % 2 === 0;
                const halfCount = Math.ceil(this.elementCount / 2);
                const adjustedIndex = isEven ? index / 2 : halfCount + Math.floor(index / 2);
                elementStart = startFrame + adjustedIndex * this.config.staggerDelay!;
                break;

            case "random":
                // Deterministic "random" based on index
                const pseudoRandom = Math.sin(index * 12345) * 0.5 + 0.5;
                const maxDelay = this.config.staggerDelay! * this.elementCount;
                elementStart = startFrame + Math.floor(pseudoRandom * maxDelay);
                break;

            default:
                elementStart = startFrame + index * this.config.staggerDelay!;
        }

        // Apply easing to start times
        if (this.config.easeIn && index < this.elementCount / 2) {
            const easeFactor = Math.pow(index / (this.elementCount / 2), 2);
            elementStart = startFrame + (elementStart - startFrame) * easeFactor;
        }
        if (this.config.easeOut && index >= this.elementCount / 2) {
            const remaining = this.elementCount - index - 1;
            const easeFactor = 1 - Math.pow(remaining / (this.elementCount / 2), 2);
            const baseDelay = elementStart - startFrame;
            elementStart = startFrame + baseDelay * easeFactor;
        }

        // Calculate exit timing
        let elementExit: number | undefined;
        if (exitFrame !== undefined) {
            if (exitReverse) {
                // Last in, first out
                const reverseIndex = this.elementCount - 1 - index;
                elementExit = exitFrame + reverseIndex * (exitStagger || this.config.staggerDelay!);
            } else {
                // Same order as entry
                elementExit = exitFrame + index * (exitStagger || this.config.staggerDelay!);
            }
        }

        return {
            startFrame: Math.round(elementStart),
            duration,
            exitFrame: elementExit ? Math.round(elementExit) : undefined,
            index,
            total: this.elementCount,
        };
    }

    /**
     * Get timing for all elements
     */
    getAllTimings(): ElementTiming[] {
        return Array.from({ length: this.elementCount }, (_, i) =>
            this.getElementTiming(i)
        );
    }

    /**
     * Get the total duration of the choreographed sequence
     */
    getTotalDuration(): number {
        const timings = this.getAllTimings();
        const lastTiming = timings[timings.length - 1];
        return lastTiming.startFrame + lastTiming.duration - this.config.startFrame;
    }

    /**
     * Get the frame when all elements have started
     */
    getAllStartedFrame(): number {
        const timings = this.getAllTimings();
        return Math.max(...timings.map(t => t.startFrame));
    }

    /**
     * Get the frame when all elements have finished (including exits)
     */
    getAllFinishedFrame(): number {
        const timings = this.getAllTimings();
        return Math.max(...timings.map(t =>
            (t.exitFrame || t.startFrame) + t.duration
        ));
    }
}

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Create a simple cascade choreography
 */
export function createCascade(
    startFrame: number,
    elementCount: number,
    staggerDelay: number = 5,
    exitFrame?: number
): Choreographer {
    return new Choreographer(
        {
            startFrame,
            relationship: "cascade",
            staggerDelay,
            exitFrame,
            exitReverse: true,
        },
        elementCount
    );
}

/**
 * Create a staggered overlap choreography
 */
export function createStaggered(
    startFrame: number,
    elementCount: number,
    baseDuration: number = 30,
    overlapPercent: number = 50,
    exitFrame?: number
): Choreographer {
    return new Choreographer(
        {
            startFrame,
            relationship: "staggered",
            baseDuration,
            overlapPercent,
            exitFrame,
        },
        elementCount
    );
}

/**
 * Create a simultaneous choreography
 */
export function createSimultaneous(
    startFrame: number,
    elementCount: number,
    exitFrame?: number
): Choreographer {
    return new Choreographer(
        {
            startFrame,
            relationship: "simultaneous",
            exitFrame,
        },
        elementCount
    );
}

/**
 * Create a sequential choreography (one after another)
 */
export function createSequential(
    startFrame: number,
    elementCount: number,
    baseDuration: number = 30,
    exitFrame?: number
): Choreographer {
    return new Choreographer(
        {
            startFrame,
            relationship: "sequential",
            baseDuration,
            exitFrame,
        },
        elementCount
    );
}

// ============================================
// TIMING UTILITIES
// ============================================

/**
 * Calculate frame for a percentage of a duration
 */
export function frameAt(startFrame: number, duration: number, percent: number): number {
    return Math.round(startFrame + duration * (percent / 100));
}

/**
 * Calculate duration from seconds to frames
 */
export function secondsToFrames(seconds: number, fps: number = 30): number {
    return Math.round(seconds * fps);
}

/**
 * Create timing intervals
 */
export function createIntervals(
    startFrame: number,
    count: number,
    intervalFrames: number
): number[] {
    return Array.from({ length: count }, (_, i) => startFrame + i * intervalFrames);
}

/**
 * Get beat frames for rhythmic animations (based on BPM)
 */
export function getBeatFrames(
    startFrame: number,
    bpm: number,
    beatCount: number,
    fps: number = 30
): number[] {
    const framesPerBeat = (60 / bpm) * fps;
    return Array.from({ length: beatCount }, (_, i) =>
        Math.round(startFrame + i * framesPerBeat)
    );
}

export default Choreographer;
