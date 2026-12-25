import credits from "@/data/credits.json";
import { especes } from "@/data/especes";
import styles from "./Registre.module.css";

export default function Registre() {
  return (
    <main className="container">
      <div className={styles.titre}>
        <h1>Le registre</h1>
        <p className={styles.phrase}>Chaque fiche porte une empreinte calculée à partir de son texte et de l'empreinte de la fiche précédente.</p>
      </div>
      <div className={styles.explication}>
        <p>C'est le principe d'une blockchain, réduit à l'essentiel : un calcul nommé SHA-256 transforme un bloc en 64 caractères. Changez un seul mot de la fiche de l'axolotl et son empreinte devient méconnaissable, puis celle du léopard, et ainsi de suite jusqu'au lotier.</p>
        <p>Une forêt fonctionne un peu de la même façon. L'espèce qui disparaît emporte avec elle une part de celles qui suivent. Ici, la chaîne n'est qu'une image : aucun réseau, aucun jeton, rien à acheter.</p>
      </div>
      <h2>Les douze blocs</h2>
      <table className={styles.table}>
        <thead><tr><th>Bloc</th><th>Espèce</th><th>Empreinte SHA-256</th></tr></thead>
        <tbody>
          {especes.map((e) => <tr key={e.id}><td>{e.numero}</td><td>{e.nom}</td><td><code>{e.empreinte}</code></td></tr>)}
        </tbody>
      </table>
      <h2>Crédits des photos</h2>
      <p className={styles.note}>Photos issues de Wikimedia Commons, redimensionnées. Celle de la liane de jade a été recadrée.</p>
      <ul className={styles.credits}>
        {credits.map((c, i) => <li key={c.id}><a href={c.source}>{especes[i].nom}</a> : {c.auteur}, {c.licence}</li>)}
      </ul>
      <p className={styles.note}>Statuts et repères d'après la Liste rouge de l'UICN et les articles de Wikipédia consacrés à chaque espèce.</p>
    </main>
  );
}
