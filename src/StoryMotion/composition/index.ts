/**
 * STORYMOTION COMPOSITION
 * =======================
 * Orchestration system for coordinated animations.
 * Elements animate in relation to each other.
 */

export {
    Choreographer,
    createCascade,
    createStaggered,
    createSimultaneous,
    createSequential,
    frameAt,
    secondsToFrames,
    createIntervals,
    getBeatFrames,
    type TimingRelationship,
    type DurationMode,
    type ChoreographyConfig,
    type ElementTiming,
} from "./Choreographer";

export {
    ComposedScene,
    SceneElement,
    SequencedScenes,
    useSceneContext,
    type ComposedSceneProps,
} from "./ComposedScene";

export {
    Moment,
    ImpactMoment,
    RevelationMoment,
    CelebrationMoment,
    TensionMoment,
    UrgencyMoment,
    type MomentProps,
} from "./Moment";
