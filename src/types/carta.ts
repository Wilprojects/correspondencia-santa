export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaReciente {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
}

export interface CartaRegistro extends CartaReciente {
  carta?: string;
}

export interface RespuestaApiCarta {
  respuesta: string;
  carta: CartaRegistro;
}

export interface RespuestaApiCartasRecientes {
  cartas: CartaReciente[];
}
