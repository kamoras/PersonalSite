import fs from "node:fs";
import { configPath, cspMetaPattern, htmlFiles, inlineScriptHashes } from "./inline-scripts.mjs";

// A static export can't use per-request nonces, so each page allows exactly
// its own inline scripts (the theme script and Next's payload scripts) by hash.
// The hashes go in a per-page <meta> policy rather than the response header:
// across the whole site they overflow Azure Static Web Apps' 8,000-character
// header limit, which fails the deploy. Browsers enforce the header and the
// meta policy together, so the header's script-src keeps 'unsafe-inline' and
// the meta's hashes are what actually restrict inline scripts. 'unsafe-inline'
// also stays in the meta as the fallback for browsers without CSP2: any
// browser that understands hashes ignores it.
const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
const scriptSrc = config.globalHeaders["Content-Security-Policy"].match(/script-src [^;]*/)?.[0];
if (!scriptSrc?.includes("'unsafe-inline'")) {
  throw new Error("Expected the CSP header's script-src to contain 'unsafe-inline' before hashing.");
}

let pages = 0;
for (const file of htmlFiles()) {
  const html = fs.readFileSync(file, "utf8");
  if (cspMetaPattern.test(html)) throw new Error(`${file} already has a CSP meta tag.`);
  const hashes = inlineScriptHashes(html);
  if (hashes.length === 0) continue;
  const meta = `<meta http-equiv="Content-Security-Policy" content="${scriptSrc} ${hashes.join(" ")}"/>`;
  const withMeta = html.replace(/<head>/, `<head>${meta}`);
  if (withMeta === html) throw new Error(`No <head> in ${file} to add the CSP to.`);
  fs.writeFileSync(file, withMeta);
  pages += 1;
}
console.log(`CSP: allowed inline scripts by hash on ${pages} pages.`);
