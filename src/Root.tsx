import React from "react";
import { Composition } from "remotion";
import { PremiumLaunch } from "./PremiumLaunch";

// Setup for Google Fonts
import { loadFont } from "@remotion/google-fonts/Outfit";
loadFont("normal", {
  weights: ["400", "700", "900"],
});

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PremiumLaunch"
        component={PremiumLaunch}
        durationInFrames={900} // 30 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
