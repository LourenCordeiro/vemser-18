// Rota "/" — o Saguão. Arquivo page.tsx na raiz de app/ = página inicial.
import { salas } from "@/lib/salas";
import { CartaoSala } from "@/components/museu/CartaoSala";
import { Fluxo } from "@/components/museu/Fluxo";
import { Arvore } from "@/components/museu/Arvore";
import { Quadro } from "@/components/museu/Quadro";
import { Rosacea } from "@/components/ornamentos/Ornamentos";

export default function SaguaoPage() {
  // Tira o próprio saguão da lista: só queremos as portas das salas.
  const salasDeExposicao = salas.filter((sala) => sala.href !== "/");

  return (
    <>
      <section className="mb-14 text-center">
        <Rosacea className="mx-auto mb-4 h-16 w-16 text-ouro-escuro" />
        <h1 className="font-serif text-5xl font-semibold text-ceu-900 md:text-6xl">
          Bem-vindo ao Museu do Código
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ceu-800">
          Três salas contam a história de como o código que você escreve vira a
          página que o usuário vê: do TypeScript ao JavaScript, do React puro ao
          framework Next.js.
        </p>
      </section>

      <section aria-label="Salas" className="mb-14 grid gap-8 md:grid-cols-3">
        {salasDeExposicao.map((sala) => (
          <CartaoSala key={sala.href} sala={sala} />
        ))}
      </section>

      <Quadro titulo="Roteiro de visita sugerido" etiqueta="Mapa">
        <p>
          As salas seguem a ordem em que as ferramentas trabalham. Primeiro o
          TypeScript é transformado em JavaScript; depois o React usa esse
          JavaScript para montar a interface; por fim, o Next.js organiza tudo
          isso em rotas e decide o que roda no servidor e o que roda no navegador.
        </p>
        <Fluxo
          legenda="Do arquivo .ts até a tela do usuário"
          etapas={[
            { titulo: "Você escreve .tsx", descricao: "Código com tipos e JSX" },
            { titulo: "Transpilação", descricao: "Tipos removidos, JSX vira JS" },
            { titulo: "React", descricao: "Monta a árvore de componentes" },
            { titulo: "React DOM", descricao: "Desenha no navegador" },
          ]}
        />
      </Quadro>

      <Quadro titulo="Bastidores: como este museu foi construído" etiqueta="Making of" tom="lavanda">
        <p>
          Este próprio site é uma peça do acervo. Ele usa o <code>App Router</code> do
          Next.js: cada pasta dentro de <code>src/app</code> vira um endereço, e o
          arquivo <code>page.tsx</code> dentro dela é o conteúdo daquele endereço.
        </p>
        <Arvore
          legenda="Cada pasta com page.tsx é uma rota. O layout.tsx envolve todas elas."
          raiz={{
            rotulo: "src/app",
            tipo: "pasta",
            filhos: [
              { rotulo: "layout.tsx", tipo: "arquivo", nota: "Header + Footer de todas as páginas" },
              { rotulo: "page.tsx", tipo: "arquivo", nota: "→ /" },
              { rotulo: "transpilacao/page.tsx", tipo: "arquivo", nota: "→ /transpilacao" },
              { rotulo: "react-vite/page.tsx", tipo: "arquivo", nota: "→ /react-vite" },
              { rotulo: "nextjs/page.tsx", tipo: "arquivo", nota: "→ /nextjs" },
              { rotulo: "not-found.tsx", tipo: "arquivo", nota: "→ qualquer rota inexistente" },
            ],
          }}
        />
      </Quadro>
    </>
  );
}
