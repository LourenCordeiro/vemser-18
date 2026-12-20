// Rota "/nextjs" — Sala III.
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

export const metadata: Metadata = { title: "Sala III · Next.js" };

// ---- Peças de código expostas nesta sala ----

const codigoLayout = `
// app/obras/layout.tsx
// Envolve /obras e todas as sub-rotas (/obras/42, /obras/42/restauro...).
export default function ObrasLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="grid gap-8 md:grid-cols-[16rem_1fr]">
      <aside>{/* filtros por período, autor... */}</aside>
      <div>{children}</div>
    </section>
  );
}
`;

const codigoDinamica = `
// app/obras/[id]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Obra = { id: string; titulo: string; descricao: string };
type Props = { params: Promise<{ id: string }> }; // params é uma Promise desde o Next 15

async function buscarObra(id: string): Promise<Obra | null> {
  const resposta = await fetch(\`\${process.env.ACERVO_API_URL}/obras/\${id}\`, {
    next: { revalidate: 3600 }, // reaproveita a resposta por 1 hora
  });
  if (resposta.status === 404) return null;
  if (!resposta.ok) throw new Error(\`Falha ao buscar obra: HTTP \${resposta.status}\`);
  return resposta.json();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const obra = await buscarObra(id);
  return { title: obra?.titulo ?? "Obra não encontrada" };
}

export default async function ObraPage({ params }: Props) {
  const { id } = await params;
  const obra = await buscarObra(id);
  if (!obra) notFound(); // renderiza o not-found.tsx mais próximo

  return (
    <article>
      <h1>{obra.titulo}</h1>
      <p>{obra.descricao}</p>
    </article>
  );
}
`;

const codigoLoading = `
// app/obras/[id]/loading.tsx
// O Next envolve a page em <Suspense> e mostra isto enquanto ela carrega.
export default function Carregando() {
  return <div aria-busy="true" className="h-64 animate-pulse rounded-lg bg-slate-200" />;
}
`;

const codigoPages = `
// pages/obras/[id].tsx
import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import Head from "next/head";

type Obra = { id: string; titulo: string; descricao: string };

// Roda NO SERVIDOR a cada requisição. O retorno vira as props da página.
export const getServerSideProps = (async ({ params }) => {
  const resposta = await fetch(\`\${process.env.ACERVO_API_URL}/obras/\${params?.id}\`);
  if (resposta.status === 404) return { notFound: true };
  if (!resposta.ok) throw new Error(\`Falha ao buscar obra: HTTP \${resposta.status}\`);

  const obra: Obra = await resposta.json();
  return { props: { obra } };
}) satisfies GetServerSideProps<{ obra: Obra }>;

// O componente em si roda no servidor (HTML) E no navegador (hidratação).
export default function ObraPage({ obra }: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <Head>
        <title>{obra.titulo}</title>
      </Head>
      <h1>{obra.titulo}</h1>
      <p>{obra.descricao}</p>
    </>
  );
}
`;

const codigoServer = `
// app/obras/page.tsx — Server Component (não tem "use client")
import { BotaoFavoritar } from "@/components/BotaoFavoritar";

type Obra = { id: string; titulo: string; favoritada: boolean };

async function listarObras(): Promise<Obra[]> {
  // Roda só no servidor: a variável de ambiente e a URL interna nunca vão para o navegador
  const resposta = await fetch(\`\${process.env.ACERVO_API_URL}/obras\`, {
    next: { revalidate: 300 },
  });
  if (!resposta.ok) throw new Error(\`Falha ao listar obras: HTTP \${resposta.status}\`);
  return resposta.json();
}

export default async function ObrasPage() {
  const obras = await listarObras();

  return (
    <ul>
      {obras.map((obra) => (
        <li key={obra.id}>
          {obra.titulo}
          {/* Fronteira: daqui para dentro, o código também roda no navegador */}
          <BotaoFavoritar obraId={obra.id} favoritada={obra.favoritada} />
        </li>
      ))}
    </ul>
  );
}
`;

const codigoClient = `
// components/BotaoFavoritar.tsx — Client Component
"use client";

import { useOptimistic, useTransition } from "react";
import { alternarFavorito } from "@/app/actions/favoritos";

type BotaoFavoritarProps = { obraId: string; favoritada: boolean };

export function BotaoFavoritar({ obraId, favoritada }: BotaoFavoritarProps) {
  const [favoritadaNaTela, setFavoritadaNaTela] = useOptimistic(favoritada);
  const [pendente, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      setFavoritadaNaTela(!favoritadaNaTela); // atualiza a tela na hora
      await alternarFavorito(obraId);          // confirma no servidor
    });
  }

  return (
    <button onClick={handleClick} disabled={pendente} aria-pressed={favoritadaNaTela}>
      {favoritadaNaTela ? "★ Favoritada" : "☆ Favoritar"}
    </button>
  );
}
`;

const codigoAction = `
// app/actions/favoritos.ts — Server Function
"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function alternarFavorito(obraId: string) {
  const sessao = (await cookies()).get("sessao")?.value;
  if (!sessao) throw new Error("Visitante não autenticado");

  const resposta = await fetch(\`\${process.env.ACERVO_API_URL}/favoritos/\${obraId}\`, {
    method: "POST",
    headers: { Authorization: \`Bearer \${sessao}\` },
  });
  if (!resposta.ok) throw new Error(\`Falha ao favoritar: HTTP \${resposta.status}\`);

  revalidatePath("/obras"); // descarta o cache da lista para refletir a mudança
}
`;

export default function NextjsPage() {
  return (
    <>
      <SalaHero
        numeral="III"
        titulo="O Palácio do Next.js"
        subtitulo="O Next.js é um framework construído em cima do React. Ele decide como as rotas são organizadas, onde cada componente roda (servidor ou navegador) e como os dados são buscados. Este próprio museu foi construído com ele."
      />

      <nav aria-label="Nesta sala" className="mb-10 flex flex-wrap justify-center gap-3 text-sm">
        {[
          { href: "#framework", rotulo: "O framework" },
          { href: "#app-router", rotulo: "App Router" },
          { href: "#pages-router", rotulo: "Pages Router" },
          { href: "#server-client", rotulo: "Server × Client" },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="rounded-full border border-ouro bg-marfim px-4 py-1 text-ceu-800 hover:bg-ouro-claro">
            {item.rotulo}
          </Link>
        ))}
      </nav>

      <Quadro id="framework" titulo="De biblioteca a framework" etiqueta="Obra 3.1">
        <p>
          Na Sala II, você precisou escolher sozinho a ferramenta de build (Vite), o roteador
          (React Router) e a forma de buscar dados. O Next.js já traz essas decisões tomadas e
          adiciona algo que o React com Vite não tem: <strong>renderização no servidor</strong>.
          Em vez de enviar um HTML vazio, o servidor envia a página já montada.
        </p>
        <Comparativo
          colunas={["Aspecto", "React + Vite (SPA)", "Next.js"]}
          linhas={[
            ["Rotas", "Biblioteca extra (React Router)", "Pastas e arquivos (file-system routing)"],
            ["Onde renderiza", "Só no navegador (CSR)", "Servidor e navegador (SSR, SSG, ISR, CSR)"],
            ["HTML inicial", "Vazio: <div id=\"root\">", "Com o conteúdo já pronto"],
            ["Backend", "Projeto separado", "Route Handlers e Server Functions no mesmo projeto"],
            ["Ferramentas", "Vite + Rolldown + Oxc", "Turbopack + SWC"],
          ]}
        />
        <FichaTecnica
          titulo="Next.js"
          itens={[
            { rotulo: "Versão", valor: "16.x (16.0 em outubro de 2025; a linha 16 segue recebendo minors, como a 16.5)" },
            { rotulo: "Aplicação", valor: "Framework React full-stack: rotas por arquivo, renderização no servidor, cache e otimizações de imagem e fonte" },
            { rotulo: "Fabricante", valor: "Vercel, com a comunidade open source" },
            { rotulo: "Por dentro", valor: "Turbopack (bundler em Rust, padrão desde a v16) e SWC (transpila TS/JSX)" },
          ]}
        />
      </Quadro>

      <Quadro id="app-router" titulo="App Router: pastas que viram endereços" etiqueta="Obra 3.2" tom="lavanda">
        <p>
          O <strong>App Router</strong> é o sistema de rotas atual do Next.js, estável desde a
          versão 13.4. Ele vive na pasta <code>app/</code>, e a regra é simples:{" "}
          <strong>cada pasta é um trecho da URL</strong>, e só vira página se tiver um arquivo{" "}
          <code>page.tsx</code> dentro. Outros nomes de arquivo têm papéis especiais:
        </p>
        <Arvore
          legenda="Convenções de arquivo do App Router"
          raiz={{
            rotulo: "app/",
            tipo: "pasta",
            filhos: [
              { rotulo: "layout.tsx", tipo: "arquivo", nota: "Root Layout com <html> e <body> (obrigatório)" },
              { rotulo: "page.tsx", tipo: "arquivo", nota: "→ /" },
              { rotulo: "not-found.tsx", tipo: "arquivo", nota: "página 404" },
              {
                rotulo: "obras/",
                tipo: "pasta",
                filhos: [
                  { rotulo: "layout.tsx", tipo: "arquivo", nota: "layout só da seção /obras" },
                  { rotulo: "page.tsx", tipo: "arquivo", nota: "→ /obras" },
                  {
                    rotulo: "[id]/",
                    tipo: "pasta",
                    nota: "segmento dinâmico",
                    filhos: [
                      { rotulo: "page.tsx", tipo: "arquivo", nota: "→ /obras/42" },
                      { rotulo: "loading.tsx", tipo: "arquivo", nota: "tela de carregamento automática" },
                      { rotulo: "error.tsx", tipo: "arquivo", nota: "captura erros da rota" },
                    ],
                  },
                ],
              },
              { rotulo: "(institucional)/sobre/page.tsx", tipo: "arquivo", nota: "→ /sobre (o grupo entre parênteses não entra na URL)" },
              { rotulo: "api/obras/route.ts", tipo: "arquivo", nota: "→ endpoint GET/POST /api/obras" },
              { rotulo: "_componentes/", tipo: "pasta", nota: "pasta privada: o _ impede que vire rota" },
            ],
          }}
        />
        <p>
          Os <strong>layouts são aninhados</strong>: ao abrir <code>/obras/42</code>, o Next.js
          monta <code>app/layout.tsx</code> → <code>app/obras/layout.tsx</code> →{" "}
          <code>app/obras/[id]/page.tsx</code>, um dentro do outro. Ao navegar entre obras, só a
          página interna é trocada; os layouts permanecem, sem perder estado.
        </p>
        <Fluxo
          legenda="O caminho de uma requisição para /obras/42 no App Router"
          etapas={[
            { titulo: "Requisição", descricao: "O navegador pede /obras/42" },
            { titulo: "Matching", descricao: "app/obras/[id] casa, com id = \"42\"" },
            { titulo: "Server Components", descricao: "Layouts e page rodam no servidor e buscam dados" },
            { titulo: "HTML + RSC Payload", descricao: "Chega a página pronta e a descrição da árvore" },
            { titulo: "Hidratação", descricao: "Só os Client Components ganham JavaScript" },
          ]}
        />
        <CodigoExposto arquivo="app/obras/layout.tsx" codigo={codigoLayout} />
        <CodigoExposto arquivo="app/obras/[id]/page.tsx" codigo={codigoDinamica} />
        <CodigoExposto arquivo="app/obras/[id]/loading.tsx" codigo={codigoLoading} />
        <GuiaDoVisitante pergunta="por que a página pode ser async?">
          No App Router, as páginas são <strong>Server Components</strong> por padrão. Como
          rodam no servidor, podem ser funções <code>async</code> e usar <code>await</code>{" "}
          direto no corpo: buscar dados, ler um banco, chamar uma API interna. Não é preciso{" "}
          <code>useEffect</code> nem estado de carregamento manual, porque o{" "}
          <code>loading.tsx</code> cuida disso.
        </GuiaDoVisitante>
      </Quadro>

      <Quadro id="pages-router" titulo="Pages Router: a ala clássica" etiqueta="Obra 3.3" tom="menta">
        <p>
          O <strong>Pages Router</strong> é o sistema original do Next.js, usado até a chegada
          do App Router. Ele continua suportado e aparece em muitos projetos em produção, mas
          a recomendação para projetos novos é o App Router. Aqui, as rotas ficam na pasta{" "}
          <code>pages/</code> e <strong>cada arquivo é uma rota</strong>.
        </p>
        <Arvore
          legenda="Estrutura típica do Pages Router"
          raiz={{
            rotulo: "pages/",
            tipo: "pasta",
            filhos: [
              { rotulo: "_app.tsx", tipo: "arquivo", nota: "envolve todas as páginas (layout global)" },
              { rotulo: "_document.tsx", tipo: "arquivo", nota: "personaliza <html> e <body>" },
              { rotulo: "index.tsx", tipo: "arquivo", nota: "→ /" },
              { rotulo: "404.tsx", tipo: "arquivo", nota: "página não encontrada" },
              {
                rotulo: "obras/",
                tipo: "pasta",
                filhos: [
                  { rotulo: "index.tsx", tipo: "arquivo", nota: "→ /obras" },
                  { rotulo: "[id].tsx", tipo: "arquivo", nota: "→ /obras/42" },
                ],
              },
              { rotulo: "api/obras.ts", tipo: "arquivo", nota: "→ endpoint /api/obras" },
            ],
          }}
        />
        <p>
          A busca de dados acontece em funções especiais exportadas pela página, que rodam no
          servidor e entregam o resultado como <strong>props</strong> para o componente:
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li><code>getServerSideProps</code>: roda a cada requisição (SSR).</li>
          <li><code>getStaticProps</code>: roda no build e gera HTML estático (SSG), com <code>revalidate</code> opcional (ISR).</li>
          <li><code>getStaticPaths</code>: diz quais páginas dinâmicas gerar no build.</li>
        </ul>
        <CodigoExposto arquivo="pages/obras/[id].tsx" codigo={codigoPages} />
        <Comparativo
          colunas={["Aspecto", "App Router (app/)", "Pages Router (pages/)"]}
          linhas={[
            ["O que vira rota", "Pasta com page.tsx", "Qualquer arquivo da pasta"],
            ["Componente padrão", "Server Component", "Componente comum (roda no servidor e hidrata no cliente)"],
            ["Busca de dados", "async/await direto no componente", "getServerSideProps / getStaticProps"],
            ["Layouts", "layout.tsx aninhados por pasta", "Um _app.tsx global (aninhar exige código manual)"],
            ["Loading e erro", "loading.tsx e error.tsx por rota", "Feito à mão"],
            ["<head>", "export const metadata", "Componente <Head>"],
            ["Endpoints", "route.ts (Web Request/Response)", "pages/api/* (req, res estilo Node)"],
          ]}
        />
        <GuiaDoVisitante pergunta="posso usar os dois ao mesmo tempo?">
          Sim. Um projeto pode ter <code>app/</code> e <code>pages/</code> juntos, o que permite
          migrar aos poucos. A única regra é não ter a mesma rota nos dois lugares. Nesse
          caso o build falha avisando do conflito.
        </GuiaDoVisitante>
      </Quadro>

      <Quadro id="server-client" titulo="Server Components e Client Components" etiqueta="Obra 3.4" tom="rosa">
        <p>
          No App Router, todo componente é um <strong>Server Component</strong> até que você diga
          o contrário. Ele roda apenas no servidor, e o navegador recebe só o resultado (HTML),
          sem o código do componente. Isso deixa o JavaScript enviado ao usuário menor e
          permite acessar banco de dados e segredos com segurança.
        </p>
        <p>
          Quando um componente precisa de <strong>interatividade</strong> (cliques, estado,
          efeitos, APIs do navegador), colocamos <code>&quot;use client&quot;</code> no topo do
          arquivo. Isso cria uma <strong>fronteira</strong>: esse componente e tudo o que ele
          importa passam a ser enviados ao navegador e hidratados.
        </p>
        <Arvore
          legenda="A árvore deste museu: 🏛️ roda só no servidor, 🖱️ também roda no navegador"
          raiz={{
            rotulo: "RootLayout (layout.tsx)",
            tipo: "server",
            filhos: [
              {
                rotulo: "Header",
                tipo: "server",
                filhos: [{ rotulo: "NavLink", tipo: "client", nota: "usa usePathname() para destacar a sala atual" }],
              },
              {
                rotulo: "NextjsPage (page.tsx)",
                tipo: "server",
                filhos: [
                  { rotulo: "Quadro, Fluxo, Arvore...", tipo: "server", nota: "só exibem conteúdo" },
                  {
                    rotulo: "GuiaDoVisitante",
                    tipo: "client",
                    nota: "useState para abrir/fechar",
                    filhos: [{ rotulo: "children (texto)", tipo: "server", nota: "renderizado no servidor e passado por dentro" }],
                  },
                ],
              },
              { rotulo: "Footer", tipo: "server" },
            ],
          }}
        />
        <Comparativo
          colunas={["Pode...", "Server Component", "Client Component"]}
          linhas={[
            ["Ser async e usar await", "Sim", "Não"],
            ["Acessar banco, arquivos e segredos (.env)", "Sim", "Não, o código vai para o navegador"],
            ["useState, useEffect, useContext", "Não", "Sim"],
            ["onClick, onChange e outros eventos", "Não", "Sim"],
            ["window, localStorage, geolocalização", "Não", "Sim"],
            ["Aumenta o JavaScript enviado", "Não", "Sim"],
          ]}
        />
        <h3 className="font-serif text-xl font-semibold">Regras da fronteira</h3>
        <ul className="list-disc space-y-1 pl-6">
          <li>Um Server Component pode importar e renderizar um Client Component.</li>
          <li>
            Um Client Component <strong>não pode importar</strong> um Server Component, mas pode
            recebê-lo pronto via <code>children</code> ou outra prop (como o{" "}
            <code>GuiaDoVisitante</code> desta página).
          </li>
          <li>
            As props que cruzam a fronteira precisam ser <strong>serializáveis</strong>: textos,
            números, objetos simples, arrays. Funções comuns não podem ser passadas, exceto
            Server Functions.
          </li>
          <li>
            Coloque o <code>&quot;use client&quot;</code> o mais &quot;para baixo&quot; possível na
            árvore: no botão, e não na página inteira.
          </li>
        </ul>
        <Fluxo
          legenda="O exemplo abaixo: lista vinda do servidor + botão interativo + ação no servidor"
          etapas={[
            { titulo: "ObrasPage", descricao: "Server: busca a lista na API" },
            { titulo: "BotaoFavoritar", descricao: "Client: recebe obraId por props" },
            { titulo: "Clique", descricao: "useOptimistic atualiza a tela na hora" },
            { titulo: "alternarFavorito", descricao: "Server Function grava na API" },
            { titulo: "revalidatePath", descricao: "A lista é renovada no próximo acesso" },
          ]}
        />
        <CodigoExposto arquivo="app/obras/page.tsx" codigo={codigoServer} />
        <div className="grid gap-4 lg:grid-cols-2">
          <CodigoExposto arquivo="components/BotaoFavoritar.tsx" codigo={codigoClient} />
          <CodigoExposto arquivo="app/actions/favoritos.ts" codigo={codigoAction} />
        </div>
        <GuiaDoVisitante pergunta={'"use server" é o contrário de "use client"?'}>
          Não. <code>&quot;use client&quot;</code> marca a fronteira de um{" "}
          <strong>componente</strong> que vai para o navegador. Já <code>&quot;use server&quot;</code>{" "}
          marca <strong>funções</strong> (Server Functions, também chamadas de Server Actions)
          que o navegador pode chamar como se fossem um endpoint. Server Components não
          precisam de diretiva nenhuma, porque já são o padrão. Para garantir que um arquivo
          nunca seja importado no cliente, use o pacote <code>server-only</code>.
        </GuiaDoVisitante>
      </Quadro>
    </>
  );
}
