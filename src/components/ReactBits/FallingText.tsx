import React, { useMemo } from 'react';
import { interpolate, spring, useVideoConfig } from 'remotion';

interface FallingTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  splitBy?: 'chars' | 'words';
  staggerDelay?: number; // frames between each element
  fallDistance?: number;
  bounce?: boolean;
  // Remotion-specific
  frame?: number;
}

const FallingText: React.FC<FallingTextProps> = ({
  text,
  className = '',
  style = {},
  splitBy = 'chars',
  staggerDelay = 3,
  fallDistance = 100,
  bounce = true,
  frame = 0,
}) => {
  const { fps } = useVideoConfig();
  const elements = splitBy === 'chars' ? text.split('') : text.split(' ');

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        ...style,
      }}
    >
      {elements.map((element, index) => {
        const elementStartFrame = index * staggerDelay;
        const elementFrame = Math.max(0, frame - elementStartFrame);

        const springValue = bounce
          ? spring({
              frame: elementFrame,
              fps,
              config: {
                stiffness: 200,
                damping: 12,
                mass: 0.5,
              },
            })
          : Math.min(1, elementFrame / 15);

        const y = interpolate(springValue, [0, 1], [-fallDistance, 0]);
        const opacity = interpolate(springValue, [0, 0.5, 1], [0, 0.8, 1]);
        const scale = interpolate(springValue, [0, 0.8, 1], [0.5, 1.1, 1]);

        return (
          <span
            key={index}
            style={{
              display: 'inline-block',
              transform: `translateY(${y}px) scale(${scale})`,
              opacity,
              willChange: 'transform, opacity',
            }}
          >
            {element === ' ' ? '\u00A0' : element}
            {splitBy === 'words' && index < elements.length - 1 && '\u00A0'}
          </span>
        );
      })}
    </span>
  );
};

export default FallingText;
