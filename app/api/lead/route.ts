import { getDb, LEADS_COLLECTION, PARTNERS_COLLECTION } from "@/lib/mongodb";
import { LEAD_STATUSES, scoreLead } from "@/lib/lead";
import { isValidRefCode } from "@/lib/partner";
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
    // Solo se guarda el ref si corresponde a un partner registrado.
    const ref =
      isValidRefCode(body.ref) &&
      (await db.collection(PARTNERS_COLLECTION).findOne({ code: body.ref }, { projection: { _id: 1 } }))
        ? body.ref
        : null;
    await db.collection(LEADS_COLLECTION).insertOne({
      ...lead,
      ref,
      score: scoreLead(lead),
      status: LEAD_STATUSES[0],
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
