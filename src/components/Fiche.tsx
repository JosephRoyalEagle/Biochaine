import { court, type Espece } from "@/data/especes";
import styles from "./Fiche.module.css";

/** Fiche complète d'une espèce, sur la page de sa famille. */
export default function Fiche({ espece }: { espece: Espece }) {
  return (
    <article className={`${styles.fiche} ${styles[espece.famille]}`}>
      <img src={espece.photo} alt={espece.nom} className={styles.photo} />
      <div className={styles.corps}>
        <h2 className={styles.nom}>{espece.nom}</h2>
        <p className={styles.latin}><em>{espece.latin}</em></p>
        <p className={styles.texte}>{espece.texte}</p>
        <ul className={styles.reperes}>
          <li><strong>Statut</strong> {espece.statut}</li>
          <li><strong>Où</strong> {espece.lieu}</li>
          <li><strong>Repère</strong> {espece.repere}</li>
        </ul>
        <div className={styles.chaine}>
          <p>Bloc {espece.numero} : <span className={styles.empreinte}>{court(espece.empreinte)}</span></p>
          <p>Précédent : {court(espece.precedente)}</p>
        </div>
      </div>
    </article>
  );
}
