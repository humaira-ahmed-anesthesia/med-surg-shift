// Builds www/ for the iOS/Android apps from index.html.
// Swaps the Google Fonts link for font files bundled in the app, so the game works offline.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "www");
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "fonts"), { recursive: true });

const fonts = [
  ["fredoka", "Fredoka", [500, 600]],
  ["nunito", "Nunito", [500, 700, 800]],
];
let css = "";
for (const [pkg, family, weights] of fonts) {
  for (const w of weights) {
    const file = `${pkg}-latin-${w}-normal.woff2`;
    copyFileSync(join(root, "node_modules", "@fontsource", pkg, "files", file), join(out, "fonts", file));
    css += `@font-face{font-family:'${family}';font-style:normal;font-weight:${w};font-display:swap;src:url(${file}) format('woff2')}\n`;
  }
}
writeFileSync(join(out, "fonts", "fonts.css"), css);

let html = readFileSync(join(root, "index.html"), "utf8");
const before = html.length;
html = html
  .replace(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*/g, "")
  .replace(/<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin>\s*/g, "")
  .replace(/<link href="https:\/\/fonts\.googleapis\.com\/css2[^"]*" rel="stylesheet">/, '<link href="fonts/fonts.css" rel="stylesheet">');
if (html.includes("fonts.googleapis.com")) throw new Error("Google Fonts link still present: update scripts/build-www.mjs");
writeFileSync(join(out, "index.html"), html);
console.log(`www/ built (${Math.round(before / 1024)} KB game, fonts bundled offline)`);
