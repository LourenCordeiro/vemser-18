import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

// next/font baixa a fonte no build e cria uma variável CSS (--font-...).
// Assim não há requisição extra ao Google quando o visitante abre o site.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Metadata API do App Router: gera as tags <title> e <meta> no <head>.
export const metadata: Metadata = {
  title: {
    default: "Museu do Código",
    template: "%s · Museu do Código",
  },
  description:
    "Um museu didático sobre TypeScript, React com Vite e Next.js.",
};

// Root Layout: envolve TODAS as rotas. Header e Footer ficam aqui,
// então não são recriados quando o visitante troca de página.
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="parede-museu flex min-h-screen flex-col font-sans text-ceu-900 antialiased">
        <Header />
        <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-12">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
