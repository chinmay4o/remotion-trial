import React, { useMemo } from 'react';

interface GlitchTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  glitchColor1?: string;
  glitchColor2?: string;
  glitchIntensity?: number;
  glitchSpeed?: number;
  // Remotion-specific
  frame?: number;
}

const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  className = '',
  style = {},
  glitchColor1 = '#ff0000',
  glitchColor2 = '#00ffff',
  glitchIntensity = 5,
  glitchSpeed = 3,
  frame = 0,
}) => {
  const glitchOffsets = useMemo(() => {
    // Create pseudo-random but deterministic glitch offsets based on frame
    const seed1 = Math.sin(frame * glitchSpeed * 0.1) * glitchIntensity;
    const seed2 = Math.cos(frame * glitchSpeed * 0.15) * glitchIntensity;
    const seed3 = Math.sin(frame * glitchSpeed * 0.2) * glitchIntensity;

    // Occasional strong glitch
    const strongGlitch = frame % 30 < 3;
    const multiplier = strongGlitch ? 3 : 1;

    return {
      x1: seed1 * multiplier,
      y1: seed2 * 0.3 * multiplier,
      x2: -seed2 * multiplier,
      y2: seed3 * 0.3 * multiplier,
    };
  }, [frame, glitchIntensity, glitchSpeed]);

  const clipPath1 = useMemo(() => {
    const offset = (frame * 7) % 100;
    return `polygon(0 ${offset}%, 100% ${offset}%, 100% ${offset + 10}%, 0 ${offset + 10}%)`;
  }, [frame]);

  const clipPath2 = useMemo(() => {
    const offset = (frame * 11 + 50) % 100;
    return `polygon(0 ${offset}%, 100% ${offset}%, 100% ${offset + 15}%, 0 ${offset + 15}%)`;
  }, [frame]);

  return (
    <span
      className={className}
      style={{
        display: 'inline-block',
        position: 'relative',
        ...style,
      }}
    >
      {/* Main text */}
      <span style={{ position: 'relative', zIndex: 2 }}>{text}</span>

      {/* Glitch layer 1 (red/cyan shift) */}
      <span
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          color: glitchColor1,
          transform: `translate(${glitchOffsets.x1}px, ${glitchOffsets.y1}px)`,
          clipPath: clipPath1,
          opacity: 0.8,
          zIndex: 1,
        }}
      >
        {text}
      </span>

      {/* Glitch layer 2 (opposite shift) */}
      <span
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          color: glitchColor2,
          transform: `translate(${glitchOffsets.x2}px, ${glitchOffsets.y2}px)`,
          clipPath: clipPath2,
          opacity: 0.8,
          zIndex: 1,
        }}
      >
        {text}
      </span>
    </span>
  );
};

export default GlitchText;
