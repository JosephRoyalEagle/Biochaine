import { Link } from "react-router-dom";
import { court, type Espece } from "@/data/especes";
import styles from "./Bloc.module.css";

/** Carte d'une espèce dans la chaîne de l'accueil. */
export default function Bloc({ espece }: { espece: Espece }) {
  return (
    <Link to={`/${espece.famille}`} className={`${styles.bloc} ${styles[espece.famille]}`}>
      <img src={espece.photo} alt={espece.nom} className={styles.photo} />
      <div className={styles.corps}>
        <h3 className={styles.nom}>{espece.nom}</h3>
        <p className={styles.statut}>{espece.statut}</p>
        <p className={styles.empreinte}>{court(espece.empreinte)}</p>
      </div>
    </Link>
  );
}
