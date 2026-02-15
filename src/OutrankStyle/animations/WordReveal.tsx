/**
 * WORD REVEAL ANIMATION
 * =====================
 * Word-by-word sequential reveal
 * Used for: "Getting traffic", "exactly what your customers"
 *
 * From analysis:
 * - Words appear one at a time
 * - ~6 frames between words
 * - Simple fade-in per word
 */

import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS, TYPOGRAPHY, TIMING } from "../designSystem";

interface WordRevealProps {
    text: string;
    startFrame?: number;
    framesPerWord?: number;
    color?: string;
    size?: number;
    weight?: number;
}

export const WordReveal: React.FC<WordRevealProps> = ({
    text,
    startFrame = 0,
    framesPerWord = TIMING.animation.wordReveal,
    color = COLORS.textWhite,
    size = TYPOGRAPHY.sizes.large,
    weight = TYPOGRAPHY.weights.bold,
}) => {
    const frame = useCurrentFrame();
    const words = text.split(" ");

    return (
        <div
            style={{
                fontFamily: TYPOGRAPHY.fontFamily,
                fontSize: size,
                fontWeight: weight,
                color,
                textAlign: "center",
                lineHeight: 1.2,
            }}
        >
            {words.map((word, index) => {
                const wordStartFrame = startFrame + index * framesPerWord;

                // Fade in and slight slide up
                const opacity = interpolate(
                    frame,
                    [wordStartFrame, wordStartFrame + 5],
                    [0, 1],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );

                const translateY = interpolate(
                    frame,
                    [wordStartFrame, wordStartFrame + 5],
                    [10, 0],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );

                return (
                    <span
                        key={index}
                        style={{
                            opacity,
                            transform: `translateY(${translateY}px)`,
                            display: "inline-block",
                            marginRight: index < words.length - 1 ? "0.3em" : 0,
                        }}
                    >
                        {word}
                    </span>
                );
            })}
        </div>
    );
};

// ============================================
// WORD REVEAL WITH HIGHLIGHT
// Specific word appears in accent color
// ============================================
interface WordRevealHighlightProps extends WordRevealProps {
    highlightWord: string;
    highlightColor?: string;
}

export const WordRevealHighlight: React.FC<WordRevealHighlightProps> = ({
    text,
    startFrame = 0,
    framesPerWord = TIMING.animation.wordReveal,
    color = COLORS.textWhite,
    highlightWord,
    highlightColor = COLORS.purple,
    size = TYPOGRAPHY.sizes.large,
    weight = TYPOGRAPHY.weights.bold,
}) => {
    const frame = useCurrentFrame();
    const words = text.split(" ");

    return (
        <div
            style={{
                fontFamily: TYPOGRAPHY.fontFamily,
                fontSize: size,
                fontWeight: weight,
                textAlign: "center",
                lineHeight: 1.2,
            }}
        >
            {words.map((word, index) => {
                const wordStartFrame = startFrame + index * framesPerWord;
                const isHighlight = word.toLowerCase() === highlightWord.toLowerCase();

                const opacity = interpolate(
                    frame,
                    [wordStartFrame, wordStartFrame + 5],
                    [0, 1],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );

                const translateY = interpolate(
                    frame,
                    [wordStartFrame, wordStartFrame + 5],
                    [10, 0],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );

                return (
                    <span
                        key={index}
                        style={{
                            opacity,
                            color: isHighlight ? highlightColor : color,
                            transform: `translateY(${translateY}px)`,
                            display: "inline-block",
                            marginRight: index < words.length - 1 ? "0.3em" : 0,
                        }}
                    >
                        {word}
                    </span>
                );
            })}
        </div>
    );
};

export default WordReveal;
