// api/roast.js — Vercel Edge Function
export const config = { runtime: "edge" };

export default async function handler(req) {
  // CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Only POST allowed" }), {
      status: 405,
      headers: { "Access-Control-Allow-Origin": "*" },
    });
  }

  try {
    const body = await req.json();
    const { text, image, level } = body;

    // TODO: Replace this with real AI generation (OpenAI) later.
    const roast = `🔥 Roast (level: ${level || "medium"}):\n` +
                  `${text ? `Text: ${text}\n` : ""}` +
                  `${image ? "Image: (received)\n" : "Image: (none)\n"}` +
                  `— Generated mock roast for testing.`;

    return new Response(JSON.stringify({ success: true, roast }), {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
    });
  } catch (err) {
    console.error("API error:", err);
    return new Response(JSON.stringify({ success: false, error: "Server error" }), {
      status: 500,
      headers: { "Access-Control-Allow-Origin": "*" },
    });
  }
}
