import React, { useMemo } from 'react';

interface ShinyTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  shimmerWidth?: number;
  shimmerColor?: string;
  backgroundColor?: string;
  speed?: number;
  // Remotion-specific: use frame for animation
  frame?: number;
}

const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  className = '',
  style = {},
  shimmerWidth = 100,
  shimmerColor = 'rgba(255, 255, 255, 0.8)',
  backgroundColor = 'rgba(255, 255, 255, 0.1)',
  speed = 2,
  frame = 0,
}) => {
  const shimmerPosition = useMemo(() => {
    // Calculate shimmer position based on frame
    const cycleLength = 100; // frames per cycle
    const progress = (frame % cycleLength) / cycleLength;
    return -shimmerWidth + (100 + shimmerWidth * 2) * progress;
  }, [frame, shimmerWidth]);

  return (
    <span
      className={className}
      style={{
        display: 'inline-block',
        position: 'relative',
        background: `linear-gradient(
          90deg,
          ${backgroundColor} 0%,
          ${backgroundColor} ${shimmerPosition}%,
          ${shimmerColor} ${shimmerPosition + shimmerWidth / 2}%,
          ${backgroundColor} ${shimmerPosition + shimmerWidth}%,
          ${backgroundColor} 100%
        )`,
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        color: 'transparent',
        ...style,
      }}
    >
      {text}
    </span>
  );
};

export default ShinyText;
