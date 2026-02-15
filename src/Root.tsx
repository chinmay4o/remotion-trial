import React from "react";
import { Composition } from "remotion";
import { PremiumLaunch } from "./PremiumLaunch";
import { OutrankLaunch } from "./OutrankLaunch";
import { OutrankMotion } from "./OutrankMotion";
import { SuperlinksLaunch } from "./SuperlinksLaunch";

// Setup for Google Fonts
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

loadOutfit("normal", {
  weights: ["400", "700", "900"],
});

loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
});

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SuperlinksLaunch"
        component={SuperlinksLaunch}
        durationInFrames={1050} // ~35 seconds at 30fps (StoryMotion version)
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="OutrankMotion"
        component={OutrankMotion}
        durationInFrames={1200} // ~40 seconds at 30fps (with buffers)
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="OutrankLaunch"
        component={OutrankLaunch}
        durationInFrames={1110} // 37 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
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
