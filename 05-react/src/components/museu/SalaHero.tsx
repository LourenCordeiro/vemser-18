import { Rosacea } from "@/components/ornamentos/Ornamentos";

type SalaHeroProps = {
  numeral: string;   // "I", "II", "III"...
  titulo: string;
  subtitulo: string;
};

/** Abertura de cada sala: placa com numeral romano + título + introdução. */
export function SalaHero({ numeral, titulo, subtitulo }: SalaHeroProps) {
  return (
    <section className="mb-12 text-center">
      <div className="mx-auto mb-4 flex w-fit items-center gap-3 text-ouro-escuro">
        <span className="h-px w-12 bg-ouro" />
        <Rosacea className="h-6 w-6" />
        <span className="font-serif text-lg tracking-[0.3em] uppercase">Sala {numeral}</span>
        <Rosacea className="h-6 w-6" />
        <span className="h-px w-12 bg-ouro" />
      </div>
      <h1 className="font-serif text-4xl font-semibold text-ceu-900 md:text-5xl">{titulo}</h1>
      <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-ceu-800">{subtitulo}</p>
    </section>
  );
}
