// ⚠️ Remplace "TON-TAG-20" par ton vrai identifiant Amazon Associates (ex: rangeo-fr-21)
// C'est LE seul endroit où tes vrais liens Amazon apparaissent dans tout le site.
// Le reste du site n'utilise jamais ces liens directement : il pointe vers /go/[slug].

export type Produit = {
  slug: string; // utilisé dans l'URL /go/[slug]
  nom: string;
  lienAmazon: string;
  prixIndicatif: string;
  image: string;
};

export const produits: Produit[] = [
  {
    slug: "boites-rangement-empilables",
    nom: "Boîtes de rangement empilables transparentes",
    lienAmazon: "https://www.amazon.fr/dp/EXEMPLE1?tag=TON-TAG-20",
    prixIndicatif: "≈ 25-35 €",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800",
  },
  {
    slug: "etageres-murales-flottantes",
    nom: "Étagères murales flottantes en bois",
    lienAmazon: "https://www.amazon.fr/dp/EXEMPLE2?tag=TON-TAG-20",
    prixIndicatif: "≈ 20-40 €",
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?q=80&w=800",
  },
  {
    slug: "organiseur-tiroir-modulable",
    nom: "Organiseur de tiroir modulable",
    lienAmazon: "https://www.amazon.fr/dp/EXEMPLE3?tag=TON-TAG-20",
    prixIndicatif: "≈ 12-18 €",
    image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=800",
  },
  {
    slug: "panier-osier-rangement",
    nom: "Panier en osier avec poignées",
    lienAmazon: "https://www.amazon.fr/dp/EXEMPLE4?tag=TON-TAG-20",
    prixIndicatif: "≈ 15-25 €",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=800",
  },
  {
    slug: "etiqueteuse-portable",
    nom: "Étiqueteuse portable",
    lienAmazon: "https://www.amazon.fr/dp/EXEMPLE5?tag=TON-TAG-20",
    prixIndicatif: "≈ 20-30 €",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=800",
  },
  {
    slug: "sous-vide-rangement-vetements",
    nom: "Housses sous-vide pour vêtements",
    lienAmazon: "https://www.amazon.fr/dp/EXEMPLE6?tag=TON-TAG-20",
    prixIndicatif: "≈ 10-20 €",
    image: "https://images.unsplash.com/photo-1489274495757-95c7c837b101?q=80&w=800",
  },
];

export function getProduit(slug: string) {
  return produits.find((p) => p.slug === slug);
}
