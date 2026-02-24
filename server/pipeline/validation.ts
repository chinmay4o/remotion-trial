/**
 * CODE VALIDATION
 * ===============
 * Functions for validating generated video code
 */

import { execSync } from "child_process";
import * as fs from "fs";
import * as path from "path";
import { DurationConfig, VideoCodeValidation, ValidationResult, ParsedCode } from "./types";
import { TARGET_SPECS, claude } from "./config";
import { isValidCode, extractCode } from "./helpers";
import { validatorLog, claudeLog } from "../logger";

/**
 * Validate video structure against tier specifications
 */
export function validateVideoStructure(code: string, config?: DurationConfig): VideoCodeValidation {
    // Use provided config or default to STANDARD tier
    const specs = config || TARGET_SPECS;
    const issues: string[] = [];

    // Extract all Sequence components
    const sequenceRegex = /<Sequence\s+from=\{(\d+)\}\s+durationInFrames=\{(\d+)\}/g;
    const sequences: Array<{from: number, duration: number}> = [];

    let match;
    while ((match = sequenceRegex.exec(code)) !== null) {
        sequences.push({
            from: parseInt(match[1]),
            duration: parseInt(match[2])
        });
    }

    if (sequences.length === 0) {
        issues.push("No Sequence components found in code");
        return { valid: false, issues, totalFrames: 0, sceneCount: 0, longestScene: 0 };
    }

    // Calculate total frames (last sequence end)
    const totalFrames = Math.max(...sequences.map(s => s.from + s.duration));
    const sceneCount = sequences.length;
    const longestScene = Math.max(...sequences.map(s => s.duration));

    // Check against dynamic specs (based on content tier)
    if (totalFrames < specs.minDuration) {
        issues.push(`Video too short: ${totalFrames} frames (${(totalFrames/30).toFixed(1)}s). Need at least ${specs.minDuration} frames (${(specs.minDuration/30).toFixed(1)}s) for ${specs.tier} tier`);
    }

    if (totalFrames > specs.maxDuration) {
        issues.push(`Video too long: ${totalFrames} frames. Max is ${specs.maxDuration} frames for ${specs.tier} tier`);
    }

    if (sceneCount < specs.minScenes) {
        issues.push(`Not enough scenes: ${sceneCount}. Need at least ${specs.minScenes} scenes for ${specs.tier} tier`);
    }

    if (longestScene > specs.maxSceneDuration) {
        issues.push(`Scene too long: ${longestScene} frames (${(longestScene/30).toFixed(1)}s). Max is ${specs.maxSceneDuration} frames`);
    }

    // Check for repeated scenes (3+ consecutive scenes with EXACT same duration)
    let consecutiveSame = 1;
    let maxConsecutiveSame = 1;
    let problematicDuration = 0;
    let problematicStartIndex = 0;
    for (let i = 1; i < sequences.length; i++) {
        if (sequences[i].duration === sequences[i-1].duration) {
            consecutiveSame++;
            if (consecutiveSame > maxConsecutiveSame) {
                maxConsecutiveSame = consecutiveSame;
                problematicDuration = sequences[i].duration;
                problematicStartIndex = i - consecutiveSame + 1;
            }
        } else {
            consecutiveSame = 1;
        }
    }
    if (maxConsecutiveSame >= 3) {
        issues.push(
            `${maxConsecutiveSame} consecutive scenes have identical duration (${problematicDuration} frames) starting at scene ${problematicStartIndex + 1}. ` +
            `FIX: Change durations to alternate pattern like ${problematicDuration - 15}, ${problematicDuration + 10}, ${problematicDuration - 5}, ${problematicDuration + 20}. ` +
            `NO two adjacent scenes should have the same durationInFrames.`
        );
    }

    // Check DURATION export matches
    const durationExportMatch = code.match(/DURATION\s*=\s*(\d+)/);
    if (durationExportMatch) {
        const exportedDuration = parseInt(durationExportMatch[1]);
        if (Math.abs(exportedDuration - totalFrames) > 50) {
            issues.push(`Exported DURATION (${exportedDuration}) doesn't match actual (${totalFrames})`);
        }
    }

    return {
        valid: issues.length === 0,
        issues,
        totalFrames,
        sceneCount,
        longestScene
    };
}

/**
 * Parse video code into header, individual scenes, and footer
 * This allows refinement of each scene separately without losing structure
 */
export function parseVideoCode(code: string): ParsedCode | null {
    try {
        // Find all Scene component definitions
        // Matches multiple naming patterns:
        // - Scene_xxx (Scene_Hook, Scene_Feature)
        // - Scene1_xxx (Scene1_GridIntro, Scene2_ProblemStatement)
        // - SceneXxx (SceneHook, SceneFeature)
        const sceneRegex = /const (Scene\d*_?\w+):\s*React\.FC(?:<[^>]*>)?\s*=\s*(?:\(\)|[^=]*?)\s*=>\s*\{[\s\S]*?\n\};\n/g;
        const scenes: Array<{ name: string; code: string; start: number; end: number }> = [];

        let match;
        while ((match = sceneRegex.exec(code)) !== null) {
            scenes.push({
                name: match[1],
                code: match[0],
                start: match.index,
                end: match.index + match[0].length
            });
        }

        if (scenes.length === 0) {
            validatorLog.warn("No Scene components found for parsing");
            return null;
        }

        // Header is everything before first scene
        const header = code.slice(0, scenes[0].start);

        // Footer is everything after last scene
        const footer = code.slice(scenes[scenes.length - 1].end);

        // Verify footer has the main export and Sequences
        if (!footer.includes('<Sequence') || !footer.includes('export')) {
            validatorLog.warn("Footer missing Sequences or export");
            return null;
        }

        return {
            header,
            scenes: scenes.map(s => ({ name: s.name, code: s.code })),
            footer
        };
    } catch (error) {
        validatorLog.warn({ err: error }, "Failed to parse video code");
        return null;
    }
}

/**
 * Run TypeScript compiler on a file to catch runtime errors at build time
 */
export async function runTypeScriptValidation(filePath: string): Promise<{ errors: Array<{ line: number; message: string }>; warnings: Array<{ line: number; message: string }> }> {
    const errors: Array<{ line: number; message: string }> = [];
    const warnings: Array<{ line: number; message: string }> = [];

    try {
        const projectRoot = path.resolve(__dirname, "../..");
        const relativePath = path.relative(projectRoot, filePath);

        // Run tsc on the specific file with skipLibCheck to avoid node_modules errors
        const result = execSync(
            `npx tsc --noEmit --skipLibCheck "${relativePath}" 2>&1`,
            {
                cwd: projectRoot,
                encoding: 'utf-8',
                timeout: 30000 // 30 second timeout
            }
        );

        // If we get here with output, check for errors
        if (result && result.trim()) {
            const lines = result.split('\n');
            for (const line of lines) {
                // Parse TypeScript error format: file.tsx(line,col): error TS####: message
                const match = line.match(/\((\d+),\d+\):\s*(error|warning)\s*TS\d+:\s*(.+)/);
                if (match) {
                    const lineNum = parseInt(match[1], 10);
                    const type = match[2];
                    const message = match[3];

                    // Focus on critical runtime errors
                    const isCritical =
                        message.includes("Cannot find name") ||
                        message.includes("is not defined") ||
                        message.includes("Expected") ||
                        message.includes("has no exported member") ||
                        message.includes("Property") && message.includes("does not exist");

                    if (type === 'error' && isCritical) {
                        errors.push({ line: lineNum, message });
                    } else if (type === 'warning' || !isCritical) {
                        warnings.push({ line: lineNum, message });
                    }
                }
            }
        }
    } catch (error: any) {
        // tsc exits with non-zero when there are errors, so we need to parse stdout/stderr
        const output = error.stdout || error.stderr || error.message || '';
        const lines = output.split('\n');

        for (const line of lines) {
            const match = line.match(/\((\d+),\d+\):\s*error\s*TS(\d+):\s*(.+)/);
            if (match) {
                const lineNum = parseInt(match[1], 10);
                const errorCode = match[2];
                const message = match[3];

                // Critical errors that will crash at runtime
                const criticalCodes = ['2304', '2552', '2554', '2339', '2345', '2322'];
                if (criticalCodes.includes(errorCode) ||
                    message.includes("Cannot find name") ||
                    message.includes("Expected")) {
                    errors.push({ line: lineNum, message: `TS${errorCode}: ${message}` });
                } else {
                    warnings.push({ line: lineNum, message: `TS${errorCode}: ${message}` });
                }
            }
        }
    }

    return { errors, warnings };
}

/**
 * Validate generated code for common issues
 */
export async function validateCode(code: string, componentName: string, filePath?: string): Promise<ValidationResult> {
    const errors: Array<{ line: number; message: string }> = [];
    const warnings: Array<{ line: number; message: string }> = [];

    // Check if it's actual code
    if (!isValidCode(code)) {
        errors.push({ line: 1, message: "Response is not valid code (may be conversational text)" });
        return { valid: false, errors, warnings };
    }

    // Check for required imports
    if (!code.includes("import") || !code.includes("remotion")) {
        errors.push({ line: 1, message: "Missing Remotion imports" });
    }

    // Check for required exports - CRITICAL for Root.tsx imports
    const hasDefaultExport = code.includes(`export default ${componentName}`) ||
                             code.includes(`export default function ${componentName}`) ||
                             code.includes(`export { ${componentName} as default }`);

    if (!hasDefaultExport) {
        errors.push({ line: 1, message: `Missing default export: Must have 'export default ${componentName}'` });
    }

    // Check for duration constant export (required for Root.tsx)
    const durationConstName = componentName.toUpperCase().replace(/-/g, "_") + "_DURATION";
    const hasDurationExport = code.includes(`export const ${durationConstName}`) ||
                              code.includes(`export { ${durationConstName}`);

    if (!hasDurationExport) {
        errors.push({ line: 1, message: `Missing duration export: Must have 'export const ${durationConstName} = <number>'` });
    }

    // Check for common issues that cause runtime errors
    const lines = code.split("\n");
    lines.forEach((line, i) => {
        // Check for framer-motion usage (not compatible with Remotion)
        if (line.includes("motion.") || line.includes("<motion.")) {
            errors.push({ line: i + 1, message: "Using motion.* (framer-motion) - not compatible with Remotion. Use regular div with interpolate." });
        }
        // Check for animated.* (react-spring)
        if (line.includes("animated.") || line.includes("<animated.")) {
            errors.push({ line: i + 1, message: "Using animated.* (react-spring) - not compatible with Remotion. Use regular div with interpolate." });
        }
        // Check for Extrapolate (old Remotion API)
        if (line.includes("Extrapolate.")) {
            errors.push({ line: i + 1, message: "Using Extrapolate.CLAMP - use string 'clamp' instead" });
        }
        // Check for wrong interpolate syntax
        if (line.includes("interpolate([") && !line.includes("interpolate([frame]")) {
            warnings.push({ line: i + 1, message: "Possible wrong interpolate syntax - first arg should be a number, not array" });
        }
        // Check for spring without fps
        if (line.includes("spring({") && !line.includes("fps:") && !line.includes("fps :")) {
            errors.push({ line: i + 1, message: "spring() call missing fps parameter" });
        }
    });

    // If filePath is provided, run TypeScript validation
    if (filePath && fs.existsSync(filePath)) {
        validatorLog.debug("Running TypeScript validation");
        const tsResult = await runTypeScriptValidation(filePath);
        errors.push(...tsResult.errors);
        warnings.push(...tsResult.warnings);

        if (tsResult.errors.length > 0) {
            validatorLog.error({ errors: tsResult.errors.length, issues: tsResult.errors }, "TypeScript found critical errors");
        } else {
            validatorLog.info("TypeScript validation passed");
        }
    }

    return {
        valid: errors.length === 0,
        errors,
        warnings,
    };
}

/**
 * Auto-fix code issues using Claude
 */
export async function autoFixCode(
    code: string,
    validation: ValidationResult,
    componentName: string
): Promise<string> {
    if (validation.valid) return code;

    const issues = [
        ...validation.errors.map(e => `ERROR Line ${e.line}: ${e.message}`),
        ...validation.warnings.map(w => `WARNING Line ${w.line}: ${w.message}`),
    ].join("\n");

    // Generate the required constant names
    const durationConstName = componentName.toUpperCase().replace(/-/g, "_") + "_DURATION";

    const fixPrompt = `Fix these issues in the Remotion code. Return ONLY the complete fixed code, no explanations.

## ISSUES
${issues}

## CURRENT CODE
\`\`\`tsx
${code}
\`\`\`

## CRITICAL REQUIREMENTS (MUST FOLLOW EXACTLY)

### 1. EXPORTS (MANDATORY - Root.tsx will fail without these)
The file MUST have BOTH of these exports at the end:

\`\`\`tsx
// Duration constant - BEFORE the default export
export const ${durationConstName} = <totalFrames>;

// Main component - Default export
const ${componentName}: React.FC = () => {
    return (
        <AbsoluteFill>
            {/* ... scenes ... */}
        </AbsoluteFill>
    );
};

export default ${componentName};
\`\`\`

### 2. IMPORTS (MANDATORY)
\`\`\`tsx
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig, Img, staticFile } from "remotion";
\`\`\`

### 3. Fix all TypeScript errors
- No undefined variables
- No missing imports
- Proper types for all components

Return ONLY the complete fixed code in a tsx code block. No explanations.`;

    const response = await claude.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 65536,
        messages: [{ role: "user", content: fixPrompt }]
    });

    const responseText = response.content[0].type === "text" ? response.content[0].text : "";
    if (!responseText) {
        return code;
    }

    const fixedCode = extractCode(responseText);
    return fixedCode || code;
}
