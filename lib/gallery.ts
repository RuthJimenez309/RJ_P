import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

export type Picture = { src: string; caption: string };

// Reads public/<folder> at build time. The file name becomes the caption:
// "atardecer-en-tegucigalpa.jpg" -> "Atardecer en tegucigalpa".
export function readGallery(folder: "fotografia" | "arte"): Picture[] {
  const dir = join(process.cwd(), "public", folder);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(file))
    .sort()
    .map((file) => {
      const words = file.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
      return { src: `/${folder}/${encodeURIComponent(file)}`, caption: words.charAt(0).toUpperCase() + words.slice(1) };
    });
}

export const hasResume = () => existsSync(join(process.cwd(), "public", "cv.pdf"));
