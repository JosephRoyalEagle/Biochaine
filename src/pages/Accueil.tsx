import { Link } from "react-router-dom";
import Bloc from "@/components/Bloc";
import Cube from "@/components/Cube";
import { deFamille, familles } from "@/data/especes";
import styles from "./Accueil.module.css";

export default function Accueil() {
  return (
    <main>
      <section className={styles.ouverture}>
        <div className={`container ${styles.scene}`}>
          <div>
            <h1 className={styles.titre}>Le vivant est une chaîne</h1>
            <p className={styles.intro}>Douze animaux, arbres et fleurs rares, inscrits bloc après bloc dans un même registre. Retirez-en un, et toute la suite change.</p>
            <div className={styles.actions}>
              <Link to="/animaux" className="btn">Découvrir les espèces</Link>
              <Link to="/registre" className="btn btn--clair">Comprendre le registre</Link>
            </div>
          </div>
          <Cube />
        </div>
      </section>

      {familles.map((f) => (
        <section key={f.id} className={`container ${styles.famille}`}>
          <div className={styles.entete}>
            <h2 className={styles.nom}>{f.nom}</h2>
            <p className={styles.phrase}>{f.phrase}</p>
          </div>
          <div className={styles.chaine}>
            {deFamille(f.id).map((e) => <Bloc key={e.id} espece={e} />)}
          </div>
        </section>
      ))}

      <section className={styles.etat}>
        <div className={`container ${styles.colonnes}`}>
          <h2>Quatre de ces douze espèces sont en danger critique</h2>
          <div>
            <p>L'axolotl, le léopard de l'Amour, le kakapo et le pin de Wollemi sont au dernier échelon de la Liste rouge de l'UICN avant l'extinction à l'état sauvage.</p>
            <p>Trois autres sont en danger, deux sont vulnérables. Les trois dernières ne vivent, dans la nature, que sur quelques îles.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
