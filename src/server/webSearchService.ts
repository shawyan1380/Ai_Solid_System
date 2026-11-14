/**
 * ماژول بازیابی اطلاعات و جستجوی زنده در وب (Web Search RAG)
 * امکان دریافت اخبار و اطلاعات زنده از گوگل نیوز، داک‌داک‌گو و ویکی‌پدیا
 */

export interface WebSearchResult {
  title: string;
  snippet: string;
  url: string;
  source: string;
  date?: string;
}

// کلمات کلیدی نشان‌دهنده نیاز به اطلاعات زنده و تازه‌ترین داده‌های وب
const LIVE_INTENT_KEYWORDS = [
  "خبر",
  "اخبار",
  "امروز",
  "دیروز",
  "جدید",
  "تازه",
  "آخرین",
  "قیمت",
  "سکه",
  "دلار",
  "ارز",
  "طلا",
  "بورس",
  "نرخ",
  "وضعیت",
  "۱۴۰۳",
  "۱۴۰۴",
  "1403",
  "1404",
  "2024",
  "2025",
  "2026",
  "رویداد",
  "news",
  "latest",
  "today",
  "current",
  "weather",
  "آب و هوا",
  "پیش‌بینی",
  "کیست",
  "چیست",
  "بازی",
  "مسابقه",
  "نتیجه",
];

export function shouldPerformWebSearch(
  query: string,
  userEnabled?: boolean
): boolean {
  if (userEnabled === true) return true;
  if (userEnabled === false) return false;

  const q = query.toLowerCase().trim();
  return LIVE_INTENT_KEYWORDS.some((kw) => q.includes(kw));
}

/**
 * جستجو در فید اخبار گوگل (Google News RSS)
 */
async function fetchGoogleNews(query: string): Promise<WebSearchResult[]> {
  try {
    const url = `https://news.google.com/rss/search?q=${encodeURIComponent(
      query
    )}&hl=fa&gl=IR&ceid=IR:fa`;

    const res = await fetch(url, {
      signal: AbortSignal.timeout(6000),
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)",
      },
    });

    if (!res.ok) return [];

    const xml = await res.text();
    const results: WebSearchResult[] = [];

    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match;
    let count = 0;

    while ((match = itemRegex.exec(xml)) !== null && count < 5) {
      const itemContent = match[1];

      const titleMatch = itemContent.match(/<title>([\s\S]*?)<\/title>/);
      const linkMatch = itemContent.match(/<link>([\s\S]*?)<\/link>/);
      const dateMatch = itemContent.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
      const sourceMatch = itemContent.match(/<source[^>]*>([\s\S]*?)<\/source>/);

      if (titleMatch) {
        let title = titleMatch[1]
          .replace(/<!\[CDATA\[(.*?)\]\]>/g, "$1")
          .replace(/&quot;/g, '"')
          .replace(/&amp;/g, "&")
          .trim();

        const parts = title.split(" - ");
        const sourceName =
          sourceMatch?.[1] || (parts.length > 1 ? parts.pop()?.trim() : "Google News");
        title = parts.join(" - ").trim() || title;

        const rawLink = linkMatch ? linkMatch[1].trim() : "";
        const pubDate = dateMatch ? dateMatch[1].trim() : "";

        results.push({
          title,
          snippet: `خبر منتشر شده در ${pubDate || "رسانه‌ها"}: ${title}`,
          url: rawLink || "https://news.google.com",
          source: sourceName || "گوگل نیوز",
          date: pubDate,
        });
        count++;
      }
    }

    return results;
  } catch (err) {
    return [];
  }
}

/**
 * جستجوی زنده در داک‌داک‌گو (DuckDuckGo HTML)
 */
async function fetchDuckDuckGo(query: string): Promise<WebSearchResult[]> {
  try {
    const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      signal: AbortSignal.timeout(6000),
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
      },
    });

    if (!res.ok) return [];

    const html = await res.text();
    const results: WebSearchResult[] = [];

    // استخراج عناوین و خلاصه‌های صفحه نتایج
    const pattern =
      /<h2 class="result__title">[\s\S]*?<a class="result__a"[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?<a class="result__snippet"[^>]*>([\s\S]*?)<\/a>/g;

    let m;
    let count = 0;
    while ((m = pattern.exec(html)) !== null && count < 5) {
      let rawUrl = m[1];
      const title = m[2].replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&amp;/g, "&").trim();
      const snippet = m[3].replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&amp;/g, "&").trim();

      if (rawUrl.includes("uddg=")) {
        const matchUd = rawUrl.match(/uddg=([^&]+)/);
        if (matchUd) {
          try {
            rawUrl = decodeURIComponent(matchUd[1]);
          } catch {}
        }
      }

      let domain = "وب";
      try {
        domain = new URL(rawUrl.startsWith("//") ? "https:" + rawUrl : rawUrl).hostname.replace("www.", "");
      } catch {}

      if (title && snippet) {
        results.push({
          title,
          snippet,
          url: rawUrl.startsWith("//") ? "https:" + rawUrl : rawUrl,
          source: domain,
        });
        count++;
      }
    }

    return results;
  } catch (err) {
    return [];
  }
}

/**
 * جستجو در دانشنامه ویکی‌پدیای فارسی (Wikipedia API)
 */
async function fetchWikipedia(query: string): Promise<WebSearchResult[]> {
  try {
    const cleanQ = query.replace(/[؟?؟!]/g, "").trim();
    const url = `https://fa.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
      cleanQ
    )}&utf8=&format=json`;

    const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return [];

    const data = await res.json();
    const list = data.query?.search || [];
    const results: WebSearchResult[] = [];

    for (const item of list.slice(0, 2)) {
      const cleanSnippet = (item.snippet || "")
        .replace(/<[^>]+>/g, "")
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, "&")
        .trim();

      if (cleanSnippet) {
        results.push({
          title: item.title,
          snippet: cleanSnippet,
          url: `https://fa.wikipedia.org/wiki/${encodeURIComponent(item.title)}`,
          source: "ویکی‌پدیای فارسی",
        });
      }
    }

    return results;
  } catch (err) {
    return [];
  }
}

/**
 * متد جامع وب‌گردی و اجرای جستجوی RAG
 */
export async function executeWebSearch(
  query: string
): Promise<WebSearchResult[]> {
  const isNewsQuery =
    query.includes("خبر") ||
    query.includes("اخبار") ||
    query.includes("تازه") ||
    query.includes("رویداد") ||
    query.includes("امروز") ||
    query.includes("آخرین") ||
    query.includes("قیمت") ||
    query.includes("نرخ");

  const tasks: Promise<WebSearchResult[]>[] = [];

  tasks.push(fetchDuckDuckGo(query));
  tasks.push(fetchGoogleNews(query));
  if (!isNewsQuery) {
    tasks.push(fetchWikipedia(query));
  }

  const outcomes = await Promise.allSettled(tasks);
  const combined: WebSearchResult[] = [];

  for (const o of outcomes) {
    if (o.status === "fulfilled" && Array.isArray(o.value)) {
      combined.push(...o.value);
    }
  }

  // حذف تکراری‌ها
  const seen = new Set<string>();
  const uniqueResults: WebSearchResult[] = [];

  for (const item of combined) {
    const key = item.title.toLowerCase().slice(0, 25);
    if (!seen.has(key) && item.title.trim().length > 3) {
      seen.add(key);
      uniqueResults.push(item);
    }
    if (uniqueResults.length >= 5) break;
  }

  return uniqueResults;
}

/**
 * ایجاد ساختار پرامپت RAG برای تزریق به مدل هوش مصنوعی
 */
export function formatRagContextForPrompt(results: WebSearchResult[]): string {
  if (!results.length) return "";

  const itemsText = results
    .map(
      (r, i) =>
        `${i + 1}. [منبع: ${r.source}] «${r.title}»\n   خلاصه/محتوا: ${
          r.snippet
        }${r.date ? ` (تاریخ: ${r.date})` : ""}`
    )
    .join("\n\n");

  return `
[اطلاعات زنده وب و دانش استخراج‌شده به روش RAG برای این پرسش]:
${itemsText}

دستورالعمل سیستمی برای پاسخ‌دهی به کاربر:
- شما هم‌اکنون به اینترنت زنده و داده‌های وبِ استخراج‌شده‌ی فوق متصل هستید.
- با اتکا بر اطلاعات، تیترها و رخدادهای بالا، پاسخی دقیق، غنی و به‌روز به زبان فارسی ارائه دهید.
- هرگز نگویید «دسترسی به اینترنت ندارم» یا «اطلاعات من تا سال ۲۰۲۴ است»؛ بلکه از داده‌های واقعی بالا برای پاسخ مستقیم استفاده کنید.
- در پایان می‌توانید در صورت مناسبت، منابع بازیابی‌شده را نیز معرفی کنید.
`.trim();
}
