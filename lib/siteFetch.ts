/**
 * Server-only website signal extractor.
 *
 * Fetches the submitted URL and derives concrete, observable signals so the
 * report can be grounded in what's actually on the site. Dependency-free
 * (regex over the HTML). Every failure path returns `readable: false` so the
 * analysis degrades gracefully to "based on your answers only".
 */

export interface SiteSignals {
  readable: boolean;
  url: string;
  finalUrl: string;
  title: string;
  description: string;
  h1: string;
  wordCount: number;
  hasHttps: boolean;
  hasBooking: boolean;
  hasContact: boolean;
  hasPhone: boolean;
  hasForm: boolean;
  hasAnalytics: boolean;
  hasChat: boolean;
  hasEcommerce: boolean;
  hasBlog: boolean;
  social: string[];
  /** Human-readable facts found on the page — used for evidence + loading. */
  observed: string[];
  textSample: string; // trimmed visible-text sample for the LLM
}

function emptySignals(url: string): SiteSignals {
  return {
    readable: false,
    url,
    finalUrl: url,
    title: "",
    description: "",
    h1: "",
    wordCount: 0,
    hasHttps: url.startsWith("https://"),
    hasBooking: false,
    hasContact: false,
    hasPhone: false,
    hasForm: false,
    hasAnalytics: false,
    hasChat: false,
    hasEcommerce: false,
    hasBlog: false,
    social: [],
    observed: [],
    textSample: "",
  };
}

function normalizeUrl(raw: string): string {
  let url = (raw || "").trim();
  if (!url) return "";
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  return url;
}

function firstMatch(re: RegExp, html: string): string {
  const m = html.match(re);
  return m ? (m[1] || "").trim() : "";
}

function stripToText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function fetchSiteSignals(rawUrl: string): Promise<SiteSignals> {
  const url = normalizeUrl(rawUrl);
  if (!url) return emptySignals(rawUrl);

  let html = "";
  let finalUrl = url;
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: {
        // A real browser UA: many public sites return 403/empty to unknown bots,
        // which would make every report "based on your answers only". We only
        // read the public homepage and never send any of the user's details.
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "accept-language": "en-US,en;q=0.9",
      },
      signal: AbortSignal.timeout(9000),
    });
    finalUrl = res.url || url;
    if (!res.ok) return { ...emptySignals(url), finalUrl };
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    // Accept anything HTML/XML-ish, or unlabelled bodies (some servers omit it).
    if (ct && !/(text\/html|xml|text\/plain|^$)/.test(ct)) {
      return { ...emptySignals(url), finalUrl };
    }
    const raw = await res.text();
    html = raw.slice(0, 600_000);
    if (!html.trim()) return { ...emptySignals(url), finalUrl };
  } catch {
    return emptySignals(url);
  }

  const lower = html.toLowerCase();
  const title = firstMatch(/<title[^>]*>([\s\S]*?)<\/title>/i, html).slice(0, 160);
  const description = firstMatch(
    /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i,
    html
  ).slice(0, 300);
  const ogDesc = firstMatch(
    /<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i,
    html
  ).slice(0, 300);
  const h1 = stripToText(firstMatch(/<h1[^>]*>([\s\S]*?)<\/h1>/i, html)).slice(0, 160);
  const text = stripToText(html);
  const wordCount = text ? text.split(/\s+/).length : 0;

  const hasBooking =
    /calendly\.com|cal\.com|acuityscheduling|savvycal|book[\s-]?(a|your)?[\s-]?(call|demo|appointment|table)|schedule[\s-]?(a|your)?[\s-]?(call|demo)|/i.test(
      lower
    ) && /(calendly|cal\.com|acuity|savvycal|book|schedule|appointment)/i.test(lower);
  const hasContact = /href=["'][^"']*contact|contact us|get in touch|mailto:/i.test(lower);
  const hasPhone = /href=["']tel:|(\+?\d[\d\s().-]{7,}\d)/i.test(html);
  const hasForm = /<form[\s>]/i.test(lower) || /mailto:/i.test(lower);
  const hasAnalytics =
    /gtag\(|googletagmanager|google-analytics|gtm\.js|plausible\.io|cdn\.segment|fathom|mixpanel|posthog/i.test(
      lower
    );
  const hasChat = /intercom|drift\.com|crisp\.chat|tawk\.to|zendesk|hubspot.*messages|livechat/i.test(
    lower
  );
  const hasEcommerce =
    /shopify|add to cart|woocommerce|snipcart|bigcommerce|data-product|\/cart/i.test(lower);
  const hasBlog = /\/blog|<article|news|insights/i.test(lower);

  const social: string[] = [];
  if (/instagram\.com/i.test(lower)) social.push("Instagram");
  if (/facebook\.com/i.test(lower)) social.push("Facebook");
  if (/linkedin\.com/i.test(lower)) social.push("LinkedIn");
  if (/(twitter\.com|x\.com)/i.test(lower)) social.push("X/Twitter");
  if (/tiktok\.com/i.test(lower)) social.push("TikTok");
  if (/youtube\.com|youtu\.be/i.test(lower)) social.push("YouTube");

  // Build human-readable observations (real things found)
  const observed: string[] = [];
  if (title) observed.push(`Your page title reads "${title.slice(0, 80)}".`);
  if (description || ogDesc)
    observed.push(`Your site has a meta description set.`);
  else observed.push(`No meta description was found on your homepage.`);
  if (h1) observed.push(`Your main headline is "${h1.slice(0, 80)}".`);
  observed.push(
    hasBooking
      ? `We spotted a booking / scheduling link.`
      : `No online booking or scheduling link was visible.`
  );
  observed.push(
    hasAnalytics
      ? `Analytics tracking is installed.`
      : `No analytics tracking was detected on the homepage.`
  );
  if (hasChat) observed.push(`A live-chat / support widget is present.`);
  else observed.push(`No live-chat widget was found.`);
  if (social.length) observed.push(`Social links found: ${social.join(", ")}.`);
  else observed.push(`No social profile links were found on the homepage.`);
  if (hasEcommerce) observed.push(`The site looks like it sells online.`);
  if (wordCount)
    observed.push(`Your homepage has roughly ${wordCount.toLocaleString()} words of copy.`);

  const textSample = (description || ogDesc ? `${description || ogDesc}\n\n` : "") +
    text.slice(0, 1800);

  return {
    readable: true,
    url,
    finalUrl,
    title,
    description: description || ogDesc,
    h1,
    wordCount,
    hasHttps: finalUrl.startsWith("https://"),
    hasBooking,
    hasContact,
    hasPhone,
    hasForm,
    hasAnalytics,
    hasChat,
    hasEcommerce,
    hasBlog,
    social,
    observed,
    textSample,
  };
}
