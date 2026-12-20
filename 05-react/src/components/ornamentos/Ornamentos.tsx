// Ornamentos renascentistas desenhados em SVG puro (sem imagens externas).
// São Server Components: viram HTML estático, sem JavaScript no navegador.

type OrnamentoProps = {
  className?: string;
};

/** Rosácea: flor de oito pétalas usada como "logo" do museu. */
export function Rosacea({ className }: OrnamentoProps) {
  const petalas = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />
      {petalas.map((angulo) => (
        <ellipse
          key={angulo}
          cx="32"
          cy="17"
          rx="5"
          ry="10"
          fill="currentColor"
          opacity="0.35"
          transform={`rotate(${angulo} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="6" fill="currentColor" />
    </svg>
  );
}

/** Voluta/arabesco de canto, usada nas pontas do Header. Use `espelhado` no lado direito. */
export function Arabesco({ className, espelhado = false }: OrnamentoProps & { espelhado?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 60"
      className={className}
      style={espelhado ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M4 56 C 4 20, 40 4, 70 14 S 112 40, 92 48 S 66 34, 80 28" strokeWidth="2.5" />
        <path d="M18 56 C 22 34, 44 24, 60 30 S 74 46, 62 48" strokeWidth="1.5" />
        <path d="M4 56 L 116 56" strokeWidth="1.5" />
      </g>
      <circle cx="80" cy="28" r="3" fill="currentColor" />
      <circle cx="62" cy="48" r="2" fill="currentColor" />
    </svg>
  );
}

/** Friso de dentículos (blocos retangulares) — fica embaixo do Header, como numa cornija. */
export function FrisoDenticulos({ className }: OrnamentoProps) {
  return (
    <svg className={className} height="14" width="100%" aria-hidden="true">
      <defs>
        <pattern id="denticulos" width="18" height="14" patternUnits="userSpaceOnUse">
          <rect x="0" y="0" width="18" height="3" fill="currentColor" opacity="0.6" />
          <rect x="3" y="5" width="11" height="9" rx="1" fill="currentColor" opacity="0.45" />
        </pattern>
      </defs>
      <rect width="100%" height="14" fill="url(#denticulos)" />
    </svg>
  );
}

/** Friso de óvulos e dardos (egg-and-dart) — fica em cima do Footer, como numa base de coluna. */
export function FrisoOvulos({ className }: OrnamentoProps) {
  return (
    <svg className={className} height="20" width="100%" aria-hidden="true">
      <defs>
        <pattern id="ovulos" width="24" height="20" patternUnits="userSpaceOnUse">
          <ellipse cx="12" cy="11" rx="7" ry="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="4" ry="5" fill="currentColor" opacity="0.4" />
          <path d="M0 2 L0 18 M-2 14 L0 19 L2 14" stroke="currentColor" strokeWidth="1.2" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="20" fill="url(#ovulos)" />
    </svg>
  );
}

/** Coluna jônica estilizada — decora as laterais do Footer. */
export function Coluna({ className }: OrnamentoProps) {
  return (
    <svg viewBox="0 0 40 120" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        {/* capitel com volutas */}
        <path d="M2 10 Q 2 2, 10 4 Q 14 8, 10 12 M38 10 Q 38 2, 30 4 Q 26 8, 30 12" />
        <rect x="4" y="12" width="32" height="5" />
        {/* fuste com caneluras */}
        <rect x="8" y="17" width="24" height="88" />
        <line x1="14" y1="19" x2="14" y2="103" />
        <line x1="20" y1="19" x2="20" y2="103" />
        <line x1="26" y1="19" x2="26" y2="103" />
        {/* base */}
        <rect x="5" y="105" width="30" height="5" />
        <rect x="2" y="110" width="36" height="8" />
      </g>
    </svg>
  );
}
