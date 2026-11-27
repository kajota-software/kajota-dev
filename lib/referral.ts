/**
 * Atribución de referidos (?ref=codigo-del-partner).
 * Se guarda en localStorage; gana el primer ref y vence a los 90 días.
 * Solo para el navegador.
 */
import { isValidRefCode } from "@/lib/partner";

export const REF_STORAGE_KEY = "kj_ref";
export const REF_TTL_MS = 90 * 24 * 60 * 60 * 1000;

type StoredRef = { ref: string; ts: number };

function readStored(): StoredRef | null {
  try {
    const raw = window.localStorage.getItem(REF_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredRef>;
    if (!isValidRefCode(parsed.ref) || typeof parsed.ts !== "number") return null;
    if (Date.now() - parsed.ts > REF_TTL_MS) return null;
    return { ref: parsed.ref, ts: parsed.ts };
  } catch {
    return null;
  }
}

/** Guarda el ref de la URL, salvo que ya haya uno vigente (gana el primero). */
export function captureRefFromUrl(): void {
  try {
    const value = new URLSearchParams(window.location.search).get("ref");
    const ref = value?.trim().toLowerCase();
    if (!isValidRefCode(ref)) return;
    if (readStored()) return;
    const data: StoredRef = { ref, ts: Date.now() };
    window.localStorage.setItem(REF_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Sin localStorage (modo privado, bloqueos): la atribución no es crítica.
  }
}

/** Código del partner vigente, o null si no hay o ya venció. */
export function getStoredRef(): string | null {
  return readStored()?.ref ?? null;
}
