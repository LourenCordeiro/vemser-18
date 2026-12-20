type ComparativoProps = {
  colunas: [string, string, string];   // ex.: ["Aspecto", "App Router", "Pages Router"]
  linhas: [string, string, string][];
};

/** Tabela comparativa de 3 colunas (critério + duas opções). */
export function Comparativo({ colunas, linhas }: ComparativoProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-ceu-300">
      <table className="w-full text-left text-sm">
        <thead className="bg-ceu-200 font-serif text-base text-ceu-900">
          <tr>
            {colunas.map((coluna) => (
              <th key={coluna} className="px-4 py-2 font-semibold">{coluna}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {linhas.map(([criterio, a, b]) => (
            <tr key={criterio} className="border-t border-ceu-200 odd:bg-marfim even:bg-ceu-50">
              <th scope="row" className="px-4 py-2 font-semibold text-ceu-800">{criterio}</th>
              <td className="px-4 py-2">{a}</td>
              <td className="px-4 py-2">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
