import "server-only";
import { MongoClient, type Db } from "mongodb";

/**
 * Conexión a MongoDB reutilizable.
 * Variables de entorno (en .env / .env.local y en el panel del hosting):
 *   MONGODB_URI         cadena de conexión de Atlas (obligatoria)
 *   MONGODB_DB          base de datos (por defecto "kajota-dev")
 *   MONGODB_COLLECTION  colección de prospectos (por defecto "leads")
 *   MONGODB_PARTNERS_COLLECTION  colección de partners (por defecto "partners")
 */
export const DB_NAME = process.env.MONGODB_DB || "kajota-dev";
export const LEADS_COLLECTION = process.env.MONGODB_COLLECTION || "leads";
/** Colección de partners del programa de referidos. */
export const PARTNERS_COLLECTION = process.env.MONGODB_PARTNERS_COLLECTION || "partners";

// Se guarda en globalThis para no abrir una conexión nueva en cada recarga
// de desarrollo ni en cada solicitud (el plan gratuito limita conexiones).
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Falta la variable de entorno MONGODB_URI");

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri, {
      appName: "kajota-landing",
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 8000,
    });
    globalForMongo._mongoClientPromise = client.connect().catch((err) => {
      // Si falla, el siguiente intento vuelve a conectar.
      globalForMongo._mongoClientPromise = undefined;
      throw err;
    });
  }
  return globalForMongo._mongoClientPromise;
}

export async function getDb(): Promise<Db> {
  return (await getClient()).db(DB_NAME);
}
