import translate from "google-translate-api-browser";

const translationCache = new Map<string, string>();
const inflightRequests = new Map<string, Promise<string>>();
let apiAvailable: boolean | null = null;
const API_UNAVAILABLE_STATUSES = new Set([404, 405, 501]);

const normalizeTarget = (target: string) => {
  const normalized = target.trim().toLowerCase();
  if (!normalized) return "en";
  return normalized.split("-")[0];
};

const translateViaApi = async (text: string, normalizedTarget: string) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, target: normalizedTarget }),
      signal: controller.signal
    });

    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    const isJson = contentType.includes("application/json");
    const rawBody = await res.text();
    const parsedBody = isJson ? JSON.parse(rawBody || "{}") : null;

    if (res.ok && parsedBody?.translated) {
      apiAvailable = true;
      return parsedBody.translated as string;
    }

    if (res.ok && isJson && !parsedBody?.translated) {
      console.error("Translation API responded without a translated value.");
    }

    if (API_UNAVAILABLE_STATUSES.has(res.status)) {
      apiAvailable = false;
    }

    if (isJson) {
      console.error("Translation API returned an error payload:", parsedBody);
    } else {
      const snippet = rawBody.slice(0, 180);
      console.error("Translation API returned non-JSON response:", snippet);
    }
  } catch (error) {
    if (error instanceof SyntaxError) {
      console.error("Translation API returned invalid JSON.");
      return null;
    }

    if (error instanceof Error && error.name === "AbortError") {
      console.error("Translation API timed out.");
      return null;
    }

    console.error("Translation API error:", error);
  } finally {
    clearTimeout(timeout);
  }

  return null;
};

export const translateText = async (text: string, target: string) => {
  if (!text || !text.trim()) return text;

  const normalizedTarget = normalizeTarget(target);
  if (normalizedTarget === "en") return text;

  const key = `${normalizedTarget}::${text}`;
  const cached = translationCache.get(key);
  if (cached) return cached;

  const inflight = inflightRequests.get(key);
  if (inflight) return inflight;

  const request = (async () => {
    if (apiAvailable !== false) {
      const translatedByApi = await translateViaApi(text, normalizedTarget);
      if (translatedByApi) {
        apiAvailable = true;
        return translatedByApi;
      }
    }

    try {
      const result = await translate(text, { to: normalizedTarget });
      return result.text || text;
    } catch (error) {
      console.error("Translation fallback error:", error);
      return text;
    }
  })();

  inflightRequests.set(key, request);

  const translated = await request;
  inflightRequests.delete(key);
  translationCache.set(key, translated);
  return translated;
};
