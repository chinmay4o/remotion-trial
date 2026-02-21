import React, { useMemo } from 'react';
import { interpolate, spring, useVideoConfig } from 'remotion';

interface SplitTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  splitType?: 'chars' | 'words' | 'lines';
  staggerDelay?: number; // frames between each element starting
  animationDuration?: number; // frames for each element's animation
  startDelay?: number; // frames before animation starts
  direction?: 'up' | 'down' | 'left' | 'right';
  distance?: number; // pixels to travel
  useSpring?: boolean; // use spring physics or linear
  textAlign?: 'left' | 'center' | 'right';
  // Remotion-specific
  frame?: number;
}

/**
 * SplitText - Frame-based text reveal animation for Remotion
 *
 * TIMING FORMULA:
 * Total frames needed = startDelay + (elements.length × staggerDelay) + animationDuration
 *
 * Example: "Hello World" split by chars (11 chars)
 * - startDelay: 0, staggerDelay: 2, animationDuration: 15
 * - Total: 0 + (11 × 2) + 15 = 37 frames
 */
const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  style = {},
  splitType = 'chars',
  staggerDelay = 2,
  animationDuration = 15,
  startDelay = 0,
  direction = 'up',
  distance = 40,
  useSpring = true,
  textAlign = 'center',
  frame = 0,
}) => {
  const { fps } = useVideoConfig();

  const elements = useMemo(() => {
    if (splitType === 'chars') {
      return text.split('');
    } else if (splitType === 'words') {
      return text.split(' ');
    } else {
      return text.split('\n');
    }
  }, [text, splitType]);

  // Calculate total animation duration for external reference
  const totalAnimationFrames = startDelay + (elements.length * staggerDelay) + animationDuration;

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: textAlign === 'center' ? 'center' : textAlign === 'right' ? 'flex-end' : 'flex-start',
        ...style,
      }}
      data-total-frames={totalAnimationFrames}
    >
      {elements.map((element, index) => {
        const elementStartFrame = startDelay + (index * staggerDelay);
        const elementFrame = Math.max(0, frame - elementStartFrame);

        // Calculate progress (0 to 1)
        let progress: number;
        if (useSpring) {
          progress = spring({
            frame: elementFrame,
            fps,
            config: {
              stiffness: 200,
              damping: 15,
              mass: 0.5,
            },
          });
        } else {
          progress = Math.min(1, elementFrame / animationDuration);
        }

        // Calculate transform based on direction
        let x = 0;
        let y = 0;

        switch (direction) {
          case 'up':
            y = interpolate(progress, [0, 1], [distance, 0]);
            break;
          case 'down':
            y = interpolate(progress, [0, 1], [-distance, 0]);
            break;
          case 'left':
            x = interpolate(progress, [0, 1], [distance, 0]);
            break;
          case 'right':
            x = interpolate(progress, [0, 1], [-distance, 0]);
            break;
        }

        const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.7, 1]);

        return (
          <span
            key={index}
            style={{
              display: 'inline-block',
              transform: `translate(${x}px, ${y}px)`,
              opacity,
              willChange: 'transform, opacity',
            }}
          >
            {element === ' ' ? '\u00A0' : element}
            {splitType === 'words' && index < elements.length - 1 && '\u00A0'}
          </span>
        );
      })}
    </div>
  );
};

/**
 * Helper function to calculate required frames for SplitText
 */
export function calculateSplitTextFrames(
  text: string,
  splitType: 'chars' | 'words' | 'lines' = 'chars',
  staggerDelay: number = 2,
  animationDuration: number = 15,
  startDelay: number = 0
): number {
  const elements = splitType === 'chars'
    ? text.split('')
    : splitType === 'words'
      ? text.split(' ')
      : text.split('\n');

  return startDelay + (elements.length * staggerDelay) + animationDuration;
}

export default SplitText;
