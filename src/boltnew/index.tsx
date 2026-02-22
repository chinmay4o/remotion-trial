import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  Easing,
  staticFile,
  Img,
} from "remotion";

/**
 * PREMIUM VIDEO MASTER BLUEPRINT: bolt.new
 * Total Duration: 2957 Frames (98.56s @ 30fps)
 * Scene Count: 41
 */

const BRAND = {
  name: "bolt.new",
  primary: "#8B5CF6", // Using the purple from the script
  bg: "#09090b",
  text: "#FFFFFF",
  secondary: "#14B8A6",
  font: "Outfit, sans-serif",
};

// --- GLOBAL MOTION SYSTEMS ---

const AmbientParticles: React.FC<{ count?: number; color?: string }> = ({
  count = 80,
  color = BRAND.primary,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", opacity: 0.4 }}>
      {new Array(count).fill(0).map((_, i) => {
        const x = (i * 777) % 1920;
        const y = (i * 999 + frame * (1 + (i % 3))) % 1080;
        const size = (i % 4) + 2;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: 1080 - y,
              width: size,
              height: size,
              backgroundColor: color,
              borderRadius: "50%",
              opacity: 0.1,
              filter: `blur(${size}px)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const GridBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const move = (frame * 0.5) % 100;
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `linear-gradient(${BRAND.primary}11 1px, transparent 1px), linear-gradient(90deg, ${BRAND.primary}11 1px, transparent 1px)`,
        backgroundSize: "100px 100px",
        backgroundPosition: `${move}px ${move}px`,
        opacity: 0.3,
      }}
    />
  );
};

const SceneWrapper: React.FC<{ children: React.ReactNode; bg?: string }> = ({
  children,
  bg = BRAND.bg,
}) => {
  const frame = useCurrentFrame();
  const driftScale = 1 + frame * 0.0003;
  const breathing = 1 + Math.sin(frame * 0.08) * 0.005;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        fontFamily: BRAND.font,
        transform: `scale(${driftScale * breathing})`,
      }}
    >
      <GridBackground />
      <AmbientParticles />
      <AbsoluteFill style={{ padding: "0 150px" }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

const BrowserFrame: React.FC<{ src: string; children?: React.ReactNode }> = ({
  src,
  children,
}) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 15], [0.9, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  return (
    <div
      style={{
        width: "100%",
        height: "80%",
        marginTop: "10%",
        backgroundColor: "#18181b",
        borderRadius: "20px",
        border: "1px solid rgba(255,255,255,0.1)",
        overflow: "hidden",
        boxShadow: "0 50px 100px rgba(0,0,0,0.5)",
        transform: `scale(${pop})`,
        position: "relative",
      }}
    >
      <div
        style={{
          height: "40px",
          background: "#27272a",
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          gap: "8px",
        }}
      >
        <div
          style={{
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            background: "#ff5f56",
          }}
        />
        <div
          style={{
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            background: "#ffbd2e",
          }}
        />
        <div
          style={{
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            background: "#27c93f",
          }}
        />
      </div>
      <Img
        src={staticFile(src)}
        style={{ width: "100%", height: "auto", opacity: 0.9 }}
      />
      {children}
    </div>
  );
};

// --- SCENE COMPONENTS (1-41) ---

const S1_BlackIntro = () => <AbsoluteFill style={{ background: "#000" }} />;

const S2_PainPoint = () => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [0, 20], [0, 1]);
  return (
    <SceneWrapper bg="#050505">
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          fontSize: 120,
          fontWeight: 900,
          opacity: reveal,
          color: BRAND.text,
        }}
      >
        CODING APPS
      </div>
    </SceneWrapper>
  );
};

const S3_Transition = () => <AbsoluteFill style={{ background: "#000" }} />;

const S4_AmplifyPain = () => {
  const frame = useCurrentFrame();
  const shake = Math.sin(frame * 2) * 5;
  return (
    <SceneWrapper bg="#000">
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          fontSize: 160,
          fontWeight: 900,
          color: "#FF0000",
          transform: `translateX(${shake}px) rotate(${shake / 2}deg)`,
          filter: frame % 2 === 0 ? "none" : "invert(1)",
        }}
      >
        IS HAAARD!
      </div>
    </SceneWrapper>
  );
};

const S5_RestateProblem = () => (
  <SceneWrapper bg="#050505">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 100,
        fontWeight: 600,
        color: BRAND.text,
      }}
    >
      Technical Debt
    </div>
  </SceneWrapper>
);

const S6_InfrastructurePain = () => (
  <SceneWrapper bg="#050505">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 100,
        fontWeight: 600,
        color: BRAND.text,
        filter: "blur(2px)",
      }}
    >
      Infrastructure Hell
    </div>
  </SceneWrapper>
);

const S7_LogoTransition = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 30], [0.5, 2], {
    easing: Easing.out(Easing.quad),
  });
  return (
    <SceneWrapper bg={BRAND.primary}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          fontSize: 120,
          fontWeight: 900,
          color: "#FFF",
          transform: `scale(${scale})`,
        }}
      >
        bolt.new
      </div>
    </SceneWrapper>
  );
};

const S8_WhatIf = () => (
  <SceneWrapper bg="#000">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 80,
        fontWeight: 300,
        color: BRAND.text,
      }}
    >
      What if you could...
    </div>
  </SceneWrapper>
);

const S9_SpotWord = () => {
  const frame = useCurrentFrame();
  const hue = frame * 10;
  return (
    <SceneWrapper bg="#000">
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          fontSize: 250,
          fontWeight: 900,
          color: `hsl(${hue}, 70%, 60%)`,
        }}
      >
        vibe
      </div>
    </SceneWrapper>
  );
};

const S10_ValuePropLeft = () => (
  <SceneWrapper bg="#050505">
    <div
      style={{
        display: "flex",
        alignItems: "center",
        height: "100%",
        fontSize: 90,
        fontWeight: 700,
        color: BRAND.text,
        textAlign: "left",
      }}
    >
      Code your dreams
    </div>
  </SceneWrapper>
);

const S11_ValuePropMore = () => (
  <SceneWrapper bg="#050505">
    <div
      style={{
        display: "flex",
        alignItems: "center",
        height: "100%",
        fontSize: 90,
        fontWeight: 700,
        color: BRAND.text,
        textAlign: "left",
      }}
    >
      With just words
    </div>
  </SceneWrapper>
);

const S12_SearchBarUI = () => {
  const frame = useCurrentFrame();
  const text = "Build a SaaS platform...".slice(0, Math.floor(frame / 2));
  return (
    <SceneWrapper bg="#111">
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
        }}
      >
        <div
          style={{
            width: "800px",
            height: "100px",
            background: "#222",
            borderRadius: "50px",
            display: "flex",
            alignItems: "center",
            padding: "0 40px",
            fontSize: 40,
            color: "#888",
            border: `2px solid ${BRAND.primary}`,
          }}
        >
          {text}
          <span
            style={{ opacity: frame % 10 > 5 ? 1 : 0, color: BRAND.primary }}
          >
            |
          </span>
        </div>
      </div>
    </SceneWrapper>
  );
};

const S13_Exclamation = () => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 10], [0, 1.5], {
    easing: Easing.out(Easing.back(2)),
  });
  return (
    <SceneWrapper bg={BRAND.primary}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          fontSize: 400,
          fontWeight: 900,
          color: "#FFF",
          transform: `scale(${pop})`,
        }}
      >
        !
      </div>
    </SceneWrapper>
  );
};

const S14_MeetWord = () => (
  <SceneWrapper bg="#000">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 120,
        fontWeight: 700,
        color: BRAND.text,
      }}
    >
      Meet
    </div>
  </SceneWrapper>
);

const S15_BrandPill = () => {
  const frame = useCurrentFrame();
  const width = interpolate(frame, [0, 20], [0, 600], {
    extrapolateRight: "clamp",
  });
  return (
    <SceneWrapper bg="#050505">
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
        }}
      >
        <div
          style={{
            width,
            height: "150px",
            background: BRAND.primary,
            borderRadius: "75px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: 80,
            fontWeight: 900,
            color: "#FFF",
            overflow: "hidden",
            whiteSpace: "nowrap",
          }}
        >
          bolt.new
        </div>
      </div>
    </SceneWrapper>
  );
};

const S16_Tagline = () => (
  <SceneWrapper bg="#000">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 70,
        fontWeight: 400,
        color: BRAND.text,
        textAlign: "center",
      }}
    >
      What will you build today?
    </div>
  </SceneWrapper>
);

const S17_SonnetUI = () => (
  <SceneWrapper bg="#1a1a1a">
    <BrowserFrame src="/screenshots/bolt-hero.png">
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 40,
          background: BRAND.primary,
          padding: "10px 30px",
          borderRadius: "10px",
          fontSize: 30,
          fontWeight: 700,
          color: "#FFF",
        }}
      >
        Powered by Sonnet 4.6
      </div>
    </BrowserFrame>
  </SceneWrapper>
);

const S18_FigmaImport = () => (
  <SceneWrapper bg="#1a1a1a">
    <BrowserFrame src="/screenshots/bolt-full.png">
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "rgba(0,0,0,0.8)",
          padding: "40px",
          borderRadius: "20px",
          fontSize: 40,
          fontWeight: 700,
          color: "#FFF",
          border: `2px dashed ${BRAND.primary}`,
        }}
      >
        Import from Figma
      </div>
    </BrowserFrame>
  </SceneWrapper>
);

const S19_ContextPower = () => (
  <SceneWrapper bg="#050505">
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
      }}
    >
      <div
        style={{
          fontSize: 180,
          fontWeight: 900,
          color: BRAND.primary,
          lineHeight: 1,
        }}
      >
        1000x
      </div>
      <div style={{ fontSize: 60, fontWeight: 800, color: BRAND.text }}>
        More Context
      </div>
    </div>
  </SceneWrapper>
);

const S20_AutoRefactor = () => (
  <SceneWrapper bg="#1a1a1a">
    <BrowserFrame src="/screenshots/bolt-hero.png">
      <div
        style={{
          position: "absolute",
          top: 100,
          right: 40,
          background: BRAND.secondary,
          padding: "15px 30px",
          borderRadius: "10px",
          fontSize: 30,
          fontWeight: 700,
          color: "#FFF",
        }}
      >
        Auto-Refactoring ✓
      </div>
    </BrowserFrame>
  </SceneWrapper>
);

const S21_ErrorReduction = () => {
  const frame = useCurrentFrame();
  const count = interpolate(frame, [0, 60], [0, 98], {
    extrapolateRight: "clamp",
  });
  return (
    <SceneWrapper bg="#000">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
        }}
      >
        <div
          style={{ fontSize: 250, fontWeight: 900, color: BRAND.secondary }}
        >
          {Math.floor(count)}%
        </div>
        <div style={{ fontSize: 80, fontWeight: 700, color: BRAND.text }}>
          Fewer Errors
        </div>
      </div>
    </SceneWrapper>
  );
};

const S22_CloudDB = () => (
  <SceneWrapper bg="#1a1a1a">
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px",
        marginTop: "100px",
      }}
    >
      {new Array(12).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            height: "150px",
            background: "#222",
            borderRadius: "15px",
            border: `1px solid ${BRAND.primary}44`,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: 40,
          }}
        >
          🗄️
        </div>
      ))}
    </div>
    <div
      style={{
        textAlign: "center",
        fontSize: 60,
        fontWeight: 800,
        color: BRAND.text,
        marginTop: "50px",
      }}
    >
      Unlimited Databases
    </div>
  </SceneWrapper>
);

const S23_Auth = () => (
  <SceneWrapper bg="#1a1a1a">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        flexDirection: "column",
      }}
    >
      <div style={{ fontSize: 200 }}>🔐</div>
      <div style={{ fontSize: 80, fontWeight: 800, color: BRAND.text }}>
        Integrated Auth
      </div>
    </div>
  </SceneWrapper>
);

const S24_SEO = () => (
  <SceneWrapper bg="#050505">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        flexDirection: "column",
      }}
    >
      <div
        style={{ fontSize: 100, fontWeight: 900, color: BRAND.primary }}
      >
        🚀 SEO
      </div>
      <div style={{ fontSize: 60, fontWeight: 700, color: BRAND.text }}>
        Optimized Hosting
      </div>
    </div>
  </SceneWrapper>
);

const S25_LearningCurve = () => (
  <SceneWrapper bg="#1a1a1a">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 70,
        fontWeight: 700,
        color: BRAND.text,
        textAlign: "center",
      }}
    >
      No Steep Learning Curve
    </div>
  </SceneWrapper>
);

const S26_FastEasyPowerful = () => {
  const frame = useCurrentFrame();
  return (
    <SceneWrapper bg="#000">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          fontSize: 120,
          fontWeight: 900,
          gap: "20px",
        }}
      >
        <div style={{ opacity: frame > 10 ? 1 : 0 }}>FAST.</div>
        <div style={{ opacity: frame > 30 ? 1 : 0 }}>EASY.</div>
        <div
          style={{ opacity: frame > 50 ? 1 : 0, color: BRAND.primary }}
        >
          POWERFUL.
        </div>
      </div>
    </SceneWrapper>
  );
};

const S27_GitHub = () => (
  <SceneWrapper bg="#1a1a1a">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        gap: "40px",
      }}
    >
      <div style={{ fontSize: 150 }}>🐙</div>
      <div style={{ fontSize: 150 }}>➡️</div>
      <div style={{ fontSize: 150 }}>⚡</div>
    </div>
    <div
      style={{
        textAlign: "center",
        fontSize: 60,
        fontWeight: 800,
        color: BRAND.text,
      }}
    >
      Direct GitHub Import
    </div>
  </SceneWrapper>
);

const S28_LaunchSpeed = () => (
  <SceneWrapper bg="#050505">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 100,
        fontWeight: 800,
        color: BRAND.primary,
        textAlign: "center",
      }}
    >
      Days, Not Months
    </div>
  </SceneWrapper>
);

const S29_DesignSystems = () => (
  <SceneWrapper bg="#1a1a1a">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 70,
        fontWeight: 700,
        color: BRAND.text,
        textAlign: "center",
      }}
    >
      Integrated Design Systems
    </div>
  </SceneWrapper>
);

const S30_ProjectsCount = () => {
  const frame = useCurrentFrame();
  const count = interpolate(frame, [0, 60], [0, 10000], {
    extrapolateRight: "clamp",
  });
  return (
    <SceneWrapper bg="#000">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
        }}
      >
        <div
          style={{ fontSize: 180, fontWeight: 900, color: BRAND.primary }}
        >
          {Math.floor(count).toLocaleString()}+
        </div>
        <div style={{ fontSize: 80, fontWeight: 800, color: BRAND.text }}>
          Projects
        </div>
      </div>
    </SceneWrapper>
  );
};

const S31_LaunchedOnBolt = () => (
  <SceneWrapper bg="#000">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 80,
        fontWeight: 400,
        color: BRAND.primary,
      }}
    >
      Launched on Bolt
    </div>
  </SceneWrapper>
);

const S32_Testimonial1 = () => (
  <SceneWrapper bg="#111">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 60,
        fontWeight: 400,
        color: BRAND.text,
        textAlign: "center",
        fontStyle: "italic",
      }}
    >
      "Bridged the gap between vision and reality."
    </div>
  </SceneWrapper>
);

const S33_Testimonial2 = () => (
  <SceneWrapper bg="#111">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 80,
        fontWeight: 400,
        color: BRAND.text,
        textAlign: "center",
        fontStyle: "italic",
      }}
    >
      "No more AI anxiety."
    </div>
  </SceneWrapper>
);

const S34_ZeroLearning = () => (
  <SceneWrapper bg="#050505">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 70,
        fontWeight: 600,
        color: BRAND.text,
      }}
    >
      Zero steep learning curves.
    </div>
  </SceneWrapper>
);

const S35_EliminateAnxiety = () => (
  <SceneWrapper bg="#000">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 90,
        fontWeight: 700,
        color: BRAND.primary,
      }}
    >
      Eliminate AI Friction
    </div>
  </SceneWrapper>
);

const S36_VisionReality = () => (
  <SceneWrapper bg="#050505">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 70,
        fontWeight: 400,
        color: BRAND.text,
      }}
    >
      Bridge vision and reality.
    </div>
  </SceneWrapper>
);

const S37_ScaleBusiness = () => (
  <SceneWrapper bg="#000">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 70,
        fontWeight: 700,
        color: BRAND.text,
        textAlign: "center",
      }}
    >
      Scale your business with bolt.new
    </div>
  </SceneWrapper>
);

const S38_CTATrial = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.1) * 0.05;
  return (
    <SceneWrapper bg={BRAND.primary}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
        }}
      >
        <div
          style={{
            background: "#FFF",
            color: BRAND.primary,
            padding: "40px 80px",
            borderRadius: "100px",
            fontSize: 80,
            fontWeight: 900,
            transform: `scale(${pulse})`,
            boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
          }}
        >
          Start FREE trial
        </div>
      </div>
    </SceneWrapper>
  );
};

const S39_LogoPulse = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.2) * 0.1;
  return (
    <SceneWrapper bg="#000">
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          fontSize: 150,
          fontWeight: 900,
          color: BRAND.text,
          transform: `scale(${pulse})`,
        }}
      >
        bolt.new
      </div>
    </SceneWrapper>
  );
};

const S40_FinalHeadline = () => (
  <SceneWrapper bg="#050505">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 80,
        fontWeight: 400,
        color: BRAND.text,
        textAlign: "center",
      }}
    >
      What will you build today?
    </div>
  </SceneWrapper>
);

const S41_URLHold = () => (
  <SceneWrapper bg="#000">
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 90,
        fontWeight: 700,
        color: BRAND.primary,
        textDecoration: "underline",
      }}
    >
      https://bolt.new/
    </div>
  </SceneWrapper>
);

// --- MAIN COMPOSITION ---

export const boltnew: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
      <Sequence from={0} durationInFrames={3}>
        <S1_BlackIntro />
      </Sequence>
      <Sequence from={3} durationInFrames={46}>
        <S2_PainPoint />
      </Sequence>
      <Sequence from={49} durationInFrames={1}>
        <S3_Transition />
      </Sequence>
      <Sequence from={50} durationInFrames={24}>
        <S4_AmplifyPain />
      </Sequence>
      <Sequence from={74} durationInFrames={32}>
        <S5_RestateProblem />
      </Sequence>
      <Sequence from={106} durationInFrames={44}>
        <S6_InfrastructurePain />
      </Sequence>
      <Sequence from={150} durationInFrames={30}>
        <S7_LogoTransition />
      </Sequence>
      <Sequence from={180} durationInFrames={40}>
        <S8_WhatIf />
      </Sequence>
      <Sequence from={220} durationInFrames={33}>
        <S9_SpotWord />
      </Sequence>
      <Sequence from={253} durationInFrames={50}>
        <S10_ValuePropLeft />
      </Sequence>
      <Sequence from={303} durationInFrames={30}>
        <S11_ValuePropMore />
      </Sequence>
      <Sequence from={333} durationInFrames={70}>
        <S12_SearchBarUI />
      </Sequence>
      <Sequence from={403} durationInFrames={15}>
        <S13_Exclamation />
      </Sequence>
      <Sequence from={418} durationInFrames={35}>
        <S14_MeetWord />
      </Sequence>
      <Sequence from={453} durationInFrames={70}>
        <S15_BrandPill />
      </Sequence>
      <Sequence from={523} durationInFrames={60}>
        <S16_Tagline />
      </Sequence>
      <Sequence from={583} durationInFrames={100}>
        <S17_SonnetUI />
      </Sequence>
      <Sequence from={683} durationInFrames={100}>
        <S18_FigmaImport />
      </Sequence>
      <Sequence from={783} durationInFrames={100}>
        <S19_ContextPower />
      </Sequence>
      <Sequence from={883} durationInFrames={100}>
        <S20_AutoRefactor />
      </Sequence>
      <Sequence from={983} durationInFrames={100}>
        <S21_ErrorReduction />
      </Sequence>
      <Sequence from={1083} durationInFrames={100}>
        <S22_CloudDB />
      </Sequence>
      <Sequence from={1183} durationInFrames={100}>
        <S23_Auth />
      </Sequence>
      <Sequence from={1283} durationInFrames={100}>
        <S24_SEO />
      </Sequence>
      <Sequence from={1383} durationInFrames={100}>
        <S25_LearningCurve />
      </Sequence>
      <Sequence from={1483} durationInFrames={100}>
        <S26_FastEasyPowerful />
      </Sequence>
      <Sequence from={1583} durationInFrames={100}>
        <S27_GitHub />
      </Sequence>
      <Sequence from={1683} durationInFrames={100}>
        <S28_LaunchSpeed />
      </Sequence>
      <Sequence from={1783} durationInFrames={100}>
        <S29_DesignSystems />
      </Sequence>
      <Sequence from={1883} durationInFrames={75}>
        <S30_ProjectsCount />
      </Sequence>
      <Sequence from={1958} durationInFrames={75}>
        <S31_LaunchedOnBolt />
      </Sequence>
      <Sequence from={2033} durationInFrames={100}>
        <S32_Testimonial1 />
      </Sequence>
      <Sequence from={2133} durationInFrames={100}>
        <S33_Testimonial2 />
      </Sequence>
      <Sequence from={2233} durationInFrames={100}>
        <S34_ZeroLearning />
      </Sequence>
      <Sequence from={2333} durationInFrames={100}>
        <S35_EliminateAnxiety />
      </Sequence>
      <Sequence from={2433} durationInFrames={100}>
        <S36_VisionReality />
      </Sequence>
      <Sequence from={2533} durationInFrames={100}>
        <S37_ScaleBusiness />
      </Sequence>
      <Sequence from={2633} durationInFrames={100}>
        <S38_CTATrial />
      </Sequence>
      <Sequence from={2733} durationInFrames={100}>
        <S39_LogoPulse />
      </Sequence>
      <Sequence from={2833} durationInFrames={68}>
        <S40_FinalHeadline />
      </Sequence>
      <Sequence from={2901} durationInFrames={56}>
        <S41_URLHold />
      </Sequence>
    </AbsoluteFill>
  );
};

export const BOLTNEW_DURATION = 2957;
export default boltnew;