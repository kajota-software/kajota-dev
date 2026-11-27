import { MongoServerError, type Collection, type Db } from "mongodb";
import { COMMISSION_START, partnerUi as UI } from "@/content/partners";
import { getDb, PARTNERS_COLLECTION } from "@/lib/mongodb";
import { parsePartner, slugFromName } from "@/lib/partner";
import { allowRequest, clientIp } from "@/lib/rateLimit";

/** Nombre del campo trampa: invisible para personas, los bots lo llenan. */
const HONEYPOT = "website";
const MAX_BODY_BYTES = 10_000;

// Índices únicos: evitan teléfonos o códigos repetidos aunque lleguen dos
// envíos al mismo tiempo. Se crean una sola vez por proceso.
const globalForIndexes = globalThis as unknown as { _partnerIndexes?: Promise<unknown> };

function ensureIndexes(db: Db): Promise<unknown> {
  if (!globalForIndexes._partnerIndexes) {
    const col = db.collection(PARTNERS_COLLECTION);
    globalForIndexes._partnerIndexes = Promise.all([
      col.createIndex({ phone: 1 }, { unique: true, name: "phone_unique" }),
      col.createIndex({ code: 1 }, { unique: true, name: "code_unique" }),
    ]).catch((err) => {
      globalForIndexes._partnerIndexes = undefined;
      throw err;
    });
  }
  return globalForIndexes._partnerIndexes;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** "carlos-mora", o "carlos-mora-2", "carlos-mora-3"… si ya existe. */
async function nextFreeCode(col: Collection, base: string): Promise<string> {
  const taken = new Set(
    (
      await col
        .find({ code: { $regex: `^${escapeRegex(base)}(-\\d+)?$` } }, { projection: { code: 1 } })
        .toArray()
    ).map((doc) => doc.code as string),
  );
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base}-${n}`)) n++;
  return `${base}-${n}`;
}

const duplicatePhone = () =>
  Response.json({ ok: false, error: "duplicate", message: UI.duplicate }, { status: 409 });

export async function POST(request: Request) {
  // Solo se aceptan envíos desde el mismo sitio.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return Response.json({ ok: false }, { status: 403 });
  }

  if (!allowRequest(`partners:${clientIp(request)}`)) {
    return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });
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
    return Response.json({ ok: true, code: slugFromName(String(body.name ?? "")) });
  }

  const partner = parsePartner(body);
  if (!partner) {
    return Response.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  try {
    const db = await getDb();
    await ensureIndexes(db);
    const col = db.collection(PARTNERS_COLLECTION);

    if (await col.findOne({ phone: partner.phone }, { projection: { _id: 1 } })) {
      return duplicatePhone();
    }

    const base = slugFromName(partner.name);
    // Reintenta si otro envío tomó el mismo código entre la búsqueda y el guardado.
    for (let attempt = 0; attempt < 5; attempt++) {
      const code = await nextFreeCode(col, base);
      try {
        await col.insertOne({
          ...partner,
          code,
          status: "pendiente",
          // Todos empiezan como "partner" (15%); el VIP (40%) se asigna a mano.
          tier: "partner",
          commission: COMMISSION_START,
          userAgent: request.headers.get("user-agent")?.slice(0, 300) ?? "",
          createdAt: new Date(),
        });
        return Response.json({ ok: true, code }, { status: 201 });
      } catch (err) {
        if (err instanceof MongoServerError && err.code === 11000) {
          if (err.keyPattern?.phone) return duplicatePhone();
          continue; // código repetido: probar el siguiente
        }
        throw err;
      }
    }
    throw new Error("No se encontró un código libre");
  } catch (err) {
    console.error("[api/partners] No se pudo guardar el partner:", err);
    return Response.json({ ok: false }, { status: 500 });
  }
}
