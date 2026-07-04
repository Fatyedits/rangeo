import Image from "next/image";
import { notFound } from "next/navigation";
import { getArticle } from "@/lib/articles";
import { getProduit } from "@/lib/produits";

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  if (!article) return notFound();

  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <span className="label-tag">{article.categorie}</span>
      <h1 className="font-display text-4xl font-semibold mt-4 mb-6 leading-tight">
        {article.titre}
      </h1>

      <div className="aspect-[16/9] relative overflow-hidden rounded-sm bg-white mb-8">
        <Image src={article.image} alt={article.titre} fill className="object-cover" />
      </div>

      {/* Disclosure liée à cet article, en plus de celle du footer */}
      <p className="text-xs text-ink/60 italic mb-8">
        Cet article contient des liens affiliés Amazon. En tant que partenaire
        Amazon, je perçois une commission sur les achats éligibles, sans coût
        supplémentaire pour vous.
      </p>

      <div className="space-y-5 font-body text-[1.05rem] leading-relaxed text-ink/90">
        {article.contenu.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {article.produitsLies.length > 0 && (
        <div className="mt-14 border-t border-line pt-8">
          <span className="label-tag mb-4">Produits mentionnés</span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 mt-4">
            {article.produitsLies.map((slug) => {
              const p = getProduit(slug);
              if (!p) return null;
              return (
                <a
                  key={slug}
                  href={`/go/${slug}`}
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
                  <p className="text-sm font-medium mt-2 leading-snug">{p.nom}</p>
                  <p className="font-label text-xs text-dust mt-1">{p.prixIndicatif}</p>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </main>
  );
}
