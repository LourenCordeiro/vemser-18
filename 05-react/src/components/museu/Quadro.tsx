type Tom = "ceu" | "lavanda" | "menta" | "rosa";

type QuadroProps = {
  titulo: string;
  etiqueta?: string;     // texto da plaquinha dourada (ex.: "Obra 1.2")
  tom?: Tom;             // cor pastel do "fundo da tela"
  id?: string;           // âncora para links internos (#react-dom)
  children: React.ReactNode;
};

// Mapeia a prop "tom" para classes do Tailwind.
// As classes precisam aparecer inteiras no código para o Tailwind encontrá-las.
const fundos: Record<Tom, string> = {
  ceu: "bg-ceu-50",
  lavanda: "bg-lavanda",
  menta: "bg-menta",
  rosa: "bg-rosa-po",
};

/** Um "quadro na parede": moldura dourada + plaquinha + conteúdo. */
export function Quadro({ titulo, etiqueta, tom = "ceu", id, children }: QuadroProps) {
  return (
    <article id={id} className={`moldura-dourada scroll-mt-8 ${fundos[tom]} mb-10 p-6 md:p-8`}>
      <header className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-ouro-claro pb-3">
        <h2 className="font-serif text-2xl font-semibold text-ceu-900 md:text-3xl">{titulo}</h2>
        {etiqueta && (
          <span className="rounded-sm border border-ouro bg-linear-to-b from-ouro-claro to-ouro px-3 py-0.5 text-xs font-semibold tracking-widest text-ceu-900 uppercase shadow-sm">
            {etiqueta}
          </span>
        )}
      </header>
      <div className="space-y-4 leading-relaxed text-ceu-900 [&_code]:rounded [&_code]:bg-ceu-200/60 [&_code]:px-1 [&_code]:text-[0.9em]">
        {children}
      </div>
    </article>
  );
}
