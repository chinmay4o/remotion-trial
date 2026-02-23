import React from "react";
import { AbsoluteFill, Audio, Sequence, useVideoConfig } from "remotion";
import { SceneRouter } from "./SceneRouter";
import { Script } from "../schema/Script";

export const RemotionVideo: React.FC<{ script: Script }> = ({ script }) => {
    const { fps } = useVideoConfig();

    let currentFrame = 0;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000" }}>
            {script.bgAudioUrl && <Audio src={script.bgAudioUrl} volume={0.5} />}

            {script.scenes.map((scene, index) => {
                const durationInFrames = Math.round(scene.durationInSeconds * fps);
                const startFrame = currentFrame;
                currentFrame += durationInFrames;

                return (
                    <Sequence
                        key={index}
                        from={startFrame}
                        durationInFrames={durationInFrames}
                        name={`Scene ${index + 1}: ${scene.type}`}
                    >
                        <SceneRouter scene={scene} />
                    </Sequence>
                );
            })}
        </AbsoluteFill>
    );
};
