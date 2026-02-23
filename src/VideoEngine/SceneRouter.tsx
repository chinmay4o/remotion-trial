/**
 * SCENE ROUTER
 * ============
 * Routes scene types to their corresponding professional components.
 * Each scene component follows the 4-layer motion graphics structure.
 */

import React from "react";
import { Scene } from "../schema/Script";
import { HookScene } from "./Scenes/HookScene";
import { IntroScene } from "./Scenes/IntroScene";
import { FeatureScene } from "./Scenes/FeatureScene";
import { ProductScene } from "./Scenes/ProductScene";
import { BenefitsScene } from "./Scenes/BenefitsScene";
import { SocialProofScene } from "./Scenes/SocialProofScene";
import { CTAScene } from "./Scenes/CTAScene";

export const SceneRouter: React.FC<{ scene: Scene }> = ({ scene }) => {
    switch (scene.type) {
        // KINETIC TEXT (25% of video)
        case "hook":
            return <HookScene scene={scene} />;
        case "intro":
            return <IntroScene scene={scene} />;
        case "cta":
            return <CTAScene scene={scene} />;

        // HIGH VISUAL (35% of video)
        case "feature":
            return <FeatureScene scene={scene} />;
        case "product":
            return <ProductScene scene={scene} />;
        case "benefits":
            return <BenefitsScene scene={scene} />;

        // MEDIUM VISUAL (40% of video)
        case "proof":
            return <SocialProofScene scene={scene} />;

        default:
            // Fallback to hook scene for unknown types
            console.warn(`Unknown scene type: ${scene.type}, falling back to hook`);
            return <HookScene scene={scene} />;
    }
};

export default SceneRouter;
