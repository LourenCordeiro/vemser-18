// Rota "/react-vite" — Sala II.
import type { Metadata } from "next";
import Link from "next/link";
import { SalaHero } from "@/components/museu/SalaHero";
import { Quadro } from "@/components/museu/Quadro";
import { Fluxo } from "@/components/museu/Fluxo";
import { Arvore } from "@/components/museu/Arvore";
import { CodigoExposto } from "@/components/museu/CodigoExposto";
import { Comparativo } from "@/components/museu/Comparativo";
import { FichaTecnica } from "@/components/museu/FichaTecnica";
import { GuiaDoVisitante } from "@/components/museu/GuiaDoVisitante";

export const metadata: Metadata = { title: "Sala II · React puro em Vite" };

// ---- Peças de código expostas nesta sala ----

const codigoIndexHtml = `
<!-- index.html (fica na RAIZ do projeto, não em public/) -->
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Acervo Digital</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;

const codigoMain = `
// src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const container = document.getElementById("root");
if (!container) {
  throw new Error("Elemento #root não encontrado no index.html");
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
`;

const codigoViteConfig = `
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],             // JSX, Fast Refresh e transformações do React
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:3000", // evita CORS chamando o backend local
    },
  },
});
`;

const codigoPortal = `
// src/components/ModalConfirmacao.tsx
import { createPortal } from "react-dom";

type ModalConfirmacaoProps = {
  aberto: boolean;
  mensagem: string;
  onConfirmar: () => void;
  onCancelar: () => void;
};

export function ModalConfirmacao({ aberto, mensagem, onConfirmar, onCancelar }: ModalConfirmacaoProps) {
  if (!aberto) return null;

  // O modal é declarado dentro do componente, mas o React DOM
  // o desenha direto no <body>, fora de qualquer overflow/z-index do pai.
  return createPortal(
    <div role="dialog" aria-modal="true" className="modal-fundo">
      <p>{mensagem}</p>
      <button onClick={onCancelar}>Cancelar</button>
      <button onClick={onConfirmar}>Confirmar</button>
    </div>,
    document.body,
  );
}
`;

const codigoRouter = `
// src/router.tsx  (Data Mode)
import { createBrowserRouter } from "react-router";
import { LayoutMuseu } from "./layouts/LayoutMuseu";
import { AcervoPage, acervoLoader } from "./pages/AcervoPage";
import { ObraPage, obraLoader } from "./pages/ObraPage";
import { ErroPage } from "./pages/ErroPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LayoutMuseu,       // casca com menu + <Outlet />
    ErrorBoundary: ErroPage,      // mostrado se um loader lançar erro
    children: [
      { index: true, Component: AcervoPage, loader: acervoLoader },
      { path: "obras/:obraId", Component: ObraPage, loader: obraLoader },
    ],
  },
]);
`;

const codigoMainRouter = `
// src/main.tsx  (versão com React Router)
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import { router } from "./router";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
`;

const codigoObraPage = `
// src/pages/ObraPage.tsx
import { data, Link, useLoaderData, type LoaderFunctionArgs } from "react-router";
import type { Obra } from "../types/obra";

export async function obraLoader({ params, request }: LoaderFunctionArgs) {
  const resposta = await fetch(\`\${import.meta.env.VITE_API_URL}/obras/\${params.obraId}\`, {
    signal: request.signal, // cancela o fetch se o usuário sair da página
  });

  if (resposta.status === 404) {
    throw data("Obra não encontrada", { status: 404 });
  }
  if (!resposta.ok) {
    throw new Error(\`Falha ao carregar obra: HTTP \${resposta.status}\`);
  }
  return (await resposta.json()) as Obra;
}

export function ObraPage() {
  // Os dados já chegaram ANTES do componente renderizar
  const obra = useLoaderData<typeof obraLoader>();

  return (
    <article>
      <Link to="/">← Voltar ao acervo</Link>
      <h1>{obra.titulo}</h1>
      <p>{obra.autor?.nome ?? "Autoria desconhecida"}</p>
    </article>
  );
}
`;

const codigoLayout = `
// src/layouts/LayoutMuseu.tsx
import { NavLink, Outlet, useNavigation } from "react-router";

export function LayoutMuseu() {
  const navegacao = useNavigation(); // "idle" | "loading" | "submitting"

  return (
    <>
      <nav>
        <NavLink to="/" end>Acervo</NavLink>
      </nav>
      {navegacao.state === "loading" && <div role="progressbar" aria-label="Carregando" />}
      <main>
        <Outlet /> {/* aqui entra a rota filha que casou com a URL */}
      </main>
    </>
  );
}
`;

export default function ReactVitePage() {
  return (
    <>
      <SalaHero
        numeral="II"
        titulo="A Galeria do React Puro"
        subtitulo="Antes dos frameworks, existe o React sozinho. Aqui vemos como o Vite monta um app React do zero e conhecemos duas peças essenciais: o React DOM, que desenha na tela, e o React Router, que cuida das páginas."
      />

      <nav aria-label="Nesta sala" className="mb-10 flex flex-wrap justify-center gap-3 text-sm">
        {[
          { href: "#vite", rotulo: "O Vite" },
          { href: "#estrutura", rotulo: "Estrutura do projeto" },
          { href: "#react-dom", rotulo: "React DOM" },
          { href: "#react-router", rotulo: "React Router" },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="rounded-full border border-ouro bg-marfim px-4 py-1 text-ceu-800 hover:bg-ouro-claro">
            {item.rotulo}
          </Link>
        ))}
      </nav>

      <Quadro id="vite" titulo="O Vite: a bancada de trabalho" etiqueta="Obra 2.1">
        <p>
          O <strong>React</strong> é só uma biblioteca de interface: ele não sabe ler arquivos{" "}
          <code>.tsx</code>, nem servir páginas, nem juntar arquivos para produção. Quem faz
          esse trabalho é uma <strong>ferramenta de build</strong>, e o Vite é a mais usada
          hoje para projetos React sem framework.
        </p>
        <p>
          O Vite tem dois modos de trabalho bem diferentes. No desenvolvimento, ele{" "}
          <strong>não empacota nada</strong>: entrega cada arquivo separadamente usando os
          módulos ES nativos do navegador e transpila só o arquivo que foi pedido. Na
          produção, junta tudo em poucos arquivos otimizados.
        </p>
        <Comparativo
          colunas={["Aspecto", "npm run dev", "npm run build"]}
          linhas={[
            ["Objetivo", "Feedback instantâneo enquanto você codifica", "Arquivos pequenos e rápidos para o usuário"],
            ["Empacota?", "Não: um arquivo por requisição (ESM nativo)", "Sim, com o Rolldown"],
            ["Ao salvar", "HMR troca só o módulo alterado, sem perder estado", "Nada: é um processo único"],
            ["Resultado", "Servidor em localhost:5173", "Pasta dist/ com HTML, JS e CSS"],
          ]}
        />
        <FichaTecnica
          titulo="Vite"
          itens={[
            { rotulo: "Versão", valor: "8.x (8.0 lançada em março de 2026; já existe a 8.1)" },
            { rotulo: "Aplicação", valor: "Servidor de desenvolvimento com HMR e build de produção para apps front-end" },
            { rotulo: "Fabricante", valor: "VoidZero, empresa de Evan You (criador do Vue), com a comunidade open source" },
            { rotulo: "Por dentro", valor: "Rolldown (bundler em Rust) + Oxc (compilador que transpila o TS/JSX)" },
          ]}
        />
      </Quadro>

      <Quadro id="estrutura" titulo="A estrutura de um projeto React + Vite" etiqueta="Obra 2.2" tom="lavanda">
        <p>
          O comando <code>npm create vite@latest acervo -- --template react-ts</code> gera a
          estrutura abaixo. Cada arquivo tem um papel bem definido:
        </p>
        <Arvore
          legenda="Projeto criado pelo template react-ts do Vite"
          raiz={{
            rotulo: "acervo/",
            tipo: "pasta",
            filhos: [
              { rotulo: "index.html", tipo: "arquivo", nota: "porta de entrada: o Vite começa por aqui" },
              { rotulo: "package.json", tipo: "arquivo", nota: "dependências e scripts (dev, build, preview)" },
              { rotulo: "vite.config.ts", tipo: "arquivo", nota: "plugins e opções do Vite" },
              { rotulo: "tsconfig.json", tipo: "arquivo", nota: "aponta para os dois abaixo" },
              { rotulo: "tsconfig.app.json", tipo: "arquivo", nota: "regras do TS para o código do navegador (src/)" },
              { rotulo: "tsconfig.node.json", tipo: "arquivo", nota: "regras do TS para o vite.config.ts (roda no Node)" },
              { rotulo: "public/", tipo: "pasta", nota: "copiado como está para o build (favicon, robots.txt)" },
              {
                rotulo: "src/",
                tipo: "pasta",
                nota: "todo o código da aplicação",
                filhos: [
                  { rotulo: "main.tsx", tipo: "arquivo", nota: "liga o React ao HTML (createRoot)" },
                  { rotulo: "App.tsx", tipo: "arquivo", nota: "componente raiz da interface" },
                  { rotulo: "index.css", tipo: "arquivo", nota: "estilos globais" },
                  { rotulo: "assets/", tipo: "pasta", nota: "imagens importadas pelo código (otimizadas no build)" },
                ],
              },
            ],
          }}
        />
        <Fluxo
          legenda="Como o app inicia no navegador"
          etapas={[
            { titulo: "index.html", descricao: "O navegador recebe um HTML com <div id=\"root\"> vazia" },
            { titulo: "<script module>", descricao: "Pede /src/main.tsx ao Vite" },
            { titulo: "Vite transpila", descricao: "Entrega o .tsx já convertido em JS" },
            { titulo: "createRoot", descricao: "O React DOM assume a div #root" },
            { titulo: "<App />", descricao: "A interface aparece na tela" },
          ]}
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <CodigoExposto arquivo="index.html" codigo={codigoIndexHtml} />
          <CodigoExposto arquivo="src/main.tsx" codigo={codigoMain} />
        </div>
        <CodigoExposto arquivo="vite.config.ts" codigo={codigoViteConfig} />
        <GuiaDoVisitante pergunta="o que significa ser uma SPA?">
          <strong>SPA</strong> (<em>Single Page Application</em>) é um site que carrega um único
          HTML e, a partir daí, o JavaScript desenha e troca todo o conteúdo. No React com
          Vite, o servidor entrega um <code>&lt;div id=&quot;root&quot;&gt;</code> vazio: quem
          constrói a página é o navegador do usuário. Isso se chama{" "}
          <strong>CSR (Client-Side Rendering)</strong>. A vantagem é a navegação fluida; a
          desvantagem é que a primeira tela demora mais e os buscadores recebem um HTML vazio.
        </GuiaDoVisitante>
      </Quadro>

      <Quadro id="react-dom" titulo="React DOM: o pintor da tela" etiqueta="Obra 2.3" tom="menta">
        <p>
          O React é dividido em duas partes. O pacote <code>react</code> sabe criar
          componentes, guardar estado (<code>useState</code>) e descrever{" "}
          <em>como</em> a interface deve ser. Mas ele não sabe o que é um navegador. Quem traduz
          essa descrição em elementos HTML de verdade é um <strong>renderizador</strong>, e o{" "}
          <code>react-dom</code> é o renderizador para a web. O React Native, por exemplo, é
          outro renderizador que desenha componentes nativos de celular.
        </p>
        <Fluxo
          legenda="O ciclo que acontece toda vez que um estado muda"
          etapas={[
            { titulo: "Estado muda", descricao: "Ex.: setObras(novaLista)" },
            { titulo: "Render", descricao: "O React chama o componente e gera uma nova árvore" },
            { titulo: "Reconciliação", descricao: "Compara a árvore nova com a anterior (diff)" },
            { titulo: "Commit", descricao: "O React DOM altera só o que mudou no DOM real" },
          ]}
        />
        <p>
          É por isso que o React é rápido: em vez de redesenhar a página inteira, o React DOM
          aplica a menor quantidade possível de mudanças. Veja como uma árvore de componentes
          vira uma árvore de elementos do DOM:
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <Arvore
            legenda="O que você escreve: componentes"
            raiz={{
              rotulo: "<App />",
              tipo: "client",
              filhos: [
                { rotulo: "<Cabecalho />", tipo: "client" },
                {
                  rotulo: "<ListaObras obras={...} />",
                  tipo: "client",
                  filhos: [{ rotulo: "<CartaoObra /> × 3", tipo: "client" }],
                },
              ],
            }}
          />
          <Arvore
            legenda="O que o React DOM cria: elementos HTML"
            raiz={{
              rotulo: "div#root",
              tipo: "dom",
              filhos: [
                { rotulo: "header", tipo: "dom" },
                {
                  rotulo: "ul",
                  tipo: "dom",
                  filhos: [{ rotulo: "li × 3", tipo: "dom" }],
                },
              ],
            }}
          />
        </div>
        <h3 className="font-serif text-xl font-semibold">As principais ferramentas do pacote</h3>
        <ul className="list-disc space-y-1 pl-6">
          <li><code>createRoot(elemento)</code> (em <code>react-dom/client</code>): assume um elemento HTML e passa a renderizar o React dentro dele.</li>
          <li><code>hydrateRoot(elemento, &lt;App /&gt;)</code>: &quot;dá vida&quot; a um HTML que já veio pronto do servidor. É o que o Next.js usa.</li>
          <li><code>createPortal(filhos, destino)</code>: renderiza um pedaço da interface em outro lugar do DOM, como modais e tooltips.</li>
          <li><code>flushSync(fn)</code>: força o React a aplicar uma atualização imediatamente, sem esperar o lote.</li>
          <li><code>react-dom/server</code>: funções como <code>renderToReadableStream</code>, que geram HTML no servidor.</li>
        </ul>
        <CodigoExposto arquivo="src/components/ModalConfirmacao.tsx" codigo={codigoPortal} />
        <FichaTecnica
          titulo="React DOM"
          itens={[
            { rotulo: "Versão", valor: "19.x (a 19.3 saiu em setembro de 2026). Sempre use a MESMA versão de react e react-dom" },
            { rotulo: "Aplicação", valor: "Renderizar componentes React no navegador (DOM) e gerar HTML no servidor" },
            { rotulo: "Fabricante", valor: "Criado pela Meta (Facebook). Desde fevereiro de 2026, mantido pela React Foundation, ligada à Linux Foundation" },
            { rotulo: "Instalação", valor: "npm install react react-dom" },
          ]}
        />
      </Quadro>

      <Quadro id="react-router" titulo="React Router: o mapa das salas" etiqueta="Obra 2.4" tom="rosa">
        <p>
          Uma SPA tem um único HTML, mas o usuário espera endereços diferentes para cada tela
          (<code>/</code>, <code>/obras/42</code>). O React Router resolve isso: ele observa a
          URL, decide qual componente mostrar e troca o conteúdo <strong>sem recarregar a
          página</strong>, usando a History API do navegador.
        </p>
        <Fluxo
          legenda="O que acontece ao clicar em um <Link> do React Router"
          etapas={[
            { titulo: "Clique no <Link>", descricao: "O recarregamento padrão é cancelado" },
            { titulo: "history.pushState", descricao: "A URL muda sem nova requisição" },
            { titulo: "Matching", descricao: "A URL é comparada com a lista de rotas" },
            { titulo: "Loader", descricao: "Busca os dados da rota (Data Mode)" },
            { titulo: "<Outlet />", descricao: "O componente da rota é renderizado" },
          ]}
        />
        <h3 className="font-serif text-xl font-semibold">Três modos de uso</h3>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Declarative Mode:</strong> o jeito clássico, com <code>&lt;BrowserRouter&gt;</code>,{" "}
            <code>&lt;Routes&gt;</code> e <code>&lt;Route&gt;</code> no JSX. Cuida só de URL e
            componentes; os dados você busca por conta própria.
          </li>
          <li>
            <strong>Data Mode:</strong> as rotas viram um objeto criado com{" "}
            <code>createBrowserRouter</code>, e cada rota pode ter um <code>loader</code> (busca
            dados antes de renderizar) e uma <code>action</code> (trata envios de formulário).
            É o modo mostrado nos exemplos abaixo.
          </li>
          <li>
            <strong>Framework Mode:</strong> o React Router vira um framework completo, com
            plugin do Vite, rotas por arquivo e renderização no servidor. É a evolução do antigo
            framework Remix.
          </li>
        </ul>
        <CodigoExposto arquivo="src/router.tsx" codigo={codigoRouter} />
        <div className="grid gap-4 lg:grid-cols-2">
          <CodigoExposto arquivo="src/main.tsx" codigo={codigoMainRouter} />
          <CodigoExposto arquivo="src/layouts/LayoutMuseu.tsx" codigo={codigoLayout} />
        </div>
        <CodigoExposto arquivo="src/pages/ObraPage.tsx" codigo={codigoObraPage} />
        <GuiaDoVisitante pergunta="react-router ou react-router-dom?">
          Até a versão 6 existiam dois pacotes: <code>react-router</code> (o núcleo) e{" "}
          <code>react-router-dom</code> (a parte para navegador). Na versão 7 tudo foi juntado
          em <code>react-router</code>, e o <code>react-router-dom</code> virou apenas um
          atalho. Na versão 8 esse atalho foi removido. Em projetos novos, instale só{" "}
          <code>react-router</code>. Se você ler um tutorial antigo com{" "}
          <code>react-router-dom</code>, troque o import.
        </GuiaDoVisitante>
        <FichaTecnica
          titulo="React Router"
          itens={[
            { rotulo: "Versão", valor: "8.x (8.0.0 lançada em 17 de junho de 2026). Exige React 19.2.7+ e Node 22.22+" },
            { rotulo: "Aplicação", valor: "Roteamento de SPAs (mapear URLs para componentes), carregamento de dados por rota e, no Framework Mode, SSR" },
            { rotulo: "Fabricante", valor: "Equipe Remix (organização remix-run), criadores Michael Jackson e Ryan Florence. A empresa Remix foi comprada pela Shopify em 2022; o projeto adota governança aberta" },
            { rotulo: "Instalação", valor: "npm install react-router" },
          ]}
        />
      </Quadro>
    </>
  );
}
