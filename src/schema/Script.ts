export interface Scene {
  type: "hook" | "feature" | "explanation" | "cta";
  durationInSeconds: number;
  text: string;
  subText?: string;
  mediaUrl?: string;
  theme: "dark" | "light" | "brand";
}

export interface Script {
  title: string;
  fps: number;
  bgAudioUrl?: string;
  scenes: Scene[];
}

export const exampleScript: Script = {
  title: "Superlinks V2",
  fps: 30,
  scenes: [
    {
      type: "hook",
      durationInSeconds: 3,
      text: "Struggling to monetize your expertise?",
      theme: "dark",
    },
    {
      type: "feature",
      durationInSeconds: 4,
      text: "AI-Powered Premium Products.",
      subText: "Generate courses in seconds.",
      theme: "brand",
    },
    {
      type: "cta",
      durationInSeconds: 3,
      text: "Start your free trial today.",
      subText: "superlinks.ai",
      theme: "dark",
    }
  ]
};
