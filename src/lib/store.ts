import type { CartaRegistro } from "@/types/carta";

const MAX_CARTAS_EN_MEMORIA = 50;

const globalForSanta = globalThis as typeof globalThis & {
  __correspondenciaSantaCartas?: CartaRegistro[];
};

function obtenerLista(): CartaRegistro[] {
  if (!globalForSanta.__correspondenciaSantaCartas) {
    globalForSanta.__correspondenciaSantaCartas = [];
  }
  return globalForSanta.__correspondenciaSantaCartas;
}

export function guardarCarta(registro: CartaRegistro): CartaRegistro {
  const cartas = obtenerLista();
  cartas.unshift(registro);
  if (cartas.length > MAX_CARTAS_EN_MEMORIA) {
    cartas.length = MAX_CARTAS_EN_MEMORIA;
  }
  return registro;
}

export function obtenerCartasRecientes(): CartaRegistro[] {
  return [...obtenerLista()];
}
