import React from 'react';

interface WaveTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  waveHeight?: number;
  waveSpeed?: number;
  waveLength?: number;
  // Remotion-specific
  frame?: number;
}

const WaveText: React.FC<WaveTextProps> = ({
  text,
  className = '',
  style = {},
  waveHeight = 10,
  waveSpeed = 0.15,
  waveLength = 0.5,
  frame = 0,
}) => {
  const characters = text.split('');

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        ...style,
      }}
    >
      {characters.map((char, index) => {
        const offset = Math.sin((frame * waveSpeed) + (index * waveLength)) * waveHeight;

        return (
          <span
            key={index}
            style={{
              display: 'inline-block',
              transform: `translateY(${offset}px)`,
              willChange: 'transform',
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        );
      })}
    </span>
  );
};

export default WaveText;
