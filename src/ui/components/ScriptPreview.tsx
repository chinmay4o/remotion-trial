import React from 'react';
import type { GeneratedScript } from '../types';

interface ScriptPreviewProps {
    script: GeneratedScript;
    onContinue: () => void;
    isLoading: boolean;
}

export const ScriptPreview: React.FC<ScriptPreviewProps> = ({
    script,
    onContinue,
    isLoading,
}) => {
    const formatDuration = (frames: number, fps: number = 30): string => {
        const seconds = frames / fps;
        return `${seconds.toFixed(1)}s`;
    };

    return (
        <div className="script-preview">
            <div className="preview-header">
                <h3>Generated Script</h3>
                <span className="meta">
                    {script.frames.length} scenes • {formatDuration(script.totalFrames)}
                </span>
            </div>

            <div className="scenes-list">
                {script.frames.map((scene, index) => (
                    <div key={scene.id || index} className="scene-card">
                        <div className="scene-header">
                            <span className="scene-number">{index + 1}</span>
                            <span className="scene-type">{scene.type}</span>
                            <span className="scene-duration">
                                {formatDuration(scene.duration || (scene.endFrame - scene.startFrame))}
                            </span>
                        </div>
                        <div className="scene-content">
                            <h4>{scene.headline}</h4>
                            {scene.subtitle && <p>{scene.subtitle}</p>}
                        </div>
                        {scene.svgConcept && (
                            <div className="scene-visual">
                                <span className="visual-label">Visual:</span>
                                {scene.svgConcept}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <button
                className="submit-button"
                onClick={onContinue}
                disabled={isLoading}
            >
                {isLoading ? (
                    <>
                        <span className="spinner" />
                        Generating Video...
                    </>
                ) : (
                    'Generate Video →'
                )}
            </button>
        </div>
    );
};
