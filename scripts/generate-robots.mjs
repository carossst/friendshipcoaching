#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const seo = JSON.parse(fs.readFileSync(path.join(ROOT, "seo-pages.json"), "utf8"));
const outPath = path.join(ROOT, "robots.txt");
const BASE = String(seo.defaults.baseUrl).replace(/\/+$/, "");

// Transactional pages carry <meta name="robots" content="noindex">.
// They are not blocked here: a crawler that cannot fetch a page never sees
// its noindex, and may still list the bare URL in search results.
const privatePages = (seo.pages || []).filter((page) => page.status === "private");

const lines = [
  "# robots.txt - thefriendshippractice.com",
  "# All pages may be crawled. Transactional pages stay out of search with a noindex tag.",
  "",
  "User-agent: *",
  "Allow: /",
  "",
  "User-agent: OAI-SearchBot",
  "Allow: /",
  "",
  "User-agent: ChatGPT-User",
  "Allow: /",
  "",
  "User-agent: PerplexityBot",
  "Allow: /",
  "",
  "User-agent: Claude-User",
  "Allow: /",
  "",
  "User-agent: Claude-SearchBot",
  "Allow: /",
  "",
  "User-agent: GPTBot",
  "Allow: /",
  "",
  "User-agent: ClaudeBot",
  "Allow: /",
  "",
  "User-agent: Google-Extended",
  "Allow: /",
  "",
  `Sitemap: ${BASE}/sitemap.xml`,
  ""
];

fs.writeFileSync(outPath, lines.join("\n"), "utf8");
console.log(`robots.txt written: ${privatePages.length} transactional pages left to their noindex tag.`);
