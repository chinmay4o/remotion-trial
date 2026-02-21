// ReactBits Text Animation Components
// Adapted for Remotion video framework (Frame-based animations)
//
// All components accept a `frame` prop for Remotion compatibility.
// Use the helper functions to calculate required scene duration.

// ============================================
// RECOMMENDED COMPONENTS (for motion graphics)
// ============================================
// These create smooth, professional motion graphics animations

export { default as BlurText } from './BlurText';         // Elegant blur-to-clear reveals
export { default as SplitText } from './SplitText';       // Character/word split animations
export { default as WaveText } from './WaveText';         // Continuous wave motion
export { default as TypewriterText } from './TypewriterText'; // Type-out effect
export { default as ShinyText } from './ShinyText';       // Shimmer sweep effect
export { default as RotatingText } from './RotatingText'; // Rotating word cycle
export { default as FallingText } from './FallingText';   // Drop-in animation

// ============================================
// UTILITY COMPONENTS
// ============================================
export { default as GradientText } from './GradientText'; // Static gradient fill

// ============================================
// NOT RECOMMENDED (available but not for main use)
// ============================================
// These don't fit the motion graphics aesthetic
// Keep for backward compatibility but avoid in new videos

export { default as DecryptedText } from './DecryptedText';   // Too gimmicky
export { default as GlitchText } from './GlitchText';         // Too aggressive
export { default as CountingText } from './CountingText';     // Rarely needed
export { default as ScrambledText } from './ScrambledText';   // Similar to Decrypted

// ============================================
// TIMING CALCULATION HELPERS
// ============================================
export { calculateSplitTextFrames } from './SplitText';
export { calculateBlurTextFrames } from './BlurText';
