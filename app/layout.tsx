import type { Metadata } from "next";
import { Fraunces, Inter, Space_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600", "700"],
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Rangeo — idées de rangement et organisation maison",
  description:
    "Des guides simples et des sélections de produits pour organiser chaque coin de la maison.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body
        className={`${fraunces.variable} ${inter.variable} ${spaceMono.variable} font-body`}
      >
        <header className="border-b border-line">
          <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
            <Link href="/" className="font-display text-2xl font-semibold text-ink">
              Rangeo
            </Link>
            <nav className="flex gap-6 text-sm font-body">
              <Link href="/#guides" className="hover:text-sage">Guides</Link>
              <Link href="/a-propos" className="hover:text-sage">À propos</Link>
            </nav>
          </div>
        </header>

        {children}

        <footer className="border-t border-line mt-20">
          <div className="max-w-5xl mx-auto px-6 py-8 text-xs text-ink/70 space-y-2">
            <p>
              Rangeo participe au programme Amazon Associates (Amazon EU
              Partenaires), un programme d&apos;affiliation conçu pour
              permettre à des sites de percevoir une rémunération grâce à la
              création de liens vers Amazon.fr.
            </p>
            <p>En tant que partenaire Amazon, je réalise des achats qualifiés.</p>
            <p className="flex gap-4 pt-1">
              <Link href="/mentions-legales" className="underline">
                Mentions légales &amp; confidentialité
              </Link>
              <span>© {new Date().getFullYear()} Rangeo</span>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
