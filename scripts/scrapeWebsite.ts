/**
 * WEBSITE SCRAPER FOR SAAS PROMO VIDEOS
 * ======================================
 * Scrapes a SaaS website to extract:
 * - Brand colors (from CSS/design)
 * - Hero section content (headline, tagline, CTA)
 * - Features list
 * - Benefits/value propositions
 * - Screenshots of key sections
 *
 * Usage: bun run scripts/scrapeWebsite.ts <url>
 */

import puppeteer from "puppeteer";
import * as fs from "fs";
import * as path from "path";

interface ScrapedBrand {
    url: string;
    name: string;
    tagline: string;
    headline: string;
    subheadline: string;
    ctaText: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        text: string;
    };
    features: Array<{
        title: string;
        description: string;
    }>;
    benefits: string[];
    socialProof: string[];
    screenshots: {
        hero: string;
        fullPage: string;
    };
    rawContent: string;
}

async function scrapeWebsite(url: string): Promise<ScrapedBrand> {
    console.log(`\n🔍 Scraping ${url}...\n`);

    const browser = await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    // Navigate to the page
    await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 });

    // Wait for content to load
    await page.waitForSelector("body", { timeout: 10000 });

    // Create screenshots directory
    const screenshotsDir = path.join(process.cwd(), "public", "screenshots");
    if (!fs.existsSync(screenshotsDir)) {
        fs.mkdirSync(screenshotsDir, { recursive: true });
    }

    // Get domain name for file naming
    const domain = new URL(url).hostname.replace("www.", "").split(".")[0];

    // Take hero screenshot (above the fold)
    const heroScreenshotPath = path.join(screenshotsDir, `${domain}-hero.png`);
    await page.screenshot({
        path: heroScreenshotPath,
        clip: { x: 0, y: 0, width: 1920, height: 1080 },
    });
    console.log(`📸 Hero screenshot saved: ${heroScreenshotPath}`);

    // Take full page screenshot
    const fullScreenshotPath = path.join(screenshotsDir, `${domain}-full.png`);
    await page.screenshot({
        path: fullScreenshotPath,
        fullPage: true,
    });
    console.log(`📸 Full page screenshot saved: ${fullScreenshotPath}`);

    // Extract all the data
    const data = await page.evaluate(() => {
        // Helper to get computed color
        const getColor = (element: Element | null, property: string): string => {
            if (!element) return "";
            return window.getComputedStyle(element).getPropertyValue(property);
        };

        // Helper to extract text content
        const getText = (selector: string): string => {
            const el = document.querySelector(selector);
            return el?.textContent?.trim() || "";
        };

        // Helper to get all text matching selectors
        const getAllText = (selectors: string[]): string[] => {
            const results: string[] = [];
            selectors.forEach((selector) => {
                document.querySelectorAll(selector).forEach((el) => {
                    const text = el.textContent?.trim();
                    if (text && text.length > 10 && text.length < 200) {
                        results.push(text);
                    }
                });
            });
            return [...new Set(results)];
        };

        // Get brand name from title or meta
        const brandName =
            document.querySelector('meta[property="og:site_name"]')?.getAttribute("content") ||
            document.querySelector("title")?.textContent?.split("|")[0]?.trim() ||
            document.querySelector("title")?.textContent?.split("-")[0]?.trim() ||
            "";

        // Get headline - usually the largest text in hero
        const h1 = document.querySelector("h1");
        const headline = h1?.textContent?.trim() || "";

        // Get tagline/subheadline
        const heroSection = document.querySelector("header, [class*='hero'], section:first-of-type");
        const subheadline =
            heroSection?.querySelector("p")?.textContent?.trim() ||
            document.querySelector("h1 + p, h1 ~ p")?.textContent?.trim() ||
            "";

        // Get CTA text
        const ctaButton = document.querySelector(
            "[class*='cta'], [class*='button'], button, a[href*='signup'], a[href*='start'], a[href*='try']"
        );
        const ctaText = ctaButton?.textContent?.trim() || "Get Started";

        // Extract colors from the page
        const body = document.body;
        const primaryButton = document.querySelector("button, [class*='btn'], [class*='button']");
        const links = document.querySelectorAll("a");

        // Try to find primary color from buttons or links
        let primaryColor = "";
        if (primaryButton) {
            const bgColor = getColor(primaryButton, "background-color");
            if (bgColor && bgColor !== "rgba(0, 0, 0, 0)" && bgColor !== "transparent") {
                primaryColor = bgColor;
            }
        }

        // Get background color
        const bgColor = getColor(body, "background-color") || "#ffffff";
        const textColor = getColor(body, "color") || "#000000";

        // Extract features
        const featureElements = document.querySelectorAll(
            "[class*='feature'], [class*='benefit'], [class*='card'], section h3"
        );
        const features: Array<{ title: string; description: string }> = [];
        featureElements.forEach((el) => {
            const title = el.querySelector("h3, h4, strong")?.textContent?.trim() || el.textContent?.trim() || "";
            const desc = el.querySelector("p")?.textContent?.trim() || "";
            if (title && title.length < 100) {
                features.push({ title, description: desc });
            }
        });

        // Extract benefits/value props
        const benefits = getAllText([
            "[class*='benefit'] li",
            "[class*='feature'] p",
            "ul li",
            "[class*='value'] p",
        ]).slice(0, 10);

        // Extract social proof
        const socialProof = getAllText([
            "[class*='testimonial']",
            "[class*='review']",
            "[class*='quote']",
            "blockquote",
        ]).slice(0, 5);

        // Get all visible text for context
        const rawContent = document.body.innerText.slice(0, 5000);

        return {
            brandName,
            headline,
            subheadline,
            ctaText,
            primaryColor,
            bgColor,
            textColor,
            features: features.slice(0, 6),
            benefits,
            socialProof,
            rawContent,
        };
    });

    await browser.close();

    // Parse and format the results
    const result: ScrapedBrand = {
        url,
        name: data.brandName || domain,
        tagline: data.subheadline,
        headline: data.headline,
        subheadline: data.subheadline,
        ctaText: data.ctaText,
        colors: {
            primary: data.primaryColor || "#3b82f6",
            secondary: "#8b5cf6",
            accent: "#06b6d4",
            background: data.bgColor,
            text: data.textColor,
        },
        features: data.features,
        benefits: data.benefits,
        socialProof: data.socialProof,
        screenshots: {
            hero: `screenshots/${domain}-hero.png`,
            fullPage: `screenshots/${domain}-full.png`,
        },
        rawContent: data.rawContent,
    };

    // Save scraped data as JSON
    const dataPath = path.join(screenshotsDir, `${domain}-data.json`);
    fs.writeFileSync(dataPath, JSON.stringify(result, null, 2));
    console.log(`📄 Data saved: ${dataPath}`);

    return result;
}

// Generate storyline prompt from scraped data
function generateStorylinePrompt(data: ScrapedBrand): string {
    const featuresText = data.features
        .map((f, i) => `${i + 1}. ${f.title}${f.description ? `: ${f.description}` : ""}`)
        .join("\n");

    const benefitsText = data.benefits.slice(0, 5).join("\n- ");

    const prompt = `
# VIDEO STORYLINE FOR ${data.name.toUpperCase()}

## Brand Information
- **Name**: ${data.name}
- **Tagline**: ${data.tagline}
- **Main Headline**: ${data.headline}
- **CTA**: ${data.ctaText}

## Brand Colors
- Primary: ${data.colors.primary}
- Secondary: ${data.colors.secondary}
- Accent: ${data.colors.accent}

## Hero Screenshot
Use the screenshot at: public/${data.screenshots.hero}

## Key Features
${featuresText || "- AI-powered automation\n- Easy to use interface\n- Powerful analytics"}

## Benefits
- ${benefitsText || "Save time\n- Increase productivity\n- Better results"}

---

## VIDEO NARRATIVE STRUCTURE

### SECTION 1: HOOK (3-4 seconds)
Open with the pain point your audience feels.
- Show frustration emoji/icon
- Text: "[Problem statement based on what ${data.name} solves]"
- Emotion: Negative, relatable

### SECTION 2: PROBLEM AMPLIFICATION (3-4 seconds)
Deepen the problem - what happens if they don't solve it?
- Show scattered/chaotic visuals
- Text: "Hours wasted on [manual task]" or "Revenue slipping away"
- Emotion: Urgency, frustration

### SECTION 3: SOLUTION REVEAL (3-4 seconds)
Introduce ${data.name} as the answer
- Tag: "MEET ${data.name.toUpperCase()}"
- Show hero screenshot transitioning in
- Headline: "${data.headline || data.tagline}"
- Emotion: Relief, hope

### SECTION 4-6: FEATURES (2-3 seconds each)
Showcase top 3 features with icons and short descriptions
${data.features.slice(0, 3).map((f, i) => `
**Feature ${i + 1}**: ${f.title}
- Description: ${f.description || "Powerful capability"}
- Icon: [relevant icon]`).join("")}

### SECTION 7: BENEFITS/RESULTS (3-4 seconds)
Show the transformation/outcomes
- 4 benefit cards with emojis
- Emphasize results: "10x faster", "More revenue", etc.
- Emotion: Excitement, possibility

### SECTION 8: CTA (4 seconds)
Strong call to action
- Show ${data.name} URL with gradient
- Tagline: "${data.ctaText}" or "Start Free Today"
- Celebratory icons (rocket, trophy, star)
- Emotion: Urgency, excitement

---

## SCREENSHOTS TO USE
- Hero section: public/${data.screenshots.hero}
- Full page: public/${data.screenshots.fullPage}

## NOTES FROM PAGE CONTENT
${data.rawContent.slice(0, 1000)}
`;

    return prompt;
}

// Main execution
async function main() {
    const url = process.argv[2];

    if (!url) {
        console.log("Usage: bun run scripts/scrapeWebsite.ts <url>");
        console.log("Example: bun run scripts/scrapeWebsite.ts https://superlinks.ai");
        process.exit(1);
    }

    try {
        const data = await scrapeWebsite(url);

        console.log("\n" + "=".repeat(60));
        console.log("SCRAPED DATA SUMMARY");
        console.log("=".repeat(60));
        console.log(`Brand: ${data.name}`);
        console.log(`Headline: ${data.headline}`);
        console.log(`Tagline: ${data.tagline}`);
        console.log(`Features: ${data.features.length}`);
        console.log(`Benefits: ${data.benefits.length}`);
        console.log("=".repeat(60));

        // Generate and save storyline prompt
        const storyline = generateStorylinePrompt(data);
        const promptPath = path.join(process.cwd(), "public", "screenshots", `${new URL(url).hostname.replace("www.", "").split(".")[0]}-storyline.md`);
        fs.writeFileSync(promptPath, storyline);
        console.log(`\n📝 Storyline prompt saved: ${promptPath}`);

        console.log("\n" + "=".repeat(60));
        console.log("GENERATED STORYLINE PROMPT");
        console.log("=".repeat(60));
        console.log(storyline);

    } catch (error) {
        console.error("Error scraping website:", error);
        process.exit(1);
    }
}

main();
