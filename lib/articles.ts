export type Article = {
  slug: string;
  titre: string;
  categorie: string;
  resume: string;
  image: string;
  contenu: string[]; // paragraphes
  produitsLies: string[]; // slugs de produits à afficher en fin d'article
};

export const articles: Article[] = [
  {
    slug: "ranger-petit-salon",
    titre: "7 idées pour ranger un petit salon sans l'encombrer",
    categorie: "Salon",
    resume:
      "Des solutions verticales et modulables pour gagner de la place sans sacrifier le style.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800",
    contenu: [
      "Dans un petit salon, chaque centimètre compte. La première règle est de penser en hauteur plutôt qu'en surface : des étagères murales flottantes libèrent le sol tout en offrant du rangement visible pour les livres, plantes et objets déco.",
      "Ensuite, misez sur des meubles à double fonction : une table basse avec rangement intégré, un pouf coffre, ou un canapé avec coffre sous l'assise. Ces solutions évitent d'ajouter des meubles de rangement supplémentaires qui grignotent l'espace au sol.",
      "Les paniers en osier ou en tissu sont vos meilleurs alliés pour regrouper les petits objets (télécommandes, chargeurs, magazines) sans créer de désordre visuel. Glissés sous une console ou une étagère basse, ils rangent sans s'imposer.",
      "Enfin, les boîtes de rangement empilables et transparentes permettent d'optimiser les recoins peu accessibles (dessous de meuble TV, placard bas) tout en gardant une vue claire sur leur contenu.",
    ],
    produitsLies: ["etageres-murales-flottantes", "panier-osier-rangement", "boites-rangement-empilables"],
  },
  {
    slug: "organiser-tiroir-cuisine",
    titre: "Comment organiser durablement un tiroir de cuisine",
    categorie: "Cuisine",
    resume:
      "La méthode simple pour que couverts, ustensiles et emballages restent rangés au fil des semaines.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=800",
    contenu: [
      "Un tiroir de cuisine bien rangé ne le reste que si le système est plus simple que le désordre. La clé : un organiseur modulable dont vous ajustez les compartiments à la taille réelle de vos objets, plutôt qu'un séparateur fixe qui ne correspond jamais parfaitement.",
      "Regroupez par fréquence d'usage : les ustensiles du quotidien à l'avant, ceux plus rares (emporte-pièces, thermomètre) au fond. Cette logique réduit le temps de recherche et évite que tout finisse mélangé après quelques jours.",
      "Pour les tiroirs à emballages (sacs, films, papier alu), une séparation verticale façon classeur évite l'effet 'boîte à chaussures' où tout s'entasse en vrac.",
      "Un dernier conseil qui change tout sur la durée : une étiqueteuse portable pour marquer chaque compartiment. Cela aide surtout le reste de la famille à remettre les objets au bon endroit — la vraie raison pour laquelle un rangement se dégrade avec le temps.",
    ],
    produitsLies: ["organiseur-tiroir-modulable", "etiqueteuse-portable"],
  },
  {
    slug: "gagner-place-placard-vetements",
    titre: "Gagner de la place dans un placard à vêtements sans déménager",
    categorie: "Chambre",
    resume:
      "Les astuces de compression et d'organisation verticale pour un placard deux fois plus grand.",
    image:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800",
    contenu: [
      "Le placard qui déborde n'a souvent pas un problème de taille, mais d'organisation. Première étape : trier par saison. Les vêtements hors-saison n'ont rien à faire dans l'espace principal.",
      "Les housses sous-vide sont particulièrement efficaces pour les couettes, pulls épais et vêtements hors-saison : elles réduisent le volume de stockage de 70 à 80 % et protègent en même temps contre l'humidité et les mites.",
      "Pour l'espace restant, une penderie organisée verticalement (par type de vêtement, puis par couleur) rend le rangement quotidien plus rapide et évite l'effet 'tout est mélangé' après une semaine.",
      "Les étagères modulables ou boîtes empilables en haut de placard permettent enfin de récupérer un espace souvent perdu : celui au-dessus de la barre de penderie.",
    ],
    produitsLies: ["sous-vide-rangement-vetements", "boites-rangement-empilables"],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
