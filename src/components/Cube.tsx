import animal from "@/assets/kakapo.jpg";
import arbre from "@/assets/dragonnier-socotra.jpg";
import fleur from "@/assets/rafflesia.jpg";
import styles from "./Cube.module.css";

/** Un bloc à trois faces visibles : une par famille. */
export default function Cube() {
  return (
    <div className={styles.scene}>
      <div className={styles.cube}>
        <img src={animal} alt="Kakapo dans les feuillages" className={`${styles.face} ${styles.dessus}`} />
        <img src={arbre} alt="Dragonnier de Socotra" className={`${styles.face} ${styles.gauche}`} />
        <img src={fleur} alt="Rafflésie en fleur" className={`${styles.face} ${styles.droite}`} />
      </div>
    </div>
  );
}
