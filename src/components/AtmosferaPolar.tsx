interface Estrella {
  id: number;
  top: string;
  left: string;
  size: number;
  opacity: number;
  gold?: boolean;
  titila?: boolean;
  delay?: string;
}

const ESTRELLAS: Estrella[] = [
  { id: 1, top: "6%", left: "8%", size: 2.5, opacity: 0.6, gold: true, titila: true, delay: "0s" },
  { id: 2, top: "11%", left: "18%", size: 1.5, opacity: 0.45 },
  { id: 3, top: "5%", left: "31%", size: 2, opacity: 0.35 },
  { id: 4, top: "9%", left: "44%", size: 1.5, opacity: 0.4 },
  { id: 5, top: "4%", left: "62%", size: 2.5, opacity: 0.55, gold: true, titila: true, delay: "-2s" },
  { id: 6, top: "12%", left: "74%", size: 2, opacity: 0.42 },
  { id: 7, top: "7%", left: "86%", size: 2.5, opacity: 0.62, gold: true, titila: true, delay: "-4s" },
  { id: 8, top: "16%", left: "93%", size: 1.5, opacity: 0.35 },
  { id: 9, top: "22%", left: "5%", size: 1.5, opacity: 0.38 },
  { id: 10, top: "28%", left: "14%", size: 2, opacity: 0.3 },
  { id: 11, top: "24%", left: "89%", size: 2, opacity: 0.42, gold: true },
  { id: 12, top: "40%", left: "3%", size: 2, opacity: 0.32 },
  { id: 13, top: "48%", left: "96%", size: 2, opacity: 0.34 },
  { id: 14, top: "64%", left: "6%", size: 1.5, opacity: 0.28 },
  { id: 15, top: "72%", left: "92%", size: 2.5, opacity: 0.4, gold: true, titila: true, delay: "-3s" },
  { id: 16, top: "86%", left: "11%", size: 2, opacity: 0.32 },
  { id: 17, top: "91%", left: "82%", size: 1.5, opacity: 0.35 },
];

export function AtmosferaPolar() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Estrellas sutiles del cielo nocturno */}
      {ESTRELLAS.map((estrella) => (
        <span
          key={estrella.id}
          className={`estrella-polar${estrella.titila ? " estrella-polar-titila" : ""}`}
          style={
            {
              top: estrella.top,
              left: estrella.left,
              width: `${estrella.size}px`,
              height: `${estrella.size}px`,
              backgroundColor: estrella.gold ? "#d2b47e" : "#fff4e1",
              animationDelay: estrella.delay,
              "--star-opacity": estrella.opacity,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Trayectorias orbitales delicadas en SVG liviano */}
      <svg
        className="absolute -top-12 left-1/2 h-[340px] w-[1440px] max-w-none -translate-x-1/2 opacity-35 sm:h-[400px]"
        viewBox="0 0 1440 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M-80 310C220 90 660 20 1090 120C1250 158 1390 218 1520 295"
          stroke="#a9ceda"
          strokeWidth="1"
          strokeDasharray="5 8"
          strokeOpacity="0.45"
        />
        <path
          d="M100 350C400 165 780 95 1180 180C1320 210 1430 250 1520 300"
          stroke="#d2b47e"
          strokeWidth="0.9"
          strokeOpacity="0.28"
        />
        {/* Estrella guía sutil sobre la órbita */}
        <circle cx="1090" cy="120" r="3" fill="#d2b47e" fillOpacity="0.7" />
        <circle cx="1090" cy="120" r="8" stroke="#d2b47e" strokeOpacity="0.22" strokeWidth="1" />
        <circle cx="315" cy="148" r="2" fill="#a9ceda" fillOpacity="0.65" />
      </svg>
    </div>
  );
}
