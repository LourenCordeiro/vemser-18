// Fonte única das rotas do museu.
// Header, Footer e a página inicial leem esta lista,
// então para criar uma sala nova basta adicionar um item aqui + a pasta em app/.

export type Sala = {
  href: string;
  nome: string;        // texto curto do menu
  titulo: string;      // título completo da sala
  numeral: string;     // numeração romana, estilo placa de museu
  resumo: string;
};

export const salas: Sala[] = [
  {
    href: "/",
    nome: "Saguão",
    titulo: "Saguão de Entrada",
    numeral: "",
    resumo: "Mapa do museu e roteiro de visita.",
  },
  {
    href: "/transpilacao",
    nome: "TS → JS",
    titulo: "A Oficina do Transpilador",
    numeral: "I",
    resumo:
      "Como o TypeScript vira JavaScript: tokens, AST, checagem de tipos e emissão.",
  },
  {
    href: "/react-vite",
    nome: "React + Vite",
    titulo: "A Galeria do React Puro",
    numeral: "II",
    resumo:
      "A estrutura de um app React em Vite, o React DOM e o React Router.",
  },
  {
    href: "/nextjs",
    nome: "Next.js",
    titulo: "O Palácio do Next.js",
    numeral: "III",
    resumo:
      "App Router, Pages Router e a divisão entre Server e Client Components.",
  },
];
