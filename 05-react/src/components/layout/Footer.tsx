// Server Component. Visualmente é o "pedestal" do site:
// óvulos e dardos no topo + colunas nas laterais + base em degraus.

import Link from "next/link";
import { salas } from "@/lib/salas";
import { Coluna, FrisoOvulos } from "@/components/ornamentos/Ornamentos";

export function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="mt-16">
      {/* Friso de óvulos e dardos: a "assinatura" visual do Footer */}
      <FrisoOvulos className="block text-ouro-escuro/70" />

      <div className="plinto relative bg-linear-to-b from-ceu-100 to-ceu-200">
        <Coluna className="absolute bottom-0 left-4 hidden h-36 text-ouro-escuro/60 sm:block" />
        <Coluna className="absolute bottom-0 right-4 hidden h-36 text-ouro-escuro/60 sm:block" />

        <div className="mx-auto max-w-3xl px-16 py-10 text-center">
          <p className="font-serif text-2xl text-ceu-800">Obrigado pela visita</p>
          <p className="mt-1 text-sm text-ceu-600">
            Feito com Next.js (App Router), React e Tailwind CSS.
          </p>

          <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {salas.map((sala) => (
              <li key={sala.href}>
                <Link
                  href={sala.href}
                  className="text-ceu-800 underline decoration-ouro decoration-2 underline-offset-4 hover:text-ouro-escuro"
                >
                  {sala.numeral ? `Sala ${sala.numeral}` : sala.nome}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Base em degraus do pedestal */}
        <div className="h-3 bg-ceu-300/60" />
        <div className="flex h-8 items-center justify-center bg-ceu-800 text-xs tracking-[0.3em] text-ouro-claro uppercase">
          © {ano} · Museu do Código
        </div>
      </div>
    </footer>
  );
}
