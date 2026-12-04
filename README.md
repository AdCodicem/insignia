# Insignes

Application React de quiz en français pour apprendre et tester ses connaissances des grades militaires français, à travers quatre forces : Armée de Terre, Armée de l'Air et de l'Espace, Marine nationale, Gendarmerie nationale.

L'application propose deux modes :

- **Apprentissage** : parcourir les grades d'une force (insigne, désignation, abréviation, appellation, niveau de commandement), classés par catégorie.
- **Test** : quiz à choix multiples ou en saisie libre avec autocomplétion, avec 4 niveaux de difficulté et 7 types de questions (dont 3 sur les abréviations de grade).

Il n'y a pas de backend : toutes les données sont statiques et l'historique des scores est conservé dans le `localStorage` du navigateur.

## Stack technique

- [React 19](https://react.dev/) + [React Router](https://reactrouter.com/)
- [Vite](https://vite.dev/) comme outil de build
- [TypeScript](https://www.typescriptlang.org/) en mode strict
- [Oxlint](https://oxc.rs/) pour le lint

## Commandes

```bash
npm run dev        # lance le serveur de développement Vite (http://localhost:5173)
npm run typecheck  # vérifie les types (tsc -b), sans génération de fichiers
npm run build      # tsc -b && vite build — build de production dans dist/, échoue en cas d'erreur de type
npm run preview    # prévisualise le build de production
npm run lint       # oxlint (configuration : .oxlintrc.json)
```

Il n'y a pas de suite de tests configurée pour ce projet.

## Structure du projet

- `src/types.ts` — types de domaine partagés (grades, forces, questions, quiz, scores...).
- `src/data/` — données de référence : les 4 forces (`forces.ts`) et les grades de chacune (`grades/{terre,air,marine,gendarmerie}.ts`). C'est ici qu'on ajoute ou corrige des grades. Les sources des abréviations sont tracées grade par grade dans [CREDITS.md](CREDITS.md).
- `src/components/Insignia.tsx` — rendu SVG générique des insignes, piloté par les données (pas d'images par grade), pour éviter de reproduire les insignes officiels.
- `src/utils/quiz.ts` — génération des quiz (types de questions, tirage des distracteurs, difficulté).
- `src/utils/storage.ts` — persistance des scores dans le `localStorage`.
- `src/pages/` — écrans de l'application (accueil, choix du mode, apprentissage, quiz), routés via `react-router-dom`.

Pour plus de détails sur l'architecture, voir [CLAUDE.md](CLAUDE.md).
