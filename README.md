# Biochaîne

Un registre illustré de douze espèces rares : animaux, arbres et fleurs. Chaque fiche est un bloc, relié au précédent par une empreinte SHA-256.

Site React sans backend, converti en WordPress avec [F2WP](https://github.com/JosephRoyalEagle/F2WP).

## Lancer le site

```bash
npm install
npm run dev
```

## Modifier le contenu

Les fiches sont dans `src/data/fiches.json`. Après une modification, recalculer les empreintes :

```bash
npm run chaine
```

## Exporter vers WordPress

Ouvrir le dossier dans VS Code avec l'extension F2WP, puis cliquer sur **Exporter vers WordPress**. Le site complet est créé dans `.output/biochaine.wpress`.

## Photos

Elles viennent de Wikimedia Commons, sous licences CC0, CC BY et CC BY-SA. Auteurs, licences et sources : `src/data/credits.json` et page Registre du site. Ces crédits doivent être conservés.
