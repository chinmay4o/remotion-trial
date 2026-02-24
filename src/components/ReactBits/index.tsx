import React from "react";
import { interpolate } from "remotion";

// ============================================
// BLUR TEXT COMPONENT
// ============================================
export interface BlurTextProps {
    text: string;
    frame: number;
    mode?: 'words' | 'chars' | 'characters';
    animation?: 'slideUp' | 'fadeIn' | 'blur';
    stagger?: number;
    staggerDelay?: number; // Alias for stagger
    typeSpeed?: number; // Alias for stagger (ignored, for compatibility)
    animateBy?: 'words' | 'characters';
    style?: React.CSSProperties;
}

export const BlurText: React.FC<BlurTextProps> = ({
    text,
    frame,
    mode = 'words',
    animation = 'blur',
    stagger = 5,
    staggerDelay,
    typeSpeed,
    animateBy,
    style = {}
}) => {
    const actualStagger = staggerDelay ?? typeSpeed ?? stagger;
    const actualMode = animateBy || mode;
    const elements = actualMode === 'words' ? text.split(' ') : text.split('');
    const separator = actualMode === 'words' ? ' ' : '';

    return (
        <span style={{ display: 'inline-flex', flexWrap: 'wrap', ...style }}>
            {elements.map((element, index) => {
                const delay = index * actualStagger;
                const localFrame = Math.max(0, frame - delay);

                const opacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
                const blur = interpolate(localFrame, [0, 15], [8, 0], { extrapolateRight: 'clamp' });
                const y = animation === 'slideUp'
                    ? interpolate(localFrame, [0, 15], [20, 0], { extrapolateRight: 'clamp' })
                    : 0;

                return (
                    <span
                        key={index}
                        style={{
                            opacity,
                            filter: `blur(${blur}px)`,
                            transform: `translateY(${y}px)`,
                            display: 'inline-block',
                            whiteSpace: 'pre',
                        }}
                    >
                        {element}{separator}
                    </span>
                );
            })}
        </span>
    );
};

// ============================================
// ROTATING TEXT COMPONENT
// ============================================
export interface RotatingTextProps {
    texts: string[];
    frame: number;
    rotationInterval?: number;
    style?: React.CSSProperties;
}

export const RotatingText: React.FC<RotatingTextProps> = ({
    texts,
    frame,
    rotationInterval = 60,
    style = {}
}) => {
    const currentIndex = Math.floor(frame / rotationInterval) % texts.length;
    const localFrame = frame % rotationInterval;

    const opacity = interpolate(
        localFrame,
        [0, 10, rotationInterval - 10, rotationInterval],
        [0, 1, 1, 0],
        { extrapolateRight: 'clamp' }
    );

    return (
        <span style={{ opacity, ...style }}>
            {texts[currentIndex]}
        </span>
    );
};

// ============================================
// COUNTING TEXT COMPONENT
// ============================================
export interface CountingTextProps {
    endValue: number;
    frame: number;
    startValue?: number;
    duration?: number;
    style?: React.CSSProperties;
}

export const CountingText: React.FC<CountingTextProps> = ({
    endValue,
    frame,
    startValue = 0,
    duration = 60,
    style = {}
}) => {
    const progress = interpolate(frame, [0, duration], [0, 1], { extrapolateRight: 'clamp' });
    const currentValue = Math.round(startValue + (endValue - startValue) * progress);

    return (
        <span style={style}>
            {currentValue.toLocaleString()}
        </span>
    );
};

// ============================================
// GRADIENT TEXT COMPONENT
// ============================================
export interface GradientTextProps {
    children: React.ReactNode;
    colors?: string[];
    angle?: number;
    style?: React.CSSProperties;
}

export const GradientText: React.FC<GradientTextProps> = ({
    children,
    colors = ['#fff', '#888'],
    angle = 90,
    style = {}
}) => {
    const gradient = `linear-gradient(${angle}deg, ${colors.join(', ')})`;

    return (
        <span
            style={{
                background: gradient,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                ...style
            }}
        >
            {children}
        </span>
    );
};

export default { BlurText, RotatingText, CountingText, GradientText };
