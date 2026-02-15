/**
 * VIDEO GENERATOR UI WITH FLOATING BUTTON
 * ========================================
 * Floating button that opens a popup to edit existing projects or create new ones.
 */

import React, { useState, useCallback, useEffect } from "react";

// Types
interface Composition {
    id: string;
    name: string;
    filePath: string;
}

interface GenerationResult {
    success: boolean;
    message?: string;
    error?: string;
    usage?: {
        inputTokens: number;
        outputTokens: number;
    };
}

// Styles
const styles = {
    // Floating button
    floatingButton: {
        position: "fixed" as const,
        bottom: 24,
        right: 24,
        width: 60,
        height: 60,
        borderRadius: "50%",
        background: "linear-gradient(135deg, #9B5DE5, #EC4899)",
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 20px rgba(155, 93, 229, 0.4)",
        transition: "transform 0.2s, box-shadow 0.2s",
        zIndex: 9999,
    },

    floatingButtonHover: {
        transform: "scale(1.1)",
        boxShadow: "0 6px 30px rgba(155, 93, 229, 0.6)",
    },

    floatingIcon: {
        fontSize: 28,
        color: "#ffffff",
    },

    // Overlay
    overlay: {
        position: "fixed" as const,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10000,
        backdropFilter: "blur(4px)",
    },

    // Popup
    popup: {
        backgroundColor: "#1a1a1a",
        borderRadius: 16,
        padding: 32,
        width: "90%",
        maxWidth: 600,
        maxHeight: "90vh",
        overflow: "auto",
        border: "1px solid #333",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 24,
    },

    title: {
        fontSize: 24,
        fontWeight: 700,
        background: "linear-gradient(135deg, #9B5DE5, #EC4899)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        margin: 0,
    },

    closeButton: {
        background: "transparent",
        border: "none",
        color: "#888",
        fontSize: 24,
        cursor: "pointer",
        padding: 4,
        lineHeight: 1,
    },

    // Form elements
    section: {
        marginBottom: 20,
    },

    label: {
        display: "block",
        fontSize: 14,
        fontWeight: 600,
        color: "#cccccc",
        marginBottom: 8,
    },

    modeToggle: {
        display: "flex",
        gap: 12,
        marginBottom: 20,
    },

    modeButton: {
        flex: 1,
        padding: "12px 16px",
        fontSize: 14,
        fontWeight: 600,
        backgroundColor: "#2a2a2a",
        color: "#888",
        border: "2px solid #333",
        borderRadius: 8,
        cursor: "pointer",
        transition: "all 0.2s",
    },

    modeButtonActive: {
        backgroundColor: "#9B5DE5",
        color: "#ffffff",
        borderColor: "#9B5DE5",
    },

    select: {
        width: "100%",
        padding: "12px 16px",
        fontSize: 14,
        backgroundColor: "#2a2a2a",
        border: "1px solid #333",
        borderRadius: 8,
        color: "#ffffff",
        outline: "none",
        cursor: "pointer",
    },

    input: {
        width: "100%",
        padding: "12px 16px",
        fontSize: 14,
        backgroundColor: "#2a2a2a",
        border: "1px solid #333",
        borderRadius: 8,
        color: "#ffffff",
        outline: "none",
        boxSizing: "border-box" as const,
    },

    textarea: {
        width: "100%",
        padding: "12px 16px",
        fontSize: 14,
        backgroundColor: "#2a2a2a",
        border: "1px solid #333",
        borderRadius: 8,
        color: "#ffffff",
        outline: "none",
        resize: "vertical" as const,
        minHeight: 120,
        fontFamily: "inherit",
        lineHeight: 1.5,
        boxSizing: "border-box" as const,
    },

    submitButton: {
        width: "100%",
        padding: "14px 24px",
        fontSize: 16,
        fontWeight: 600,
        background: "linear-gradient(135deg, #9B5DE5, #EC4899)",
        color: "#ffffff",
        border: "none",
        borderRadius: 8,
        cursor: "pointer",
        transition: "opacity 0.2s, transform 0.2s",
        marginTop: 8,
    },

    submitButtonDisabled: {
        opacity: 0.5,
        cursor: "not-allowed",
    },

    // Status messages
    statusBox: {
        padding: 16,
        borderRadius: 8,
        marginTop: 16,
        fontSize: 14,
    },

    successBox: {
        backgroundColor: "rgba(34, 197, 94, 0.1)",
        border: "1px solid #22c55e",
        color: "#22c55e",
    },

    errorBox: {
        backgroundColor: "rgba(239, 68, 68, 0.1)",
        border: "1px solid #ef4444",
        color: "#ef4444",
    },

    loadingBox: {
        backgroundColor: "rgba(155, 93, 229, 0.1)",
        border: "1px solid #9B5DE5",
        color: "#9B5DE5",
        display: "flex",
        alignItems: "center",
        gap: 12,
    },

    spinner: {
        width: 16,
        height: 16,
        border: "2px solid #333",
        borderTopColor: "#9B5DE5",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
    },

    usage: {
        marginTop: 8,
        fontSize: 12,
        color: "#888",
    },
};

// Spinner animation
const spinnerStyle = `
@keyframes spin {
    to { transform: rotate(360deg); }
}
`;

export const VideoGeneratorUI: React.FC<{ apiUrl?: string }> = ({
    apiUrl = "http://localhost:3001",
}) => {
    // UI state
    const [isOpen, setIsOpen] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    // Form state
    const [mode, setMode] = useState<"edit" | "create">("edit");
    const [compositions, setCompositions] = useState<Composition[]>([]);
    const [selectedComposition, setSelectedComposition] = useState("");
    const [newProjectName, setNewProjectName] = useState("");
    const [prompt, setPrompt] = useState("");

    // Generation state
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<GenerationResult | null>(null);

    // Fetch compositions on mount
    useEffect(() => {
        if (isOpen) {
            fetch(`${apiUrl}/api/compositions`)
                .then((res) => res.json())
                .then((data) => {
                    if (data.compositions) {
                        setCompositions(data.compositions);
                        if (data.compositions.length > 0 && !selectedComposition) {
                            setSelectedComposition(data.compositions[0].id);
                        }
                    }
                })
                .catch(console.error);
        }
    }, [isOpen, apiUrl]);

    // Handle submit
    const handleSubmit = useCallback(async () => {
        if (!prompt.trim()) return;
        if (mode === "edit" && !selectedComposition) return;
        if (mode === "create" && !newProjectName.trim()) return;

        setIsLoading(true);
        setResult(null);

        try {
            const endpoint = mode === "edit" ? "/api/edit-video" : "/api/create-video";
            const body = mode === "edit"
                ? { compositionId: selectedComposition, prompt }
                : { projectName: newProjectName, prompt };

            const response = await fetch(`${apiUrl}${endpoint}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });

            const data = await response.json();
            setResult(data);

            if (data.success) {
                setPrompt("");
            }
        } catch (error: any) {
            setResult({
                success: false,
                error: error.message || "Failed to connect to server",
            });
        } finally {
            setIsLoading(false);
        }
    }, [mode, selectedComposition, newProjectName, prompt, apiUrl]);

    // Close popup
    const handleClose = () => {
        setIsOpen(false);
        setResult(null);
    };

    return (
        <>
            <style>{spinnerStyle}</style>

            {/* Floating Button */}
            <button
                style={{
                    ...styles.floatingButton,
                    ...(isHovered ? styles.floatingButtonHover : {}),
                }}
                onClick={() => setIsOpen(true)}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                title="Generate Video"
            >
                <span style={styles.floatingIcon}>🎬</span>
            </button>

            {/* Popup Overlay */}
            {isOpen && (
                <div style={styles.overlay} onClick={handleClose}>
                    <div style={styles.popup} onClick={(e) => e.stopPropagation()}>
                        {/* Header */}
                        <div style={styles.header}>
                            <h2 style={styles.title}>Video Generator</h2>
                            <button style={styles.closeButton} onClick={handleClose}>
                                ✕
                            </button>
                        </div>

                        {/* Mode Toggle */}
                        <div style={styles.modeToggle}>
                            <button
                                style={{
                                    ...styles.modeButton,
                                    ...(mode === "edit" ? styles.modeButtonActive : {}),
                                }}
                                onClick={() => setMode("edit")}
                            >
                                Edit Existing
                            </button>
                            <button
                                style={{
                                    ...styles.modeButton,
                                    ...(mode === "create" ? styles.modeButtonActive : {}),
                                }}
                                onClick={() => setMode("create")}
                            >
                                Create New
                            </button>
                        </div>

                        {/* Edit Mode: Composition Dropdown */}
                        {mode === "edit" && (
                            <div style={styles.section}>
                                <label style={styles.label}>Select Project</label>
                                <select
                                    style={styles.select}
                                    value={selectedComposition}
                                    onChange={(e) => setSelectedComposition(e.target.value)}
                                    disabled={isLoading}
                                >
                                    {compositions.length === 0 ? (
                                        <option value="">Loading...</option>
                                    ) : (
                                        compositions.map((comp) => (
                                            <option key={comp.id} value={comp.id}>
                                                {comp.name}
                                            </option>
                                        ))
                                    )}
                                </select>
                            </div>
                        )}

                        {/* Create Mode: Project Name */}
                        {mode === "create" && (
                            <div style={styles.section}>
                                <label style={styles.label}>Project Name</label>
                                <input
                                    style={styles.input}
                                    type="text"
                                    placeholder="e.g., MyNewVideo"
                                    value={newProjectName}
                                    onChange={(e) => setNewProjectName(e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                        )}

                        {/* Prompt */}
                        <div style={styles.section}>
                            <label style={styles.label}>
                                {mode === "edit" ? "What changes do you want?" : "Describe your video"}
                            </label>
                            <textarea
                                style={styles.textarea}
                                placeholder={
                                    mode === "edit"
                                        ? "e.g., Change the intro text to 'Welcome to the future'. Make the animations faster. Add a new scene showing pricing."
                                        : "e.g., Create a promotional video for a SaaS product that helps developers debug faster. Show the pain point, reveal the solution, highlight 3 features, and end with a CTA."
                                }
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            style={{
                                ...styles.submitButton,
                                ...(isLoading || !prompt.trim() ? styles.submitButtonDisabled : {}),
                            }}
                            onClick={handleSubmit}
                            disabled={isLoading || !prompt.trim()}
                        >
                            {isLoading
                                ? "Processing..."
                                : mode === "edit"
                                ? "Apply Changes"
                                : "Generate Video"}
                        </button>

                        {/* Loading State */}
                        {isLoading && (
                            <div style={{ ...styles.statusBox, ...styles.loadingBox }}>
                                <div style={styles.spinner} />
                                <span>Claude is {mode === "edit" ? "editing" : "generating"} your video...</span>
                            </div>
                        )}

                        {/* Result */}
                        {result && (
                            <div
                                style={{
                                    ...styles.statusBox,
                                    ...(result.success ? styles.successBox : styles.errorBox),
                                }}
                            >
                                {result.success ? (
                                    <>
                                        <strong>✓ Success!</strong> {result.message}
                                        {result.usage && (
                                            <div style={styles.usage}>
                                                Tokens: {result.usage.inputTokens.toLocaleString()} in / {result.usage.outputTokens.toLocaleString()} out
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <strong>Error:</strong> {result.error}
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export default VideoGeneratorUI;
