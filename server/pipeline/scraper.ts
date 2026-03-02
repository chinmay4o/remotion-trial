/**
 * WEBSITE SCRAPER
 * ===============
 * Scrapes website data for video generation
 */

import puppeteer from "puppeteer";
import * as fs from "fs";
import * as path from "path";
import { BrandData } from "./types";
import { scraperLog, startTimer } from "../logger";

/**
 * Scrape a website and extract brand data for video generation
 */
export async function scrapeWebsite(url: string): Promise<BrandData> {
    const timer = startTimer();
    const log = scraperLog.child({ url });

    log.info("Starting website scrape");

    const browser = await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-web-security"],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    // Set user agent to avoid bot detection
    await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36');

    log.debug("Loading page");
    await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
    await page.waitForSelector("body", { timeout: 10000 });

    // Wait for dynamic content
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Create screenshots directories
    const screenshotsDir = path.join(process.cwd(), "temp", "scrape");
    const publicScreenshotsDir = path.join(process.cwd(), "public", "screenshots");
    if (!fs.existsSync(screenshotsDir)) {
        fs.mkdirSync(screenshotsDir, { recursive: true });
    }
    if (!fs.existsSync(publicScreenshotsDir)) {
        fs.mkdirSync(publicScreenshotsDir, { recursive: true });
    }

    const domain = new URL(url).hostname.replace("www.", "").split(".")[0];
    const timestamp = Date.now();

    // Screenshot 1: Hero section (above the fold)
    log.debug("Capturing hero section");
    const heroFilename = `${domain}-hero-${timestamp}.png`;
    const heroPath = path.join(screenshotsDir, heroFilename);
    const publicHeroPath = path.join(process.cwd(), "public", "screenshots", `${domain}-hero.png`);

    await page.screenshot({
        path: heroPath,
        clip: { x: 0, y: 0, width: 1920, height: 1080 }
    });

    // Copy to public for Remotion access
    fs.copyFileSync(heroPath, publicHeroPath);

    // Screenshot 2: Full page
    log.debug("Capturing full page");
    const fullFilename = `${domain}-full-${timestamp}.png`;
    const fullPath = path.join(screenshotsDir, fullFilename);
    const publicFullPath = path.join(process.cwd(), "public", "screenshots", `${domain}-full.png`);
    await page.screenshot({ path: fullPath, fullPage: true });
    fs.copyFileSync(fullPath, publicFullPath);

    // Screenshot 3: Scroll and capture more sections
    const additionalScreenshots: string[] = [];
    log.debug("Capturing additional sections");

    for (let i = 1; i <= 3; i++) {
        await page.evaluate((scrollY) => {
            window.scrollTo(0, scrollY);
        }, i * 1000);
        await new Promise(resolve => setTimeout(resolve, 500));

        const sectionPath = path.join(screenshotsDir, `${domain}-section${i}-${timestamp}.png`);
        await page.screenshot({ path: sectionPath });
        additionalScreenshots.push(sectionPath);
    }

    // Scroll back to top
    await page.evaluate(() => window.scrollTo(0, 0));

    // Find video elements
    log.debug("Looking for videos");
    const videoUrls = await page.evaluate(() => {
        const videos: string[] = [];

        // Find video elements
        document.querySelectorAll("video").forEach((video) => {
            if (video.src) videos.push(video.src);
            video.querySelectorAll("source").forEach((source) => {
                if (source.src) videos.push(source.src);
            });
        });

        // Find iframe embeds (YouTube, Vimeo)
        document.querySelectorAll("iframe").forEach((iframe) => {
            const src = iframe.src;
            if (src && (src.includes("youtube") || src.includes("vimeo") || src.includes("wistia"))) {
                videos.push(src);
            }
        });

        return videos;
    });

    if (videoUrls.length > 0) {
        log.debug({ count: videoUrls.length }, "Found videos");
    }

    // Extract comprehensive data
    log.debug("Extracting brand data");
    const data = await page.evaluate(() => {
        const getColor = (el: Element | null, prop: string): string => {
            if (!el) return "";
            return window.getComputedStyle(el).getPropertyValue(prop);
        };

        // Brand name from multiple sources
        const brandName =
            document.querySelector('meta[property="og:site_name"]')?.getAttribute("content") ||
            document.querySelector('meta[name="application-name"]')?.getAttribute("content") ||
            document.querySelector("title")?.textContent?.split("|")[0]?.trim() ||
            document.querySelector("title")?.textContent?.split("-")[0]?.trim() ||
            document.querySelector("title")?.textContent?.split("–")[0]?.trim() || "";

        // Hero section content
        const h1 = document.querySelector("h1");
        const headline = h1?.textContent?.trim() || "";

        // Find hero/header section
        const heroSection = document.querySelector(
            "[class*='hero'], [class*='Hero'], header, [class*='banner'], section:first-of-type"
        );

        const subheadline = heroSection?.querySelector("p, [class*='subtitle'], [class*='description']")?.textContent?.trim() || "";

        // CTA button text
        const ctaSelectors = [
            "[class*='cta']",
            "[class*='CTA']",
            "a[href*='signup']",
            "a[href*='start']",
            "a[href*='trial']",
            "a[href*='demo']",
            "button[class*='primary']",
            ".hero button",
            ".hero a",
        ];

        let ctaText = "Get Started";
        for (const sel of ctaSelectors) {
            const el = document.querySelector(sel);
            if (el?.textContent?.trim()) {
                ctaText = el.textContent.trim();
                break;
            }
        }

        // Extract colors from buttons and prominent elements
        let primaryColor = "";
        let secondaryColor = "";

        const buttons = document.querySelectorAll("button, [class*='btn'], a[class*='button']");
        buttons.forEach((btn) => {
            const bgColor = getColor(btn, "background-color");
            if (bgColor && bgColor !== "rgba(0, 0, 0, 0)" && bgColor !== "transparent") {
                if (!primaryColor) primaryColor = bgColor;
                else if (!secondaryColor && bgColor !== primaryColor) secondaryColor = bgColor;
            }
        });

        // Features
        const features: Array<{ title: string; description: string }> = [];
        const featureSelectors = [
            "[class*='feature']",
            "[class*='Feature']",
            "[class*='benefit']",
            "[class*='card']",
            "[class*='Card']",
        ];

        for (const sel of featureSelectors) {
            document.querySelectorAll(sel).forEach((el) => {
                const title = el.querySelector("h2, h3, h4, strong, [class*='title']")?.textContent?.trim() || "";
                const desc = el.querySelector("p, [class*='desc']")?.textContent?.trim() || "";
                if (title && title.length < 100 && !features.find(f => f.title === title)) {
                    features.push({ title, description: desc });
                }
            });
        }

        // Benefits from lists
        const benefits: string[] = [];
        document.querySelectorAll("li, [class*='benefit']").forEach((el) => {
            const text = el.textContent?.trim();
            if (text && text.length > 10 && text.length < 200 && !benefits.includes(text)) {
                benefits.push(text);
            }
        });

        // Find Logo
        let logo = "";
        const logoSelectors = [
            "img[src*='logo']",
            "img[class*='logo']",
            "img[id*='logo']",
            "header img",
            "nav img",
            "footer img"
        ];

        for (const sel of logoSelectors) {
            const el = document.querySelector(sel) as HTMLImageElement;
            if (el && el.src) {
                logo = el.src;
                break;
            }
        }

        // Get page content
        const rawContent = document.body.innerText.slice(0, 8000);

        return {
            brandName,
            headline,
            subheadline,
            ctaText,
            primaryColor,
            secondaryColor,
            bgColor: getColor(document.body, "background-color") || "#ffffff",
            textColor: getColor(document.body, "color") || "#000000",
            features: features.slice(0, 8),
            benefits: benefits.slice(0, 12),
            logo,
            rawContent,
        };
    });

    await browser.close();

    // Handle logo download
    let localLogoPath = "";
    if (data.logo && data.logo.startsWith("http")) {
        try {
            log.debug({ logoUrl: data.logo }, "Downloading logo");
            const response = await fetch(data.logo);
            const buffer = await response.arrayBuffer();
            const ext = data.logo.split('.').pop()?.split('?')[0] || 'png';
            const logoFilename = `${domain}-logo.${ext}`;
            const logoPath = path.join(process.cwd(), "public", "screenshots", logoFilename);
            fs.writeFileSync(logoPath, Buffer.from(buffer));
            localLogoPath = `/screenshots/${logoFilename}`;
        } catch (e) {
            log.warn({ err: e }, "Failed to download logo");
        }
    }

    const brandData: BrandData = {
        url,
        name: data.brandName || domain.charAt(0).toUpperCase() + domain.slice(1),
        tagline: data.subheadline,
        headline: data.headline,
        subheadline: data.subheadline,
        ctaText: data.ctaText,
        colors: {
            primary: data.primaryColor || "#9B5DE5",
            secondary: data.secondaryColor || "#EC4899",
            accent: "#14B8A6",
            background: data.bgColor,
            text: data.textColor,
        },
        features: data.features,
        benefits: data.benefits,
        screenshots: {
            hero: `/screenshots/${domain}-hero.png`,
            fullPage: `/screenshots/${domain}-full.png`,
            additional: additionalScreenshots.map((_, i) => `/screenshots/${domain}-section${i+1}.png`),
        },
        logo: localLogoPath,
        videos: videoUrls,
        rawContent: data.rawContent,
    };

    // Save brand data
    const dataPath = path.join(screenshotsDir, `${domain}-data-${timestamp}.json`);
    fs.writeFileSync(dataPath, JSON.stringify(brandData, null, 2));

    log.info({
        duration: timer(),
        brand: brandData.name,
        headline: brandData.headline.slice(0, 50),
        features: brandData.features.length,
        screenshots: 2 + additionalScreenshots.length,
        videos: videoUrls.length,
        dataPath
    }, "Scraping complete");

    return brandData;
}
