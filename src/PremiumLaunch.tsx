import React from "react";
import { Series, AbsoluteFill } from "remotion";
import { Scene1_3DHook } from "./PremiumLaunch/Scene1_3DHook";
import { Scene2_Problem } from "./PremiumLaunch/Scene2_Problem";
import { Scene3_Mining } from "./PremiumLaunch/Scene3_Mining";
import { Scene4_Dashboard } from "./PremiumLaunch/Scene4_Dashboard";
import { Scene5_FinalCTA } from "./PremiumLaunch/Scene5_FinalCTA";

export const PremiumLaunch: React.FC = () => {
    return (
        <AbsoluteFill style={{ fontFamily: "Outfit", backgroundColor: "#030712", color: "white" }}>
            <Series>
                <Series.Sequence durationInFrames={150}>
                    <Scene1_3DHook />
                </Series.Sequence>
                <Series.Sequence durationInFrames={180}>
                    <Scene2_Problem />
                </Series.Sequence>
                <Series.Sequence durationInFrames={180}>
                    <Scene3_Mining />
                </Series.Sequence>
                <Series.Sequence durationInFrames={180}>
                    <Scene4_Dashboard />
                </Series.Sequence>
                <Series.Sequence durationInFrames={210}>
                    <Scene5_FinalCTA />
                </Series.Sequence>
            </Series>
        </AbsoluteFill>
    );
};
