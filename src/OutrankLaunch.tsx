import React from "react";
import { Series, AbsoluteFill } from "remotion";
import { Scene1_Hero } from "./OutrankLaunch/Scene1_Hero";
import { Scene2_Problem } from "./OutrankLaunch/Scene2_Problem";
import { Scene3_Features } from "./OutrankLaunch/Scene3_Features";
import { Scene4_Dashboard } from "./OutrankLaunch/Scene4_Dashboard";
import { Scene5_Integrations } from "./OutrankLaunch/Scene5_Integrations";
import { Scene6_CTA } from "./OutrankLaunch/Scene6_CTA";

export const OutrankLaunch: React.FC = () => {
    return (
        <AbsoluteFill style={{ fontFamily: "Outfit", backgroundColor: "#050a0e", color: "white" }}>
            <Series>
                <Series.Sequence durationInFrames={180}>
                    <Scene1_Hero />
                </Series.Sequence>
                <Series.Sequence durationInFrames={180}>
                    <Scene2_Problem />
                </Series.Sequence>
                <Series.Sequence durationInFrames={210}>
                    <Scene3_Features />
                </Series.Sequence>
                <Series.Sequence durationInFrames={210}>
                    <Scene4_Dashboard />
                </Series.Sequence>
                <Series.Sequence durationInFrames={150}>
                    <Scene5_Integrations />
                </Series.Sequence>
                <Series.Sequence durationInFrames={180}>
                    <Scene6_CTA />
                </Series.Sequence>
            </Series>
        </AbsoluteFill>
    );
};
