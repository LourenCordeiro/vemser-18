"use client";
// ↑ Client Component: precisa rodar no navegador porque usa usePathname(),
// um hook que lê a URL atual. Só este pedaço do Header vira JavaScript no cliente.

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

export function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();

  // "/" só fica ativo na home; as outras rotas ficam ativas também nas sub-rotas.
  const ativo = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      aria-current={ativo ? "page" : undefined}
      className={[
        "rounded-full px-4 py-1.5 text-sm font-medium tracking-wide transition-colors",
        ativo
          ? "bg-ceu-800 text-marfim shadow-inner"
          : "text-ceu-800 hover:bg-ceu-200/70",
      ].join(" ")}
    >
      {children}
    </Link>
  );
}
