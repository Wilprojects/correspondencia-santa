interface SobreOrbitalProps {
  /** Oscuro cuando se muestra sobre la postal marfil; claro cuando va sobre panel azul. */
  variante?: "sobre-marfil" | "sobre-oscuro";
  animado?: boolean;
}

export function SobreOrbital({
  variante = "sobre-marfil",
  animado = false,
}: SobreOrbitalProps) {
  const esMarfil = variante === "sobre-marfil";
  const trazoOrbita = esMarfil ? "#75522c" : "#a9ceda";
  const trazoSobre = esMarfil ? "#75522c" : "#d2b47e";
  const rellenoSobre = esMarfil ? "#fffaf0" : "#fff4e1";
  const rellenoEstrella = esMarfil ? "#a67c2e" : "#d2b47e";

  return (
    <div
      aria-hidden="true"
      className="relative flex h-24 w-32 items-center justify-center"
    >
      <svg
        viewBox="0 0 128 96"
        className="h-full w-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Arco orbital punteado */}
        <ellipse
          cx="64"
          cy="52"
          rx="54"
          ry="24"
          transform="rotate(-12 64 52)"
          stroke={trazoOrbita}
          strokeOpacity="0.38"
          strokeWidth="1.25"
          strokeDasharray="4 5"
        />
        {/* Estrella polar sobre la trayectoria */}
        <path
          d="M112 24L113.6 28.4L118 30L113.6 31.6L112 36L110.4 31.6L106 30L110.4 28.4L112 24Z"
          fill={rellenoEstrella}
          fillOpacity="0.9"
        />
        <circle cx="17" cy="64" r="2.2" fill={trazoOrbita} fillOpacity="0.55" />

        {/* Sobre de papel marfil con trazo dorado */}
        <g className={animado ? "animacion-sobre-envio" : undefined}>
          <rect
            x="38"
            y="34"
            width="52"
            height="34"
            rx="4"
            fill={rellenoSobre}
            stroke={trazoSobre}
            strokeWidth="1.7"
          />
          <path
            d="M39.5 36L64 54.5L88.5 36"
            stroke={trazoSobre}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Pequeño lacre central */}
          <circle cx="64" cy="53" r="4.5" fill="#6b0f1a" />
          <circle
            cx="64"
            cy="53"
            r="2.2"
            stroke="#d4af57"
            strokeWidth="0.9"
            strokeOpacity="0.85"
          />
        </g>
      </svg>
    </div>
  );
}
