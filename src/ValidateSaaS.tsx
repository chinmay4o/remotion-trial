import React from "react";
import { Series } from "remotion";
import { Scene1_Hook } from "./ValidateSaaS/Scene1_Hook";
import { Scene2_Hero } from "./ValidateSaaS/Scene2_Hero";
import { Scene3_ValidationResults } from "./ValidateSaaS/Scene3_ValidationResults";
import { Scene4_TechnicalSpec } from "./ValidateSaaS/Scene4_TechnicalSpec";
import { Scene5_CTA } from "./ValidateSaaS/Scene5_CTA";

export const ValidateSaaSLaunch: React.FC = () => {
    return (
        <Series>
            <Series.Sequence durationInFrames={90}>
                <Scene1_Hook />
            </Series.Sequence>
            <Series.Sequence durationInFrames={150}>
                <Scene2_Hero />
            </Series.Sequence>
            <Series.Sequence durationInFrames={150}>
                <Scene3_ValidationResults />
            </Series.Sequence>
            <Series.Sequence durationInFrames={150}>
                <Scene4_TechnicalSpec />
            </Series.Sequence>
            <Series.Sequence durationInFrames={120}>
                <Scene5_CTA />
            </Series.Sequence>
        </Series>
    );
};
