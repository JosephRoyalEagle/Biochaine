import Fiche from "./Fiche";
import { deFamille, familles, type Famille } from "@/data/especes";
import styles from "./PageFamille.module.css";

export default function PageFamille({ famille }: { famille: Famille }) {
  const { nom, phrase } = familles.find((f) => f.id === famille)!;
  return (
    <main className="container">
      <div className={styles.titre}>
        <h1>{nom}</h1>
        <p className={styles.phrase}>{phrase}</p>
      </div>
      <div className={styles.fiches}>
        {deFamille(famille).map((e) => <Fiche key={e.id} espece={e} />)}
      </div>
    </main>
  );
}
