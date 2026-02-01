import React from "react";
import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

interface CursorProps {
    x: number;
    y: number;
    scale?: number;
    isClicking?: boolean;
}

export const Cursor: React.FC<CursorProps> = ({ x, y, scale = 1, isClicking = false }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const clickSpring = spring({
        frame: isClicking ? frame : 0,
        fps,
        config: {
            damping: 10,
            stiffness: 200,
        },
    });

    const finalScale = scale * (isClicking ? interpolate(clickSpring, [0, 1], [1, 0.8]) : 1);

    return (
        <div
            style={{
                position: "absolute",
                left: x,
                top: y,
                transform: `translate(-50%, -50%) scale(${finalScale})`,
                zIndex: 1000,
                pointerEvents: "none",
            }}
        >
            <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{
                    filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))",
                }}
            >
                <path
                    d="M10 2L2 26L10 22L14 30L18 28L14 20L26 18L10 2Z"
                    fill="white"
                    stroke="black"
                    strokeWidth="2"
                    strokeLinejoin="round"
                />
            </svg>

            {/* Visual Click Ripple */}
            {isClicking && (
                <div style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    border: "2px solid #00E5FF",
                    opacity: interpolate(clickSpring, [0, 1], [0.8, 0]),
                    scale: interpolate(clickSpring, [0, 1], [0.5, 2]),
                }} />
            )}
        </div>
    );
};
