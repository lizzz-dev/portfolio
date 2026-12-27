import fs from "node:fs";
import path from "node:path";

const SUPPORTED_EXTENSIONS = new Set([".webp", ".png", ".jpg", ".jpeg", ".avif"]);

/**
 * Discovers hero 360° frame assets inside `public/hero-frames/` at request/build time.
 * Returns naturally sorted public URLs (e.g. `["/hero-frames/frame_0001.webp", ...]`).
 * Returns an empty array when the directory is empty so Hero360 renders its graceful
 * editorial fallback with zero 404 network requests.
 */
export function getHeroFramePaths(): string[] {
  const framesDir = path.join(process.cwd(), "public", "hero-frames");

  try {
    if (!fs.existsSync(framesDir)) {
      return [];
    }

    const entries = fs.readdirSync(framesDir, { withFileTypes: true });
    const files = entries
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const ext = path.extname(entry.name).toLowerCase();
        return SUPPORTED_EXTENSIONS.has(ext);
      })
      .map((entry) => entry.name)
      .sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
      );

    return files.map((file) => `/hero-frames/${file}`);
  } catch {
    return [];
  }
}
