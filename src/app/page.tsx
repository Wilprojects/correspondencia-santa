"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { AtmosferaPolar } from "@/components/AtmosferaPolar";
import { CartasRecientes } from "@/components/CartasRecientes";
import { NieveFondo } from "@/components/NieveFondo";
import { PostalSanta } from "@/components/PostalSanta";
import type { CartaReciente, CartaRegistro } from "@/types/carta";

const MAX_CARTA_LENGTH = 500;

const SUGERENCIAS_RAPIDAS = [
  "Este año quiero desear salud y mucha alegría para mi familia.",
  "Me gustaría recibir un libro de aventuras para leer en vacaciones.",
  "Quiero agradecer por todo lo bueno de este año y pedir paz para todos.",
  "Deseo una tarde de chocolate caliente y juegos con mis amigos.",
];

type PestanaBuzon = "postal" | "recientes";

interface ErroresCampo {
  nombre?: string;
  ciudad?: string;
  carta?: string;
}

function formatearFecha(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function HomePage() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");
  const [pestana, setPestana] = useState<PestanaBuzon>("postal");
  const [enviando, setEnviando] = useState(false);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);
  const [errorRecientes, setErrorRecientes] = useState<string | null>(null);
  const [errorEnvio, setErrorEnvio] = useState<string | null>(null);
  const [erroresCampo, setErroresCampo] = useState<ErroresCampo>({});
  const [postalActual, setPostalActual] = useState<CartaRegistro | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaReciente[]>([]);
  const [anuncioEstado, setAnuncioEstado] = useState("");

  const buzonRef = useRef<HTMLElement>(null);
  const tabPostalRef = useRef<HTMLButtonElement>(null);
  const tabRecientesRef = useRef<HTMLButtonElement>(null);

  const cargarRecientes = useCallback(async () => {
    setCargandoRecientes(true);
    setErrorRecientes(null);
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) {
        setErrorRecientes(
          "No se pudieron cargar las cartas recientes. Inténtalo de nuevo."
        );
        return;
      }
      const data = (await res.json()) as { cartas?: CartaReciente[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      } else {
        setErrorRecientes("Respuesta inesperada del buzón del Polo Norte.");
      }
    } catch {
      setErrorRecientes(
        "Ocurrió un problema de conexión al consultar el buzón."
      );
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    void cargarRecientes();
  }, [cargarRecientes]);

  const desplazarABuzonEnMovil = useCallback(() => {
    if (typeof window === "undefined" || window.innerWidth >= 1024) return;
    const prefiereMenosMovimiento = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    buzonRef.current?.scrollIntoView({
      behavior: prefiereMenosMovimiento ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  const aplicarSugerencia = (texto: string) => {
    setErrorEnvio(null);
    setErroresCampo((prev) => ({ ...prev, carta: undefined }));
    setCarta(texto.slice(0, MAX_CARTA_LENGTH));
  };

  const manejarKeyDownTab = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const siguiente: PestanaBuzon =
        pestana === "postal" ? "recientes" : "postal";
      setPestana(siguiente);
      if (siguiente === "postal") {
        tabPostalRef.current?.focus();
      } else {
        tabRecientesRef.current?.focus();
      }
    } else if (e.key === "Home") {
      e.preventDefault();
      setPestana("postal");
      tabPostalRef.current?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setPestana("recientes");
      tabRecientesRef.current?.focus();
    }
  };

  const manejarEnvio = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (enviando) return;

    setErrorEnvio(null);
    setAnuncioEstado("");

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    const nuevosErrores: ErroresCampo = {};
    if (!nombreLimpio) {
      nuevosErrores.nombre = "Por favor escribe tu nombre.";
    }
    if (!ciudadLimpia) {
      nuevosErrores.ciudad = "Por favor escribe tu ciudad.";
    }
    if (!cartaLimpia) {
      nuevosErrores.carta = "Por favor escribe tu carta para Santa.";
    } else if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      nuevosErrores.carta = `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`;
    }

    if (Object.keys(nuevosErrores).length > 0) {
      setErroresCampo(nuevosErrores);
      setAnuncioEstado("Revisa los campos obligatorios antes de enviar.");
      return;
    }

    setErroresCampo({});
    setEnviando(true);
    setPestana("postal");
    setAnuncioEstado("Los elfos están entregando tu carta...");

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
        }),
      });

      const data = (await res.json()) as {
        respuesta?: string;
        carta?: CartaRegistro;
        error?: string;
      };

      if (!res.ok || !data.respuesta) {
        const mensaje =
          data.error ?? "No se pudo enviar tu carta. Inténtalo de nuevo.";
        setErrorEnvio(mensaje);
        setAnuncioEstado(mensaje);
        return;
      }

      const postalRecibida: CartaRegistro = data.carta ?? {
        id: crypto.randomUUID(),
        nombre: nombreLimpio,
        ciudad: ciudadLimpia,
        carta: cartaLimpia,
        respuesta: data.respuesta,
        createdAt: new Date().toISOString(),
      };

      setPostalActual({
        ...postalRecibida,
        respuesta: data.respuesta,
      });
      setCarta("");
      setAnuncioEstado(
        `¡Tu postal de Santa Claus para ${postalRecibida.nombre} ya llegó!`
      );
      await cargarRecientes();
      desplazarABuzonEnMovil();
    } catch {
      const mensaje =
        "Ocurrió un problema de conexión con el Polo Norte. Inténtalo otra vez.";
      setErrorEnvio(mensaje);
      setAnuncioEstado(mensaje);
    } finally {
      setEnviando(false);
    }
  };

  const handleVerPostal = (item: CartaReciente) => {
    setPostalActual(item);
    setPestana("postal");
    desplazarABuzonEnMovil();
  };

  const caracteresUsados = carta.length;
  const cercaDelLimite = caracteresUsados >= MAX_CARTA_LENGTH - 50;

  return (
    <div className="relative min-h-screen overflow-x-clip px-4 pt-7 pb-10 sm:px-6 sm:pt-9 lg:px-8 lg:pt-10 lg:pb-12">
      <AtmosferaPolar />
      <NieveFondo />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        {/* Región viva accesible para anunciar resultados de envío */}
        <div role="status" aria-live="polite" className="sr-only">
          {anuncioEstado}
        </div>

        {/* Hero principal */}
        <header className="mb-7 text-center sm:mb-9 lg:mb-10">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#d2b47e]/40 bg-[#253752]/80 px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#d2b47e] uppercase sm:text-xs">
            <span aria-hidden="true">✦</span>
            Servicio Postal del Polo Norte
            <span aria-hidden="true">✦</span>
          </p>

          <h1
            className="font-editorial font-semibold tracking-tight text-[#fff4e1]"
            style={{
              fontSize: "clamp(2rem, 4.6vw, 3.5rem)",
              lineHeight: 1.12,
            }}
          >
            La Correspondencia de Santa
          </h1>

          <p className="font-editorial mt-2 text-base text-[#d2b47e] italic sm:text-lg">
            Hay deseos que alcanzan las estrellas.
          </p>

          <p className="mx-auto mt-2.5 max-w-2xl text-[15px] leading-relaxed text-[#c7d3e3] sm:text-base">
            Escribe tu carta, envíala al Polo Norte y recibe una postal especial
            de Santa Claus.
          </p>
        </header>

        {/* Disposición principal: 42% formulario / 58% buzón en escritorio */}
        <main className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] lg:items-start lg:gap-8">
          {/* Panel izquierdo: Formulario */}
          <section
            aria-labelledby="titulo-formulario"
            className="panel-polar rounded-2xl p-5 sm:rounded-[20px] sm:p-7"
          >
            <div className="mb-6 flex items-center gap-3.5 border-b border-[#a9ceda]/18 pb-4">
              <div
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d2b47e]/45 bg-[#101d33] text-[#d2b47e]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              </div>
              <div>
                <h2
                  id="titulo-formulario"
                  className="font-editorial text-[22px] leading-snug font-semibold text-[#fff4e1] sm:text-2xl"
                >
                  Escribe tu carta
                </h2>
                <p className="text-[13px] text-[#c7d3e3]">
                  Llega directo al buzón del Polo Norte
                </p>
              </div>
            </div>

            <form onSubmit={manejarEnvio} className="space-y-5" noValidate>
              {/* Campo: Tu nombre */}
              <div>
                <label
                  htmlFor="nombre"
                  className="mb-1.5 block text-[15px] font-medium text-[#fff4e1]"
                >
                  Tu nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  autoComplete="given-name"
                  required
                  placeholder="Ej. Sofía"
                  value={nombre}
                  aria-invalid={Boolean(erroresCampo.nombre)}
                  aria-describedby={
                    erroresCampo.nombre ? "error-nombre" : undefined
                  }
                  onChange={(e) => {
                    setNombre(e.target.value);
                    if (erroresCampo.nombre) {
                      setErroresCampo((prev) => ({
                        ...prev,
                        nombre: undefined,
                      }));
                    }
                  }}
                  disabled={enviando}
                  className={`focus-polar min-h-[46px] w-full rounded-xl border bg-[#31455f] px-4 py-3 text-base text-[#fff4e1] placeholder-[#b4c3d6] transition disabled:cursor-not-allowed disabled:opacity-60 ${
                    erroresCampo.nombre
                      ? "border-[#e58d99]"
                      : "border-[#a9ceda]/25 hover:border-[#a9ceda]/45 focus:border-[#a9ceda]"
                  }`}
                />
                {erroresCampo.nombre && (
                  <p
                    id="error-nombre"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-[#ffd9de]"
                  >
                    <span aria-hidden="true">⚠</span>
                    <span>{erroresCampo.nombre}</span>
                  </p>
                )}
              </div>

              {/* Campo: Tu ciudad */}
              <div>
                <label
                  htmlFor="ciudad"
                  className="mb-1.5 block text-[15px] font-medium text-[#fff4e1]"
                >
                  Tu ciudad
                </label>
                <input
                  id="ciudad"
                  name="ciudad"
                  type="text"
                  autoComplete="address-level2"
                  required
                  placeholder="Ej. Ciudad de México"
                  value={ciudad}
                  aria-invalid={Boolean(erroresCampo.ciudad)}
                  aria-describedby={
                    erroresCampo.ciudad ? "error-ciudad" : undefined
                  }
                  onChange={(e) => {
                    setCiudad(e.target.value);
                    if (erroresCampo.ciudad) {
                      setErroresCampo((prev) => ({
                        ...prev,
                        ciudad: undefined,
                      }));
                    }
                  }}
                  disabled={enviando}
                  className={`focus-polar min-h-[46px] w-full rounded-xl border bg-[#31455f] px-4 py-3 text-base text-[#fff4e1] placeholder-[#b4c3d6] transition disabled:cursor-not-allowed disabled:opacity-60 ${
                    erroresCampo.ciudad
                      ? "border-[#e58d99]"
                      : "border-[#a9ceda]/25 hover:border-[#a9ceda]/45 focus:border-[#a9ceda]"
                  }`}
                />
                {erroresCampo.ciudad && (
                  <p
                    id="error-ciudad"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-[#ffd9de]"
                  >
                    <span aria-hidden="true">⚠</span>
                    <span>{erroresCampo.ciudad}</span>
                  </p>
                )}
              </div>

              {/* Campo: Tu carta para Santa */}
              <div>
                <div className="mb-1.5 flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="carta"
                    className="block text-[15px] font-medium text-[#fff4e1]"
                  >
                    Tu carta para Santa
                  </label>
                  <span
                    id="contador-carta"
                    aria-live="off"
                    className={`text-[13px] font-medium tabular-nums ${
                      cercaDelLimite ? "text-[#ffd9de]" : "text-[#c7d3e3]"
                    }`}
                  >
                    {caracteresUsados} / {MAX_CARTA_LENGTH}
                  </span>
                </div>
                <textarea
                  id="carta"
                  name="carta"
                  rows={5}
                  maxLength={MAX_CARTA_LENGTH}
                  required
                  placeholder="Querido Santa, este año..."
                  value={carta}
                  aria-invalid={Boolean(erroresCampo.carta)}
                  aria-describedby={
                    erroresCampo.carta
                      ? "error-carta contador-carta"
                      : "contador-carta"
                  }
                  onChange={(e) => {
                    setCarta(e.target.value);
                    if (erroresCampo.carta) {
                      setErroresCampo((prev) => ({
                        ...prev,
                        carta: undefined,
                      }));
                    }
                  }}
                  disabled={enviando}
                  className={`focus-polar w-full resize-y rounded-xl border bg-[#31455f] px-4 py-3 text-base leading-relaxed text-[#fff4e1] placeholder-[#b4c3d6] transition disabled:cursor-not-allowed disabled:opacity-60 ${
                    erroresCampo.carta
                      ? "border-[#e58d99]"
                      : "border-[#a9ceda]/25 hover:border-[#a9ceda]/45 focus:border-[#a9ceda]"
                  }`}
                />
                {erroresCampo.carta && (
                  <p
                    id="error-carta"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-[#ffd9de]"
                  >
                    <span aria-hidden="true">⚠</span>
                    <span>{erroresCampo.carta}</span>
                  </p>
                )}
              </div>

              {/* Chips de sugerencias rápidas */}
              <div>
                <p className="mb-2.5 text-xs font-semibold tracking-[0.1em] text-[#c7d3e3] uppercase">
                  Sugerencias rápidas
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                    <button
                      key={sugerencia}
                      type="button"
                      disabled={enviando}
                      onClick={() => aplicarSugerencia(sugerencia)}
                      className="focus-polar min-h-[38px] rounded-full border border-[#a9ceda]/28 bg-[#1b2c46] px-3.5 py-1.5 text-left text-[13px] leading-snug font-medium text-[#e6edf5] transition hover:border-[#d2b47e]/70 hover:bg-[#223654] hover:text-[#fff4e1] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {sugerencia}
                    </button>
                  ))}
                </div>
              </div>

              {errorEnvio && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-[#e58d99]/75 bg-[#421a26] px-4 py-3 text-sm font-medium text-[#ffd9de]"
                >
                  <span aria-hidden="true" className="mt-0.5 shrink-0">
                    ⚠
                  </span>
                  <span>{errorEnvio}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={enviando}
                aria-busy={enviando}
                className="focus-polar flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#d2b47e] px-5 py-3 text-[15px] font-bold text-[#101d33] shadow-[0_10px_24px_-10px_rgba(210,180,126,0.45)] transition hover:bg-[#dfc594] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-75"
              >
                {enviando ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin rounded-full border-2 border-[#101d33]/30 border-t-[#101d33]"
                    />
                    Los elfos están entregando tu carta...
                  </>
                ) : (
                  <>
                    <span aria-hidden="true">✦</span>
                    Enviar carta al Polo Norte
                  </>
                )}
              </button>
            </form>
          </section>

          {/* Panel derecho: Buzón postal */}
          <section
            ref={buzonRef}
            aria-label="Buzón de correspondencia"
            className="panel-polar rounded-2xl p-4 sm:rounded-[20px] sm:p-6"
          >
            {/* Pestañas accesibles del buzón */}
            <div
              role="tablist"
              aria-label="Opciones del buzón"
              className="mb-5 grid grid-cols-2 gap-1.5 rounded-xl border border-[#a9ceda]/18 bg-[#16243b] p-1.5"
            >
              <button
                ref={tabPostalRef}
                type="button"
                role="tab"
                id="tab-postal"
                aria-selected={pestana === "postal"}
                aria-controls="panel-postal"
                tabIndex={pestana === "postal" ? 0 : -1}
                onClick={() => setPestana("postal")}
                onKeyDown={manejarKeyDownTab}
                className={`focus-polar min-h-[44px] rounded-lg px-3 py-2 text-sm font-semibold transition sm:px-4 ${
                  pestana === "postal"
                    ? "bg-[#fff4e1] text-[#101d33] shadow-sm"
                    : "text-[#c7d3e3] hover:bg-[#253752] hover:text-[#fff4e1]"
                }`}
              >
                Postal de Santa
              </button>

              <button
                ref={tabRecientesRef}
                type="button"
                role="tab"
                id="tab-recientes"
                aria-selected={pestana === "recientes"}
                aria-controls="panel-recientes"
                tabIndex={pestana === "recientes" ? 0 : -1}
                onClick={() => setPestana("recientes")}
                onKeyDown={manejarKeyDownTab}
                className={`focus-polar flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition sm:px-4 ${
                  pestana === "recientes"
                    ? "bg-[#fff4e1] text-[#101d33] shadow-sm"
                    : "text-[#c7d3e3] hover:bg-[#253752] hover:text-[#fff4e1]"
                }`}
              >
                <span>Cartas recientes</span>
                <span
                  aria-label={`${cartasRecientes.length} cartas`}
                  className={`rounded-full px-2 py-0.5 text-xs font-bold tabular-nums ${
                    pestana === "recientes"
                      ? "bg-[#101d33] text-[#fff4e1]"
                      : "bg-[#253752] text-[#d2b47e]"
                  }`}
                >
                  {cartasRecientes.length}
                </span>
              </button>
            </div>

            {pestana === "postal" ? (
              <PostalSanta
                enviando={enviando}
                postalActual={postalActual}
                formatearFecha={formatearFecha}
              />
            ) : (
              <CartasRecientes
                cartas={cartasRecientes}
                cargando={cargandoRecientes}
                error={errorRecientes}
                onActualizar={() => void cargarRecientes()}
                onVerPostal={handleVerPostal}
                formatearFecha={formatearFecha}
              />
            )}
          </section>
        </main>

        {/* Footer discreto */}
        <footer className="mt-10 border-t border-[#a9ceda]/14 pt-6 text-center text-[13px] text-[#c7d3e3]">
          <p>
            <span className="font-semibold text-[#fff4e1]">
              La Correspondencia de Santa
            </span>{" "}
            <span aria-hidden="true" className="mx-1.5 text-[#d2b47e]">
              ·
            </span>
            Taller interactivo navideño preparado para Google Cloud Run
          </p>
        </footer>
      </div>
    </div>
  );
}
