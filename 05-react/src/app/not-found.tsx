// Convenção do App Router: este arquivo é exibido quando a rota não existe (404).
import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <section className="py-20 text-center">
      <p className="font-serif text-7xl font-semibold text-ouro-escuro">404</p>
      <h1 className="mt-4 font-serif text-3xl text-ceu-900">Esta sala está em reforma</h1>
      <p className="mt-2 text-ceu-800">A obra que você procura não faz parte do acervo.</p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-ceu-800 px-6 py-2 text-marfim hover:bg-ceu-600"
      >
        Voltar ao saguão
      </Link>
    </section>
  );
}
