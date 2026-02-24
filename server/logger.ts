/**
 * LOGGER - Structured logging for the video generation pipeline
 * ==============================================================
 * Uses pino for fast, structured logging with context tracking.
 *
 * Usage:
 *   import { logger, createLogger } from "./logger";
 *
 *   // Use default logger
 *   logger.info("Server started");
 *   logger.error({ err }, "Something failed");
 *
 *   // Create child logger with context
 *   const pipelineLog = createLogger("pipeline", { pipelineId: "abc123" });
 *   pipelineLog.info("Starting scrape");
 *   pipelineLog.error({ err, url }, "Scrape failed");
 */

import pino from "pino";

// Determine if we're in development
const isDev = process.env.NODE_ENV !== "production";

// Configure pino with pretty printing for dev, JSON for production
const logger = pino({
    level: process.env.LOG_LEVEL || (isDev ? "debug" : "info"),

    // Pretty print in development
    transport: isDev
        ? {
              target: "pino-pretty",
              options: {
                  colorize: true,
                  translateTime: "HH:MM:ss",
                  ignore: "pid,hostname",
                  messageFormat: "{msg}",
                  singleLine: false,
              },
          }
        : undefined,

    // Base context for all logs
    base: {
        service: "remotion-video-server",
    },

    // Custom serializers for common objects
    serializers: {
        err: pino.stdSerializers.err,
        error: pino.stdSerializers.err,
        req: (req: any) => ({
            method: req.method,
            url: req.url,
            path: req.pathname,
        }),
    },
});

/**
 * Create a child logger with additional context
 *
 * @param module - Module/component name (e.g., "pipeline", "scraper", "gemini")
 * @param context - Additional context to include in all logs
 */
export function createLogger(module: string, context: Record<string, any> = {}) {
    return logger.child({ module, ...context });
}

/**
 * Log levels reference:
 *
 * logger.fatal() - System is unusable (app crash)
 * logger.error() - Error conditions (operation failed)
 * logger.warn()  - Warning conditions (potential issues)
 * logger.info()  - Informational (normal operations)
 * logger.debug() - Debug info (detailed flow)
 * logger.trace() - Trace info (very detailed)
 */

// Pre-configured module loggers for common use cases
export const serverLog = createLogger("server");
export const pipelineLog = createLogger("pipeline");
export const scraperLog = createLogger("scraper");
export const geminiLog = createLogger("gemini");
export const claudeLog = createLogger("claude");
export const validatorLog = createLogger("validator");
export const musicLog = createLogger("music");

// Export default logger
export { logger };
export default logger;

/**
 * Timer utility for measuring operation duration
 *
 * Usage:
 *   const timer = startTimer();
 *   // ... do work ...
 *   logger.info({ duration: timer() }, "Operation complete");
 */
export function startTimer(): () => string {
    const start = Date.now();
    return () => {
        const elapsed = Date.now() - start;
        if (elapsed < 1000) return `${elapsed}ms`;
        return `${(elapsed / 1000).toFixed(2)}s`;
    };
}

/**
 * Wrap async function with error logging
 *
 * Usage:
 *   const safeScrape = withLogging(scrapeWebsite, scraperLog);
 *   const result = await safeScrape(url);
 */
export function withLogging<T extends (...args: any[]) => Promise<any>>(
    fn: T,
    log: pino.Logger,
    operationName?: string
): T {
    const name = operationName || fn.name || "anonymous";

    return (async (...args: Parameters<T>) => {
        const timer = startTimer();
        log.debug({ args: args.length }, `Starting ${name}`);

        try {
            const result = await fn(...args);
            log.info({ duration: timer() }, `${name} completed`);
            return result;
        } catch (error: any) {
            log.error({ err: error, duration: timer() }, `${name} failed`);
            throw error;
        }
    }) as T;
}
