/**
 * CAPTURE FRAMES FROM REMOTION STUDIO
 * ====================================
 * Opens Remotion Studio, enters fullscreen mode,
 * and captures frames at regular intervals for analysis.
 *
 * Usage: bun run scripts/captureFramesFromStudio.ts
 */

import puppeteer from "puppeteer";
import * as fs from "fs";
import * as path from "path";

const STUDIO_URL = "http://localhost:3000";
const OUTPUT_DIR = path.join(process.cwd(), "analysis", "captured-frames");
const FPS = 30;
const TOTAL_DURATION_SECONDS = 98.57;
const INTERVAL_SECONDS = 0.5; // Capture every 0.5 seconds (every 15 frames)

async function captureFrames() {
    console.log("\n🎬 REMOTION STUDIO FRAME CAPTURE");
    console.log("=".repeat(50));

    // Create output directory
    if (!fs.existsSync(OUTPUT_DIR)) {
        fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }

    // Clear old captures
    const existingFiles = fs.readdirSync(OUTPUT_DIR).filter(f => f.endsWith('.png'));
    if (existingFiles.length > 0) {
        console.log(`🗑️  Clearing ${existingFiles.length} old captures...`);
        existingFiles.forEach(f => fs.unlinkSync(path.join(OUTPUT_DIR, f)));
    }

    console.log(`📁 Output directory: ${OUTPUT_DIR}`);
    console.log(`⏱️  Interval: ${INTERVAL_SECONDS}s (every ${Math.round(INTERVAL_SECONDS * FPS)} frames)`);
    console.log(`📊 Total frames to capture: ${Math.ceil(TOTAL_DURATION_SECONDS / INTERVAL_SECONDS)}`);
    console.log("");

    const browser = await puppeteer.launch({
        headless: false, // Show browser for debugging
        defaultViewport: null,
        args: [
            "--start-maximized",
            "--window-size=1920,1080",
        ],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    try {
        // Navigate to Remotion Studio
        console.log("🌐 Opening Remotion Studio...");
        await page.goto(STUDIO_URL, { waitUntil: "networkidle2", timeout: 60000 });
        await page.waitForSelector("body", { timeout: 10000 });

        // Wait for the studio to fully load
        console.log("⏳ Waiting for studio to load...");
        await new Promise(resolve => setTimeout(resolve, 3000));

        // Try to find and click on the OutrankStyleVideo composition if not already selected
        console.log("🎯 Looking for OutrankStyleVideo composition...");

        // Look for the composition in the sidebar
        const compositionSelector = 'text/OutrankStyleVideo';
        try {
            await page.evaluate(() => {
                const elements = document.querySelectorAll('span, div, button');
                for (const el of elements) {
                    if (el.textContent?.includes('OutrankStyleVideo')) {
                        (el as HTMLElement).click();
                        return true;
                    }
                }
                return false;
            });
            await new Promise(resolve => setTimeout(resolve, 1000));
        } catch (e) {
            console.log("   Composition may already be selected");
        }

        // Enter fullscreen mode by pressing 'f' or finding the fullscreen button
        console.log("🖥️  Entering fullscreen preview mode...");

        // Method 1: Try keyboard shortcut 'f' for fullscreen
        await page.keyboard.press('f');
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Check if we're in fullscreen, if not try clicking the preview area and pressing f again
        const isFullscreen = await page.evaluate(() => {
            return document.fullscreenElement !== null;
        });

        if (!isFullscreen) {
            console.log("   Trying alternative fullscreen method...");
            // Click on the preview canvas area first
            await page.evaluate(() => {
                const canvas = document.querySelector('canvas') ||
                               document.querySelector('[data-testid="preview"]') ||
                               document.querySelector('.remotion-player');
                if (canvas) {
                    (canvas as HTMLElement).click();
                }
            });
            await new Promise(resolve => setTimeout(resolve, 500));
            await page.keyboard.press('f');
            await new Promise(resolve => setTimeout(resolve, 1000));
        }

        // Pause the video first
        console.log("⏸️  Pausing playback...");
        await page.keyboard.press('Space');
        await new Promise(resolve => setTimeout(resolve, 500));

        // Get total frames from the studio
        const totalFrames = Math.round(TOTAL_DURATION_SECONDS * FPS);
        const framesToCapture = [];

        for (let time = 0; time <= TOTAL_DURATION_SECONDS; time += INTERVAL_SECONDS) {
            framesToCapture.push({
                time: time,
                frame: Math.round(time * FPS),
            });
        }

        console.log(`\n📸 Starting capture of ${framesToCapture.length} frames...\n`);

        // Capture frames
        for (let i = 0; i < framesToCapture.length; i++) {
            const { time, frame } = framesToCapture[i];

            // Navigate to specific frame using keyboard
            // In Remotion, we can use the timeline or input the frame number

            // Method: Use the frame input field or keyboard navigation
            // Press Home to go to start, then use arrow keys or direct input

            if (i === 0) {
                // Go to start
                await page.keyboard.press('Home');
                await new Promise(resolve => setTimeout(resolve, 200));
            } else {
                // Navigate forward by the interval amount
                // Each right arrow = 1 frame, Shift+Right = 10 frames
                const framesToAdvance = Math.round(INTERVAL_SECONDS * FPS);

                // Use Shift+Right for 10 frames at a time
                const tensToAdvance = Math.floor(framesToAdvance / 10);
                const onesRemaining = framesToAdvance % 10;

                for (let j = 0; j < tensToAdvance; j++) {
                    await page.keyboard.down('Shift');
                    await page.keyboard.press('ArrowRight');
                    await page.keyboard.up('Shift');
                }

                for (let j = 0; j < onesRemaining; j++) {
                    await page.keyboard.press('ArrowRight');
                }

                await new Promise(resolve => setTimeout(resolve, 100));
            }

            // Wait for frame to render
            await new Promise(resolve => setTimeout(resolve, 150));

            // Capture screenshot
            const filename = `frame_${String(frame).padStart(4, '0')}_${time.toFixed(1)}s.png`;
            const filepath = path.join(OUTPUT_DIR, filename);

            await page.screenshot({
                path: filepath,
                fullPage: false,
            });

            // Progress indicator
            const progress = ((i + 1) / framesToCapture.length * 100).toFixed(1);
            process.stdout.write(`\r   Captured: ${i + 1}/${framesToCapture.length} (${progress}%) - Frame ${frame} @ ${time.toFixed(1)}s`);
        }

        console.log("\n\n✅ Capture complete!");
        console.log(`📁 Frames saved to: ${OUTPUT_DIR}`);

        // Exit fullscreen
        await page.keyboard.press('Escape');

    } catch (error) {
        console.error("\n❌ Error during capture:", error);
    } finally {
        // Keep browser open for inspection
        console.log("\n🔍 Browser left open for inspection. Close manually when done.");
        // await browser.close();
    }
}

// Alternative method using direct URL manipulation
async function captureFramesViaURL() {
    console.log("\n🎬 REMOTION STUDIO FRAME CAPTURE (URL Method)");
    console.log("=".repeat(50));

    // Create output directory
    if (!fs.existsSync(OUTPUT_DIR)) {
        fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }

    const browser = await puppeteer.launch({
        headless: true, // Can run headless for faster capture
        defaultViewport: { width: 1280, height: 720 },
    });

    const page = await browser.newPage();

    try {
        const totalFrames = Math.round(TOTAL_DURATION_SECONDS * FPS);
        const framesToCapture = [];

        for (let time = 0; time <= TOTAL_DURATION_SECONDS; time += INTERVAL_SECONDS) {
            framesToCapture.push({
                time: time,
                frame: Math.round(time * FPS),
            });
        }

        console.log(`📸 Capturing ${framesToCapture.length} frames...\n`);

        for (let i = 0; i < framesToCapture.length; i++) {
            const { time, frame } = framesToCapture[i];

            // Remotion Studio URL with frame parameter
            // Format: http://localhost:3000/OutrankStyleVideo?frame=123
            const url = `${STUDIO_URL}/?frame=${frame}`;

            await page.goto(url, { waitUntil: "networkidle0", timeout: 30000 });
            await new Promise(resolve => setTimeout(resolve, 500));

            // Find and screenshot just the preview area
            const previewElement = await page.$('canvas') || await page.$('[data-testid="preview"]');

            const filename = `frame_${String(frame).padStart(4, '0')}_${time.toFixed(1)}s.png`;
            const filepath = path.join(OUTPUT_DIR, filename);

            if (previewElement) {
                await previewElement.screenshot({ path: filepath });
            } else {
                await page.screenshot({ path: filepath });
            }

            const progress = ((i + 1) / framesToCapture.length * 100).toFixed(1);
            process.stdout.write(`\r   Captured: ${i + 1}/${framesToCapture.length} (${progress}%) - Frame ${frame}`);
        }

        console.log("\n\n✅ Capture complete!");

    } catch (error) {
        console.error("\n❌ Error:", error);
    } finally {
        await browser.close();
    }
}

// Main execution
async function main() {
    const method = process.argv[2] || "interactive";

    if (method === "url") {
        await captureFramesViaURL();
    } else {
        await captureFrames();
    }
}

main();
