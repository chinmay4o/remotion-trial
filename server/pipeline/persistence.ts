/**
 * PERSISTENCE
 * ===========
 * File operations for saving videos and registering in Root.tsx
 */

import * as fs from "fs";
import * as path from "path";
import { BrandData, VideoScript } from "./types";
import { isValidCode } from "./helpers";
import { pipelineLog } from "../logger";

/**
 * Generate a unique project/component name for new video generations.
 * Format: BrandNameXxxxx (e.g., Superlinksa3b2c) - no hyphens for valid JS identifiers
 */
export function generateUniqueProjectName(brandName: string, existingProjectName?: string): string {
    if (existingProjectName) {
        return existingProjectName;
    }

    // Extract just the brand name (first word, or domain-style name)
    let shortName = brandName
        .split(/[-–—|:]/)[0]
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .join("")
        .replace(/[^a-zA-Z0-9]/g, "");

    // Ensure it starts with uppercase for component naming convention
    if (shortName.length > 0) {
        shortName = shortName.charAt(0).toUpperCase() + shortName.slice(1);
    }

    // Limit to 15 chars for readability
    if (shortName.length > 15) {
        shortName = shortName.slice(0, 15);
    }

    // Generate 5-character nano ID (alphanumeric, lowercase)
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    let nanoId = "";
    for (let i = 0; i < 5; i++) {
        nanoId += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    // No hyphen - just append nanoId directly (valid JS identifier)
    return `${shortName}${nanoId}`;
}

/**
 * Save video code, script, and brand data to project directory
 */
export async function saveVideo(
    brandData: BrandData,
    code: string,
    script: VideoScript,
    projectName?: string
): Promise<string> {
    const log = pipelineLog.child({ step: "saveVideo" });

    log.info("Saving video");

    const componentName = projectName || brandData.name.replace(/[^a-zA-Z0-9]/g, "");
    const dirPath = path.join(process.cwd(), "src", componentName);
    const filePath = path.join(dirPath, "index.tsx");

    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }

    // Final validation - don't save if it's not code
    if (!isValidCode(code)) {
        throw new Error("Attempted to save non-code content to file. Aborting.");
    }

    fs.writeFileSync(filePath, code, "utf-8");

    // Save script for reference
    const scriptPath = path.join(dirPath, "script.json");
    fs.writeFileSync(scriptPath, JSON.stringify(script, null, 2), "utf-8");

    // Save brand data
    const brandPath = path.join(dirPath, "brand.json");
    fs.writeFileSync(brandPath, JSON.stringify(brandData, null, 2), "utf-8");

    log.info({ project: componentName, filePath, scriptPath, brandPath }, "Video saved");

    return filePath;
}

/**
 * Automatically registers a new video component in Root.tsx
 */
export function registerInRoot(
    projectName: string,
    durationInFrames: number = 900,
    fps: number = 30
): boolean {
    const log = pipelineLog.child({ step: "registerInRoot", project: projectName });

    log.info("Registering in Root.tsx");

    const rootPath = path.join(process.cwd(), "src", "Root.tsx");

    if (!fs.existsSync(rootPath)) {
        log.error({ rootPath }, "Root.tsx not found");
        return false;
    }

    let rootContent = fs.readFileSync(rootPath, "utf-8");

    // Check if already registered
    if (rootContent.includes(`from "./${projectName}"`)) {
        log.warn("Already registered in Root.tsx");
        return true;
    }

    // Duration constant name (uppercase with underscores)
    const durationConstName = `${projectName.toUpperCase().replace(/[^A-Z0-9]/g, "_")}_DURATION`;

    // Add import statement
    const importStatement = `import ${projectName}, { ${durationConstName} } from "./${projectName}";\n`;

    // Find where to insert - after existing imports
    const codeBuddyImport = rootContent.indexOf('import { CodeBuddy');
    const loadFontImport = rootContent.indexOf('import { loadFont');

    let insertPoint: number;
    if (codeBuddyImport !== -1) {
        insertPoint = rootContent.indexOf("\n", codeBuddyImport) + 1;
    } else if (loadFontImport !== -1) {
        insertPoint = loadFontImport;
    } else {
        insertPoint = rootContent.indexOf("export const RemotionRoot");
    }

    rootContent = rootContent.slice(0, insertPoint) + importStatement + rootContent.slice(insertPoint);

    // Add Composition entry before the closing </>
    const compositionEntry = `      <Composition
        id="${projectName}"
        component={${projectName}}
        durationInFrames={${durationConstName}}
        fps={30}
        width={1920}
        height={1080}
      />\n`;

    const closingTag = rootContent.lastIndexOf("</>");
    if (closingTag !== -1) {
        rootContent = rootContent.slice(0, closingTag) + compositionEntry + "    " + rootContent.slice(closingTag);
    }

    // Write updated Root.tsx
    fs.writeFileSync(rootPath, rootContent, "utf-8");
    log.info({ project: projectName, durationConst: durationConstName }, "Added to Root.tsx");

    return true;
}
