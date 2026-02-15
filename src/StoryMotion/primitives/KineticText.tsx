/**
 * KINETIC TEXT
 * ============
 * Character-by-character animation control for premium motion graphics.
 * Unlike FlyingText which animates the whole block, this gives each
 * character its own animation timeline.
 *
 * Modes:
 * - wave: Characters ripple through like a wave
 * - cascade: Characters fall/rise in sequence
 * - scatter: Characters explode from/converge to a point
 * - reveal: Characters appear through a clip-path mask
 * - typewriter: Characters appear with cursor effect
 * - glitch: Characters randomly offset/flicker
 * - bounce: Individual character bounces
 * - custom: Full control over each character
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";

// ============================================
// TYPES
// ============================================

export type KineticMode =
    | "wave"
    | "cascade"
    | "scatter"
    | "reveal"
    | "typewriter"
    | "glitch"
    | "bounce"
    | "custom";

export interface CharacterTransform {
    x?: number;
    y?: number;
    rotation?: number;
    scale?: number;
    opacity?: number;
    blur?: number;
}

export interface KineticTextProps {
    text: string;
    startFrame: number;
    exitFrame?: number;
    mode?: KineticMode;
    characterDelay?: number; // frames between each character
    wordMode?: boolean; // animate words instead of characters

    // Typography
    fontSize?: number;
    fontWeight?: number;
    color?: string;
    gradient?: string; // CSS gradient string
    letterSpacing?: number;

    // Positioning
    x?: number;
    y?: number;
    align?: "left" | "center" | "right";

    // Animation options per mode
    waveAmplitude?: number; // for wave mode
    scatterRadius?: number; // for scatter mode
    glitchIntensity?: number; // for glitch mode

    // Exit animation
    exitMode?: KineticMode | "fadeUp" | "fadeOut";

    // Custom character overrides
    characterOverrides?: Map<number, CharacterTransform>;
}

// ============================================
// HELPER FUNCTIONS
// ============================================

const splitText = (text: string, wordMode: boolean): string[] => {
    if (wordMode) {
        return text.split(" ");
    }
    return text.split("");
};

// ============================================
// CHARACTER COMPONENT
// ============================================

interface CharacterProps {
    char: string;
    index: number;
    totalChars: number;
    frame: number;
    startFrame: number;
    exitFrame: number;
    fps: number;
    mode: KineticMode;
    characterDelay: number;
    fontSize: number;
    fontWeight: number;
    color: string;
    gradient?: string;
    letterSpacing: number;
    waveAmplitude: number;
    scatterRadius: number;
    glitchIntensity: number;
    exitMode: string;
    isWord: boolean;
    override?: CharacterTransform;
}

const Character: React.FC<CharacterProps> = ({
    char,
    index,
    totalChars,
    frame,
    startFrame,
    exitFrame,
    fps,
    mode,
    characterDelay,
    fontSize,
    fontWeight,
    color,
    gradient,
    letterSpacing,
    waveAmplitude,
    scatterRadius,
    glitchIntensity,
    exitMode,
    isWord,
    override,
}) => {
    // Calculate this character's start frame
    const charStartFrame = startFrame + index * characterDelay;
    const charExitFrame = exitFrame - (totalChars - index - 1) * (characterDelay / 2);

    // Early return if not yet visible
    if (frame < charStartFrame) return null;

    // Calculate enter progress
    const enterProgress = spring({
        frame: frame - charStartFrame,
        fps,
        config: { damping: 12, stiffness: 100 },
    });

    // Calculate exit progress
    const isExiting = frame >= charExitFrame && exitFrame > 0;
    const exitProgress = isExiting
        ? spring({
            frame: frame - charExitFrame,
            fps,
            config: { damping: 15, stiffness: 120 },
        })
        : 0;

    // Calculate transforms based on mode
    let transform: CharacterTransform = {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        opacity: 1,
        blur: 0,
    };

    switch (mode) {
        case "wave":
            // Wave effect - characters ripple up and down
            const waveOffset = Math.sin((frame - charStartFrame) * 0.15 + index * 0.5);
            transform.y = (1 - enterProgress) * 50 + waveOffset * waveAmplitude * enterProgress;
            transform.opacity = enterProgress;
            break;

        case "cascade":
            // Cascade - characters fall from above in sequence
            transform.y = (1 - enterProgress) * -100;
            transform.rotation = (1 - enterProgress) * -20;
            transform.opacity = enterProgress;
            break;

        case "scatter":
            // Scatter - characters converge from random positions
            const angle = (index / totalChars) * Math.PI * 2 + index * 0.5;
            const radius = scatterRadius * (1 - enterProgress);
            transform.x = Math.cos(angle) * radius;
            transform.y = Math.sin(angle) * radius;
            transform.rotation = (1 - enterProgress) * (index % 2 === 0 ? 180 : -180);
            transform.scale = 0.5 + enterProgress * 0.5;
            transform.opacity = enterProgress;
            break;

        case "reveal":
            // Reveal - characters clip in from bottom
            transform.y = (1 - enterProgress) * fontSize * 0.8;
            transform.opacity = enterProgress;
            break;

        case "typewriter":
            // Typewriter - instant appear with slight bounce
            const typeProgress = spring({
                frame: frame - charStartFrame,
                fps,
                config: { damping: 8, stiffness: 200 },
            });
            transform.scale = typeProgress;
            transform.opacity = frame >= charStartFrame ? 1 : 0;
            break;

        case "glitch":
            // Glitch - random offset and flicker
            const glitchSeed = Math.sin(frame * 0.5 + index * 100);
            const glitchActive = Math.random() < 0.1 && enterProgress > 0.8;
            transform.x = glitchActive ? glitchSeed * glitchIntensity : 0;
            transform.y = (1 - enterProgress) * 30 + (glitchActive ? glitchSeed * glitchIntensity * 0.5 : 0);
            transform.opacity = enterProgress * (glitchActive ? 0.7 : 1);
            break;

        case "bounce":
            // Bounce - characters bounce in from below
            const bounceProgress = spring({
                frame: frame - charStartFrame,
                fps,
                config: { damping: 8, stiffness: 150 },
            });
            transform.y = (1 - bounceProgress) * 80;
            transform.scale = 0.5 + bounceProgress * 0.5;
            transform.opacity = bounceProgress;
            break;

        case "custom":
        default:
            // Use override or default fade in
            transform.opacity = enterProgress;
            transform.y = (1 - enterProgress) * 30;
            break;
    }

    // Apply override if provided
    if (override) {
        transform = { ...transform, ...override };
    }

    // Apply exit animation
    if (isExiting) {
        switch (exitMode) {
            case "fadeUp":
                transform.y = (transform.y || 0) - exitProgress * 50;
                transform.opacity = (transform.opacity || 1) * (1 - exitProgress);
                break;
            case "fadeOut":
                transform.opacity = (transform.opacity || 1) * (1 - exitProgress);
                break;
            case "scatter":
                const exitAngle = (index / totalChars) * Math.PI * 2;
                transform.x = (transform.x || 0) + Math.cos(exitAngle) * exitProgress * scatterRadius;
                transform.y = (transform.y || 0) + Math.sin(exitAngle) * exitProgress * scatterRadius;
                transform.opacity = (transform.opacity || 1) * (1 - exitProgress);
                break;
            default:
                transform.opacity = (transform.opacity || 1) * (1 - exitProgress);
        }
    }

    // Don't render if fully invisible
    if ((transform.opacity || 0) <= 0) return null;

    const style: React.CSSProperties = {
        display: "inline-block",
        transform: `translate(${transform.x}px, ${transform.y}px) rotate(${transform.rotation}deg) scale(${transform.scale})`,
        opacity: transform.opacity,
        filter: transform.blur ? `blur(${transform.blur}px)` : undefined,
        fontSize,
        fontWeight,
        color: gradient ? undefined : color,
        letterSpacing: isWord ? undefined : letterSpacing,
        marginRight: isWord ? "0.3em" : undefined,
        whiteSpace: "pre",
    };

    if (gradient) {
        Object.assign(style, {
            background: gradient,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
        });
    }

    return <span style={style}>{char}</span>;
};

// ============================================
// MAIN COMPONENT
// ============================================

export const KineticText: React.FC<KineticTextProps> = ({
    text,
    startFrame,
    exitFrame = Infinity,
    mode = "cascade",
    characterDelay = 3,
    wordMode = false,
    fontSize = 72,
    fontWeight = 700,
    color = "#0f0f0f",
    gradient,
    letterSpacing = -2,
    x = 0,
    y = 0,
    align = "center",
    waveAmplitude = 10,
    scatterRadius = 200,
    glitchIntensity = 20,
    exitMode = "fadeUp",
    characterOverrides,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const chars = splitText(text, wordMode);

    // Don't render if completely before start
    if (frame < startFrame) return null;

    // Calculate alignment offset
    const alignStyle: React.CSSProperties = {
        position: "absolute",
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: "translate(-50%, -50%)",
        display: "flex",
        justifyContent: align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start",
        alignItems: "baseline",
        whiteSpace: "nowrap",
    };

    return (
        <div style={alignStyle}>
            {chars.map((char, index) => (
                <Character
                    key={index}
                    char={char}
                    index={index}
                    totalChars={chars.length}
                    frame={frame}
                    startFrame={startFrame}
                    exitFrame={exitFrame}
                    fps={fps}
                    mode={mode}
                    characterDelay={characterDelay}
                    fontSize={fontSize}
                    fontWeight={fontWeight}
                    color={color}
                    gradient={gradient}
                    letterSpacing={letterSpacing}
                    waveAmplitude={waveAmplitude}
                    scatterRadius={scatterRadius}
                    glitchIntensity={glitchIntensity}
                    exitMode={exitMode}
                    isWord={wordMode}
                    override={characterOverrides?.get(index)}
                />
            ))}
        </div>
    );
};

// ============================================
// PRESET COMPONENTS
// ============================================

interface PresetProps {
    text: string;
    startFrame: number;
    exitFrame?: number;
    fontSize?: number;
    color?: string;
    x?: number;
    y?: number;
}

export const WaveText: React.FC<PresetProps> = (props) => (
    <KineticText {...props} mode="wave" />
);

export const CascadeText: React.FC<PresetProps> = (props) => (
    <KineticText {...props} mode="cascade" />
);

export const TypewriterText: React.FC<PresetProps> = (props) => (
    <KineticText {...props} mode="typewriter" characterDelay={2} />
);

export const ScatterText: React.FC<PresetProps> = (props) => (
    <KineticText {...props} mode="scatter" />
);

export const GlitchText: React.FC<PresetProps> = (props) => (
    <KineticText {...props} mode="glitch" />
);

export default KineticText;
