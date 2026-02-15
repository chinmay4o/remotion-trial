/**
 * COMPOSED SCENE
 * ==============
 * Orchestrates multiple elements together in a scene.
 * Master timeline control and transition coordination.
 */

import React, { createContext, useContext } from "react";
import { useCurrentFrame, useVideoConfig, Sequence } from "remotion";
import { Choreographer, type ChoreographyConfig, type ElementTiming } from "./Choreographer";

// ============================================
// CONTEXT
// ============================================

interface SceneContextValue {
    sceneStartFrame: number;
    sceneDuration: number;
    choreographer?: Choreographer;
    getElementTiming: (index: number) => ElementTiming;
}

const SceneContext = createContext<SceneContextValue | null>(null);

export const useSceneContext = () => {
    const context = useContext(SceneContext);
    if (!context) {
        throw new Error("useSceneContext must be used within a ComposedScene");
    }
    return context;
};

// ============================================
// TYPES
// ============================================

export interface ComposedSceneProps {
    children: React.ReactNode;
    startFrame?: number;
    duration?: number;
    exitFrame?: number;

    // Choreography
    choreography?: Partial<ChoreographyConfig>;

    // Background
    backgroundColor?: string;
    backgroundGradient?: string;

    // Transitions
    enterTransition?: "fade" | "wipe" | "scale" | "none";
    exitTransition?: "fade" | "wipe" | "scale" | "none";
}

// ============================================
// MAIN COMPONENT
// ============================================

export const ComposedScene: React.FC<ComposedSceneProps> = ({
    children,
    startFrame = 0,
    duration = 150,
    exitFrame,
    choreography,
    backgroundColor,
    backgroundGradient,
    enterTransition = "fade",
    exitTransition = "fade",
}) => {
    const frame = useCurrentFrame();
    useVideoConfig(); // for consistency with Remotion patterns

    // Count children for choreography
    const childArray = React.Children.toArray(children);
    const elementCount = childArray.length;

    // Create choreographer
    const choreographyConfig: ChoreographyConfig = {
        startFrame,
        relationship: "cascade",
        staggerDelay: 8,
        baseDuration: 30,
        exitFrame: exitFrame ?? startFrame + duration - 20,
        exitReverse: true,
        ...choreography,
    };

    const choreographer = new Choreographer(choreographyConfig, elementCount);

    // Calculate scene progress
    const sceneProgress = Math.max(0, Math.min(1, (frame - startFrame) / 20));
    const actualExitFrame = exitFrame ?? startFrame + duration - 20;
    const exitProgress = frame >= actualExitFrame
        ? Math.min(1, (frame - actualExitFrame) / 20)
        : 0;

    // Calculate opacity based on transitions
    let opacity = 1;
    if (enterTransition === "fade") {
        opacity *= sceneProgress;
    }
    if (exitTransition === "fade") {
        opacity *= 1 - exitProgress;
    }

    // Calculate scale based on transitions
    let scale = 1;
    if (enterTransition === "scale") {
        scale *= 0.9 + sceneProgress * 0.1;
    }
    if (exitTransition === "scale") {
        scale *= 1 - exitProgress * 0.1;
    }

    // Don't render outside scene bounds
    if (frame < startFrame || frame > startFrame + duration) {
        return null;
    }

    const containerStyle: React.CSSProperties = {
        position: "absolute",
        inset: 0,
        backgroundColor,
        background: backgroundGradient || backgroundColor,
        opacity,
        transform: scale !== 1 ? `scale(${scale})` : undefined,
    };

    // Context value
    const contextValue: SceneContextValue = {
        sceneStartFrame: startFrame,
        sceneDuration: duration,
        choreographer,
        getElementTiming: (index: number) => choreographer.getElementTiming(index),
    };

    // Children are rendered as-is; use SceneElement wrapper for timing
    const timedChildren = childArray;

    return (
        <SceneContext.Provider value={contextValue}>
            <div style={containerStyle}>{timedChildren}</div>
        </SceneContext.Provider>
    );
};

// ============================================
// SCENE ELEMENT WRAPPER
// ============================================

interface SceneElementProps {
    children: React.ReactNode;
    index?: number;
    customTiming?: Partial<ElementTiming>;
}

export const SceneElement: React.FC<SceneElementProps> = ({
    children,
    index = 0,
    customTiming,
}) => {
    const frame = useCurrentFrame();
    useVideoConfig(); // for consistency

    let timing: ElementTiming;

    try {
        const context = useSceneContext();
        timing = { ...context.getElementTiming(index), ...customTiming };
    } catch {
        // Not in a scene context, use custom timing or defaults
        timing = {
            startFrame: customTiming?.startFrame ?? 0,
            duration: customTiming?.duration ?? 30,
            exitFrame: customTiming?.exitFrame,
            index,
            total: 1,
        };
    }

    const { startFrame, exitFrame } = timing;

    // Calculate visibility
    if (frame < startFrame) return null;

    // Calculate progress
    const enterProgress = Math.min(1, (frame - startFrame) / 15);
    const exitProgress = exitFrame && frame >= exitFrame
        ? Math.min(1, (frame - exitFrame) / 15)
        : 0;

    if (exitProgress >= 1) return null;

    const style: React.CSSProperties = {
        opacity: enterProgress * (1 - exitProgress),
        transform: `translateY(${20 * (1 - enterProgress)}px)`,
    };

    return <div style={style}>{children}</div>;
};

// ============================================
// SCENE SEQUENCES
// ============================================

interface SequencedScenesProps {
    scenes: Array<{
        content: React.ReactNode;
        duration: number;
        backgroundColor?: string;
        backgroundGradient?: string;
    }>;
    transitionDuration?: number;
}

export const SequencedScenes: React.FC<SequencedScenesProps> = ({
    scenes,
    transitionDuration = 20,
}) => {
    let currentFrame = 0;

    return (
        <>
            {scenes.map((scene, index) => {
                const sceneStart = currentFrame;
                currentFrame += scene.duration;

                return (
                    <Sequence
                        key={index}
                        from={sceneStart}
                        durationInFrames={scene.duration + transitionDuration}
                    >
                        <ComposedScene
                            duration={scene.duration}
                            backgroundColor={scene.backgroundColor}
                            backgroundGradient={scene.backgroundGradient}
                            exitFrame={scene.duration - transitionDuration}
                        >
                            {scene.content}
                        </ComposedScene>
                    </Sequence>
                );
            })}
        </>
    );
};

export default ComposedScene;
