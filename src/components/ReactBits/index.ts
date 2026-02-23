// ReactBits Text Animation Components
// Adapted for Remotion video framework (Frame-based animations)
//
// All components accept a `frame` prop for Remotion compatibility.
// Use the helper functions to calculate required scene duration.

// ============================================
// RECOMMENDED COMPONENTS (for motion graphics)
// ============================================
// These create smooth, professional motion graphics animations

export { default as BlurText } from './BlurText';         // Elegant blur-to-clear word reveals
export { default as RotatingText } from './RotatingText'; // Rotating word cycle (ambient only)

// ============================================
// UTILITY COMPONENTS
// ============================================
export { default as GradientText } from './GradientText'; // Static gradient fill
export { default as CountingText } from './CountingText'; // Animated number counting

// ============================================
// TIMING CALCULATION HELPERS
// ============================================
export { calculateBlurTextFrames } from './BlurText';
