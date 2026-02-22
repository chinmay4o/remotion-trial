import React from "react";
import { Composition } from "remotion";
import { PremiumLaunch } from "./PremiumLaunch";
import { OutrankLaunch } from "./OutrankLaunch";
import { OutrankMotion } from "./OutrankMotion";
import { SuperlinksLaunch } from "./SuperlinksLaunch";
import { OutrankStyleVideo } from "./OutrankStyle";
import Superlinksai from "./Superlinksai";

// Setup for Google Fonts
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import Superlinks2 from "./Superlinks3";
import Validatemysaas from "./Validatemysaas";
import Superlinks3 from "./Superlinks3";
import instantyai from "./Instatlyai";
import { CodeBuddy, CODEBUDDY_DURATION } from "./CodeBuddy";
import { SuperlinksTurnYourKnowledgeIntoIncome } from "./SuperlinksTurnYourKnowledgeIntoIncome";
import InstantlyaiSalesEngagementLeadIntelligence from "./InstantlyaiSalesEngagementLeadIntelligence";
import boltnew from "./boltnew";
import Groq from "./Groq";

loadOutfit("normal", {
  weights: ["400", "700", "900"],
});

loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
});

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Outrank Style - Full 98.6 second video matching reference */}
      <Composition
        id="OutrankStyle"
        component={OutrankStyleVideo}
        durationInFrames={2958} // 98.6 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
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
      <Composition
        id="Superlinksai"
        component={Superlinksai}
        durationInFrames={900} // 30 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Superlinks2"
        component={Superlinks2}
        durationInFrames={900} // 30 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Validatemysaas"
        component={Validatemysaas}
        durationInFrames={900} // 30 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Superlinks3"
        component={Superlinks3}
        durationInFrames={900} // 30 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="instantyai"
        component={instantyai}
        durationInFrames={900} // 30 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="CodeBuddy"
        component={CodeBuddy}
        durationInFrames={CODEBUDDY_DURATION} // 90 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SuperlinksTurnYourKnowledgeIntoIncome"
        component={SuperlinksTurnYourKnowledgeIntoIncome}
        durationInFrames={3000} // 100 seconds at 30fps (30 scenes * 100 frames)
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="InstantlyaiSalesEngagementLeadIntelligence"
        component={InstantlyaiSalesEngagementLeadIntelligence}
        durationInFrames={4100} // 136.6 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="boltnew"
        component={boltnew}
        durationInFrames={4100} // 136.6 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Groq"
        component={Groq}
        durationInFrames={4100} // 136.6 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
