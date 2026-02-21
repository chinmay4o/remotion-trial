import React, { useMemo } from 'react';
import { interpolate, Easing } from 'remotion';

interface CountingTextProps {
  from?: number;
  to: number;
  className?: string;
  style?: React.CSSProperties;
  duration?: number; // frames
  startDelay?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  easing?: (t: number) => number;
  formatNumber?: (num: number) => string;
  // Remotion-specific
  frame?: number;
}

const CountingText: React.FC<CountingTextProps> = ({
  from = 0,
  to,
  className = '',
  style = {},
  duration = 60,
  startDelay = 0,
  prefix = '',
  suffix = '',
  decimals = 0,
  easing = Easing.out(Easing.cubic),
  formatNumber,
  frame = 0,
}) => {
  const displayValue = useMemo(() => {
    const adjustedFrame = Math.max(0, frame - startDelay);
    const progress = Math.min(1, adjustedFrame / duration);
    const easedProgress = easing(progress);
    const currentValue = from + (to - from) * easedProgress;

    if (formatNumber) {
      return formatNumber(currentValue);
    }

    return currentValue.toFixed(decimals);
  }, [from, to, frame, duration, startDelay, decimals, easing, formatNumber]);

  return (
    <span
      className={className}
      style={{
        display: 'inline-block',
        fontVariantNumeric: 'tabular-nums',
        ...style,
      }}
    >
      {prefix}{displayValue}{suffix}
    </span>
  );
};

export default CountingText;
