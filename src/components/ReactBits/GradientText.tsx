import React, { useMemo } from 'react';

interface GradientTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  colors?: string[];
  animationSpeed?: number;
  direction?: 'horizontal' | 'vertical' | 'diagonal';
  // Remotion-specific
  frame?: number;
}

const GradientText: React.FC<GradientTextProps> = ({
  text,
  className = '',
  style = {},
  colors = ['#6366F1', '#8B5CF6', '#A855F7', '#6366F1'],
  animationSpeed = 3,
  direction = 'horizontal',
  frame = 0,
}) => {
  const gradientStyle = useMemo(() => {
    const angle = direction === 'horizontal' ? 90 : direction === 'vertical' ? 180 : 135;
    const offset = (frame * animationSpeed) % 200;

    const gradientStops = colors.map((color, i) => {
      const position = (i / (colors.length - 1)) * 100 + offset;
      return `${color} ${position}%`;
    }).join(', ');

    return {
      background: `linear-gradient(${angle}deg, ${gradientStops})`,
      backgroundSize: '200% 200%',
      backgroundClip: 'text',
      WebkitBackgroundClip: 'text',
      color: 'transparent',
    };
  }, [colors, direction, frame, animationSpeed]);

  return (
    <span
      className={className}
      style={{
        display: 'inline-block',
        ...gradientStyle,
        ...style,
      }}
    >
      {text}
    </span>
  );
};

export default GradientText;
