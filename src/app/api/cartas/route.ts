import type { Timestamp } from "@google-cloud/firestore";
import { NextResponse } from "next/server";
import { getFirestore } from "@/lib/firestore";
import type { CartaReciente } from "@/types/carta";

export const dynamic = "force-dynamic";

function serializarCreatedAt(valor: unknown): string {
  if (
    valor &&
    typeof valor === "object" &&
    "toDate" in valor &&
    typeof (valor as Timestamp).toDate === "function"
  ) {
    return (valor as Timestamp).toDate().toISOString();
  }
  if (valor instanceof Date) {
    return valor.toISOString();
  }
  if (typeof valor === "string") {
    return valor;
  }
  return new Date().toISOString();
}

export async function GET() {
  try {
    const db = getFirestore();
    const snapshot = await db
      .collection("cartas")
      .orderBy("createdAt", "desc")
      .limit(20)
      .get();

    const cartas: CartaReciente[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        nombre: typeof data.nombre === "string" ? data.nombre : "",
        ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
        respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
        createdAt: serializarCreatedAt(data.createdAt),
      };
    });

    return NextResponse.json({ cartas }, { status: 200 });
  } catch (error) {
    console.error("Error al obtener las cartas recientes de Firestore:", error);
    return NextResponse.json(
      { error: "No se pudieron cargar las cartas recientes." },
      { status: 500 }
    );
  }
}
