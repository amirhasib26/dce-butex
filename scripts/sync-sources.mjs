import fs from "node:fs";
import path from "node:path";

const FEED_PATH = path.join(process.cwd(), "src", "data", "verified-feed.json");

const SOURCES = [
  {
    name: "BUTEX Official Website",
    category: "BUTEX / DCE",
    url: "https://www.butex.edu.bd/feed/",
    kind: "rss",
    allowedHost: "butex.edu.bd",
  },
  {
    name: "BUTEX Academic Notices",
    category: "BUTEX Academic",
    url: "https://www.butex.edu.bd/academic-notices/",
    kind: "html",
    allowedHost: "butex.edu.bd",
  },
  {
    name: "OEKO-TEX® Newsroom",
    category: "Industry Standard",
    url: "https://www.oeko-tex.com/en/news/",
    kind: "html",
    allowedHost: "oeko-tex.com",
  },
];

function decodeEntities(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&#8217;/g, "'")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isAllowedUrl(rawUrl, allowedHost) {
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === "https:" &&
      (parsed.hostname === allowedHost || parsed.hostname.endsWith(`.${allowedHost}`))
    );
  } catch {
    return false;
  }
}

function parseRssItems(xml, source) {
  const items = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const block of itemMatches.slice(0, 12)) {
    const titleMatch = block.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const linkMatch = block.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i);
    const dateMatch = block.match(/<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i);
    if (!titleMatch || !linkMatch) continue;
    const title = decodeEntities(titleMatch[1]);
    const url = decodeEntities(linkMatch[1]);
    if (!title || !isAllowedUrl(url, source.allowedHost)) continue;
    // Prioritize DCE, chemical, academic, routine, result, dean, conference items
    const relevant =
      /dye|chemical|dce|textile|result|routine|admission|dean|notice|conference|ictse|office order|viva|research|msc|phd|bsc/i.test(
        title
      );
    if (!relevant) continue;
    const parsedDate = dateMatch ? new Date(decodeEntities(dateMatch[1])) : null;
    const publishedDate =
      parsedDate && !Number.isNaN(parsedDate.getTime())
        ? parsedDate.toISOString().slice(0, 10)
        : new Date().toISOString().slice(0, 10);
    items.push({
      title,
      sourceName: source.name,
      sourceUrl: url,
      publishedDate,
      category: source.category,
    });
  }
  return items;
}

function parseHtmlLinks(html, source) {
  const items = [];
  const linkRegex = /<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = linkRegex.exec(html)) !== null && items.length < 15) {
    let href = match[1].trim();
    if (href.startsWith("/")) {
      const origin = new URL(source.url).origin;
      href = `${origin}${href}`;
    }
    const title = decodeEntities(match[2]);
    if (title.length < 24 || title.length > 180) continue;
    if (!isAllowedUrl(href, source.allowedHost)) continue;

    if (source.allowedHost === "butex.edu.bd") {
      if (!/result|routine|dce|dyes|chemical|dean|notice|conference|ictse|admission|viva/i.test(title)) {
        continue;
      }
      if (/\/(category|tag|page)\//i.test(href)) continue;
    } else if (source.allowedHost === "oeko-tex.com") {
      if (!/\/en\/news\/(press-releases|blog|infocenter)\//i.test(href)) continue;
    }

    items.push({
      title,
      sourceName: source.name,
      sourceUrl: href,
      publishedDate: new Date().toISOString().slice(0, 10),
      category: source.category,
    });
  }
  return items;
}

async function fetchWithTimeout(url, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "DCE-BUTEX-Academic-Portal-Sync/1.0 (+https://github.com/amirhasib26/dce-butex)",
        Accept: "application/rss+xml, application/xml, text/html;q=0.9",
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const current = JSON.parse(fs.readFileSync(FEED_PATH, "utf8"));
  const existingUrls = new Set(current.items.map((item) => item.sourceUrl));
  const existingTitles = new Set(current.items.map((item) => item.title.toLowerCase()));
  const discovered = [];

  for (const source of SOURCES) {
    try {
      const body = await fetchWithTimeout(source.url);
      const parsed =
        source.kind === "rss" ? parseRssItems(body, source) : parseHtmlLinks(body, source);
      console.log(`[ok] ${source.name}: parsed ${parsed.length} candidate item(s)`);
      for (const item of parsed) {
        if (!existingUrls.has(item.sourceUrl) && !existingTitles.has(item.title.toLowerCase())) {
          existingUrls.add(item.sourceUrl);
          existingTitles.add(item.title.toLowerCase());
          discovered.push(item);
        }
      }
    } catch (err) {
      console.warn(`[warn] Skipping ${source.name}: ${err.message}`);
    }
  }

  current.lastCheckedAt = new Date().toISOString();
  if (discovered.length > 0) {
    current.items = [...discovered, ...current.items]
      .sort((a, b) => (b.publishedDate || "").localeCompare(a.publishedDate || ""))
      .slice(0, 30);
    console.log(`[updated] Added ${discovered.length} new verified source item(s).`);
  } else {
    console.log("[noop] No new verified items found; timestamp refreshed.");
  }

  fs.writeFileSync(FEED_PATH, JSON.stringify(current, null, 2) + "\n", "utf8");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
