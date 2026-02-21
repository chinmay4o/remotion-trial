import React, { useMemo } from 'react';
import { interpolate, spring, useVideoConfig } from 'remotion';

interface BlurTextProps {
  text?: string;
  className?: string;
  style?: React.CSSProperties;
  animateBy?: 'words' | 'characters';
  direction?: 'top' | 'bottom' | 'left' | 'right';
  staggerDelay?: number; // frames between each element
  animationDuration?: number; // frames for blur/fade animation
  startDelay?: number; // frames before animation starts
  distance?: number; // pixels to travel
  blurAmount?: number; // max blur in pixels
  useSpring?: boolean;
  // Remotion-specific
  frame?: number;
}

/**
 * BlurText - Frame-based blur reveal animation for Remotion
 *
 * TIMING FORMULA:
 * Total frames needed = startDelay + (elements.length × staggerDelay) + animationDuration
 *
 * Example: "Hello World" (2 words)
 * - startDelay: 0, staggerDelay: 5, animationDuration: 20
 * - Total: 0 + (2 × 5) + 20 = 30 frames
 */
const BlurText: React.FC<BlurTextProps> = ({
  text = '',
  className = '',
  style = {},
  animateBy = 'words',
  direction = 'top',
  staggerDelay = 5,
  animationDuration = 20,
  startDelay = 0,
  distance = 50,
  blurAmount = 10,
  useSpring = true,
  frame = 0,
}) => {
  const { fps } = useVideoConfig();
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');

  // Calculate total animation duration for external reference
  const totalAnimationFrames = startDelay + (elements.length * staggerDelay) + animationDuration;

  return (
    <p
      className={className}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        margin: 0,
        ...style,
      }}
      data-total-frames={totalAnimationFrames}
    >
      {elements.map((segment, index) => {
        const elementStartFrame = startDelay + (index * staggerDelay);
        const elementFrame = Math.max(0, frame - elementStartFrame);

        // Calculate progress (0 to 1)
        let progress: number;
        if (useSpring) {
          progress = spring({
            frame: elementFrame,
            fps,
            config: {
              stiffness: 150,
              damping: 20,
              mass: 0.8,
            },
          });
        } else {
          progress = Math.min(1, elementFrame / animationDuration);
        }

        // Calculate blur (decreases from blurAmount to 0)
        const blur = interpolate(progress, [0, 1], [blurAmount, 0]);

        // Calculate opacity (increases from 0 to 1)
        const opacity = interpolate(progress, [0, 0.3, 1], [0, 0.5, 1]);

        // Calculate position based on direction
        let x = 0;
        let y = 0;

        switch (direction) {
          case 'top':
            y = interpolate(progress, [0, 1], [-distance, 0]);
            break;
          case 'bottom':
            y = interpolate(progress, [0, 1], [distance, 0]);
            break;
          case 'left':
            x = interpolate(progress, [0, 1], [-distance, 0]);
            break;
          case 'right':
            x = interpolate(progress, [0, 1], [distance, 0]);
            break;
        }

        return (
          <span
            key={index}
            style={{
              display: 'inline-block',
              filter: `blur(${blur}px)`,
              opacity,
              transform: `translate(${x}px, ${y}px)`,
              willChange: 'transform, filter, opacity',
            }}
          >
            {segment === ' ' ? '\u00A0' : segment}
            {animateBy === 'words' && index < elements.length - 1 && '\u00A0'}
          </span>
        );
      })}
    </p>
  );
};

/**
 * Helper function to calculate required frames for BlurText
 */
export function calculateBlurTextFrames(
  text: string,
  animateBy: 'words' | 'characters' = 'words',
  staggerDelay: number = 5,
  animationDuration: number = 20,
  startDelay: number = 0
): number {
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');
  return startDelay + (elements.length * staggerDelay) + animationDuration;
}

export default BlurText;
