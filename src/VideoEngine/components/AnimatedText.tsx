/**
 * ANIMATED TEXT - Native Remotion Text Animations
 * Replaces ReactBits BlurText with native Remotion interpolation
 */

import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";

interface AnimatedTextProps {
    text: string;
    frame?: number; // Allow passing frame for delay calculations
    animateBy?: "words" | "characters" | "none";
    staggerDelay?: number; // Frames between each word/character
    animationDuration?: number; // Frames for animation
    startDelay?: number; // Frames before animation starts
    style?: React.CSSProperties;
    direction?: "up" | "down" | "left" | "right" | "none";
    distance?: number; // Pixels to travel
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
    text,
    frame: propFrame,
    animateBy = "words",
    staggerDelay = 5,
    animationDuration = 20,
    startDelay = 0,
    style = {},
    direction = "up",
    distance = 30,
}) => {
    const currentFrame = useCurrentFrame();
    const frame = propFrame ?? currentFrame;

    // No animation - just render text
    if (animateBy === "none") {
        return <div style={style}>{text}</div>;
    }

    // Split text into elements
    const elements = animateBy === "words"
        ? text.split(" ").map((word, i, arr) => (i < arr.length - 1 ? word + " " : word))
        : text.split("");

    return (
        <div style={{ display: "flex", flexWrap: "wrap", ...style }}>
            {elements.map((element, index) => {
                // Calculate when this element starts animating
                const elementStart = startDelay + index * staggerDelay;
                const localFrame = Math.max(0, frame - elementStart);

                // Progress from 0 to 1 over animationDuration
                const progress = Math.min(1, localFrame / animationDuration);

                // Smooth easing
                const easedProgress = Easing.out(Easing.cubic)(progress);

                // Calculate transforms based on direction
                let transform = "";
                if (direction === "up") {
                    const y = interpolate(easedProgress, [0, 1], [distance, 0]);
                    transform = `translateY(${y}px)`;
                } else if (direction === "down") {
                    const y = interpolate(easedProgress, [0, 1], [-distance, 0]);
                    transform = `translateY(${y}px)`;
                } else if (direction === "left") {
                    const x = interpolate(easedProgress, [0, 1], [distance, 0]);
                    transform = `translateX(${x}px)`;
                } else if (direction === "right") {
                    const x = interpolate(easedProgress, [0, 1], [-distance, 0]);
                    transform = `translateX(${x}px)`;
                }

                // Opacity
                const opacity = interpolate(easedProgress, [0, 0.3, 1], [0, 0.5, 1]);

                return (
                    <span
                        key={index}
                        style={{
                            display: "inline-block",
                            opacity,
                            transform,
                            whiteSpace: "pre",
                        }}
                    >
                        {element}
                    </span>
                );
            })}
        </div>
    );
};

/**
 * Simple text with fade-in animation
 * Use when you just want text to appear smoothly
 */
export const FadeInText: React.FC<{
    children: React.ReactNode;
    delay?: number;
    duration?: number;
    style?: React.CSSProperties;
}> = ({ children, delay = 0, duration = 20, style = {} }) => {
    const frame = useCurrentFrame();
    const localFrame = Math.max(0, frame - delay);
    const progress = Math.min(1, localFrame / duration);
    const opacity = Easing.out(Easing.cubic)(progress);

    return (
        <div style={{ opacity, ...style }}>
            {children}
        </div>
    );
};

/**
 * Text that slides in from a direction
 */
export const SlideInText: React.FC<{
    children: React.ReactNode;
    delay?: number;
    duration?: number;
    direction?: "up" | "down" | "left" | "right";
    distance?: number;
    style?: React.CSSProperties;
}> = ({
    children,
    delay = 0,
    duration = 25,
    direction = "up",
    distance = 40,
    style = {}
}) => {
    const frame = useCurrentFrame();
    const localFrame = Math.max(0, frame - delay);
    const progress = Math.min(1, localFrame / duration);
    const easedProgress = Easing.out(Easing.cubic)(progress);

    const opacity = interpolate(easedProgress, [0, 0.5, 1], [0, 0.7, 1]);

    let transform = "";
    if (direction === "up") {
        transform = `translateY(${interpolate(easedProgress, [0, 1], [distance, 0])}px)`;
    } else if (direction === "down") {
        transform = `translateY(${interpolate(easedProgress, [0, 1], [-distance, 0])}px)`;
    } else if (direction === "left") {
        transform = `translateX(${interpolate(easedProgress, [0, 1], [distance, 0])}px)`;
    } else if (direction === "right") {
        transform = `translateX(${interpolate(easedProgress, [0, 1], [-distance, 0])}px)`;
    }

    return (
        <div style={{ opacity, transform, ...style }}>
            {children}
        </div>
    );
};

export default AnimatedText;
