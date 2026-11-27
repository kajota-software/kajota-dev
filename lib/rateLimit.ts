import "server-only";

/**
 * Límite básico de envíos por IP, en memoria.
 * Ojo: en hosting serverless cada instancia tiene su propia memoria, así que
 * es un freno contra ráfagas, no una garantía. El honeypot hace el resto.
 */
const hits = new Map<string, number[]>();

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "desconocida";
}

/** true si la IP todavía puede enviar; registra el intento. */
export function allowRequest(key: string, limit = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  // Limpieza ocasional para que el mapa no crezca sin control.
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= windowMs)) hits.delete(k);
    }
  }
  return true;
}
