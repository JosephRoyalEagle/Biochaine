import { Route, Routes } from "react-router-dom";
import Layout from "@/components/Layout";
import Accueil from "@/pages/Accueil";
import Animaux from "@/pages/Animaux";
import Arbres from "@/pages/Arbres";
import Fleurs from "@/pages/Fleurs";
import Registre from "@/pages/Registre";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Accueil />} handle={{ title: "Accueil", description: "Douze animaux, arbres et fleurs rares, reliés bloc après bloc." }} />
        <Route path="animaux" element={<Animaux />} handle={{ title: "Animaux", description: "Axolotl, léopard de l'Amour, okapi et kakapo." }} />
        <Route path="arbres" element={<Arbres />} handle={{ title: "Arbres", description: "Baobab de Grandidier, dragonnier de Socotra, pin de Wollemi et eucalyptus arc-en-ciel." }} />
        <Route path="fleurs" element={<Fleurs />} handle={{ title: "Fleurs", description: "Rafflésie, arum titan, liane de jade et lotier de Berthelot." }} />
        <Route path="registre" element={<Registre />} handle={{ title: "Registre", description: "Comment les fiches sont chaînées, et les crédits des photos." }} />
      </Route>
    </Routes>
  );
}
