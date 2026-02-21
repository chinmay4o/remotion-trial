import React, { useMemo } from 'react';

interface ScrambledTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  scrambleSpeed?: number;
  revealDelay?: number; // frames before starting reveal
  revealDuration?: number; // frames to fully reveal
  characters?: string;
  // Remotion-specific
  frame?: number;
}

const ScrambledText: React.FC<ScrambledTextProps> = ({
  text,
  className = '',
  style = {},
  scrambleSpeed = 2,
  revealDelay = 10,
  revealDuration = 30,
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*',
  frame = 0,
}) => {
  const displayText = useMemo(() => {
    const adjustedFrame = Math.max(0, frame - revealDelay);
    const revealProgress = Math.min(1, adjustedFrame / revealDuration);
    const revealedChars = Math.floor(text.length * revealProgress);

    return text.split('').map((char, index) => {
      if (char === ' ') return ' ';

      if (index < revealedChars) {
        // Character is revealed
        return char;
      } else {
        // Character is still scrambling
        const scrambleFrame = Math.floor(frame * scrambleSpeed);
        const seed = (scrambleFrame + index * 17) % characters.length;
        return characters[seed];
      }
    }).join('');
  }, [text, frame, scrambleSpeed, revealDelay, revealDuration, characters]);

  return (
    <span
      className={className}
      style={{
        display: 'inline-block',
        fontFamily: 'inherit',
        ...style,
      }}
    >
      {displayText}
    </span>
  );
};

export default ScrambledText;
