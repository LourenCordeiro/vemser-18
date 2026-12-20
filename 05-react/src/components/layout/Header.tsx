// Server Component (padrão no App Router): não tem "use client",
// então é renderizado no servidor e chega pronto como HTML.

import Link from "next/link";
import { salas } from "@/lib/salas";
import { NavLink } from "./NavLink";
import { Arabesco, FrisoDenticulos, Rosacea } from "@/components/ornamentos/Ornamentos";

export function Header() {
  return (
    <header className="cornija relative bg-linear-to-b from-ceu-200 via-ceu-100 to-marfim">
      {/* Filete dourado no topo, como o arremate de uma moldura */}
      <div className="h-1.5 bg-linear-to-r from-ouro-claro via-ouro to-ouro-claro" />

      {/* Volutas entalhadas nos cantos */}
      <Arabesco className="pointer-events-none absolute bottom-4 left-2 hidden w-28 text-ouro-escuro/70 md:block" />
      <Arabesco espelhado className="pointer-events-none absolute bottom-4 right-2 hidden w-28 text-ouro-escuro/70 md:block" />

      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-5 pb-5 pt-6">
        {/* Link para a home usando o componente Link do Next */}
        <Link href="/" className="flex items-center gap-3 text-ceu-800">
          <Rosacea className="h-11 w-11 text-ouro-escuro" />
          <span className="text-center">
            <span className="block font-serif text-3xl font-semibold tracking-wide">
              Museu do Código
            </span>
            <span className="block text-xs uppercase tracking-[0.35em] text-ceu-600">
              Exposição permanente de front-end
            </span>
          </span>
        </Link>

        <nav aria-label="Salas do museu">
          <ul className="flex flex-wrap justify-center gap-1 rounded-full border border-ouro-claro bg-marfim/80 p-1">
            {salas.map((sala) => (
              <li key={sala.href}>
                {/* Passagem de props: href e children vão para o NavLink */}
                <NavLink href={sala.href}>
                  {sala.numeral && (
                    <span className="mr-1 font-serif text-ouro-escuro">{sala.numeral}.</span>
                  )}
                  {sala.nome}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Friso de dentículos: a "assinatura" visual do Header */}
      <FrisoDenticulos className="block text-ouro" />
    </header>
  );
}
