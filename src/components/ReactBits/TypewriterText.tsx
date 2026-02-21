import React, { useMemo } from 'react';

interface TypewriterTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  typeSpeed?: number; // frames per character
  startDelay?: number; // frames before starting
  showCursor?: boolean;
  cursorChar?: string;
  cursorBlinkSpeed?: number;
  // Remotion-specific
  frame?: number;
}

const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  className = '',
  style = {},
  typeSpeed = 2,
  startDelay = 0,
  showCursor = true,
  cursorChar = '|',
  cursorBlinkSpeed = 15,
  frame = 0,
}) => {
  const { displayText, cursorVisible } = useMemo(() => {
    const adjustedFrame = Math.max(0, frame - startDelay);
    const charsToShow = Math.min(text.length, Math.floor(adjustedFrame / typeSpeed));
    const isTypingComplete = charsToShow >= text.length;

    // Cursor blinks when typing is complete
    const cursorOn = isTypingComplete
      ? Math.floor(frame / cursorBlinkSpeed) % 2 === 0
      : true;

    return {
      displayText: text.slice(0, charsToShow),
      cursorVisible: showCursor && cursorOn,
    };
  }, [text, frame, typeSpeed, startDelay, showCursor, cursorBlinkSpeed]);

  return (
    <span
      className={className}
      style={{
        display: 'inline-block',
        ...style,
      }}
    >
      {displayText}
      {cursorVisible && (
        <span
          style={{
            color: 'inherit',
            marginLeft: 2,
          }}
        >
          {cursorChar}
        </span>
      )}
    </span>
  );
};

export default TypewriterText;
