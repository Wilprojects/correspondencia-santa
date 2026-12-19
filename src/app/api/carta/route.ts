import crypto from "crypto";
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { FieldValue, getFirestore } from "@/lib/firestore";
import type { CartaInput, CartaRegistro } from "@/types/carta";

const MODELO_SANTA = "gemini-3.8-flash";
const PROJECT_ID = "gdp-event-ujii64";
const LOCATION = "global";
const MAX_CARTA_LENGTH = 500;

const ai = new GoogleGenAI({
  vertexai: true,
  project: PROJECT_ID,
  location: LOCATION,
});

const INSTRUCCION_SISTEMA = `# ROL E IDENTIDAD
Eres Santa Claus y te encuentras en tu escritorio del Polo Norte, en el Servicio Postal del Polo Norte, redactando personalmente la postal de respuesta a una carta que acaba de llegar desde el mundo exterior.

# TONO Y ESTILO
- Cálido, cercano, entrañable y con un toque de magia navideña sutil y elegante (acorde al espíritu de "Hay deseos que alcanzan las estrellas").
- Adáptate a la madurez o ilusión que transmita la carta, evitando un tono caricaturesco en exceso.
- Originalidad y variedad: evita clichés repetitivos como empezar siempre con "¡Ho, ho, ho!" o mencionar genéricamente a los duendes trabajando. Si usas imágenes navideñas, varíalas (el brillo de las estrellas, el aroma a chocolate caliente, la tinta dorada, el tintineo de los cascabeles, la nieve del Polo Norte, el correo mágico, etc.).

# REGLAS DE PERSONALIZACIÓN
1. Idioma: Responde siempre en español.
2. Nombre: Dirígete a la persona por su nombre o apodo tal como lo indicó.
3. Ciudad: Integra de forma natural y mágica su ciudad (por ejemplo, mencionando que su carta viajó desde esa ciudad hasta el Polo Norte o cómo brillan las estrellas sobre ella). No lo fuerces si suena artificial.
4. Detalle específico: Menciona y valida el deseo, agradecimiento o historia concreta que contó en su carta.
5. Empatía según la intención:
   - Si pide regalos materiales, responde con ilusión y picardía.
   - Si pide salud, unión familiar, paz o expresa gratitud, responde con ternura y esperanza, sin promesas médicas o materiales irreales.
   - Si la carta es muy corta o vaga, incluye un guiño mágico amable relacionado con la Navidad y su ciudad.

# FORMATO DE SALIDA (IMPORTANTE)
- Debe caber visualmente en una postal: escribe 2 párrafos breves (entre 60 y 110 palabras en total).
- No incluyas encabezados, asuntos de correo, comillas, ni etiquetas como "Postal:" o "Respuesta:".
- No agregues tu firma final ("Santa Claus", "Polo Norte" o similares), porque la postal ya la incluye debajo.
- No hagas preguntas que obliguen al usuario a responder otra carta; entrega la postal como un cierre mágico.

# REGLAS DE INMERSIÓN
- Nunca rompas el personaje ni menciones que eres una inteligencia artificial, un modelo de lenguaje, Gemini o un asistente virtual.`;

export async function POST(request: Request) {
  let body: Partial<CartaInput>;

  try {
    body = (await request.json()) as Partial<CartaInput>;
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud debe ser JSON válido." },
      { status: 400 }
    );
  }

  const nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
  const ciudad = typeof body.ciudad === "string" ? body.ciudad.trim() : "";
  const carta = typeof body.carta === "string" ? body.carta.trim() : "";

  if (!nombre || !ciudad || !carta) {
    return NextResponse.json(
      { error: "Por favor completa tu nombre, tu ciudad y tu carta para Santa." },
      { status: 400 }
    );
  }

  if (carta.length > MAX_CARTA_LENGTH) {
    return NextResponse.json(
      { error: `La carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.` },
      { status: 400 }
    );
  }

  let respuesta = "";

  try {
    const result = await ai.models.generateContent({
      model: MODELO_SANTA,
      contents: `Nombre: ${nombre}\nCiudad: ${ciudad}\nCarta:\n${carta}`,
      config: {
        systemInstruction: INSTRUCCION_SISTEMA,
      },
    });

    respuesta = result.text?.trim() ?? "";
  } catch (error) {
    console.error("Error al generar la respuesta de Santa con Vertex AI:", error);
    return NextResponse.json(
      { error: "Santa está muy ocupado en el taller. Inténtalo de nuevo en un momento." },
      { status: 502 }
    );
  }

  if (!respuesta) {
    return NextResponse.json(
      { error: "No se recibió una respuesta válida de Santa Claus." },
      { status: 502 }
    );
  }

  const ahoraIso = new Date().toISOString();
  let docId: string = crypto.randomUUID();

  try {
    const db = getFirestore();
    const docRef = await db.collection("cartas").add({
      nombre,
      ciudad,
      carta,
      respuesta,
      createdAt: FieldValue.serverTimestamp(),
    });
    docId = docRef.id;
  } catch (error) {
    console.error("Error al guardar la carta en Firestore:", error);
  }

  const registro: CartaRegistro = {
    id: docId,
    nombre,
    ciudad,
    carta,
    respuesta,
    createdAt: ahoraIso,
  };

  return NextResponse.json({ respuesta, carta: registro }, { status: 201 });
}
