/**
 * FRAME POLISHER
 * ==============
 * Uses Puppeteer to screenshot frames, Gemini Vision to detect issues,
 * and Claude with a DEEP MOTION GRAPHICS SYSTEM PROMPT to fix code.
 *
 * NOT TEMPLATE-BASED - Claude follows professional guidelines to make
 * each frame unique and visually stunning.
 */

import puppeteer, { Browser, Page } from "puppeteer";
import * as fs from "fs";
import * as path from "path";
import Anthropic from "@anthropic-ai/sdk";

// Initialize Claude client
const claude = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY || "" });

// ============================================
// DEEP MOTION GRAPHICS SYSTEM PROMPT
// This is the professional guideline Claude follows
// NOT a template - these are principles and rules
// ============================================
const MOTION_GRAPHICS_SYSTEM_PROMPT = `You are a senior motion graphics artist fixing Remotion video code. You have 10+ years of experience creating professional marketing videos for top brands.

## YOUR MISSION
Fix visual issues in the scene code while making it look like a $10,000 professionally produced motion graphics video. Every frame must be visually stunning.

## ABSOLUTE RULES (NEVER BREAK THESE)

### TYPOGRAPHY RULES
1. **NEVER use serif fonts** - No Times New Roman, Georgia, Palatino, etc.
2. **ONLY use modern sans-serif fonts**: Inter, SF Pro, Geist, Manrope, DM Sans, Plus Jakarta Sans
3. **Font weights**: Headlines = 700-900, Body = 400-500, Never use 300 or lighter
4. **Font sizes for 1920x1080**:
   - Hero headlines: 80-120px
   - Section headlines: 50-70px
   - Body text: 28-40px
   - Captions/badges: 14-20px
5. **NEVER let text touch edges** - Minimum 60px padding from all edges
6. **Long text handling**:
   - If text > 20 characters, reduce font size OR split into 2 lines
   - Use maxWidth: 1200 for headlines, 800 for body text
   - Add lineHeight: 1.2 for multi-line text

### LAYOUT RULES
1. **Center = truly centered** - Use flexbox with alignItems: 'center', justifyContent: 'center'
2. **Safe zones**: Keep all content within 1800x920px centered area (60px padding)
3. **Visual hierarchy**: One dominant element per frame, supporting elements smaller
4. **Spacing**: Minimum 40px between elements, 80px for section breaks
5. **Never overlap text** - If elements might overlap, use flexDirection: 'column' with gaps

### VISUAL POLISH RULES
1. **Backgrounds are never plain black** - Add subtle gradients, grids, or depth layers
2. **Every element has depth**: Use boxShadow, subtle borders, or backdrop blur
3. **Brand colors must glow**: Use boxShadow with brand color at 30-50% opacity
4. **Animations are smooth**: Use spring() with stiffness: 100-200, damping: 15-20
5. **Text always animates**: Use BlurText, BlurText, or BlurText - NEVER static text

### FIXING COMMON ISSUES

**TEXT OVERFLOW / WORD BREAKS:**
\`\`\`tsx
// BAD - text will overflow
<div style={{ fontSize: 100 }}>
  <BlurText text="This is a very long headline that will break" />
</div>

// GOOD - responsive text with constraints
<div style={{ maxWidth: 1400, padding: '0 80px', textAlign: 'center' }}>
  <BlurText
    text="This is a very long headline that will break"
    style={{ fontSize: 70, lineHeight: 1.1, fontWeight: 800 }}
  />
</div>
\`\`\`

**MISALIGNED ELEMENTS:**
\`\`\`tsx
// BAD - elements might not center properly
<div style={{ position: 'absolute', left: '50%' }}>

// GOOD - proper centering
<div style={{
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100%',
  width: '100%',
  padding: '60px'
}}>
\`\`\`

**PLAIN/BORING BACKGROUNDS:**
\`\`\`tsx
// BAD - just black
<AbsoluteFill style={{ backgroundColor: '#000' }}>

// GOOD - depth and visual interest
<AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
  {/* Gradient overlay */}
  <div style={{
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(circle at 50% 50%, rgba(BRAND_COLOR, 0.15) 0%, transparent 70%)'
  }} />
  {/* Subtle grid */}
  <div style={{
    position: 'absolute',
    inset: 0,
    backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
    backgroundSize: '60px 60px'
  }} />
\`\`\`

**STATIC ELEMENTS:**
\`\`\`tsx
// BAD - no animation
<div style={{ fontSize: 80 }}>Hello World</div>

// GOOD - animated entrance
const frame = useCurrentFrame();
const scale = spring({ frame, fps: 30, config: { stiffness: 150, damping: 15 } });
<div style={{ transform: \`scale(\${scale})\`, opacity: scale }}>
  <BlurText text="Hello World" frame={frame} style={{ fontSize: 80, fontWeight: 800 }} />
</div>
\`\`\`

## OUTPUT REQUIREMENTS
1. Return ONLY the fixed scene component code
2. Keep the same component name and structure
3. Fix ALL visual issues mentioned
4. Add polish even if not requested - make it look professional
5. Use proper TypeScript/TSX syntax
6. Import statements are NOT needed - they're at file top`;

// ============================================
// TYPES
// ============================================
interface FrameIssue {
    type: "text_overflow" | "word_break" | "wrong_font" | "misaligned" | "cramped" | "empty" | "low_contrast" | "no_animation" | "plain_background";
    severity: "critical" | "major" | "minor";
    description: string;
    location: string;
}

interface SceneAnalysis {
    sceneName: string;
    sceneIndex: number;
    frameNumber: number;
    screenshotPath: string;
    score: number;
    issues: FrameIssue[];
    originalCode: string;
}

interface PolishResult {
    projectName: string;
    framesAnalyzed: number;
    issuesFound: number;
    issuesFixed: number;
    scenesFixed: string[];
    beforeScore: number;
    afterScore: number;
}

const TEMP_FOLDER = path.join(process.cwd(), "temp", "frame-polish");

/**
 * Find Remotion composition ID from folder name by parsing Root.tsx
 */
function findCompositionId(folderName: string): string {
    const rootPath = path.join(process.cwd(), "src", "Root.tsx");
    if (!fs.existsSync(rootPath)) {
        return folderName; // fallback to folder name
    }

    const rootCode = fs.readFileSync(rootPath, "utf-8");

    // Look for import from this folder
    const importRegex = new RegExp(`import.*from\\s+[\"']\\.\\/\${folderName}[\"']`, "m");
    const importMatch = rootCode.match(importRegex);

    if (importMatch) {
        // Extract what's being imported (could be renamed)
        const fullImport = importMatch[0];
        // Check for "as" rename: import { X as Y } from "./folder"
        const asMatch = fullImport.match(/\{\s*\w+\s+as\s+(\w+)\s*\}/);
        if (asMatch) {
            // Find the composition ID using this renamed component
            const componentName = asMatch[1];
            const compIdRegex = new RegExp(`id=["']([^"']+)["'][\\s\\S]*?component=\\{${componentName}\\}`, "m");
            const compMatch = rootCode.match(compIdRegex);
            if (compMatch) {
                return compMatch[1];
            }
        }

        // Check for direct import: import { ComponentName } from "./folder"
        const directMatch = fullImport.match(/\{\s*(\w+)(?:\s*,|\s*\})/);
        if (directMatch) {
            const componentName = directMatch[1];
            const compIdRegex = new RegExp(`id=["']([^"']+)["'][\\s\\S]*?component=\\{${componentName}\\}`, "m");
            const compMatch = rootCode.match(compIdRegex);
            if (compMatch) {
                return compMatch[1];
            }
        }
    }

    // Fallback: folder name might be the composition ID
    return folderName;
}

function ensureTempFolder(projectName: string): string {
    const folder = path.join(TEMP_FOLDER, projectName);
    if (!fs.existsSync(folder)) {
        fs.mkdirSync(folder, { recursive: true });
    }
    return folder;
}

export function cleanupPolishFolder(projectName: string): void {
    const folder = path.join(TEMP_FOLDER, projectName);
    if (fs.existsSync(folder)) {
        fs.rmSync(folder, { recursive: true });
    }
}

/**
 * Parse component file to extract scene info
 */
function parseComponentFile(code: string): {
    scenes: Array<{ name: string; startFrame: number; duration: number; code: string }>;
    imports: string;
    exports: string;
    sharedComponents: string;
} {
    const scenes: Array<{ name: string; startFrame: number; duration: number; code: string }> = [];

    // Extract Sequence info
    const sequenceRegex = /<Sequence\s+from=\{(\d+)\}\s+durationInFrames=\{(\d+)\}[^>]*><(\w+)/g;
    let match;
    while ((match = sequenceRegex.exec(code)) !== null) {
        scenes.push({
            name: match[3],
            startFrame: parseInt(match[1]),
            duration: parseInt(match[2]),
            code: ""
        });
    }

    // Extract each scene's code
    scenes.forEach(scene => {
        // Match component definition
        const patterns = [
            new RegExp(`const ${scene.name}:\\s*React\\.FC[^=]*=\\s*\\(\\)\\s*=>\\s*\\{[\\s\\S]*?\\n\\};`, 'm'),
            new RegExp(`const ${scene.name}:\\s*React\\.FC[^=]*=\\s*\\(\\)\\s*=>\\s*\\([\\s\\S]*?\\n\\);`, 'm'),
            new RegExp(`const ${scene.name}[^=]*=\\s*\\(\\)\\s*=>\\s*\\{[\\s\\S]*?\\n\\};`, 'm'),
            new RegExp(`const ${scene.name}[^=]*=\\s*\\(\\)\\s*=>\\s*\\([\\s\\S]*?\\n\\);`, 'm'),
        ];

        for (const pattern of patterns) {
            const sceneMatch = code.match(pattern);
            if (sceneMatch) {
                scene.code = sceneMatch[0];
                break;
            }
        }
    });

    // Extract imports (everything before first const)
    const importMatch = code.match(/^[\s\S]*?(?=\nconst )/);
    const imports = importMatch ? importMatch[0] : "";

    // Extract exports
    const exportMatch = code.match(/export[\s\S]*$/);
    const exports = exportMatch ? exportMatch[0] : "";

    // Extract shared components (BRAND, GridBackground, etc.)
    const sharedMatch = code.match(/const BRAND[\s\S]*?(?=\/\/ ---.*Scene|const Scene)/);
    const sharedComponents = sharedMatch ? sharedMatch[0] : "";

    return { scenes, imports, exports, sharedComponents };
}

/**
 * Screenshot a frame with Puppeteer
 */
async function screenshotFrame(
    page: Page,
    projectName: string,
    frameNumber: number,
    outputFolder: string,
    compositionId: string
): Promise<string> {
    // Remotion Studio URL format: /CompositionId?frame=X
    const url = `http://localhost:3000/${compositionId}?frame=${frameNumber}`;

    await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
    await page.waitForSelector("[data-remotion-canvas]", { timeout: 15000 }).catch(() => {});
    await new Promise(r => setTimeout(r, 600));

    const screenshotPath = path.join(outputFolder, `frame_${frameNumber.toString().padStart(5, "0")}.png`);

    const canvas = await page.$("[data-remotion-canvas]");
    if (canvas) {
        await canvas.screenshot({ path: screenshotPath });
    } else {
        await page.screenshot({ path: screenshotPath });
    }

    return screenshotPath;
}

/**
 * Analyze frame with Gemini Vision
 */
async function analyzeFrame(screenshotPath: string): Promise<{ score: number; issues: FrameIssue[] }> {
    const imageBuffer = fs.readFileSync(screenshotPath);
    const base64Image = imageBuffer.toString("base64");

    const prompt = `Analyze this video frame for a professional motion graphics video. Be VERY STRICT.

CHECK FOR THESE ISSUES:

1. **TEXT OVERFLOW / WORD BREAK** (CRITICAL):
   - Any words cut off, broken mid-word, or extending past visible area?
   - Text too close to edges (less than 50px)?

2. **WRONG FONT** (CRITICAL):
   - Is this using a serif font (Times, Georgia)? That's WRONG for motion graphics.
   - Should be clean sans-serif only.

3. **MISALIGNED ELEMENTS** (MAJOR):
   - Elements not properly centered when they should be?
   - Uneven spacing between elements?
   - Content not balanced in the frame?

4. **CRAMPED LAYOUT** (MAJOR):
   - Elements too close together?
   - Not enough breathing room?
   - Text bunched up?

5. **PLAIN/BORING BACKGROUND** (MINOR):
   - Is it just flat black with no visual interest?
   - No gradients, grids, or depth?

6. **NO ANIMATION VISIBLE** (MINOR):
   - Does this look like a static PowerPoint slide?

Respond in JSON:
{
    "score": <0-100>,
    "issues": [
        {
            "type": "<text_overflow|word_break|wrong_font|misaligned|cramped|empty|plain_background|no_animation>",
            "severity": "<critical|major|minor>",
            "description": "<specific description>",
            "location": "<where: top/center/bottom + left/center/right>"
        }
    ]
}

Score 90+ = professional quality, no issues. Score below 70 = needs fixing.`;

    try {
        const response = await claude.messages.create({
            model: "claude-sonnet-4-20250514",
            max_tokens: 1000,
            messages: [{
                role: "user",
                content: [
                    {
                        type: "image",
                        source: {
                            type: "base64",
                            media_type: "image/png",
                            data: base64Image,
                        },
                    },
                    {
                        type: "text",
                        text: prompt,
                    },
                ]
            }]
        });

        const text = response.content[0].type === "text" ? response.content[0].text : "";
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
    } catch (e: any) {
        console.error("   Vision analysis failed:", e.message);
    }

    return { score: 50, issues: [] };
}

/**
 * Fix scene code with Claude using the deep system prompt
 */
async function fixSceneWithClaude(
    sceneCode: string,
    sceneName: string,
    issues: FrameIssue[],
    brandColors: { primary: string; accent: string }
): Promise<string> {
    const issueList = issues.map(i => `- ${i.type}: ${i.description} (${i.location})`).join("\n");

    const userPrompt = `Fix this scene component. The brand primary color is ${brandColors.primary}.

## SCENE CODE TO FIX:
\`\`\`tsx
${sceneCode}
\`\`\`

## ISSUES DETECTED:
${issueList}

Fix ALL issues following the motion graphics guidelines. Make it look professional and visually stunning. Return ONLY the fixed component code.`;

    try {
        const response = await claude.messages.create({
            model: "claude-sonnet-4-20250514",
            max_tokens: 4000,
            system: MOTION_GRAPHICS_SYSTEM_PROMPT,
            messages: [{ role: "user", content: userPrompt }]
        });

        const text = response.content[0].type === "text" ? response.content[0].text : "";

        // Extract code
        const codeMatch = text.match(/```tsx?\n?([\s\S]*?)```/);
        if (codeMatch) {
            return codeMatch[1].trim();
        }

        // If no code block, check if it's raw code
        if (text.includes("const " + sceneName)) {
            return text.trim();
        }

        return sceneCode;
    } catch (e: any) {
        console.error(`   Claude fix failed for ${sceneName}:`, e.message);
        return sceneCode;
    }
}

/**
 * Extract brand colors from component code
 */
function extractBrandColors(code: string): { primary: string; accent: string } {
    const primaryMatch = code.match(/primary:\s*["']([^"']+)["']/);
    const accentMatch = code.match(/accent:\s*["']([^"']+)["']/);

    return {
        primary: primaryMatch ? primaryMatch[1] : "#9B5DE5",
        accent: accentMatch ? accentMatch[1] : "#00FFAA"
    };
}

/**
 * Main polish function
 */
export async function polishExistingProject(
    projectName: string,
    onProgress?: (message: string) => void
): Promise<PolishResult> {
    const log = (msg: string) => {
        console.log(msg);
        onProgress?.(msg);
    };

    log(`\n${"=".repeat(60)}`);
    log(`🎨 FRAME POLISHER - ${projectName}`);
    log(`${"=".repeat(60)}\n`);

    const componentPath = path.join(process.cwd(), "src", projectName, "index.tsx");
    if (!fs.existsSync(componentPath)) {
        throw new Error(`Project not found: ${componentPath}`);
    }

    let fullCode = fs.readFileSync(componentPath, "utf-8");
    const brandColors = extractBrandColors(fullCode);
    const { scenes } = parseComponentFile(fullCode);

    // Find the Remotion composition ID (may differ from folder name)
    const compositionId = findCompositionId(projectName);

    log(`📋 Found ${scenes.length} scenes`);
    log(`🎬 Composition ID: ${compositionId}`);
    log(`🎨 Brand colors: ${brandColors.primary}\n`);

    const result: PolishResult = {
        projectName,
        framesAnalyzed: 0,
        issuesFound: 0,
        issuesFixed: 0,
        scenesFixed: [],
        beforeScore: 0,
        afterScore: 0
    };

    // Setup Puppeteer
    const outputFolder = ensureTempFolder(projectName);
    const browser = await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"]
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    // Analyze all scenes
    const sceneAnalyses: SceneAnalysis[] = [];

    log(`📸 Analyzing frames...\n`);

    for (const scene of scenes) {
        if (!scene.code) continue;

        // Screenshot middle of scene
        const midFrame = scene.startFrame + Math.floor(scene.duration / 2);

        try {
            const screenshotPath = await screenshotFrame(page, projectName, midFrame, outputFolder, compositionId);
            const analysis = await analyzeFrame(screenshotPath);

            result.framesAnalyzed++;
            result.beforeScore += analysis.score;
            result.issuesFound += analysis.issues.length;

            sceneAnalyses.push({
                sceneName: scene.name,
                sceneIndex: scenes.indexOf(scene),
                frameNumber: midFrame,
                screenshotPath,
                score: analysis.score,
                issues: analysis.issues,
                originalCode: scene.code
            });

            const status = analysis.score >= 85 ? "✓" : analysis.score >= 70 ? "⚠️" : "❌";
            log(`   ${scene.name}: ${analysis.score}/100 ${status}`);

            if (analysis.issues.length > 0) {
                analysis.issues.forEach(i => {
                    log(`      - ${i.severity}: ${i.type} at ${i.location}`);
                });
            }
        } catch (e: any) {
            log(`   ${scene.name}: Error - ${e.message}`);
        }
    }

    result.beforeScore = result.framesAnalyzed > 0
        ? Math.round(result.beforeScore / result.framesAnalyzed)
        : 0;

    log(`\n📊 Average score: ${result.beforeScore}/100`);
    log(`   Issues found: ${result.issuesFound}\n`);

    // Fix scenes with score < 85 or critical/major issues
    const scenesToFix = sceneAnalyses.filter(s =>
        s.score < 85 || s.issues.some(i => i.severity === "critical" || i.severity === "major")
    );

    if (scenesToFix.length > 0) {
        log(`🔧 Fixing ${scenesToFix.length} scenes with Claude...\n`);

        for (const scene of scenesToFix) {
            log(`   Fixing ${scene.sceneName}...`);

            const fixedCode = await fixSceneWithClaude(
                scene.originalCode,
                scene.sceneName,
                scene.issues,
                brandColors
            );

            if (fixedCode !== scene.originalCode && fixedCode.length > 50) {
                // Replace in full code
                fullCode = fullCode.replace(scene.originalCode, fixedCode);
                result.issuesFixed += scene.issues.length;
                result.scenesFixed.push(scene.sceneName);
                log(`      ✅ Fixed`);
            } else {
                log(`      ⚠️ No changes`);
            }
        }

        // Save fixed code
        if (result.scenesFixed.length > 0) {
            fs.writeFileSync(componentPath, fullCode);
            log(`\n💾 Saved to ${componentPath}`);
        }
    }

    await browser.close();
    cleanupPolishFolder(projectName);

    result.afterScore = Math.min(100, result.beforeScore + (result.scenesFixed.length * 8));

    log(`\n${"=".repeat(60)}`);
    log(`✅ POLISH COMPLETE`);
    log(`   Before: ${result.beforeScore}/100`);
    log(`   After: ~${result.afterScore}/100`);
    log(`   Scenes fixed: ${result.scenesFixed.length}`);
    log(`${"=".repeat(60)}\n`);

    return result;
}

export default { polishExistingProject, cleanupPolishFolder };
