
import translate from "google-translate-api-browser";

const translationCache = new Map<string, string>();
const inflightRequests = new Map<string, Promise<string>>();
let apiAvailable: boolean | null = null;

const normalizeTarget = (target: string) => {
  const normalized = target.trim().toLowerCase();
  if (!normalized) return "en";
  return normalized.split("-")[0];
};

export const translateText = async (text: string, target: string) => {
  if (!text || !text.trim()) return text;

  const normalizedTarget = normalizeTarget(target);
  if (normalizedTarget === "en" || normalizedTarget.startsWith("en-")) return text;

  const key = `${normalizedTarget}::${text}`;
  const cached = translationCache.get(key);
  if (cached) return cached;

  const inflight = inflightRequests.get(key);
  if (inflight) return inflight;

  const request = (async () => {
    if (apiAvailable !== false) {
      try {
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, target: normalizedTarget })
        });

        const contentType = res.headers.get("content-type") || "";
        if (res.ok && contentType.includes("application/json")) {
          const data = await res.json();
          if (data?.translated) {
            apiAvailable = true;
            return data.translated as string;
          }
        }

        apiAvailable = false;
      } catch (error) {
        apiAvailable = false;
        console.error("Translation API error:", error);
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
