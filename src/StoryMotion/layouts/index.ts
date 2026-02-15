/**
 * STORYMOTION LAYOUTS
 * ===================
 * Layout components for varied compositions.
 * Break free from center-aligned monotony.
 */

export {
    SplitScreen,
    HalfAndHalf,
    TwoThirdsOneThird,
    TopAndBottom,
    type SplitDirection,
    type SplitRatio,
    type SplitScreenProps,
} from "./SplitScreen";

export {
    AsymmetricLayout,
    GoldenLeftLayout,
    GoldenRightLayout,
    RuleOfThirdsLayout,
    DualElementLayout,
    type LayoutPosition,
    type AsymmetricLayoutProps,
} from "./AsymmetricLayout";

export {
    GridLayout,
    GridCell,
    FeatureGrid,
    BentoGrid,
    MasonryLikeGrid,
    type GridLayoutProps,
    type GridCellProps,
} from "./GridLayout";

export {
    OverlappingLayers,
    Layer,
    CardStack,
    ParallaxLayers,
    FloatingElements,
    type LayerProps,
    type OverlappingLayersProps,
} from "./OverlappingLayers";
