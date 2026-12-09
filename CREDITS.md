# Crédits des visuels

Tous les insignes de grade et logos d'armée affichés dans ce projet (sauf les quelques
reconstitutions stylisées de secours dessinées pour ce projet, utilisées seulement quand
aucune image libre n'a été trouvée pour un grade) proviennent de [Wikimedia
Commons](https://commons.wikimedia.org), sous licence Creative Commons Attribution-ShareAlike
(CC BY-SA 2.0/3.0/4.0 selon les fichiers) ou domaine public (logos considérés trop simples
pour être protégés par le droit d'auteur — `PD-textlogo`).

L'usage de symboles militaires/gouvernementaux officiels peut être soumis à des restrictions
indépendantes du droit d'auteur dans certains pays ; ce projet les utilise dans un cadre
strictement pédagogique et non commercial.

## Insignes de grade

| Série | Armée(s) | Auteur | Licence |
|---|---|---|---|
| `Army-FRA-OF-*.svg`, `Army-FRA-OR-*.svg` | Armée de Terre | Bilou, amélioré par Skjoldbro | CC BY-SA 2.0/2.5/3.0 ou GFDL 1.2+ |
| `France-Army-*_LowVis.svg` | Armée de Terre (grattons basse visibilité) | Skjoldbro | CC BY-SA 4.0 |
| `French_Air_Force-*.svg` | Armée de l'Air et de l'Espace | Rama | CC BY-SA 2.0 France / CeCILL |
| `French_Navy-Rama_NG-*.svg`, `French_Navy_NG-*.svg` | Marine nationale | Rama | CC BY-SA 2.0 France / CeCILL |
| `*_gd.svg` (Gend, Mdc, Adj, Adc, Major, Slt, Ltn, Cne, Cen, Lcl, Col) | Gendarmerie nationale | Mangouste35 | CC BY-SA 3.0 / GFDL 1.2+ |
| `France_(Gendarmerie)_OF-6..9.svg` | Gendarmerie nationale (généraux) | Mangouste35 (upload : Cdjp1) | CC BY-SA 3.0 |

Source des mappages grade → fichier : articles Wikipédia (FR/EN) *Grades de l'Armée de terre
française*, *Ranks in the French Army*, *Ranks in the French Air and Space Force*, *Ranks in
the French Navy*, *Grades de la Gendarmerie nationale française*, et vérification visuelle
directe des fichiers SVG (rendu + comptage des étoiles/barrettes) pour lever les ambiguïtés de
nommage.

## Grattons (insignes de poitrine)

L'application propose trois visuels par grade : l'épaulette, le gratton haute visibilité et le
gratton basse visibilité. Seule l'Armée de Terre a des grattons : pour l'Air, la Marine et la
Gendarmerie, ni Wikimedia Commons ni les articles Wikipédia FR/EN n'en proposent (Commons n'a que des
galons de manche, `*_Sleeve.svg`, recherche du 04/12/2026). Le choix du gratton n'est donc pas
proposé pour ces armées.

Un grade sans gratton est affiché comme un carré vide, du fond des autres grattons de la série (vert
`#2b3d14` en haute visibilité, sable `#9b8856` en basse visibilité), et il est exclu des questions à
image du Test.

### Haute visibilité

Les fichiers de `src/assets/insignia-gratton/terre` et `src/assets/insignia-gratton-blanches/terre`
sont dessinés pour ce projet (formes géométriques simples, sans reprise d'image) d'après
l'infographie officielle **« Grades et distinctions de l'Armée de terre »**, réalisation Arnaud
Klopfenstein / SIRPAT / Armée de Terre, mise à jour le 09/11/2022 (image transmise par le
propriétaire du projet ; aucune URL publique trouvée). Formes, nombre et disposition des galons,
étoiles et bandes, couleurs et proportions y sont relevés grade par grade.

- **Armes jaunes / armes blanches** : l'infographie montre chaque gratton d'officier et de
  sous-officier en deux versions, galons or et galons argent (« armes jaunes » et « armes
  blanches », termes de l'infographie). Le Test et la première colonne d'Apprendre utilisent les
  armes jaunes, comme les épaulettes affichées ; Apprendre montre aussi les armes blanches.
- **Or / argent selon l'arme** (liste affichée dans Apprendre) : article Wikipédia
  [Grades de l'Armée de terre française](https://fr.wikipedia.org/wiki/Grades_de_l%27Arm%C3%A9e_de_terre_fran%C3%A7aise),
  note de la section « Sous-officiers » : galons « or » dans l'infanterie, l'artillerie, le génie,
  les transmissions, l'ALAT et les spahis ; « argent » pour la cavalerie, le train, le matériel,
  les anciennes armes montées et les chasseurs.
- **Militaires du rang** : les bandes de métal des caporaux-chefs suivent l'arme, or ou argent
  (tableau des militaires du rang de l'infographie), d'où une version armes blanches pour le
  caporal-chef et le caporal-chef de 1re classe. Les bandes de couleur sont dessinées dans le
  rouge vif des grattons de l'infographie, plus proche de l'écarlate que du garance. Leur couleur
  varie selon l'arme (garance, écarlate, jonquille, orange, bleu ciel, bleu clair, bleu foncé,
  vert légion, vert foncé : section « Militaires du rang » de l'article Wikipédia ci-dessus) ;
  ces variantes ne sont pas reprises.
- **Élève officier** : absent de l'infographie, donc carré vide.
- **Non repris** : le sergent-chef BM2 (distinction, pas un grade) et le maréchal de France
  (dignité, pas un grade).

### Basse visibilité

Série `France-Army-*_LowVis.svg` de Skjoldbro sur Wikimedia Commons (CC BY-SA 4.0), dans
`src/assets/insignia-lowvis/terre`.

| Grade | Fichier (préfixe `France-Army-`) |
|---|---|
| Soldat | aucun fichier |
| Soldat de 1re classe | `OR-2 LowVis` |
| Caporal | `OR-3 LowVis` |
| Caporal-chef | `OR-4a LowVis` |
| Caporal-chef de 1re classe | `OR-4b LowVis` |
| Sergent | `OR-5 LowVis` |
| Sergent-chef | `OR-6 LowVis` |
| Adjudant | `OR-8 LowVis` |
| Adjudant-chef | `OR-9a LowVis` |
| Major | `OR-9b LowVis` |
| Élève officier | aucun fichier |
| Aspirant | `OF-(D) LowVis` |
| Sous-lieutenant | `OF-1a LowVis` |
| Lieutenant | `OF-1b LowVis` |
| Capitaine à colonel | `OF-2` à `OF-5 LowVis` |
| Généraux (brigade à armée) | `OF-6` à `OF-9 LowVis` |

## Logos des armées

| Fichier | Armée | Auteur | Licence |
|---|---|---|---|
| `Logo_of_the_French_Army_(Armee_de_Terre).svg` | Armée de Terre | Cheposo | CC BY-SA 3.0 |
| `Logo_de_l'Armée_de_l'Air_et_de_l'Espace.svg` | Armée de l'Air et de l'Espace | Armée de l'Air et de l'Espace, vectorisation Dorian crd | Domaine public (PD-textlogo) |
| `Logo_of_the_French_Navy_(Marine_Nationale).svg` | Marine nationale | Cheposo | CC BY-SA 3.0 |
| `Gendarmerie_nationale_logo.svg` | Gendarmerie nationale | Futurhit12 | Domaine public (PD-textlogo) |

## Orientation des insignes de la Gendarmerie

Les fichiers `*_gd.svg` sont dessinés à l'horizontale sur Wikimedia Commons (orientation
manchette) ; ils sont tournés de 90° en CSS dans `Insignia.tsx` pour être affichés comme des
épaulettes verticales, cohérent avec les autres armées.

## Abréviations des grades

Règle retenue : source officielle en priorité, Wikipédia FR en complément. Quand Wikipédia
contredit une source officielle, la forme officielle est affichée et la forme Wikipédia est
seulement acceptée comme variante en saisie libre. Un grade sans abréviation trouvée dans ces
sources n'en a pas : il est exclu des questions portant sur les abréviations.

### Sources

| Code | Source | Statut |
|---|---|---|
| GN-LEX | [Lexique du baromètre de l'égalité en gendarmerie](https://www.gendarmerie.interieur.gouv.fr/oged/content/download/46730/file/LEXIQUE%20DU%20BAROM%C3%88TRE%20DE%20L%E2%80%99%C3%89GALIT%C3%89%20EN%20GENDARMERIE.pdf), Gendarmerie nationale (PDF du 25/11/2024) | Officiel, lu en entier |
| GN-GLO | [Glossaire des abréviations au sein du MININT et de la Gendarmerie](https://fogendarmerie.fr/wp-content/uploads/2019/05/GLOSSAIRE-2025.pdf), édition février 2025 (hébergé sur fogendarmerie.fr) | Éditeur non vérifié, lu en entier |
| MINARM-GUIDE | [« Commémorations, mode d'emploi »](https://www.defense.gouv.fr/sites/default/files/chemins-memoire/20261104_SGA-DMCA_Guide_Commemorations_mode_d_emploi.pdf), SGA/DMCA, ministère des Armées, 04/11/2026, annexe 5 | Officiel, lu uniquement via des extraits de moteur de recherche (defense.gouv.fr bloque la lecture automatisée) |
| MINARM-AIR | defense.gouv.fr, pages [Grades de l'armée de l'Air et de l'Espace](https://www.defense.gouv.fr/air/mieux-nous-connaitre/grades-larmee-lair-lespace/officiers) et [Militaires techniciens de l'air](https://www.defense.gouv.fr/air/mieux-nous-connaitre/grades-larmee-lair-lespace/militaires-techniciens-lair-mta) | Officiel, extraits uniquement |
| MINARM-RES | reservistes.defense.gouv.fr, offres de poste ([9080](https://www.reservistes.defense.gouv.fr/consulter-poste/9080) : « De SDT - Soldat à SGT - Sergent » ; [9779](https://www.reservistes.defense.gouv.fr/consulter-poste/9779) : « De MO2 - Matelot à QM1 ») | Officiel, extraits uniquement |
| BOA | Bulletin officiel des armées : [circulaire n° 504372/ARM/RH-AT/BCHANC du 10/01/2025](https://www.defense.gouv.fr/sites/default/files/bulletin-officiel/Circulaire%20N%C2%B0%20504372%20ARM%20RH-AT%20BCHANC%20du%2010%20janvier%202025.pdf) (COL, LCL) ; [instruction n° 80/ARM/DPMM/2/PIL](https://www.defense.gouv.fr/sites/default/files/bulletin-officiel/instruction%20n%C2%B0%2080%20ARM%20DPMM%202%20PIL.pdf) (QM2, QM1, SM, MT) | Officiel, extraits uniquement |
| WP | Wikipédia FR : [Armée de terre](https://fr.wikipedia.org/wiki/Grades_de_l%27Arm%C3%A9e_de_terre_fran%C3%A7aise), [Armée de l'air et de l'espace](https://fr.wikipedia.org/wiki/Grades_de_l%27Arm%C3%A9e_de_l%27air_fran%C3%A7aise), [Marine nationale](https://fr.wikipedia.org/wiki/Grades_de_la_Marine_nationale), [Gendarmerie nationale](https://fr.wikipedia.org/wiki/Grades_de_la_Gendarmerie_nationale_fran%C3%A7aise), consultés le 04/12/2026 | Pas de source citée pour les abréviations |

### Armée de Terre

| Grade | Abréviation | Variantes acceptées | Sources |
|---|---|---|---|
| Soldat | SDT | | MINARM-RES, WP |
| Soldat de 1re classe | 1CL | | MINARM-GUIDE, WP |
| Caporal | CAL | CPL (WP) ; BRI = Brigadier, armes montées | MINARM-GUIDE (CAL, BRI), WP (CPL, BRI, armes montées) |
| Caporal-chef | CCH | BCH = Brigadier-chef, armes montées | MINARM-GUIDE, WP |
| Caporal-chef de 1re classe | CC1 | BC1 = Brigadier-chef de 1re classe (arme non précisée par la source) | MINARM-GUIDE (CC1), WP |
| Sergent | SGT | MDL = Maréchal des logis, armes montées | MINARM-GUIDE (SGT), MINARM-RES (SGT), WP |
| Sergent-chef | SCH | MCH = Maréchal des logis-chef, armes montées | MINARM-GUIDE (SCH), WP |
| Adjudant | ADJ | | MINARM-GUIDE, WP |
| Adjudant-chef | ADC | | MINARM-GUIDE, WP |
| Major | MAJ | | MINARM-GUIDE, WP |
| Élève officier | EO | | WP |
| Aspirant | ASP | | WP |
| Sous-lieutenant | SLT | | WP |
| Lieutenant | LTN | | WP |
| Capitaine | CNE | | WP |
| Commandant | CDT | CBA = Chef de bataillon (infanterie, génie, transmissions) ; CES = Chef d'escadrons (cavalerie) ; CEN = Chef d'escadron (artillerie, train) | WP |
| Lieutenant-colonel | LCL | | BOA, WP |
| Colonel | COL | | BOA, WP |
| Général de brigade | GBR | | WP |
| Général de division | GDI | | WP |
| Général de corps d'armée | GCA | | WP |
| Général d'armée | GA | | WP |

### Armée de l'Air et de l'Espace

| Grade | Abréviation | Variantes acceptées | Sources |
|---|---|---|---|
| Aviateur | AVT | | WP |
| Aviateur de 1re classe | AV1 | | WP |
| Caporal | CAL | | WP |
| Caporal-chef | CLC | | MINARM-AIR, WP |
| Sergent | SGT | | MINARM-AIR, WP |
| Sergent-chef | SCH | SGC (WP) | MINARM-AIR (SCH), WP (SGC) |
| Adjudant | ADJ | | MINARM-AIR, WP |
| Adjudant-chef | ADC | | WP |
| Major | MAJ | | WP |
| Élève officier | aucune | | absente des sources |
| Aspirant | aucune | | absente des sources |
| Sous-lieutenant | SLT | | WP |
| Lieutenant | LTN | | WP |
| Capitaine | CNE | | WP |
| Commandant | COM | | WP |
| Lieutenant-colonel | LCL | | WP |
| Colonel | COL | | WP |
| Général de brigade aérienne | GBA | | WP |
| Général de division aérienne | GDA | | WP |
| Général de corps aérien | GCA | | WP |
| Général d'armée aérienne | GAA | | WP |

### Marine nationale

| Grade | Abréviation | Variantes acceptées | Sources |
|---|---|---|---|
| Mousse | MO | | WP |
| Matelot | MO2 | | MINARM-RES, WP |
| Quartier-maître de 2e classe | QM2 | | MINARM-RES, BOA, WP |
| Quartier-maître de 1re classe | QM1 | | MINARM-RES, BOA, WP |
| Second maître | SM | | BOA, WP |
| Maître | MT | | BOA, WP |
| Premier maître | PM | | WP |
| Maître principal | MP | | WP |
| Major | MAJ | | WP |
| Élève officier | EO | | WP |
| Aspirant | ASP | | WP |
| Enseigne de vaisseau de 2e classe | EV2 | | WP |
| Enseigne de vaisseau de 1re classe | EV1 | | WP |
| Lieutenant de vaisseau | LV | | WP |
| Capitaine de corvette | CC | | WP |
| Capitaine de frégate | CF | | WP |
| Capitaine de vaisseau | CV | | WP |
| Contre-amiral | CA | | WP |
| Vice-amiral | VA | | WP |
| Vice-amiral d'escadre | VAE | | WP |
| Amiral | AL | | WP |

### Gendarmerie nationale

| Grade | Abréviation | Variantes acceptées | Sources |
|---|---|---|---|
| Gendarme (sous contrat) | aucune | | statut, pas un grade distinct de Gendarme (GND) |
| Gendarme | GND | | GN-LEX, GN-GLO, WP |
| Maréchal des logis-chef | MDC | | GN-LEX, GN-GLO, WP |
| Adjudant | ADJ | | GN-LEX, GN-GLO, WP |
| Adjudant-chef | ADC | | GN-LEX, GN-GLO, WP |
| Major | MAJ | MJR | GN-LEX (« MJR ou MAJ »), GN-GLO (MAJ), WP |
| Élève officier | aucune | | absente des sources |
| Aspirant | ASP | | GN-LEX, GN-GLO, WP |
| Sous-lieutenant | SLT | | GN-LEX, GN-GLO, WP |
| Lieutenant | LTN | | GN-LEX, GN-GLO, WP |
| Capitaine | CNE | | GN-LEX, GN-GLO, WP |
| Chef d'escadron | CEN | CDT = Commandant, corps technique et administratif | GN-LEX, GN-GLO, WP |
| Lieutenant-colonel | LCL | | GN-LEX, GN-GLO, WP |
| Colonel | COL | | GN-LEX, GN-GLO, WP |
| Général de brigade | GBR | | GN-GLO, WP (GN-LEX : seulement « OGX ou GAL » pour tous les officiers généraux) |
| Général de division | GDI | | GN-GLO, WP |
| Général de corps d'armée | GCA | | GN-GLO, WP |
| Général d'armée | GAR | | GN-GLO, WP |

### Points à confirmer avec les documents officiels complets

- Terre, Caporal : CAL ne vient que d'un extrait du guide MINARM-GUIDE ; Wikipédia donne CPL.
- Terre, Général d'armée : GA (Wikipédia) alors que la Gendarmerie utilise GAR pour le même intitulé.
- Air, Commandant : COM (Wikipédia seule).
- Air, Élève officier et Aspirant : aucune abréviation trouvée.
- Marine, Mousse : MO (Wikipédia seule).
- Terre, BC1 : la source ne précise pas les armes concernées.
