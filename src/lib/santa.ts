import type { CartaInput } from "@/types/carta";

type PlantillaRespuesta = (datos: CartaInput) => string;

const PLANTILLAS: PlantillaRespuesta[] = [
  ({ nombre, ciudad }) =>
    `Querido/a ${nombre},\n\n¡Jo, jo, jo! Muchas gracias por enviarme tu carta desde ${ciudad}. Acabo de leerla junto a la chimenea mientras los elfos terminan de envolver los regalos con mucho cariño.\n\nRodolfo ya tiene su nariz roja más brillante que nunca para guiar nuestro trineo hasta ${ciudad} en la noche de Navidad. Guarda siempre esa ilusión en tu corazón y disfruta unas fiestas llenas de alegría.\n\nCon todo mi cariño,`,

  ({ nombre, ciudad }) =>
    `Hola, ${nombre},\n\n¡Qué alegría tan grande recibir tu carta desde ${ciudad}! Muchas gracias por tomarte el tiempo de escribirme. En el taller, los elfos celebraron tu mensaje con una taza de chocolate caliente.\n\nEl trineo ya está casi listo, pulido y cargado de buenos deseos. Espero que esta Navidad llegue a ${ciudad} llena de risas, abrazos y momentos inolvidables junto a las personas que más quieres.\n\nUn abrazo nevado,`,

  ({ nombre, ciudad }) =>
    `Mi estimado/a ${nombre},\n\nGracias de corazón por tu hermosa carta llegada desde ${ciudad}. Aquí en el Polo Norte la nieve cae despacito, pero tu mensaje nos trajo un calor muy especial.\n\nLe conté a Rodolfo sobre tu carta y movió la cabeza con entusiasmo; está deseando sobrevolar ${ciudad} muy pronto. Mientras tanto, los elfos y yo seguimos trabajando con mucha dedicación para que la magia de la Navidad nunca falte en tu hogar.\n\n¡Felices fiestas!`,

  ({ nombre, ciudad }) =>
    `Querido amigo/a ${nombre},\n\n¡Acaba de llegar tu correspondencia desde ${ciudad} en nuestro saco especial de correo! Muchas gracias por compartir tus deseos conmigo.\n\nEl trineo reluce bajo la aurora boreal y los elfos revisan cada detalle de la lista con una sonrisa. Muy pronto escucharemos el tintineo de los cascabeles camino a ${ciudad}. ¡No olvides dejar una sonrisa lista para recibir la Navidad!\n\nCon afecto festivo,`,

  ({ nombre, ciudad }) =>
    `¡Jo, jo, jo, ${nombre}!\n\nMuchas gracias por tu carta desde ${ciudad}. Apenas la abrí, los elfos del taller se acercaron para leerla y me pidieron enviarte un saludo lleno de estrellas y esperanza.\n\nRodolfo y todo el equipo de renos ya practican su vuelo para llegar puntual a ${ciudad}. Gracias por mantener vivo el espíritu de la Navidad; que estas fechas te regalen paz, salud y mucha magia.\n\nCon mucho afecto,`,
];

let ultimoIndice = -1;

/**
 * Genera la respuesta cálida y festiva de Santa sin usar IA todavía.
 *
 * Punto de extensión futuro:
 * Para integrar un modelo de IA (por ejemplo Gemini en Vertex AI o AI Studio),
 * basta con convertir esta función en `async`, reemplazar la selección de
 * plantilla por la llamada al modelo usando `{ nombre, ciudad, carta }`, y
 * hacer `await generarRespuesta(...)` en `src/app/api/carta/route.ts`.
 */
export function generarRespuesta({ nombre, ciudad, carta }: CartaInput): string {
  const semilla =
    (nombre.length + ciudad.length + carta.length + Math.floor(Math.random() * PLANTILLAS.length)) %
    PLANTILLAS.length;

  const indice =
    semilla === ultimoIndice ? (semilla + 1) % PLANTILLAS.length : semilla;
  ultimoIndice = indice;

  return PLANTILLAS[indice]({ nombre, ciudad, carta });
}
