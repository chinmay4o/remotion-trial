/**
 * TYPEWRITER ANIMATION
 * =====================
 * Text appears character by character
 * Used for: revealing information, building anticipation
 *
 * From analysis:
 * - Character-by-character appearance
 * - Linear timing
 * - Optional cursor effect
 */

import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS, TYPOGRAPHY, PATTERNS } from "../designSystem";

interface TypewriterProps {
    text: string;
    startFrame: number;
    charDelay?: number;  // frames per character
    showCursor?: boolean;
    cursorBlinkSpeed?: number;
    fontSize?: number;
    fontWeight?: number;
    color?: string;
    style?: React.CSSProperties;
}

export const Typewriter: React.FC<TypewriterProps> = ({
    text,
    startFrame,
    charDelay = PATTERNS.typewriter.charDelay,
    showCursor = true,
    cursorBlinkSpeed = 15,  // frames per blink
    fontSize = TYPOGRAPHY.sizes.headline,
    fontWeight = TYPOGRAPHY.weights.bold,
    color = COLORS.white,
    style = {},
}) => {
    const frame = useCurrentFrame();

    // Calculate how many characters to show
    const elapsed = Math.max(0, frame - startFrame);
    const charsToShow = Math.floor(elapsed / charDelay);
    const visibleText = text.slice(0, Math.min(charsToShow, text.length));

    // Cursor blink effect
    const cursorVisible = showCursor &&
        charsToShow < text.length &&
        Math.floor(elapsed / cursorBlinkSpeed) % 2 === 0;

    // Animation complete check
    const isComplete = charsToShow >= text.length;

    return (
        <span
            style={{
                fontFamily: TYPOGRAPHY.fontFamily,
                fontSize,
                fontWeight,
                color,
                display: "inline-block",
                ...style,
            }}
        >
            {visibleText}
            {!isComplete && cursorVisible && (
                <span
                    style={{
                        display: "inline-block",
                        width: "3px",
                        height: "1em",
                        backgroundColor: color,
                        marginLeft: "2px",
                        verticalAlign: "middle",
                    }}
                />
            )}
        </span>
    );
};

// Word-by-word variant (from Outrank video)
interface WordByWordProps {
    text: string;
    startFrame: number;
    wordDelay?: number;  // frames between words
    fadeDuration?: number;
    fontSize?: number;
    fontWeight?: number;
    color?: string;
    style?: React.CSSProperties;
}

export const WordByWord: React.FC<WordByWordProps> = ({
    text,
    startFrame,
    wordDelay = 8,
    fadeDuration = 10,
    fontSize = TYPOGRAPHY.sizes.headline,
    fontWeight = TYPOGRAPHY.weights.bold,
    color = COLORS.white,
    style = {},
}) => {
    const frame = useCurrentFrame();
    const words = text.split(" ");

    return (
        <span
            style={{
                fontFamily: TYPOGRAPHY.fontFamily,
                fontSize,
                fontWeight,
                display: "inline-block",
                ...style,
            }}
        >
            {words.map((word, index) => {
                const wordStart = startFrame + index * wordDelay;
                const opacity = interpolate(
                    frame,
                    [wordStart, wordStart + fadeDuration],
                    [0, 1],
                    {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                    }
                );

                const translateY = interpolate(
                    frame,
                    [wordStart, wordStart + fadeDuration],
                    [10, 0],
                    {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                    }
                );

                return (
                    <span
                        key={index}
                        style={{
                            display: "inline-block",
                            opacity,
                            transform: `translateY(${translateY}px)`,
                            color,
                            marginRight: "0.3em",
                        }}
                    >
                        {word}
                    </span>
                );
            })}
        </span>
    );
};

export default Typewriter;
