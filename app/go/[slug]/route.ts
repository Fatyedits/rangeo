import { NextRequest, NextResponse } from "next/server";
import { getProduit } from "@/lib/produits";

// Toute personne qui clique sur un lien "/go/xxx" sur ton site arrive ici,
// puis est redirigée (302 = temporaire) vers le vrai lien Amazon.
// Avantages : tes vrais liens ne sont jamais exposés dans le code visible du site,
// et tu peux compter/logger les clics ici plus tard si tu veux (analytics).
export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const produit = getProduit(params.slug);

  if (!produit) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // Ici tu pourrais ajouter un compteur de clics (ex: écrire dans une base de données)
  // avant la redirection finale.

  return NextResponse.redirect(produit.lienAmazon, { status: 302 });
}
