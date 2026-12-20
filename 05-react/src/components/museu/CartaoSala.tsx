import Link from "next/link";
import type { Sala } from "@/lib/salas";

type CartaoSalaProps = {
  sala: Sala;   // recebe o objeto inteiro como prop
};

/** "Porta" de uma sala no saguão. O cartão inteiro é um <Link>. */
export function CartaoSala({ sala }: CartaoSalaProps) {
  return (
    <Link
      href={sala.href}
      className="group moldura-dourada flex flex-col items-center bg-ceu-50 p-6 text-center transition-transform hover:-translate-y-1"
    >
      {/* Arco da porta */}
      <span className="mb-4 flex h-20 w-16 items-end justify-center rounded-t-full border-2 border-ouro bg-linear-to-b from-ceu-200 to-ceu-100 pb-2 font-serif text-2xl font-semibold text-ceu-800">
        {sala.numeral}
      </span>
      <span className="font-serif text-2xl font-semibold text-ceu-900">{sala.titulo}</span>
      <span className="mt-2 text-sm leading-relaxed text-ceu-800">{sala.resumo}</span>
      <span className="mt-4 text-sm font-semibold text-ouro-escuro group-hover:underline">
        Entrar na sala →
      </span>
    </Link>
  );
}
