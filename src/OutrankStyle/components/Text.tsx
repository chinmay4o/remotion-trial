/**
 * TEXT COMPONENTS (v2)
 * ====================
 * Based on frame-by-frame analysis:
 * - Always CENTERED
 * - Clean sans-serif typography
 * - Support for keyword highlighting
 */

import React from "react";
import { COLORS, TYPOGRAPHY } from "../designSystem";

// ============================================
// BASE TEXT - Centered, configurable
// ============================================
interface TextProps {
    children: React.ReactNode;
    color?: string;
    size?: number;
    weight?: number;
    style?: React.CSSProperties;
}

export const Text: React.FC<TextProps> = ({
    children,
    color = COLORS.textWhite,
    size = TYPOGRAPHY.sizes.large,
    weight = TYPOGRAPHY.weights.bold,
    style = {},
}) => {
    return (
        <div
            style={{
                fontFamily: TYPOGRAPHY.fontFamily,
                fontSize: size,
                fontWeight: weight,
                color,
                textAlign: "center",
                lineHeight: 1.2,
                ...style,
            }}
        >
            {children}
        </div>
    );
};

// ============================================
// HERO TEXT - Large impact statements
// ============================================
interface HeroTextProps {
    children: React.ReactNode;
    color?: string;
    rotation?: number;
}

export const HeroText: React.FC<HeroTextProps> = ({
    children,
    color = COLORS.textWhite,
    rotation = 0,
}) => {
    return (
        <Text
            color={color}
            size={TYPOGRAPHY.sizes.hero}
            weight={TYPOGRAPHY.weights.black}
            style={{
                transform: rotation !== 0 ? `rotate(${rotation}deg)` : undefined,
                textTransform: "uppercase",
            }}
        >
            {children}
        </Text>
    );
};

// ============================================
// HEADLINE - Primary messages
// ============================================
export const Headline: React.FC<TextProps> = ({
    children,
    color = COLORS.textWhite,
    ...props
}) => {
    return (
        <Text
            color={color}
            size={TYPOGRAPHY.sizes.large}
            weight={TYPOGRAPHY.weights.bold}
            {...props}
        >
            {children}
        </Text>
    );
};

// ============================================
// BODY TEXT - Longer phrases
// ============================================
export const BodyText: React.FC<TextProps> = ({
    children,
    color = COLORS.textWhite,
    ...props
}) => {
    return (
        <Text
            color={color}
            size={TYPOGRAPHY.sizes.body}
            weight={TYPOGRAPHY.weights.regular}
            {...props}
        >
            {children}
        </Text>
    );
};

// ============================================
// HIGHLIGHTED TEXT - With keyword in different color
// Example: "Start your FREE trial" where FREE is purple
// ============================================
interface HighlightedTextProps {
    text: string;
    highlight: string;
    textColor?: string;
    highlightColor?: string;
    size?: number;
    weight?: number;
}

export const HighlightedText: React.FC<HighlightedTextProps> = ({
    text,
    highlight,
    textColor = COLORS.textWhite,
    highlightColor = COLORS.purple,
    size = TYPOGRAPHY.sizes.large,
    weight = TYPOGRAPHY.weights.bold,
}) => {
    // Split text by the highlight word
    const parts = text.split(new RegExp(`(${highlight})`, "gi"));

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
            {parts.map((part, index) => (
                <span
                    key={index}
                    style={{
                        color: part.toLowerCase() === highlight.toLowerCase()
                            ? highlightColor
                            : textColor,
                    }}
                >
                    {part}
                </span>
            ))}
        </div>
    );
};

// ============================================
// PILL TEXT - Text in rounded rectangle (brand reveal style)
// ============================================
interface PillTextProps {
    children: React.ReactNode;
    backgroundColor?: string;
    textColor?: string;
    glow?: boolean;
    glowColor?: string;
}

export const PillText: React.FC<PillTextProps> = ({
    children,
    backgroundColor = COLORS.black,
    textColor = COLORS.textWhite,
    glow = true,
    glowColor = COLORS.glowPurple,
}) => {
    return (
        <div
            style={{
                position: "relative",
                display: "inline-block",
            }}
        >
            {/* Glow behind pill */}
            {glow && (
                <div
                    style={{
                        position: "absolute",
                        inset: -20,
                        borderRadius: 80,
                        background: glowColor,
                        filter: "blur(40px)",
                        zIndex: 0,
                    }}
                />
            )}
            {/* Pill container */}
            <div
                style={{
                    position: "relative",
                    backgroundColor,
                    borderRadius: 60,
                    padding: "30px 80px",
                    zIndex: 1,
                }}
            >
                <Text
                    color={textColor}
                    size={TYPOGRAPHY.sizes.large}
                    weight={TYPOGRAPHY.weights.bold}
                >
                    {children}
                </Text>
            </div>
        </div>
    );
};

export default Text;
