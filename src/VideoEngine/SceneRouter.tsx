import React from "react";
import { Scene } from "../schema/Script";
import { HookScene } from "./Scenes/HookScene";
import { FeatureScene } from "./Scenes/FeatureScene";
import { CTAScene } from "./Scenes/CTAScene";
import { ExplanationScene } from "./Scenes/ExplanationScene";

export const SceneRouter: React.FC<{ scene: Scene }> = ({ scene }) => {
    switch (scene.type) {
        case "hook":
            return <HookScene scene={scene} />;
        case "feature":
            return <FeatureScene scene={scene} />;
        case "cta":
            return <CTAScene scene={scene} />;
        case "explanation":
            return <ExplanationScene scene={scene} />;
        default:
            return null;
    }
};
