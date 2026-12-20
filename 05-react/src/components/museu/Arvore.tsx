export type TipoNo = "pasta" | "arquivo" | "server" | "client" | "dom" | "ast";

export type No = {
  rotulo: string;
  tipo: TipoNo;
  nota?: string;      // explicação curta ao lado do nó
  filhos?: No[];
};

type ArvoreProps = {
  legenda: string;
  raiz: No;
};

const estilos: Record<TipoNo, { icone: string; classe: string }> = {
  pasta:   { icone: "📁", classe: "bg-ceu-100 border-ceu-300" },
  arquivo: { icone: "📄", classe: "bg-marfim border-ceu-200" },
  server:  { icone: "🏛️", classe: "bg-ceu-200 border-ceu-400" },
  client:  { icone: "🖱️", classe: "bg-rosa-po border-ouro" },
  dom:     { icone: "🧱", classe: "bg-menta border-ceu-300" },
  ast:     { icone: "🔹", classe: "bg-lavanda border-ceu-300" },
};

/** Desenha um nó e, de forma recursiva, todos os seus filhos. */
function Ramo({ no }: { no: No }) {
  const { icone, classe } = estilos[no.tipo];
  return (
    <li className="relative pl-5 before:absolute before:top-4 before:left-0 before:h-px before:w-4 before:bg-ouro">
      <div className="flex flex-wrap items-center gap-2 py-1">
        <span className={`rounded border px-2 py-0.5 font-mono text-[13px] ${classe}`}>
          <span aria-hidden="true">{icone} </span>
          {no.rotulo}
        </span>
        {no.nota && <span className="text-xs text-ceu-600">{no.nota}</span>}
      </div>
      {no.filhos && no.filhos.length > 0 && (
        <ul className="ml-3 border-l border-ouro">
          {no.filhos.map((filho) => (
            <Ramo key={filho.rotulo} no={filho} />
          ))}
        </ul>
      )}
    </li>
  );
}

/** Árvore genérica: serve para estrutura de pastas, árvore de componentes ou do DOM. */
export function Arvore({ legenda, raiz }: ArvoreProps) {
  return (
    <figure className="my-6 rounded-lg border border-ceu-300 bg-marfim/80 p-4">
      <ul className="-ml-5">
        <Ramo no={raiz} />
      </ul>
      <figcaption className="mt-3 text-sm italic text-ceu-600">{legenda}</figcaption>
    </figure>
  );
}
