/**
 * Build script for the React Video Generator UI
 * Uses Bun's built-in bundler
 *
 * Run with: bun run build:ui
 */

import * as path from "path";
import * as fs from "fs";

const srcDir = path.join(import.meta.dir, "..", "src", "ui");
const outDir = path.join(import.meta.dir, "..", "public", "ui");

// Ensure output directory exists
if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

console.log("Building React UI...");
console.log(`  Entry: ${srcDir}/index.tsx`);
console.log(`  Output: ${outDir}/bundle.js`);

const result = await Bun.build({
    entrypoints: [path.join(srcDir, "index.tsx")],
    outdir: outDir,
    target: "browser",
    format: "esm",
    splitting: false,
    sourcemap: "external",
    minify: process.env.NODE_ENV === "production",
    naming: {
        entry: "bundle.js",
    },
    external: [],
    define: {
        "process.env.NODE_ENV": JSON.stringify(process.env.NODE_ENV || "development"),
    },
});

if (!result.success) {
    console.error("Build failed:");
    for (const log of result.logs) {
        console.error(log);
    }
    process.exit(1);
}

// Copy CSS file to output directory
const cssSource = path.join(srcDir, "styles.css");
const cssDest = path.join(outDir, "styles.css");
if (fs.existsSync(cssSource)) {
    fs.copyFileSync(cssSource, cssDest);
    console.log("  Copied styles.css");
}

console.log(`Build complete! Output: ${result.outputs.map(o => o.path).join(", ")}`);
