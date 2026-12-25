import styles from "./PiedDePage.module.css";

export default function PiedDePage() {
  return (
    <footer className={styles.pied}>
      <div className={`container ${styles.contenu}`}>
        <p className={styles.nom}>Biochaîne</p>
        <p className={styles.note}>Un registre illustré des espèces rares. Ni jeton, ni cryptomonnaie : seulement du vivant.</p>
      </div>
    </footer>
  );
}
