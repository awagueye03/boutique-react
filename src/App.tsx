import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/Catalogue.tsx";
import { catalogue } from "./catalogue.ts";

function App() {
  return(
  <>
  <Entete nombreArticles={0} />
      <main className="__">
        <section>
          <Catalogue produits={catalogue} />
        </section>
        <aside className="__">
          <h2>Mon panier</h2>
        </aside>
      </main>
  </>  

);
}

export default App;