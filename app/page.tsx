import Image from "next/image";
import Link from "next/link";
import { produits } from "@/lib/produits";
import { articles } from "@/lib/articles";

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-6">
      {/* Hero */}
      <section className="py-16 md:py-24 border-b border-line">
        <span className="label-tag">Étagère n°1 · Entrée</span>
        <h1 className="font-display text-4xl md:text-6xl font-semibold mt-5 max-w-2xl leading-[1.05]">
          Chaque objet a sa place. On vous montre laquelle.
        </h1>
        <p className="mt-5 max-w-lg text-ink/70 font-body text-lg">
          Guides pratiques et sélections testées pour ranger la maison sans se
          ruiner ni se compliquer la vie.
        </p>
      </section>

      {/* Sélections produits */}
      <section className="py-16" id="selections">
        <span className="label-tag">Étagère n°2 · Sélections</span>
        <h2 className="font-display text-3xl font-semibold mt-4 mb-8">
          Nos essentiels du rangement
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {produits.map((p) => (
            <a
              key={p.slug}
              href={`/go/${p.slug}`}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="group block"
            >
              <div className="aspect-square relative overflow-hidden rounded-sm bg-white">
                <Image
                  src={p.image}
                  alt={p.nom}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="font-body text-sm font-medium mt-3 leading-snug">
                {p.nom}
              </p>
              <p className="font-label text-xs text-dust mt-1">
                {p.prixIndicatif} — voir sur Amazon
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Guides / articles */}
      <section className="py-16 border-t border-line" id="guides">
        <span className="label-tag">Étagère n°3 · Guides</span>
        <h2 className="font-display text-3xl font-semibold mt-4 mb-8">
          Derniers articles
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((a) => (
            <Link key={a.slug} href={`/blog/${a.slug}`} className="group">
              <div className="aspect-[4/3] relative overflow-hidden rounded-sm bg-white mb-4">
                <Image
                  src={a.image}
                  alt={a.titre}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="label-tag mb-2">{a.categorie}</span>
              <h3 className="font-display text-xl font-semibold mt-2 leading-snug">
                {a.titre}
              </h3>
              <p className="text-sm text-ink/70 mt-1">{a.resume}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
