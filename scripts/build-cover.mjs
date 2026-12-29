// Cuts assets/portada.jpg into layered stickers for the interactive cover.
// Paths use the original 324x535 framing, so a higher resolution export of the
// same picture can replace the source file: run `npm run cover` afterwards.
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const W = 324, H = 535, K = 4, PAD = 5, PAPER = "#fff6ec";

const pieces = {
  face: "M44,315 L52,316 C60,332 85,338 135,342 L147,347 L200,344 C240,340 262,328 283,315 C284,328 281,340 279,350 C278,362 272,366 265,367 L261,376 C258,400 252,425 251,440 L251,495 C248,508 236,516 200,518 C160,521 100,515 84,497 L82,455 L79,436 C74,415 66,390 59,366 C51,350 46,330 44,315 Z",
  interior: "M44,315 C48,305 58,302 66,300 L66,278 L60,277 L50,273 L50,262 L52,245 L55,234 L66,233 L66,223 L117,197 L225,195 L214,203 L211,210 L211,238 L222,242 L236,242 L225,258 L262,260 L271,268 L270,283 L258,296 C272,300 284,308 283,316 C262,336 235,343 200,347 L147,349 L135,345 C85,341 56,334 44,315 Z",
  lid: "M43,160 C50,120 90,66 160,65 L170,64.5 C200,66 222,76 227,81 C255,92 278,130 284,160 C283,172 262,182 233,184 L233,195 L93,195 L93,182 C68,180 46,172 43,160 Z",
  headset: "M211,212 C212,204 216,202 222,203 L240,200 L229,199 L245,192 L262,189 L280,189 L283,186 L292,188 L307,201 L307,216 L279,232 L272,238 C270,244 262,245 250,243 L240,239 L232,240 C222,238 212,235 211,222 Z",
  monitor: "M104,217 L205,217 L205,275 L104,275 Z",
  camera: "M154,322 C155,308 164,303 176,301 L188,298 L184,293 L194,283 L212,283 L216,288 L215,296 L223,298 L227,303 L228,330 L222,336 L205,334 L190,340 C180,344 168,343 160,336 C156,332 154,328 154,322 Z",
  trophy: "M219,262 L228,262 C235,259 255,259 261,261 L268,266 L271,272 C270,284 262,291 254,295 L248,301 L250,310 L259,312 L260,322 L250,333 L229,329 L228,313 L240,311 L242,302 L237,295 C228,290 221,278 219,262 Z",
  pen: "M227,369 L232,384 L233,432 L233,489 L230,492 L230,497 L224,497 L223,492 L219,489 L220,432 L220,384 Z",
};

const boxOf = (d) => {
  const n = d.match(/-?\d+(\.\d+)?/g).map(Number);
  const xs = n.filter((_, i) => i % 2 === 0), ys = n.filter((_, i) => i % 2);
  const x = Math.floor(Math.min(...xs) - PAD), y = Math.floor(Math.min(...ys) - PAD);
  return { x, y, w: Math.ceil(Math.max(...xs) + PAD) - x, h: Math.ceil(Math.max(...ys) + PAD) - y };
};
const svg = (body) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W * K}" height="${H * K}" viewBox="0 0 ${W} ${H}">${body}</svg>`);

const base = await sharp("assets/portada.jpg")
  .resize(W * K, H * K, { fit: "fill", kernel: "lanczos3" })
  .sharpen({ sigma: 2.2 })
  .ensureAlpha()
  .png()
  .toBuffer();

const boxes = {};
await Promise.all(
  Object.entries(pieces).map(async ([name, d]) => {
    const cut = await sharp(base).composite([{ input: svg(`<path d="${d}" fill="#000"/>`), blend: "dest-in" }]).png().toBuffer();
    const sticker = await sharp(svg(`<path d="${d}" fill="${PAPER}" stroke="${PAPER}" stroke-width="6" stroke-linejoin="round"/>`))
      .composite([{ input: cut }]).png().toBuffer();
    const b = (boxes[name] = boxOf(d));
    await sharp(sticker).extract({ left: b.x * K, top: b.y * K, width: b.w * K, height: b.h * K }).webp({ quality: 86 }).toFile(`public/cover/${name}.webp`);
  }),
);
await writeFile("lib/cover-boxes.json", JSON.stringify(boxes, Object.keys(boxes).sort().concat("x", "y", "w", "h"), 2) + "\n");
console.log(boxes);
