import React from 'react';

interface LoadingOverlayProps {
    isLoading: boolean;
    message: string;
    elapsedTime: number;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
    isLoading,
    message,
    elapsedTime,
}) => {
    if (!isLoading) return null;

    const formatTime = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
    };

    return (
        <div className="loading-overlay">
            <div className="loading-content">
                <div className="loading-spinner" />
                <div className="loading-message">{message}</div>
                <div className="loading-timer">
                    Elapsed: {formatTime(elapsedTime)}
                </div>
                <div className="loading-dots">
                    <span>.</span>
                    <span>.</span>
                    <span>.</span>
                </div>
            </div>
        </div>
    );
};
