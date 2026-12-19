import { SobreOrbital } from "@/components/SobreOrbital";
import type { CartaRegistro } from "@/types/carta";

interface PostalSantaProps {
  enviando: boolean;
  postalActual: CartaRegistro | null;
  formatearFecha: (iso: string) => string;
}

export function PostalSanta({
  enviando,
  postalActual,
  formatearFecha,
}: PostalSantaProps) {
  return (
    <div
      id="panel-postal"
      role="tabpanel"
      aria-labelledby="tab-postal"
      tabIndex={0}
      className="borde-postal focus-polar rounded-[6px] shadow-[0_24px_56px_-20px_rgba(3,9,20,0.75)]"
    >
      <div className="papel-postal borde-sello-postal-inner flex min-h-[380px] flex-col rounded-[2px] p-5 sm:min-h-[420px] sm:p-8 lg:p-9">
        {enviando ? (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-1 flex-col items-center justify-center py-8 text-center"
          >
            <SobreOrbital variante="sobre-marfil" animado />
            <h3 className="font-editorial mt-3 text-xl font-semibold text-[#203048] sm:text-2xl">
              Los elfos están entregando tu carta...
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#46556b]">
              Tu sobre se eleva sobre la noche polar rumbo al taller de Santa
              Claus. Tu postal llegará en un instante.
            </p>
          </div>
        ) : postalActual ? (
          <article
            key={postalActual.id}
            className="animacion-postal-entrada flex flex-1 flex-col justify-between"
          >
            <div>
              {/* Cabecera postal con matasellos circular y estampilla */}
              <div className="mb-6 flex flex-col gap-4 border-b border-dashed border-[#a67c2e]/65 pb-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold tracking-[0.16em] text-[#75522c] uppercase">
                    <span aria-hidden="true">✦ </span>
                    Correo Aéreo Oficial
                    <span aria-hidden="true"> ✦</span>
                  </p>
                  <h3 className="font-editorial mt-1.5 text-2xl font-bold break-words text-[#203048] sm:text-[26px]">
                    Para: {postalActual.nombre}
                  </h3>
                  <p className="mt-1 text-sm font-medium break-words text-[#46556b]">
                    Destino: {postalActual.ciudad}
                  </p>
                </div>

                {/* Matasellos circular + Estampilla Polo Norte Exprés (visibles en móvil y escritorio) */}
                <div className="flex shrink-0 items-center justify-start gap-3 sm:justify-end">
                  <div
                    aria-label="Matasellos: Correo, 25 de diciembre, Polar"
                    className="matasellos-postal flex h-[66px] w-[66px] shrink-0 flex-col items-center justify-center rounded-full bg-[#fff4e1]/60 text-center"
                  >
                    <span className="text-[8px] font-bold tracking-[0.14em] uppercase">
                      Correo
                    </span>
                    <span className="my-0.5 border-y border-[#6b0f1a]/55 px-1 text-[9px] font-bold tracking-[0.06em] whitespace-nowrap uppercase">
                      25 DIC
                    </span>
                    <span className="text-[8px] font-semibold tracking-[0.12em] uppercase">
                      Polar
                    </span>
                  </div>

                  <div className="flex h-[84px] w-[78px] shrink-0 rotate-2 flex-col items-center justify-center rounded-[3px] border-2 border-dashed border-[#6b0f1a] bg-[#f5e8cf] p-1.5 text-center shadow-sm outline outline-1 -outline-offset-4 outline-[#a67c2e]/70">
                    <span
                      aria-hidden="true"
                      className="text-sm leading-none text-[#75522c]"
                    >
                      ★
                    </span>
                    <span className="mt-1 text-[9px] leading-tight font-bold tracking-[0.06em] text-[#6b0f1a] uppercase">
                      Polo Norte
                    </span>
                    <span className="mt-0.5 border-t border-[#a67c2e]/55 pt-0.5 text-[8px] font-bold tracking-[0.1em] text-[#11362a] uppercase">
                      Exprés
                    </span>
                  </div>
                </div>
              </div>

              {/* Mensaje cálido y legible de Santa */}
              <div className="font-carta-cuerpo space-y-4 text-[16.5px] leading-[1.82] whitespace-pre-line text-[#203048] italic sm:text-[17.5px]">
                {postalActual.respuesta}
              </div>

              {/* Firma manuscrita destacada + Sello de lacre */}
              <div className="mt-7 flex flex-col items-end gap-2 border-b border-dotted border-[#a67c2e]/55 pb-5">
                <p className="font-manuscrita text-[23px] leading-tight font-bold text-[#6b0f1a] sm:text-[26px]">
                  Santa Claus, Polo Norte
                </p>
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#75522c] uppercase">
                  <span
                    aria-hidden="true"
                    className="sello-lacre flex h-6 w-6 items-center justify-center rounded-full text-[11px] text-[#f5e8cf]"
                  >
                    ✦
                  </span>
                  <span>Sello de Lacre · Navidad</span>
                </div>
              </div>
            </div>

            {/* Pie de postal con extracto de la carta enviada (si está disponible) y fecha */}
            <div className="mt-6 rounded-lg border border-[#d6c2a0] bg-[#f5e8cf]/85 p-4">
              <p className="text-xs font-semibold tracking-[0.06em] text-[#75522c] uppercase">
                {postalActual.carta
                  ? `Tu carta enviada · ${formatearFecha(postalActual.createdAt)}`
                  : `Postal del Polo Norte · ${formatearFecha(postalActual.createdAt)}`}
              </p>
              {postalActual.carta && (
                <p className="mt-1.5 text-sm leading-relaxed break-words text-[#203048] italic">
                  &ldquo;{postalActual.carta}&rdquo;
                </p>
              )}
            </div>
          </article>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
            <SobreOrbital variante="sobre-marfil" />
            <h3 className="font-editorial mt-3 text-xl font-bold text-[#203048] sm:text-2xl">
              Tu postal aparecerá aquí
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#46556b]">
              Completa tu carta y pulsa{" "}
              <strong className="font-semibold text-[#203048]">
                &ldquo;Enviar carta al Polo Norte&rdquo;
              </strong>{" "}
              para recibir la postal especial de Santa Claus.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
