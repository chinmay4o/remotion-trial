/**
 * OVERLAPPING LAYERS
 * ==================
 * Z-depth compositions with overlapping elements.
 * Creates depth and visual hierarchy through layering.
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";

// ============================================
// TYPES
// ============================================

export interface LayerProps {
    children: React.ReactNode;
    zIndex?: number;

    // Position offset from center
    offsetX?: number; // pixels
    offsetY?: number; // pixels

    // Scale and opacity for depth effect
    scale?: number;
    blur?: number; // pixels, for depth-of-field effect

    // Animation
    animationDelay?: number;
    animateFrom?: "front" | "back" | "left" | "right" | "scale";
}

export interface OverlappingLayersProps {
    children: React.ReactNode;
    startFrame?: number;
    staggerDelay?: number;
    animateLayers?: boolean;

    // Depth effect settings
    depthEffect?: boolean;
    perspectiveOrigin?: string;
}

// ============================================
// LAYER COMPONENT
// ============================================

interface LayerInternalProps extends LayerProps {
    startFrame: number;
    layerIndex: number;
    staggerDelay: number;
    animate: boolean;
    totalLayers: number;
}

const Layer: React.FC<LayerInternalProps> = ({
    children,
    zIndex = 1,
    offsetX = 0,
    offsetY = 0,
    scale = 1,
    blur = 0,
    animationDelay = 0,
    animateFrom = "scale",
    startFrame,
    layerIndex,
    staggerDelay,
    animate,
    totalLayers,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const layerStartFrame = startFrame + layerIndex * staggerDelay + animationDelay;

    // Calculate animation progress
    const progress = animate
        ? spring({
            frame: Math.max(0, frame - layerStartFrame),
            fps,
            config: { damping: 15, stiffness: 80 },
        })
        : 1;

    // Calculate transform based on animation type
    let animTransform = "";
    let opacity = 1;

    if (animate && progress < 1) {
        switch (animateFrom) {
            case "front":
                animTransform = `translateZ(${200 * (1 - progress)}px)`;
                opacity = progress;
                break;
            case "back":
                animTransform = `translateZ(${-200 * (1 - progress)}px)`;
                opacity = progress;
                break;
            case "left":
                animTransform = `translateX(${-100 * (1 - progress)}px)`;
                opacity = progress;
                break;
            case "right":
                animTransform = `translateX(${100 * (1 - progress)}px)`;
                opacity = progress;
                break;
            case "scale":
            default:
                animTransform = `scale(${0.7 + 0.3 * progress})`;
                opacity = progress;
                break;
        }
    }

    const layerStyle: React.CSSProperties = {
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: `translate(-50%, -50%) translate(${offsetX}px, ${offsetY}px) scale(${scale}) ${animTransform}`,
        zIndex,
        opacity,
        filter: blur > 0 ? `blur(${blur}px)` : undefined,
    };

    if (frame < layerStartFrame) return null;

    return <div style={layerStyle}>{children}</div>;
};

// ============================================
// MAIN COMPONENT
// ============================================

export const OverlappingLayers: React.FC<OverlappingLayersProps> = ({
    children,
    startFrame = 0,
    staggerDelay = 8,
    animateLayers = true,
    depthEffect = true,
    perspectiveOrigin = "center",
}) => {
    const containerStyle: React.CSSProperties = {
        position: "absolute",
        inset: 0,
        perspective: depthEffect ? 1000 : undefined,
        perspectiveOrigin,
        transformStyle: "preserve-3d",
    };

    const childArray = React.Children.toArray(children);
    const totalLayers = childArray.length;

    // Wrap children with Layer if they aren't already
    const wrappedChildren = childArray.map((child, index) => {
        if (!React.isValidElement(child)) return child;

        // If child is already a Layer, enhance it
        if (child.type === Layer) {
            return React.cloneElement(child, {
                startFrame,
                layerIndex: index,
                staggerDelay,
                animate: animateLayers,
                totalLayers,
            } as LayerInternalProps);
        }

        // Wrap non-Layer children with default depth settings
        const depthOffset = (index - totalLayers / 2) * 30;
        return (
            <Layer
                key={index}
                startFrame={startFrame}
                layerIndex={index}
                staggerDelay={staggerDelay}
                animate={animateLayers}
                totalLayers={totalLayers}
                zIndex={index + 1}
                offsetX={depthOffset * 0.5}
                offsetY={depthOffset * 0.3}
                scale={1 - index * 0.02}
            >
                {child}
            </Layer>
        );
    });

    return <div style={containerStyle}>{wrappedChildren}</div>;
};

// ============================================
// PRESET COMPOSITIONS
// ============================================

interface CardStackProps {
    cards: React.ReactNode[];
    startFrame?: number;
    spreadX?: number;
    spreadY?: number;
    rotation?: number; // degrees between cards
}

export const CardStack: React.FC<CardStackProps> = ({
    cards,
    startFrame = 0,
    spreadX = 30,
    spreadY = 20,
    rotation = 5,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    return (
        <div style={{ position: "absolute", inset: 0, perspective: 1000 }}>
            {cards.map((card, index) => {
                const cardStartFrame = startFrame + index * 10;
                const progress = spring({
                    frame: Math.max(0, frame - cardStartFrame),
                    fps,
                    config: { damping: 15, stiffness: 80 },
                });

                if (frame < cardStartFrame) return null;

                return (
                    <div
                        key={index}
                        style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            transform: `translate(-50%, -50%) translate(${index * spreadX}px, ${index * spreadY}px) rotate(${index * rotation}deg) scale(${(1 - index * 0.05) * (0.8 + progress * 0.2)})`,
                            zIndex: cards.length - index,
                            opacity: progress,
                        }}
                    >
                        {card}
                    </div>
                );
            })}
        </div>
    );
};

interface ParallaxLayersProps {
    background: React.ReactNode;
    midground?: React.ReactNode;
    foreground: React.ReactNode;
    startFrame?: number;
}

export const ParallaxLayers: React.FC<ParallaxLayersProps> = ({
    background,
    midground,
    foreground,
    startFrame = 0,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const progress = spring({
        frame: Math.max(0, frame - startFrame),
        fps,
        config: { damping: 15, stiffness: 80 },
    });

    // Subtle parallax movement over time
    const parallaxOffset = Math.sin((frame - startFrame) * 0.02) * 10;

    if (frame < startFrame) return null;

    return (
        <div style={{ position: "absolute", inset: 0, perspective: 1000 }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) translateX(${parallaxOffset * 0.3}px) scale(1.1)`,
                    zIndex: 1,
                    filter: "blur(2px)",
                    opacity: progress,
                }}
            >
                {background}
            </div>
            {midground && (
                <div
                    style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        transform: `translate(-50%, -50%) translateX(${parallaxOffset * 0.6}px) scale(1.05)`,
                        zIndex: 2,
                        filter: "blur(0.5px)",
                        opacity: progress,
                    }}
                >
                    {midground}
                </div>
            )}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) translateX(${parallaxOffset}px)`,
                    zIndex: 3,
                    opacity: progress,
                }}
            >
                {foreground}
            </div>
        </div>
    );
};

interface FloatingElementsProps {
    elements: React.ReactNode[];
    startFrame?: number;
    floatAmplitude?: number;
}

export const FloatingElements: React.FC<FloatingElementsProps> = ({
    elements,
    startFrame = 0,
    floatAmplitude = 15,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    return (
        <div style={{ position: "absolute", inset: 0 }}>
            {elements.map((element, index) => {
                const elementStartFrame = startFrame + index * 5;
                const progress = spring({
                    frame: Math.max(0, frame - elementStartFrame),
                    fps,
                    config: { damping: 15, stiffness: 80 },
                });

                if (frame < elementStartFrame) return null;

                const floatOffset = Math.sin((frame - startFrame + index * 20) * 0.05) * floatAmplitude;
                const horizontalDrift = Math.cos((frame - startFrame + index * 30) * 0.03) * (floatAmplitude * 0.5);

                return (
                    <div
                        key={index}
                        style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            transform: `translate(-50%, -50%) translate(${horizontalDrift + (index - elements.length / 2) * 100}px, ${floatOffset}px) scale(${0.8 + progress * 0.2})`,
                            zIndex: index + 1,
                            opacity: progress,
                        }}
                    >
                        {element}
                    </div>
                );
            })}
        </div>
    );
};

// Export Layer for custom usage
export { Layer };

export default OverlappingLayers;
