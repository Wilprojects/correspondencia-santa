import { SobreOrbital } from "@/components/SobreOrbital";
import type { CartaReciente } from "@/types/carta";

interface CartasRecientesProps {
  cartas: CartaReciente[];
  cargando: boolean;
  error: string | null;
  onActualizar: () => void;
  onVerPostal: (carta: CartaReciente) => void;
  formatearFecha: (iso: string) => string;
}

export function CartasRecientes({
  cartas,
  cargando,
  error,
  onActualizar,
  onVerPostal,
  formatearFecha,
}: CartasRecientesProps) {
  return (
    <div
      id="panel-recientes"
      role="tabpanel"
      aria-labelledby="tab-recientes"
      tabIndex={0}
      className="focus-polar flex min-h-[380px] flex-col rounded-2xl border border-[#a9ceda]/20 bg-[#1a2940] p-4 sm:min-h-[420px] sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#a9ceda]/18 pb-4">
        <div>
          <h3 className="font-editorial text-xl font-semibold text-[#fff4e1] sm:text-[22px]">
            Cartas recientes
          </h3>
          <p className="mt-0.5 text-[13px] text-[#c7d3e3]">
            Últimas 20 cartas guardadas en el buzón del Polo Norte.
          </p>
        </div>

        <button
          type="button"
          onClick={onActualizar}
          disabled={cargando}
          className="focus-polar inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#d2b47e]/45 bg-[#253752] px-3.5 py-2 text-xs font-semibold tracking-wide text-[#fff4e1] transition hover:border-[#d2b47e] hover:bg-[#2c4160] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span
            aria-hidden="true"
            className={cargando ? "inline-block animate-spin" : "inline-block"}
          >
            ↻
          </span>
          Actualizar
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e58d99]/70 bg-[#421a26] px-4 py-3 text-sm text-[#ffd9de]"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={onActualizar}
            className="focus-polar min-h-[36px] rounded-lg border border-[#ffd9de]/40 px-3 py-1 text-xs font-semibold text-[#ffd9de] transition hover:bg-[#ffd9de]/10"
          >
            Reintentar
          </button>
        </div>
      )}

      {cargando && cartas.length === 0 ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-1 flex-col items-center justify-center py-10 text-center text-sm text-[#c7d3e3]"
        >
          <SobreOrbital variante="sobre-oscuro" animado />
          <p className="mt-2">Revisando el buzón del Polo Norte...</p>
        </div>
      ) : cartas.length === 0 && !error ? (
        <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <SobreOrbital variante="sobre-oscuro" />
          <p className="font-editorial mt-2 text-lg font-semibold text-[#fff4e1]">
            Aún no hay cartas en el buzón
          </p>
          <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-[#c7d3e3]">
            Cuando alguien envíe su carta al Polo Norte, aparecerá aquí para
            volver a abrir su postal.
          </p>
        </div>
      ) : cartas.length > 0 ? (
        <ul
          aria-label="Lista de cartas recientes"
          className="max-h-[480px] space-y-3 overflow-y-auto pr-1"
        >
          {cartas.map((item) => (
            <li
              key={item.id}
              className="rounded-xl border border-[#a9ceda]/18 bg-[#253752] p-4 transition hover:border-[#d2b47e]/50"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-semibold break-words text-[#fff4e1]">
                    {item.nombre}
                    <span className="font-normal text-[#c7d3e3]">
                      {" "}
                      · {item.ciudad}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#c7d3e3]">
                    {formatearFecha(item.createdAt)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onVerPostal(item)}
                  className="focus-polar inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-full border border-[#d2b47e]/60 bg-[#101d33] px-4 py-1.5 text-xs font-semibold text-[#d2b47e] transition hover:bg-[#d2b47e] hover:text-[#101d33]"
                >
                  Ver postal
                </button>
              </div>

              <p className="mt-3 border-t border-[#a9ceda]/14 pt-2.5 text-sm leading-relaxed break-words text-[#e6edf5]">
                {item.respuesta}
              </p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
