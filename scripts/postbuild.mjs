// Generates static HTML shells for /privacy and /heated-piv from dist/index.html so each
// route serves its own <title>, canonical and Open Graph tags without client-side JS.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");

/** @param {string} baseHtml */
function writeRoute(baseHtml, { slug, title, url, desc, stripLdJson }) {
  let html = baseHtml;
  const swaps = [
    [/<title>[^<]*<\/title>/, `<title>${title}</title>`],
    [/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`],
    [/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${desc}" />`],
    [/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`],
    [/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`],
    [/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${desc}" />`],
    [/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${title}" />`],
    [/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${desc}" />`],
  ];
  for (const [re, rep] of swaps) {
    if (re.test(html)) html = html.replace(re, rep);
    else if (/title|canonical/.test(String(re))) throw new Error(`postbuild: required tag not found for ${slug}: ${re}`);
  }
  if (stripLdJson) {
    html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
  }

  mkdirSync(join(dist, slug), { recursive: true });
  writeFileSync(join(dist, slug, "index.html"), html);
  writeFileSync(join(dist, `${slug}.html`), html);
  console.log(`postbuild: wrote dist/${slug}/index.html and dist/${slug}.html`);
}

const baseHtml = readFileSync(join(dist, "index.html"), "utf8");

writeRoute(baseHtml, {
  slug: "privacy",
  title: "Privacy Policy | Wired Electrical Services",
  url: "https://wired.co.im/privacy",
  desc: "How Wired Electrical Services handles quote-form enquiries, cookies and your personal data.",
  stripLdJson: true,
});

writeRoute(baseHtml, {
  slug: "heated-piv",
  title: "Heated PIV Supply & Installation | Wired Electrical Services",
  url: "https://wired.co.im/heated-piv",
  desc: "Heated positive input ventilation (PIV) for suitable Isle of Man homes — plain-language guide and enquiry form. Not room heating; not for leaks or structural damp.",
  stripLdJson: true,
});
