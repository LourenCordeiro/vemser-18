type CodigoExpostoProps = {
  arquivo: string;   // nome do arquivo mostrado na "plaquinha" (ex.: src/main.tsx)
  codigo: string;    // o código em si, como texto
};

/** Mostra um trecho de código como uma peça dentro de uma vitrine. */
export function CodigoExposto({ arquivo, codigo }: CodigoExpostoProps) {
  return (
    <figure className="overflow-hidden rounded-lg border border-ceu-300 shadow-sm">
      <figcaption className="flex items-center gap-2 border-b border-ceu-300 bg-ceu-100 px-4 py-2 font-mono text-xs text-ceu-800">
        <span className="h-2.5 w-2.5 rounded-full bg-ouro" aria-hidden="true" />
        {arquivo}
      </figcaption>
      <pre className="overflow-x-auto bg-ceu-900 p-4 text-[13px] leading-relaxed text-ceu-50">
        <code>{codigo.trim()}</code>
      </pre>
    </figure>
  );
}
