# Museu do Código

Mini site didático em **Next.js (App Router) + React + Tailwind CSS v4**, com tema de museu
renascentista em tons pastel e azul claro. Cada sala explica um tema:

| Rota | Sala | Conteúdo |
|---|---|---|
| `/` | Saguão | Mapa do museu e making of do próprio site |
| `/transpilacao` | Sala I | Transpilação TypeScript → JavaScript |
| `/react-vite` | Sala II | React puro em Vite · React DOM · React Router |
| `/nextjs` | Sala III | App Router · Pages Router · Server e Client Components |

## Como rodar

```bash
npm install
npm run dev
# abra http://localhost:3000
```

## Estrutura

```
museu-do-codigo/
├── package.json            dependências e scripts
├── next.config.ts          configuração do Next (vazia: os padrões bastam)
├── postcss.config.mjs      liga o Tailwind v4 via PostCSS
├── tsconfig.json           regras do TypeScript + atalho "@/"
└── src/
    ├── app/                ← App Router: cada pasta com page.tsx é uma rota
    │   ├── layout.tsx      Root Layout (html, body, fontes, Header e Footer)
    │   ├── globals.css     Tailwind + paleta (@theme) + molduras
    │   ├── page.tsx        /
    │   ├── not-found.tsx   404
    │   ├── transpilacao/page.tsx
    │   ├── react-vite/page.tsx
    │   └── nextjs/page.tsx
    ├── components/
    │   ├── layout/         Header, Footer, NavLink (client)
    │   ├── museu/          peças reutilizáveis que recebem props
    │   └── ornamentos/     SVGs renascentistas
    └── lib/
        └── salas.ts        lista única de rotas (menu, rodapé e saguão)
```

## Requisitos atendidos

- **Header e Footer**: `src/components/layout/`. O Header tem cornija com dentículos e volutas;
  o Footer tem friso de óvulos e dardos, colunas jônicas e base em degraus.
- **Link**: `next/link` no Header, Footer, NavLink, CartaoSala, not-found e nas âncoras das salas.
- **Props**: todos os componentes de `components/museu` são tipados e recebem props
  (`Quadro`, `Fluxo`, `Arvore`, `CodigoExposto`, `FichaTecnica`, `Comparativo`, `SalaHero`,
  `CartaoSala`, `GuiaDoVisitante`).
- **4+ rotas**: `/`, `/transpilacao`, `/react-vite`, `/nextjs` (+ 404).
- **App Router**: pasta `src/app`, `layout.tsx`, `metadata`, `not-found.tsx`.
- **Tailwind**: v4, com a paleta definida em `@theme` dentro de `globals.css`.
