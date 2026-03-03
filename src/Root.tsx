import React from "react";
import { Composition } from "remotion";
import { RemotionVideo } from "./VideoEngine/RemotionVideo";
import { exampleScript, calculateTotalFrames } from "./schema/Script";
import { PremiumLaunch } from "./PremiumLaunch";
import { OutrankLaunch } from "./OutrankLaunch";
import { OutrankMotion } from "./OutrankMotion";
import { TypeFramesAIVideoCreation, DURATION as TypeFramesDuration } from "./TypeFramesAIVideoCreation";
import { TypeFramesAIVideoCreation as TypeFramesAIVideoCreationV2 } from "./TypeFramesAIVideoCreation_20260223_062547";

// Setup for Google Fonts
import InstantlyaiSalesEngagementLeadIntelligence, { INSTANTLYAISALESENGAGEMENTLEADINTELLIGENCE_20260223_211353_DURATION } from "./InstantlyaiSalesEngagementLeadIntelligence-20260223-211353";
// import AIStudio20260223225056, { AISTUDIO_20260223_225056_DURATION } from "./AIStudio-20260223-225056"; // Incomplete generated file
import GoogleDeepMind_20260224_083738, { GOOGLEDEEPMIND_20260224_083738_DURATION } from "./GoogleDeepMind-20260224-083738";
import Imagen_20260224, { IMAGEN_20260224_DURATION } from "./Imagen-20260224";
import GeminiRobotics_20260225, { GEMINIROBOTICS_20260225_DURATION } from "./GeminiRobotics-20260225";
import Superlinks_20260226, { SUPERLINKS_20260226_DURATION } from "./Superlinks-20260226";
import SuperlinksVideo_20260301, { DURATION as SUPERLINKSVIDEO_20260301_DURATION } from "./SuperlinksTurnYourKnowledgeIntoIncome-20260301";
import Runway_20260301, { DURATION as RUNWAY_20260301_DURATION } from "./Runway-20260301";
import ShipFast_20260301, { DURATION as SHIPFAST_20260301_DURATION } from "./ShipFast-20260301";
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadDMSans } from "@remotion/google-fonts/DMSans";
import SuperlinksTurnYourKnowledgeIntoIncomeewfrb, { DURATION as SuperlinksTurnYourKnowledgeIntoIncomeewfrb_DURATION } from "./SuperlinksTurnYourKnowledgeIntoIncomeewfrb";
import Notion0q9qu, { DURATION as Notion0q9qu_DURATION } from "./Notion0q9qu";
import Komodo1ii1r, { DURATION as Komodo1ii1r_DURATION } from "./Komodo1ii1r";
import Skilljaryh9pk, { DURATION as Skilljaryh9pk_DURATION } from "./Skilljaryh9pk";
import Superprofile45ohl, { DURATION as Superprofile45ohl_DURATION } from "./Superprofile45ohl";
import Superprofilevfce6, { DURATION as Superprofilevfce6_DURATION } from "./Superprofilevfce6";
// import InstantlyaiSalesEngagementLeadInt/elligence from "./InstantlyaiSalesEngagementLeadIntelligence-20260223-163036";

loadOutfit("normal", {
  weights: ["400", "700", "900"],
});

loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
});

// DM Sans - Google DeepMind's custom font family
loadDMSans("normal", {
  weights: ["400", "500", "600", "700", "800"],
});

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* <Composition
        id="InstantlyaiSalesEngagementLeadIntelligence-20260223-163036"
        component={InstantlyaiSalesEngagementLeadIntelligence}
        durationInFrames={2010}
        fps={30}
        width={1920}
        height={1080}
      /> */}

      {/* VideoEngine - Professional Motion Graphics System */}
      <Composition
        id="VideoEngine"
        component={RemotionVideo}
        durationInFrames={calculateTotalFrames(exampleScript)}
        fps={exampleScript.fps}
        width={1920}
        height={1080}
        defaultProps={{
          script: exampleScript
        }}
      />
      {/* TypeFrames compositions */}
      <Composition
        id="TypeFramesAIVideoCreation"
        component={TypeFramesAIVideoCreation}
        durationInFrames={TypeFramesDuration}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="TypeFramesAIVideoCreationV2"
        component={TypeFramesAIVideoCreationV2}
        durationInFrames={1248}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Legacy compositions */}
      <Composition
        id="OutrankMotion"
        component={OutrankMotion}
        durationInFrames={1200}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="OutrankLaunch"
        component={OutrankLaunch}
        durationInFrames={1110}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="PremiumLaunch"
        component={PremiumLaunch}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="InstantlyaiSalesEngagementLeadIntelligence-20260223-211353"
        component={InstantlyaiSalesEngagementLeadIntelligence}
        durationInFrames={INSTANTLYAISALESENGAGEMENTLEADINTELLIGENCE_20260223_211353_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GoogleDeepMind-20260224-083738"
        component={GoogleDeepMind_20260224_083738}
        durationInFrames={GOOGLEDEEPMIND_20260224_083738_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Imagen-20260224"
        component={Imagen_20260224}
        durationInFrames={IMAGEN_20260224_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GeminiRobotics-20260225"
        component={GeminiRobotics_20260225}
        durationInFrames={GEMINIROBOTICS_20260225_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Superlinks-20260226"
        component={Superlinks_20260226}
        durationInFrames={SUPERLINKS_20260226_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SuperlinksTurnYourKnowledgeIntoIncome-20260301"
        component={SuperlinksVideo_20260301}
        durationInFrames={SUPERLINKSVIDEO_20260301_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Runway-20260301"
        component={Runway_20260301}
        durationInFrames={RUNWAY_20260301_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ShipFast-20260301"
        component={ShipFast_20260301}
        durationInFrames={SHIPFAST_20260301_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SuperlinksTurnYourKnowledgeIntoIncomeewfrb"
        component={SuperlinksTurnYourKnowledgeIntoIncomeewfrb}
        durationInFrames={SuperlinksTurnYourKnowledgeIntoIncomeewfrb_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Notion0q9qu"
        component={Notion0q9qu}
        durationInFrames={Notion0q9qu_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Komodo1ii1r"
        component={Komodo1ii1r}
        durationInFrames={Komodo1ii1r_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Skilljaryh9pk"
        component={Skilljaryh9pk}
        durationInFrames={Skilljaryh9pk_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Superprofile45ohl"
        component={Superprofile45ohl}
        durationInFrames={Superprofile45ohl_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Superprofilevfce6"
        component={Superprofilevfce6}
        durationInFrames={Superprofilevfce6_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
    
    
    
    
    
    
    </>
  );
};
