import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/Catalogue.tsx";
import { catalogue } from "./catalogue.ts";
import { useState } from "react";
import type { LignePanier } from "./types.ts";
import type { Produit } from "./types.ts";
import { ajouterAuPanier, nombreArticles,retirerDuPanier } from "./panier.ts";
import { Panier } from "./components/Panier.tsx";

function App() {

  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");

  function ajouter(produit: Produit): void {

    setPanier(ajouterAuPanier(panier, produit))
  }
  function retirer(idProduit: number): void {

  setPanier(retirerDuPanier(panier, idProduit));
}
  const produitsAffiches = catalogue.filter((produit) => {
  const correspondRecherche = produit.nom
    .toLowerCase()
    .includes(recherche.trim().toLowerCase());

  const correspondCategorie =
    categorie === "toutes" || produit.categorie === categorie;

  return correspondRecherche && correspondCategorie;
});

  return(
  <>
  <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
        <div className="filtres">
  <input
    type="search"
    placeholder="Rechercher un produit..."
    value={recherche}
    onChange={(e) => setRecherche(e.target.value)}
  />

  <select
    value={categorie}
    onChange={(e) => setCategorie(e.target.value)}
  >
    <option value="toutes">Toutes les catégories</option>
    <option value="vetements">Vêtements</option>
    <option value="chaussures">Chaussures</option>
    <option value="accessoires">Accessoires</option>
    <option value="maison">Maison</option>
  </select>
</div>           
        
          <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
  </>  

);
}

export default App;