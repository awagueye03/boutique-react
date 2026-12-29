import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/Catalogue.tsx";
import { catalogue } from "./catalogue.ts";
import { useState } from "react";
import type { LignePanier } from "./types.ts";
import type { Produit } from "./types.ts";
import { ajouterAuPanier, nombreArticles } from "./panier.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  function ajouter(produit: Produit): void {

    setPanier(ajouterAuPanier(panier, produit))
  }
  return(
  <>
  <Entete nombreArticles={nombreArticles(panier)} />
      <main className="__">
        <section>
          <Catalogue produits={catalogue} onAjouter={ajouter} />
        </section>
        <aside className="__">
          <h2>Mon panier</h2>
        </aside>
      </main>
  </>  

);
}

export default App;