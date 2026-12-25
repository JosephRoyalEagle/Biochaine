import { Link, NavLink } from "react-router-dom";
import logo from "@/assets/logo.svg";
import styles from "./EnTete.module.css";

export default function EnTete() {
  return (
    <header className={styles.entete}>
      <div className={`container ${styles.barre}`}>
        <div className={styles.marque}>
          <img src={logo} alt="" width={34} height={34} className={styles.logo} />
          <Link to="/" className={styles.nom}>Biochaîne</Link>
        </div>
        <nav className={styles.menu} aria-label="Menu principal">
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/animaux">Animaux</NavLink>
          <NavLink to="/arbres">Arbres</NavLink>
          <NavLink to="/fleurs">Fleurs</NavLink>
          <NavLink to="/registre">Registre</NavLink>
        </nav>
      </div>
    </header>
  );
}
