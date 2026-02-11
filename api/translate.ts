type ApiRequest = {
  method?: string;
  body?: unknown;
  on?: (event: string, listener: (chunk: Buffer | string) => void) => void;
};

type ApiResponse = {
  statusCode?: number;
  setHeader: (name: string, value: string) => void;
  end: (body?: string) => void;
};

type TranslatePayload = {
  text?: string;
  target?: string;
};

const sendJson = (res: ApiResponse, status: number, body: Record<string, unknown>) => {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
};

const readBody = (req: ApiRequest): Promise<TranslatePayload> =>
  new Promise((resolve, reject) => {
    if (req.body && typeof req.body === "object") {
      resolve(req.body as TranslatePayload);
      return;
    }

    if (!req.on) {
      resolve({});
      return;
    }

    let raw = "";

    req.on("data", (chunk: Buffer | string) => {
      raw += chunk.toString();
    });

    req.on("end", () => {
      if (!raw) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(raw) as TranslatePayload);
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
  });

const normalizeTarget = (target: string) => target.trim().toLowerCase().split("-")[0];

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }

  try {
    const { text, target } = await readBody(req);

    if (!text || !target) {
      sendJson(res, 400, { error: "Missing parameters" });
      return;
    }

    const safeTarget = normalizeTarget(target);
    const upstream = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
        safeTarget
      )}&dt=t&q=${encodeURIComponent(text)}`
    );

    if (!upstream.ok) {
      sendJson(res, 503, {
        error: "External translation service failed",
        details: `upstream_status_${upstream.status}`
      });
      return;
    }

    const data = await upstream.json();
    const translated = Array.isArray(data?.[0])
      ? data[0].map((item: unknown) => (Array.isArray(item) ? item[0] : "")).join("")
      : text;

    sendJson(res, 200, { translated });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Translation failed";
    sendJson(res, 500, { error: "Translation failed", details: message });
  }
}
