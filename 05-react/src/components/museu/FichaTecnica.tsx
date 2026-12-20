type Item = {
  rotulo: string;   // "Versão", "Aplicação", "Fabricante"...
  valor: string;
};

type FichaTecnicaProps = {
  titulo: string;
  itens: Item[];
};

/** A plaquinha que fica ao lado de cada obra: ficha técnica em formato de lista. */
export function FichaTecnica({ titulo, itens }: FichaTecnicaProps) {
  return (
    <aside className="rounded-md border-2 border-ouro bg-linear-to-br from-ouro-claro/60 to-marfim p-5 shadow-sm">
      <p className="mb-3 font-serif text-lg font-semibold tracking-wide text-ceu-900 uppercase">
        Ficha técnica · {titulo}
      </p>
      <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[8rem_1fr]">
        {itens.map((item) => (
          <div key={item.rotulo} className="contents">
            <dt className="text-sm font-semibold text-ouro-escuro">{item.rotulo}</dt>
            <dd className="text-sm text-ceu-900">{item.valor}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
