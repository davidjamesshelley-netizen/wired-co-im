// Generates dist/privacy/index.html from dist/index.html so /privacy serves
// its own <title>, canonical and Open Graph tags without client-side JS.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const TITLE = "Privacy Policy | Wired Electrical Services";
const URL = "https://wired.co.im/privacy";
const DESC = "How Wired Electrical Services handles quote-form enquiries, cookies and your personal data.";

let html = readFileSync(join(dist, "index.html"), "utf8");
const swaps = [
  [/<title>[^<]*<\/title>/, `<title>${TITLE}</title>`],
  [/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${URL}" />`],
  [/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${DESC}" />`],
  [/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${URL}" />`],
  [/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${TITLE}" />`],
  [/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${DESC}" />`],
  [/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${TITLE}" />`],
  [/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${DESC}" />`],
];
for (const [re, rep] of swaps) {
  if (re.test(html)) html = html.replace(re, rep);
  else if (/title|canonical/.test(String(re))) throw new Error(`postbuild: required tag not found for ${re}`);
}
// Homepage-only structured data does not belong on the privacy page.
html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");

mkdirSync(join(dist, "privacy"), { recursive: true });
writeFileSync(join(dist, "privacy", "index.html"), html);
// Cloudflare Pages 308-redirects /privacy -> /privacy/ for directory indexes;
// a sibling privacy.html lets /privacy itself return 200 with these tags.
writeFileSync(join(dist, "privacy.html"), html);
console.log("postbuild: wrote dist/privacy/index.html and dist/privacy.html");
