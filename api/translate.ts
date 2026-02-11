const JSON_HEADERS = { "Content-Type": "application/json" };

const jsonResponse = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: JSON_HEADERS
  });

export default async function handler(request: Request) {
  if (request.method !== "POST") {
    return jsonResponse(405, { error: "Method not allowed" });
  }

  try {
    const { text, target } = (await request.json()) as {
      text?: string;
      target?: string;
    };

    if (!text || !target) {
      return jsonResponse(400, { error: "Missing parameters" });
    }

    const safeTarget = target.toLowerCase().split("-")[0];
    const upstream = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
        safeTarget
      )}&dt=t&q=${encodeURIComponent(text)}`
    );

    if (!upstream.ok) {
      return jsonResponse(503, { error: "External translation service failed" });
    }

    const data = await upstream.json();
    const translated = Array.isArray(data?.[0])
      ? data[0].map((item: any) => item?.[0] || "").join("")
      : text;

    return jsonResponse(200, { translated });
  } catch {
    return jsonResponse(500, { error: "Translation failed" });
  }
}
