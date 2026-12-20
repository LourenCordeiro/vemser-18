export type Etapa = {
  titulo: string;
  descricao: string;
};

type FluxoProps = {
  legenda: string;
  etapas: Etapa[];
};

/**
 * Desenha um fluxo de etapas ligadas por setas.
 * No celular as setas apontam para baixo; em telas largas, para a direita.
 */
export function Fluxo({ legenda, etapas }: FluxoProps) {
  return (
    <figure className="my-6">
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
        {etapas.map((etapa, i) => (
          <li key={etapa.titulo} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
            <div className="w-full rounded-lg border border-ceu-300 bg-marfim p-3 text-center shadow-sm">
              <span className="mx-auto mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-ceu-800 text-xs font-semibold text-marfim">
                {i + 1}
              </span>
              <p className="font-serif text-lg font-semibold leading-tight text-ceu-900">{etapa.titulo}</p>
              <p className="mt-1 text-xs leading-snug text-ceu-800">{etapa.descricao}</p>
            </div>
            {i < etapas.length - 1 && (
              <span aria-hidden="true" className="text-2xl text-ouro-escuro md:mx-1">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-center text-sm italic text-ceu-600">{legenda}</figcaption>
    </figure>
  );
}
