import empreintes from "./empreintes.json";
import arum from "@/assets/arum-titan.jpg";
import axolotl from "@/assets/axolotl.jpg";
import baobab from "@/assets/baobab-grandidier.jpg";
import dragonnier from "@/assets/dragonnier-socotra.jpg";
import eucalyptus from "@/assets/eucalyptus-arc-en-ciel.jpg";
import jade from "@/assets/liane-de-jade.jpg";
import kakapo from "@/assets/kakapo.jpg";
import leopard from "@/assets/leopard-amour.jpg";
import lotier from "@/assets/lotier-berthelot.jpg";
import okapi from "@/assets/okapi.jpg";
import rafflesia from "@/assets/rafflesia.jpg";
import wollemi from "@/assets/pin-wollemi.jpg";
import fiches from "./fiches.json";

export type Famille = "animaux" | "arbres" | "fleurs";

const photos: Record<string, string> = { axolotl, leopard, okapi, kakapo, baobab, dragonnier, wollemi, eucalyptus, rafflesia, arum, jade, lotier };

/** Chaque fiche devient un bloc : son numéro, sa photo, son empreinte et celle du bloc précédent. */
export const especes = fiches.map((fiche, i) => ({
  ...fiche,
  numero: String(i + 1).padStart(2, "0"),
  photo: photos[fiche.id],
  empreinte: empreintes[i],
  precedente: i === 0 ? "0".repeat(64) : empreintes[i - 1],
}));
export type Espece = (typeof especes)[number];

export const deFamille = (famille: Famille) => especes.filter((e) => e.famille === famille);
export const court = (empreinte: string) => `${empreinte.slice(0, 8)}…${empreinte.slice(-6)}`;

export const familles: { id: Famille; nom: string; phrase: string }[] = [
  { id: "animaux", nom: "Animaux", phrase: "Quatre vies discrètes, du lac de Xochimilco aux forêts de Nouvelle-Zélande." },
  { id: "arbres", nom: "Arbres", phrase: "Quatre géants qui ne poussent, à l'état sauvage, que dans quelques régions du monde." },
  { id: "fleurs", nom: "Fleurs", phrase: "Quatre floraisons que peu de gens verront dans la nature." },
];
