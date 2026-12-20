"use client";
// Client Component: guarda estado (aberto/fechado) e reage a cliques.
// Repare que o conteúdo chega por "children" — ele pode ser renderizado no
// servidor e apenas "passado por dentro" deste componente interativo.

import { useId, useState } from "react";

type GuiaDoVisitanteProps = {
  pergunta: string;
  children: React.ReactNode;
};

export function GuiaDoVisitante({ pergunta, children }: GuiaDoVisitanteProps) {
  const [aberto, setAberto] = useState(false);
  const painelId = useId();

  return (
    <div className="rounded-lg border border-dashed border-ouro bg-marfim">
      <button
        type="button"
        onClick={() => setAberto((valorAtual) => !valorAtual)}
        aria-expanded={aberto}
        aria-controls={painelId}
        className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left font-medium text-ceu-800 hover:bg-ceu-50"
      >
        <span>
          <span aria-hidden="true">🎧 </span>
          Guia do visitante: {pergunta}
        </span>
        <span aria-hidden="true" className={`transition-transform ${aberto ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>
      {aberto && (
        <div id={painelId} className="border-t border-ouro-claro px-4 py-3 text-sm leading-relaxed">
          {children}
        </div>
      )}
    </div>
  );
}
