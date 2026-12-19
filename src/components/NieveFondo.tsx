interface Copo {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
  soloEscritorio?: boolean;
}

const COPOS: Copo[] = [
  { id: 1, left: "4%", size: 4, duration: "19s", delay: "-2s", opacity: 0.28, drift: "16px" },
  { id: 2, left: "14%", size: 3, duration: "24s", delay: "-9s", opacity: 0.22, drift: "-12px" },
  { id: 3, left: "26%", size: 4, duration: "21s", delay: "-4s", opacity: 0.25, drift: "18px" },
  { id: 4, left: "40%", size: 3, duration: "26s", delay: "-13s", opacity: 0.18, drift: "-14px" },
  { id: 5, left: "56%", size: 4, duration: "20s", delay: "-6s", opacity: 0.24, drift: "12px" },
  { id: 6, left: "71%", size: 3, duration: "23s", delay: "-11s", opacity: 0.2, drift: "-16px" },
  { id: 7, left: "84%", size: 4, duration: "22s", delay: "-3s", opacity: 0.26, drift: "14px" },
  { id: 8, left: "94%", size: 3, duration: "25s", delay: "-15s", opacity: 0.2, drift: "-10px" },
  // Copos adicionales solo visibles en pantallas sm+ para mantener fluidez en móvil
  { id: 9, left: "9%", size: 2.5, duration: "27s", delay: "-7s", opacity: 0.18, drift: "10px", soloEscritorio: true },
  { id: 10, left: "20%", size: 3.5, duration: "22s", delay: "-14s", opacity: 0.22, drift: "-14px", soloEscritorio: true },
  { id: 11, left: "33%", size: 2.5, duration: "28s", delay: "-1s", opacity: 0.16, drift: "13px", soloEscritorio: true },
  { id: 12, left: "48%", size: 3, duration: "23s", delay: "-10s", opacity: 0.2, drift: "-11px", soloEscritorio: true },
  { id: 13, left: "63%", size: 2.5, duration: "29s", delay: "-17s", opacity: 0.17, drift: "15px", soloEscritorio: true },
  { id: 14, left: "77%", size: 3.5, duration: "21s", delay: "-5s", opacity: 0.22, drift: "-12px", soloEscritorio: true },
  { id: 15, left: "89%", size: 2.5, duration: "26s", delay: "-12s", opacity: 0.18, drift: "12px", soloEscritorio: true },
  { id: 16, left: "97%", size: 3, duration: "24s", delay: "-8s", opacity: 0.2, drift: "-9px", soloEscritorio: true },
];

export function NieveFondo() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {COPOS.map((copo) => (
        <span
          key={copo.id}
          className={`copo-nieve${copo.soloEscritorio ? " hidden sm:block" : ""}`}
          style={
            {
              left: copo.left,
              width: `${copo.size}px`,
              height: `${copo.size}px`,
              animationDuration: copo.duration,
              animationDelay: copo.delay,
              "--copo-opacity": copo.opacity,
              "--copo-drift": copo.drift,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
