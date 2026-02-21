import React, { useMemo } from 'react';

interface DecryptedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  characters?: string;
  revealDuration?: number; // frames to fully reveal
  staggerDelay?: number; // frames between each character starting
  // Remotion-specific
  frame?: number;
}

const DecryptedText: React.FC<DecryptedTextProps> = ({
  text,
  className = '',
  style = {},
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*',
  revealDuration = 20,
  staggerDelay = 2,
  frame = 0,
}) => {
  const displayText = useMemo(() => {
    return text.split('').map((char, index) => {
      if (char === ' ') return ' ';

      const charStartFrame = index * staggerDelay;
      const charProgress = Math.max(0, frame - charStartFrame);

      if (charProgress >= revealDuration) {
        // Fully revealed
        return char;
      } else if (charProgress > 0) {
        // Still scrambling - use deterministic random based on frame
        const seed = (frame * 7 + index * 13) % characters.length;
        return characters[seed];
      } else {
        // Not started yet
        return characters[index % characters.length];
      }
    }).join('');
  }, [text, frame, characters, revealDuration, staggerDelay]);

  return (
    <span
      className={className}
      style={{
        display: 'inline-block',
        fontFamily: 'monospace',
        letterSpacing: '0.05em',
        ...style,
      }}
    >
      {displayText}
    </span>
  );
};

export default DecryptedText;
