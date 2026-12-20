// Rota "/transpilacao" — Sala I.
import type { Metadata } from "next";
import { SalaHero } from "@/components/museu/SalaHero";
import { Quadro } from "@/components/museu/Quadro";
import { Fluxo } from "@/components/museu/Fluxo";
import { Arvore } from "@/components/museu/Arvore";
import { CodigoExposto } from "@/components/museu/CodigoExposto";
import { Comparativo } from "@/components/museu/Comparativo";
import { FichaTecnica } from "@/components/museu/FichaTecnica";
import { GuiaDoVisitante } from "@/components/museu/GuiaDoVisitante";

export const metadata: Metadata = { title: "Sala I · Transpilação TS → JS" };

// ---- Peças de código expostas nesta sala ----

const codigoTs = `
// src/services/acervo.service.ts
export enum StatusObra {
  EmExposicao = "EM_EXPOSICAO",
  EmRestauracao = "EM_RESTAURACAO",
}

export interface Obra {
  id: string;
  titulo: string;
  autor?: { nome: string };
  status: StatusObra;
}

export class AcervoService {
  constructor(private readonly baseUrl: string) {}

  async buscarObra(id: string): Promise<Obra> {
    const resposta = await fetch(\`\${this.baseUrl}/obras/\${id}\`);
    if (!resposta.ok) {
      throw new Error(\`Falha ao buscar obra \${id}: HTTP \${resposta.status}\`);
    }
    return (await resposta.json()) as Obra;
  }

  nomeDoAutor(obra: Obra): string {
    return obra.autor?.nome ?? "Autoria desconhecida";
  }
}
`;

const codigoJs = `
// dist/services/acervo.service.js  (target: ES2022)
export var StatusObra;
(function (StatusObra) {
    StatusObra["EmExposicao"] = "EM_EXPOSICAO";
    StatusObra["EmRestauracao"] = "EM_RESTAURACAO";
})(StatusObra || (StatusObra = {}));

export class AcervoService {
    baseUrl;
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
    }
    async buscarObra(id) {
        const resposta = await fetch(\`\${this.baseUrl}/obras/\${id}\`);
        if (!resposta.ok) {
            throw new Error(\`Falha ao buscar obra \${id}: HTTP \${resposta.status}\`);
        }
        return (await resposta.json());
    }
    nomeDoAutor(obra) {
        return obra.autor?.nome ?? "Autoria desconhecida";
    }
}
//# sourceMappingURL=acervo.service.js.map
`;

const codigoEs2015 = `
// O mesmo método, mas com "target": "ES2015"
nomeDoAutor(obra) {
    var _a, _b;
    return (_b = (_a = obra.autor) === null || _a === void 0 ? void 0 : _a.nome) !== null
        && _b !== void 0 ? _b : "Autoria desconhecida";
}
`;

const codigoTsconfig = `
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",          // versão do JavaScript gerado
    "module": "NodeNext",        // formato dos imports/exports gerados
    "strict": true,              // liga todas as checagens rígidas de tipo
    "outDir": "dist",            // onde os .js serão escritos
    "sourceMap": true,           // gera .js.map para depurar o .ts original
    "declaration": true,         // gera .d.ts (só os tipos, para quem usa sua lib)
    "isolatedModules": true,     // garante que cada arquivo pode ser transpilado sozinho
    "erasableSyntaxOnly": false  // se true, proíbe sintaxe TS que gera código (o enum acima daria erro)
  },
  "include": ["src"]
}
`;

const tokens = ["const", "precoFinal", ":", "number", "=", "precoBase", "*", "0.9", ";"];

export default function TranspilacaoPage() {
  return (
    <>
      <SalaHero
        numeral="I"
        titulo="A Oficina do Transpilador"
        subtitulo="O navegador e o Node.js só entendem JavaScript. Nesta sala você vê, etapa por etapa, como um arquivo .ts é lido, conferido e reescrito como .js."
      />

      <Quadro titulo="O que é transpilar?" etiqueta="Obra 1.1">
        <p>
          <strong>Compilar</strong> costuma significar transformar código de alto nível em
          algo de nível mais baixo (por exemplo, C em código de máquina).{" "}
          <strong>Transpilar</strong> é um caso especial: a transformação acontece entre duas
          linguagens do <em>mesmo nível</em> de abstração. TypeScript → JavaScript é o exemplo
          clássico. A própria Microsoft chama o <code>tsc</code> de compilador, e os dois termos
          aparecem misturados na documentação.
        </p>
        <p>
          A ideia central é o <strong>apagamento de tipos</strong> (<em>type erasure</em>):
          anotações como <code>: string</code>, <code>interface</code> e <code>type</code>{" "}
          existem só enquanto você escreve. Elas servem para o editor e o compilador te
          avisarem dos erros. No arquivo final, simplesmente desaparecem, e por isso não
          deixam o programa mais lento.
        </p>
        <GuiaDoVisitante pergunta="se os tipos somem, eles protegem o quê?">
          Eles protegem o <strong>momento de desenvolvimento</strong>. Um dado que chega de uma
          API em produção não é verificado pelo TypeScript, porque nessa hora só existe
          JavaScript rodando. Para validar dados em tempo de execução, usamos bibliotecas como
          Zod ou class-validator. Os tipos dizem o que você <em>espera</em>; a validação confere
          o que <em>chegou</em>.
        </GuiaDoVisitante>
      </Quadro>

      <Quadro titulo="A linha de montagem do compilador" etiqueta="Obra 1.2" tom="lavanda">
        <p>
          O <code>tsc</code> trabalha em cinco etapas. As duas primeiras entendem o texto, a
          terceira e a quarta entendem o significado, e a última escreve o resultado.
        </p>
        <Fluxo
          legenda="Pipeline interno do compilador TypeScript"
          etapas={[
            { titulo: "Scanner", descricao: "Quebra o texto em tokens (palavras)" },
            { titulo: "Parser", descricao: "Monta a AST, a árvore da sintaxe" },
            { titulo: "Binder", descricao: "Liga cada nome à sua declaração" },
            { titulo: "Checker", descricao: "Confere se os tipos combinam" },
            { titulo: "Emitter", descricao: "Escreve .js, .d.ts e .map" },
          ]}
        />

        <h3 className="font-serif text-xl font-semibold">1. Scanner: o texto vira tokens</h3>
        <p>
          A linha <code>const precoFinal: number = precoBase * 0.9;</code> é lida caractere por
          caractere e separada em pedaços com significado:
        </p>
        <ul className="flex flex-wrap gap-2" aria-label="Tokens">
          {tokens.map((token, i) => (
            <li key={`${token}-${i}`} className="rounded border border-ceu-300 bg-marfim px-2 py-1 font-mono text-sm">
              {token}
            </li>
          ))}
        </ul>

        <h3 className="font-serif text-xl font-semibold">2. Parser: os tokens viram uma árvore</h3>
        <p>
          A <strong>AST</strong> (<em>Abstract Syntax Tree</em>) organiza os tokens em uma
          hierarquia. É sobre essa árvore que todas as outras etapas trabalham.
        </p>
        <Arvore
          legenda="AST simplificada da linha acima. O nó NumberKeyword é o tipo, e será descartado na emissão."
          raiz={{
            rotulo: "VariableStatement",
            tipo: "ast",
            filhos: [
              {
                rotulo: "VariableDeclaration",
                tipo: "ast",
                filhos: [
                  { rotulo: "Identifier · precoFinal", tipo: "ast" },
                  { rotulo: "NumberKeyword", tipo: "ast", nota: "← anotação de tipo (será apagada)" },
                  {
                    rotulo: "BinaryExpression · *",
                    tipo: "ast",
                    filhos: [
                      { rotulo: "Identifier · precoBase", tipo: "ast" },
                      { rotulo: "NumericLiteral · 0.9", tipo: "ast" },
                    ],
                  },
                ],
              },
            ],
          }}
        />

        <h3 className="font-serif text-xl font-semibold">3 e 4. Binder e Checker: o significado</h3>
        <p>
          O <strong>Binder</strong> cria uma tabela de símbolos: descobre que{" "}
          <code>precoBase</code> foi declarado em outro lugar e guarda essa ligação. O{" "}
          <strong>Checker</strong> usa essa tabela para conferir, por exemplo, se{" "}
          <code>precoBase</code> é mesmo um número. É a etapa mais pesada do processo.
        </p>

        <h3 className="font-serif text-xl font-semibold">5. Emitter: o JavaScript nasce</h3>
        <p>
          O Emitter percorre a AST, ignora os nós de tipo e escreve o texto final. Um detalhe
          que surpreende: <strong>por padrão, erros de tipo não impedem a emissão</strong>. O{" "}
          <code>tsc</code> avisa do erro e gera o <code>.js</code> mesmo assim, a menos que você
          ligue <code>noEmitOnError</code>.
        </p>
      </Quadro>

      <Quadro titulo="Antes e depois: um serviço real" etiqueta="Obra 1.3" tom="menta">
        <p>
          Compare um serviço que busca obras em uma API com o JavaScript gerado. Repare em
          três coisas: a <code>interface</code> some por completo; o <code>enum</code> vira um
          objeto de verdade; e o <code>private readonly</code> no construtor vira uma
          atribuição <code>this.baseUrl = baseUrl</code>.
        </p>
        <div className="grid gap-4 lg:grid-cols-2">
          <CodigoExposto arquivo="ENTRADA · acervo.service.ts" codigo={codigoTs} />
          <CodigoExposto arquivo="SAÍDA · acervo.service.js" codigo={codigoJs} />
        </div>
        <p>
          <code>enum</code> e <em>parameter properties</em> são exceções: são sintaxe do
          TypeScript que <strong>gera código</strong>, em vez de apenas sumir. Por isso
          ferramentas que só apagam tipos, como o modo nativo do Node.js, não as aceitam. A
          opção <code>erasableSyntaxOnly</code> avisa quando você usa esse tipo de sintaxe.
        </p>

        <h3 className="font-serif text-xl font-semibold">Downleveling: a mesma linha, outro alvo</h3>
        <p>
          A opção <code>target</code> define para qual versão do JavaScript o código é
          reescrito. Com <code>ES2022</code>, o <code>?.</code> e o <code>??</code> ficam como
          estão, porque já existem nessa versão. Com <code>ES2015</code>, o compilador precisa
          reescrevê-los com recursos antigos:
        </p>
        <CodigoExposto arquivo="SAÍDA · target ES2015" codigo={codigoEs2015} />
      </Quadro>

      <Quadro titulo="O painel de controle: tsconfig.json" etiqueta="Obra 1.4">
        <p>
          Todo o comportamento da transpilação é configurado neste arquivo. Os comentários
          explicam o papel de cada opção.
        </p>
        <CodigoExposto arquivo="tsconfig.json" codigo={codigoTsconfig} />
        <p>
          Com <code>sourceMap: true</code>, o compilador gera um arquivo <code>.map</code> que
          liga cada linha do <code>.js</code> à linha original do <code>.ts</code>. É graças a
          ele que o DevTools do navegador mostra o seu TypeScript quando você coloca um
          breakpoint.
        </p>
      </Quadro>

      <Quadro titulo="Quem faz esse trabalho no dia a dia?" etiqueta="Obra 1.5" tom="rosa">
        <p>
          Em projetos modernos, a tarefa costuma ser dividida em duas: uma ferramenta muito
          rápida só <strong>remove os tipos</strong>, e o <code>tsc</code> roda à parte apenas
          para <strong>checar</strong> (com <code>noEmit: true</code>).
        </p>
        <Comparativo
          colunas={["Aspecto", "tsc (TypeScript)", "Remove-tipos (SWC, Oxc, esbuild, Babel)"]}
          linhas={[
            ["Checa tipos?", "Sim", "Não, só apaga as anotações"],
            ["Velocidade", "Mais lento: entende o projeto inteiro", "Muito rápido: um arquivo por vez"],
            ["Gera .d.ts?", "Sim", "Em geral, não"],
            ["Onde aparece", "Scripts de CI e typecheck", "Vite usa Oxc; Next.js usa SWC"],
          ]}
        />
        <p>
          É por isso que existe a opção <code>isolatedModules</code>: ela garante que cada
          arquivo pode ser transpilado sozinho, sem que a ferramenta precise olhar o resto do
          projeto.
        </p>
        <FichaTecnica
          titulo="TypeScript"
          itens={[
            { rotulo: "Versão", valor: "7.0 (julho de 2026), a primeira com o compilador reescrito em Go" },
            { rotulo: "Aplicação", valor: "Adicionar tipos estáticos ao JavaScript e transpilar .ts/.tsx em .js" },
            { rotulo: "Fabricante", valor: "Microsoft (projeto open source)" },
            { rotulo: "Destaque", valor: "Builds completos de 8 a 12 vezes mais rápidos que no TypeScript 6" },
          ]}
        />
      </Quadro>
    </>
  );
}
