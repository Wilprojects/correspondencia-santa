import { FieldValue, Firestore } from "@google-cloud/firestore";

const PROJECT_ID = "gdp-event-ujii64";

const globalForFirestore = globalThis as typeof globalThis & {
  __correspondenciaSantaFirestore?: Firestore;
};

/**
 * Devuelve una instancia única de Firestore configurada con ADC (sin API keys ni JSON de credenciales).
 * Solo debe importarse desde código de servidor (Route Handlers / Server Components).
 */
export function getFirestore(): Firestore {
  if (!globalForFirestore.__correspondenciaSantaFirestore) {
    globalForFirestore.__correspondenciaSantaFirestore = new Firestore({
      projectId: PROJECT_ID,
    });
  }
  return globalForFirestore.__correspondenciaSantaFirestore;
}

export { FieldValue };
