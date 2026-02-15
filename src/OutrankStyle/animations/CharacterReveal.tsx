/**
 * CHARACTER REVEAL ANIMATION
 * ==========================
 * Typewriter-style character-by-character reveal
 * Used for: "IS HAAARD!" style impact statements
 *
 * From analysis:
 * - Characters appear one at a time
 * - ~2 frames per character
 * - Optional tilt/rotation
 */

import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS, TYPOGRAPHY, TIMING } from "../designSystem";

interface CharacterRevealProps {
    text: string;
    startFrame?: number;
    framesPerChar?: number;
    color?: string;
    size?: number;
    weight?: number;
    rotation?: number;
}

export const CharacterReveal: React.FC<CharacterRevealProps> = ({
    text,
    startFrame = 0,
    framesPerChar = TIMING.animation.characterReveal,
    color = COLORS.textWhite,
    size = TYPOGRAPHY.sizes.hero,
    weight = TYPOGRAPHY.weights.black,
    rotation = 0,
}) => {
    const frame = useCurrentFrame();
    const characters = text.split("");

    // Calculate how many characters should be visible
    const elapsedFrames = Math.max(0, frame - startFrame);
    const visibleChars = Math.min(
        characters.length,
        Math.floor(elapsedFrames / framesPerChar)
    );

    return (
        <div
            style={{
                fontFamily: TYPOGRAPHY.fontFamily,
                fontSize: size,
                fontWeight: weight,
                color,
                textAlign: "center",
                textTransform: "uppercase",
                transform: rotation !== 0 ? `rotate(${rotation}deg)` : undefined,
                whiteSpace: "pre", // Preserve spaces
            }}
        >
            {characters.map((char, index) => {
                const isVisible = index < visibleChars;
                const charStartFrame = startFrame + index * framesPerChar;

                // Slight fade-in for each character
                const opacity = isVisible
                    ? interpolate(
                          frame,
                          [charStartFrame, charStartFrame + 3],
                          [0, 1],
                          { extrapolateRight: "clamp" }
                      )
                    : 0;

                return (
                    <span
                        key={index}
                        style={{
                            opacity,
                            display: "inline-block",
                        }}
                    >
                        {char}
                    </span>
                );
            })}
        </div>
    );
};

export default CharacterReveal;
