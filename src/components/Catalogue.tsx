import type { Produit } from "../types.ts";
import { CarteProduit } from "./CarteProduit.tsx";

type CatalogueProps = {
  produits: Produit[];
};

export function Catalogue({ produits }: CatalogueProps) {
  if (produits.length === 0) {
    return <p>Aucun produit ne correspond à votre recherche.</p>;
  }

  return (
    <div className="grille">
      {produits.map((p) => (
        <CarteProduit key={p.id} produit={p} />
      ))}
    </div>
  );
}