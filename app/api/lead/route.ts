import { getDb, LEADS_COLLECTION } from "@/lib/mongodb";
import { scoreLead } from "@/lib/lead";
import { parseLead } from "@/lib/validation";

/** Nombre del campo trampa: invisible para personas, los bots lo llenan. */
const HONEYPOT = "website";
const MAX_BODY_BYTES = 10_000;

export async function POST(request: Request) {
  // Solo se aceptan envíos desde el mismo sitio.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return Response.json({ ok: false }, { status: 403 });
  }

  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) {
    return Response.json({ ok: false }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Bot: responde "ok" para no darle pistas, pero no guarda nada.
  if (typeof body[HONEYPOT] === "string" && body[HONEYPOT] !== "") {
    return Response.json({ ok: true });
  }

  const lead = parseLead(body);
  if (!lead) {
    return Response.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  try {
    const db = await getDb();
    await db.collection(LEADS_COLLECTION).insertOne({
      ...lead,
      score: scoreLead(lead),
      status: "nuevo",
      source: typeof body.source === "string" ? body.source.slice(0, 300) : "",
      userAgent: request.headers.get("user-agent")?.slice(0, 300) ?? "",
      createdAt: new Date(),
    });
    return Response.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[api/lead] No se pudo guardar el prospecto:", err);
    return Response.json({ ok: false }, { status: 500 });
  }
}
