/** Elementos gráficos del panfleto: marcas de agua tipográficas, trazos amarillos y franjas. */

interface WatermarkProps {
  text: string;
  className?: string;
}

/** Texto vertical gigante y translúcido ("HONDURAS", "INGENIERÍA"), leído de abajo hacia arriba. */
export function Watermark({ text, className = '' }: WatermarkProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute select-none whitespace-nowrap text-[5.5rem] leading-none font-black tracking-tight text-ieee-electric/[0.07] [writing-mode:vertical-rl] rotate-180 ${className}`}
    >
      {text}
    </span>
  );
}

/** Trazo ondulado amarillo como los del panfleto. */
export function Swoosh({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 260"
      fill="none"
      className={`pointer-events-none absolute ${className}`}
    >
      <path
        d="M70 -20C150 30 170 80 110 120S30 200 120 280"
        stroke="#FACC15"
        strokeWidth="44"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Franjas horizontales amarillas (detalle inferior de la columna central). */
export function Stripes({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-10 w-20 bg-[repeating-linear-gradient(to_bottom,#FACC15_0_3px,transparent_3px_8px)] ${className}`}
    />
  );
}
