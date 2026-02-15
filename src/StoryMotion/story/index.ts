/**
 * STORYMOTION STORY
 * =================
 * Storytelling framework for narrative-driven video generation.
 * Define moments by emotional intent, not content type.
 */

export {
    MOMENT_METADATA,
    NARRATIVE_ARCS,
    getMomentMetadata,
    getVisualApproaches,
    getNarrativeArc,
    calculateArcDuration,
    suggestArc,
    type MomentType,
    type MomentMetadata,
} from "./MomentTypes";

export {
    VISUAL_METAPHORS,
    getTreatmentsForConcept,
    getAvailableConcepts,
    suggestTreatment,
    mapFeatureToConCept,
    type VisualTreatment,
} from "./VisualMetaphors";
