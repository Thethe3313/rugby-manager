# Rugby Manager — Plan d'action

Mis à jour le 14 octobre 2026. Ce fichier sert de feuille de route : on avance étape par étape, et à chaque étape on coche ce qui est fait.

## ✅ Déjà fait

- **Base du jeu** : jeu web sans installation, sauvegarde dans le navigateur.
- **Passage à Claude Code (14 octobre 2026)** :
  - Projet versionné avec git.
  - Code découpé en dossiers `data/` (données), `engine/` (moteur) et `ui/` (interface), sans rien changer au jeu (vérifié écran par écran).
  - Tests automatiques dans `tests/`.
- **Top 14 et Pro D2 2026-27** : clubs et effectifs réels (~1 300 joueurs), montées et descentes, barrages d'accession, Nationale (clubs fictifs).
- **Règles LNR** : bonus offensif à 3 essais d'écart, bonus défensif à 5 points ou moins, phases finales à 6.
- **Notation façon FM** :
  - 17 attributs sur 20 et note sur 99 calculée selon le poste.
  - Notes réelles établies sur les 3 dernières saisons (50/30/20), avec les points forts et faibles de chaque joueur.
  - Piliers gauche ou droit ; un joueur hors de son poste perd de sa note.
- **Potentiel** : note sur 99, réglable dans les Réglages (affiché ou masqué) ; la progression dépend du temps de jeu.
- **Mercato** :
  - Offres, négociation, pré-contrats, joueurs libres, liste des transferts, libérations.
  - Salary cap réel du Top 14, budgets réels des clubs, salaires et valeurs calculés.
- **Calendrier jour par jour** avec dates réelles et fenêtres de mercato datées.
- **Messagerie** : président, analyste vidéo, staff médical, préparateur physique, directeur sportif, joueurs.
- **Espoirs** :
  - 553 vrais espoirs.
  - Centre de formation noté sur 20.
  - Nouvelle génération chaque 15 mars, avec de futurs cracks (💎).

- **Appli et dossier réorganisé (14 octobre 2026)** :
  - Raccourci « Rugby Manager » avec icône : le jeu s'ouvre dans sa propre fenêtre (mode application d'Edge).
  - Dossier rangé : `jeu/` (le jeu), `recherche/` (sources des notes), `tests/`, `outils/`, `archives/`.
  - Export et import de la sauvegarde dans un fichier (Réglages et écran d'accueil).
  - Déjà prêt pour l'installation en ligne (manifeste, icônes, service worker) : il suffira d'héberger le dossier `jeu/`.
- **Étape A — Match en direct façon FM + potentiel en fourchette (14 octobre 2026)** :
  - **Moteur de match phase par phase** : coup d'envoi, temps de jeu (porteur, plaquage, ruck), jeu au pied, touche, mêlée, ballon porté, pénalités, cartons jaunes. Calibré sur le Top 14 (≈ 49 points et 5,6 essais par match, ≈ 68 % de victoires à domicile). Il sert aussi pour tous les matchs simulés.
  - **Match en direct** : la veille du match, on choisit entre le direct et le résultat immédiat. Terrain 2D vu de dessus (joueurs numérotés, ballon animé), 4 vitesses (dont « temps forts »), pause, pause automatique à la mi-temps, bandeau sur les temps forts.
  - **Pendant le match** : remplacements (ou par l'adjoint), énergie de chaque joueur visible, blessures, consignes modifiables.
  - **Consignes** : style de jeu, intensité, jeu au pied ou à la main, choix sur pénalité (l'équipe décide, prendre les points, touche, mêlée, jouer vite). Elles ont un effet réel et mesuré, et aucune ne gagne à tous les coups.
  - **Après-match** : temps forts, statistiques des deux équipes, notes des joueurs sur 10, homme du match. Note moyenne de la saison dans l'effectif et sur la fiche du joueur.
  - **Potentiel en fourchette** : celui des vrais jeunes est tiré au hasard à chaque nouvelle partie.
  - Prolongation puis tirs au but en phases finales.

- **Étape B — Staff et personnalité (14 octobre 2026)** :
  - **Personnalité** visible sur la fiche de chaque joueur : professionnalisme, ambition, détermination (sur 20) et une étiquette (« Modèle de professionnalisme », « Très ambitieux », « Peu fiable »…).
    - Le professionnalisme accélère la progression, ralentit le déclin après 30 ans et réduit les fautes en match ; un joueur peu professionnel peut avoir des écarts de conduite (forme en baisse, message du staff).
    - L'ambition joue sur les salaires demandés et le refus de rejoindre un club plus faible, et un ambitieux réclame plus vite du temps de jeu.
    - La détermination aide à réagir quand l'équipe est menée, fait progresser le mental et fait « exploser » plus souvent les jeunes. Les leaders déterminés tirent le groupe.
  - **Staff** (nouvel onglet) : entraîneurs des avants, des trois-quarts et des buteurs, préparateur physique, médecin, recruteur, notés sur 20. Ils agissent sur la progression (jusqu'à ±20 %), la récupération, le déclin, les blessures et leur durée, et la précision du potentiel estimé.
  - **Recrutement du staff** : marché des techniciens libres renouvelé chaque été, salaires selon la qualité et la division, contrats de 1 à 3 ans, indemnité si on remplace quelqu'un, prolongations à l'intersaison, poste vacant si on oublie. Salaires du staff dans les finances.
  - Les anciennes sauvegardes reçoivent automatiquement personnalités et staff.
  - **Vrais noms du staff** (Top 14 et Pro D2, 2026-27) : 53 membres et 29 managers retrouvés (Wikipédia, guides RugbyPass, presse), avec leur fonction réelle ; les postes sans source (souvent médecin, recruteur) restent fictifs et sont signalés. Le manager remplacé par le joueur est indiqué dans l'onglet Staff, celui de l'adversaire dans l'avant-match.

- **Étape C — Coupes d'Europe (14 octobre 2026)** :
  - **Champions Cup** (8 clubs du Top 14, 8 de Premiership, 8 d'URC ; 4 poules de 6) et **Challenge Cup** (6 du Top 14, 8 URC, 2 Premiership, 2 invités ; 3 poules de 6).
  - Chaque club joue 4 matchs de poule (pas contre son compatriote), puis 8es, quarts, demies (chez le mieux classé) et finale sur terrain neutre ; les 5es de Champions Cup sont reversés en Challenge Cup.
  - Bonus offensif à 3 essais d'écart, défensif pour une défaite de 7 points ou moins ; prolongation et tirs au but en phase finale.
  - Qualification : les 8 premiers du Top 14 (phase régulière de la saison passée) en Champions Cup, les autres en Challenge Cup.
  - Dates : les samedis sans Top 14 (poules en décembre-janvier, phase finale d'avril à début mai).
  - 28 clubs étrangers réels (Leinster, Bath, Glasgow, Bulls…) avec des effectifs simplifiés (joueurs générés selon le pays).
  - Onglet Europe (poules, phase finale), matchs européens dans le calendrier, en direct et au palmarès, primes à chaque tour.

- **Étape D — Match en direct, suite (14 octobre 2026)** :
  - **Météo** annoncée la veille, selon la saison (pluie, forte pluie, vent, beau temps ; toit fermé à La Défense Arena) : la pluie fait passer de ~50 à ~40 points par match (plus d'en-avant, plus de jeu au pied), le vent gêne les buteurs.
  - **Arbitre** plus ou moins sévère (noms fictifs) : de ~0,7 à ~1,2 carton jaune par match, plus ou moins de pénalités.
  - **Capitaine et buteur désignés** (Composition) : le leadership du capitaine joue sur la discipline et l'équipe ; le brassard passe au meilleur leader s'il sort.
  - **Discours** d'avant-match et de mi-temps (en direct), avec la réaction des joueurs : l'effet dépend du score, du rapport de force et de la détermination de l'effectif.
- **Corrections de notes** : Marius Domon revu (71 → 75) ; les corrections s'appliquent aussi aux parties en cours.

- **Étape E1 — URC et Premiership (14 octobre 2026)** :
  - **Vrais effectifs 2026-27** des 26 clubs (1 092 joueurs, Wikipédia + Wikidata pour les âges) : les 484 internationaux notés un par un, les autres estimés selon le niveau du club et l'âge (voir `recherche/etranger/METHODE.md`).
  - **Championnats simulés** chaque week-end : URC (16 clubs, 18 journées, quarts, demies, finale) et Premiership (10 clubs, 18 journées, demies, finale), avec pauses pendant les tests de novembre et le Tournoi ; classements dans l'onglet Classement, champions au palmarès.
  - Les clubs étrangers vivent d'une saison à l'autre (progression, vieillissement, contrats, retraites, jeunes qui arrivent) et leurs classements qualifient pour les coupes d'Europe.
  - **Mercato international** : les joueurs d'URC et de Premiership sont recrutables (filtre « Étranger » du mercato).
  - Sauvegarde allégée (nombres arrondis) : 1,6 Mo au lieu de 2,2 Mo.

- **Vrai stockage (14 octobre 2026)** : parties enregistrées dans IndexedDB (des centaines de Mo au lieu de ~5 Mo), **4 emplacements de sauvegarde** sur l'écran d'accueil (continuer, supprimer, choisir l'emplacement d'une nouvelle partie) ; l'ancienne sauvegarde est reprise automatiquement.

- **Étape E2 — Super Rugby et Japon (14 octobre 2026)** :
  - **Super Rugby Pacific** (10 clubs : Moana Pasifika a été dissous en juin 2026) et **Japan Rugby League One** (12 clubs de 1re division) : vrais effectifs, 925 joueurs de plus (Will Jordan, Cam Roigard, Wallace Sititi, Fraser McReight…, et les stars parties au Japon : Pieter-Steph du Toit, Malcolm Marx, Jesse Kriel…).
  - Championnats simulés avec leur vrai calendrier (Super Rugby de février à juin, League One de décembre à avril), classements et palmarès.
  - **Mercato mondial** : les clubs IA français recrutent aussi à l'étranger (en libérant un joueur pour rester sous le plafond), les clubs étrangers signent des joueurs libres.
  - Au total : 48 clubs étrangers, 2 017 joueurs, 794 internationaux notés un par un.

- **Étape F1 — Nationale et Nationale 2 (14 octobre 2026)** :
  - **Nationale** (14 clubs réels 2026-27 : Mont-de-Marsan, Carcassonne, Massy…) et **Nationale 2** (24 clubs réels en 2 poules) : clubs complets (effectifs générés, staff, finances), **jouables** dès l'écran d'accueil.
  - Vrais formats 2026-27 : phases finales à 6 en Nationale (le champion monte, le finaliste joue le barrage chez le 15e de Pro D2), barrages / quarts / demies / finale en Nationale 2 (les 2 finalistes montent).
  - **Réforme de la FFR reproduite** : en 2027-28, la Nationale passe à 16 clubs et la Nationale 2 à 48 clubs en 4 poules (26 clubs montent de Fédérale 1) ; les autres clubs de Fédérale 1 forment la Nationale 3.
  - Fédérale 1 / Nationale 3 (48 vrais clubs) simulées légèrement ; classements dans l'onglet Classement.
  - Une descente ne coûte plus ta place, sauf une descente en Nationale 3 (hors des divisions gérées).
  - Simulation accélérée (environ 2 fois plus rapide) : progression hebdomadaire, matchs sans le club du joueur simulés d'après le niveau des équipes en Nationale, Nationale 2 et à l'étranger.

- **Étape F2 — Fédérales et Régionales (14 octobre 2026)** :
  - Six niveaux de plus sous la Nationale 2 : **Fédérale 1** (devient la Nationale 3 en 2027-28), **Fédérale 2** (77 vrais clubs), **Fédérale 3** (159 vrais clubs 2026-27), **Régionales 1, 2 et 3** : vrais clubs 2026-27 des ligues de Nouvelle-Aquitaine et de Provence-Alpes-Côte d'Azur (166 clubs, noms relevés sur Mon Club House) ; les autres ligues viendront plus tard. Joueurs amateurs : noms fictifs (ce sont des particuliers).
  - **Carrière tout en bas** : sur l'écran d'accueil, « Commencer plus bas » permet de choisir n'importe quel club de ces divisions. Ta poule est jouée en vrai (effectifs générés, match en direct), les autres poules en simulation légère.
  - Petits budgets (de 80 k€ en Régionale 3 à 700 k€ en Fédérale 1), joueurs et staff simplement défrayés, pas de centre de formation.
  - Montées et descentes en cascade jusqu'en Régionale 3 ; tailles visées : 24 clubs en Nationale 3, 80 en Fédérale 2, 160 en Fédérale 3, 50 / 70 / 50 en Régionales 1 / 2 / 3. Une descente ne coûte plus jamais ta place.
  - Les anciennes parties reçoivent les nouvelles divisions automatiquement.

- **Point sur l'interface (14 octobre 2026)** : deux mises en page. Ordinateur presque inchangé (bandeau sur une ligne) ; téléphone refait (bandeau compact, barre du bas avec Continuer toujours visible, tableaux resserrés). Tutoriel de 5 étapes pour les nouvelles parties, écran de départ par onglets de divisions. Méthode : captures avant / après (`outils/captures.js`) validées par le joueur avant intégration.

- **Mise en ligne (14 octobre 2026)** : jeu publié sur https://thethe3313.github.io/rugby-manager/ (GitHub Pages), installable sur téléphone depuis le navigateur.

- **Étape G — Retours de jeu de Théophile (15-18 octobre 2026)** : Continuer façon FM (jours qui défilent, arrêt au match ou sur message important), aller à une date, mercato par messages (réponse quelques jours plus tard avec le motif), écrans téléphone revus, fatigue qui impose la rotation, couleurs des clubs, causerie d'après-match, joueurs suivis, seconds postes, composition sur un terrain, championnat espoirs, pages de clubs, fermeture de l'avant-match.

- **Étape H — Idées inspirées de Destiny Rugby + retours (octobre 2026)** : doublons des internationaux et demi-finales neutres (plus de surprises), carrière d'entraîneur (prestige, objectifs pondérés, confiance du président et des supporters, offres, licenciement), vestiaire (satisfaction, promesses, leaders), délégation au staff, prêts, défense et rythme, fourchettes de note et observation, histoire du club, missions de recrutement et pépites.

- **Match en 2D plus vivant et prêts dans les deux sens (octobre 2026)** : porteur et plaqueur visibles, ruck, trajectoire du ballon, étiquettes d'action, bandeau d'essai ; liste des prêts, demandes reçues, joueurs disponibles en prêt.

- **Moment décisif (octobre 2026)** : en direct, pénalité en fin de match serrée dans le camp adverse, le joueur choisit (points, touche, mêlée, jeu rapide) ; environ 1 match sur 4.

- **Tri de l'effectif et négociation façon FM (octobre 2026)** : tri par colonne dans l'Effectif ; contre-propositions sur les offres reçues (prix maximum caché, patience du club) et contre-offre du club vendeur à l'achat.

- **Retours de novembre (novembre 2026)** : transferts réalistes (joueurs clés pas à vendre, prestige des clubs, internationaux néo-zélandais et irlandais qui restent au pays) ; l'adjoint aligne d'abord les postes naturels ; XV probable de l'adversaire ; recherche par nom au Mercato ; musique personnelle (fichiers de l'appareil) ; mode paysage sur téléphone.

## ▶️ Feuille de route (novembre 2026) : à suivre dans l'ordre

Règle pour chaque étape : aperçu avant / après (ordinateur et téléphone) → ton accord → intégration → tests → publication → case cochée ici.

### Partie 1 : rendre le jeu intuitif (la forme)
- [x] **1. Menu en 6 familles** : Accueil, Équipe (effectif, composition, vestiaire, espoirs), Matchs (calendrier, classements, Europe), Recrutement (mercato, missions, prêts), Club (staff, finances, histoire, carrière), Messagerie ; sous-onglets dans chaque famille. *(fait : Équipe = effectif, composition, vestiaire, espoirs, staff ; Club = finances, carrière, histoire, réglages, Rugby 101 ; missions et prêts restent dans le Mercato, à regrouper à l’étape 7.)*
- [x] **2. Accueil « tableau de bord »** : « choses à faire aujourd'hui » en haut, puis prochain match, forme de l'équipe, objectif du président, nouvelles. *(fait : carte « À faire aujourd’hui » `todoCard`, forme des 5 derniers matchs `H.form` ; le reste de l’accueil est inchangé.)*
- [x] **3. Continuer intelligent** : affiche les décisions en attente et y emmène au lieu d'avancer. *(fait : fenêtre « Avant de continuer » `goBlockers` : messages importants, offres, blessé dans la compo à ≤ 2 jours du match ; marquage `imp` désormais enregistré dans les messages.)*
- [x] **4. Fiche joueur repensée** : résumé lisible (note, potentiel, forme, contrat, avis du staff en une phrase), attributs groupés et colorés en dessous. *(fait : la fiche actuelle reste par défaut ; option « Fiche simplifiée » `sheetSimple`/`attrSimple` dans Club › Réglages ou en bas de la fiche. Reste à explorer : une notation façon fantasy Opta, voir l’idée ajoutée en bas de la partie 3.)*
- [x] **5. Couleurs et repères partout** : vert / orange / rouge pour la forme, le moral, la fatigue, le budget ; flèches de progression. *(fait : flèches ▲▼ de progression `progTxt`, potentiel en vert si marge ≥ 8, sablier ⏳ sur les contrats finissants, légende `legendHTML` sous l’effectif. À étendre plus tard au mercato et à la composition.)*
- [x] **6. Navigation** : fil d'Ariane (Recrutement › Toulouse › joueur), retour en un geste, fenêtres qui ne s'empilent plus. *(fait : fil d’Ariane `crumb`, bouton ← Retour `UI.hist`/`ACT.back`, pile des fenêtres `UI.mstack` (fiche ↔ club).)*
- [x] **7. Recrutement en un seul parcours** : chercher → observer → faire une offre → négocier → suivre la réponse, au même endroit. *(fait : sous-onglets Acheter / Vendre et prêter dans la barre du haut `MTABS`/`mtBar`, nouvel onglet « Mes démarches » `viewMine` ; la négociation reste dans la fiche joueur.)*
- [x] **8. Bulles d'aide** sur chaque terme de rugby et chaque chiffre. *(fait : glossaire `GLOSS`, `hp(clé)` place un « ? » ; bulle `helpBubble` ; à compléter (prêt, mêlée, touche…) quand les écrans concernés seront refaits.)*
- [x] **9. Options** : niveau de détail « Simple » / « Complet », ce qui interrompt le jeu (notifications), match en temps forts ou complet, thème clair / sombre, taille du texte, délégation par domaine plus visible. *(1re partie faite : réglages rangés en 4 cartes, thème clair/sombre `applyLook`, taille du texte. RESTE à faire : mode Simple/Complet, choix des interruptions, temps forts/match complet, délégation par domaine.)* *(2e partie faite : niveau de détail Simple/Complet `isSimple`/`SIMPLE_OFF`, interruptions `G.settings.stop`, vitesse du direct par défaut `liveSpeed`, délégation dans les réglages `delegBlock`. Étape 9 terminée.)*

### Partie 2 : nouvelles idées de jeu (le fond)
- [x] **10. Semaine d'entraînement** : accent de la semaine (physique, contact, conquête, jeu à la main, récupération), progression contre fatigue et blessures, préparation d'un adversaire précis. *(fait : sous-onglet Équipe › Entraînement `ui/entrainement.js` : axe (`c.focus` existant), intensité `TRAINI`/`trainK`, préparation de l’adversaire `G.prepOpp` (+1,5 % de moral, progression -20 %). Club du joueur seulement : calibrage inchangé.)*
- [x] **11. Rapport sur l'adversaire** : ses points forts et faiblesses avant chaque match (analyste), pour choisir ses consignes. *(fait : bouton « rapport sur l’adversaire » sur l’Accueil, `oppReport` dans `ui/rapport.js`, détail selon le staff (moyenne avants + trois-quarts) ; s’ajoute au message de l’analyste vidéo.)*
- [x] **12. JIFF** : règle réelle des joueurs formés en France (minimum sur les feuilles de match en Top 14 et Pro D2, sanctions), affichée dans la composition et le mercato. *(fait, règle réelle LNR 2025-26 : `engine/jiff.js`. Moyenne minimale 16 (promu : 13 puis 14,5), retrait de 6/8/10/12 points la saison suivante, prime 220 à 320 k€ dès 17, 13 non-JIFF maximum. Appliquée à tous les clubs de Top 14 et Pro D2. Statuts estimés, calés sur les moyennes 2025-26 et tenus à jour (3 saisons au centre de formation). Le parcours réel de chaque joueur reste inconnu.)*
- [x] **13. Joker médical** : remplaçant temporaire d'un blessé longue durée, hors période de transferts. *(fait : `engine/joker.js`, règle LNR (blessure ≥ 3 mois, jusqu’à fin mars, Top 14, salaire du joker dans le cap, blessé pris en charge par la sécu) ; blessures graves rares ajoutées (16/24/32 semaines).)*
- [x] **14. Retour de blessure** : le médecin donne le risque de rechute, tu décides de faire jouer ou non. *(fait : après une blessure d’au moins 2 semaines, le joueur reste fragile 14 jours (`p.ret`, `retourTick` dans `engine/staff.js`) ; le médecin annonce le risque de rechute, en match le risque de blessure est multiplié (club du joueur seulement).)*
- [x] **15. Derbys et rivalités** : matchs à enjeu (ambiance, supporters, président). *(fait : 26 vraies rivalités `DERBYS` (`engine/carriere.js`, `derbyOf`) ; pour le club du joueur : moral +1,5 %, recettes +15 %, victoire/défaite pèse plus sur président et supporters.)*
- [x] **16. Conférences de presse** : quelques questions avant ou après les gros matchs, effets sur le moral, les supporters, l'adversaire. *(fait : conférences de presse avant et après les gros matchs (`engine/vie.js`, réponses dans la messagerie).)*
- [x] **17. Journal de la journée** : résultats, titre du jour, polémiques (journal au nom inventé). *(fait : journal « L’Ovalie Quotidienne » après chaque journée de Top 14 / Pro D2 (`gazette`).)*
- [x] **18. Récompenses et records** : joueur, révélation, équipe type et entraîneur de la saison ; livre des records du club. *(fait : trophées de fin de saison et équipe type (`awardsSeasonEnd`, Club › Histoire).)*
- [x] **19. Installations du club** : centre d'entraînement, centre de formation, stade ; investissements sur plusieurs saisons. *(fait : installations : centre d’entraînement, centre de formation, stade (`FAC`, Club › Installations).)*
- [x] **20. Anciens joueurs reconvertis** : un joueur retraité peut entrer dans le staff. *(fait : anciens joueurs (65+) qui arrivent sur le marché du staff (`retiredToStaff`).)*
- [ ] **21. Défis** : scénarios (« sauver Perpignan », « de Régionale au Top 14 », « que des JIFF ») avec succès à débloquer.

### Partie 3 : en fond, tout au long
- [ ] **22. Notes** : revérifier les autres espoirs (centres de formation réputés d'abord), puis les pros à la note incertaine qui jouent souvent. *(première passe faite en décembre 2026 avec le temps de jeu officiel de la LNR : 238 pros incertains et 51 espoirs ayant joué en pro vérifiés, 65 notes relevées. Restent les joueurs qui n’ont presque pas joué en Top 14 ou Pro D2.)*
- [x] **23. Application** (version gratuite) : jeu installable sur iPhone (Safari → Partager → « Sur l’écran d’accueil »), carte d’aide dans les Réglages, stockage persistant. Pas faits car payants : appli sur les magasins Apple et Google, comptes et sauvegardes en ligne.
- [x] **Affichage téléphone** : en-tête sur une ligne, accueil recentré, effectif en cartes, boutons plus grands.
- [x] **Conférences de presse adaptées** au scénario (score, favori ou outsider, derby, domicile ou extérieur).
- [x] **24. Idée du joueur : notation inspirée de la fantasy Opta** (le jeu de Poney Club, Aymeric Milan et P’tit Buro, où les joueurs sont notés d’après des statistiques Opta). À étudier avec lui : quelles statistiques (essais, plaquages, mètres, turnovers…), comment les convertir en note, et comment les relier à la note sur 99 par poste. À présenter en aperçu avant toute intégration. *(fait : la note du match sur 10 est calculée selon le poste (`engine/indice.js`, `noteByPos`) : mêlée pour les piliers, touche pour talonneurs et deuxièmes lignes, plaquages et turnovers pour les troisièmes lignes, mètres et essais pour les trois-quarts ; poids maison (le P’tit Buro garde les siens secrets), calibrée avec `node tests/indice.js` (moyenne 6,5 identique pour tous les postes).)*
- [x] **25. JIFF réels** : le site allrugby.com (dossier JIFF Top 14) donne les joueurs JIFF ; s’en servir pour remplacer le statut JIFF estimé (`p.jiff`, `engine/jiff.js`) par le vrai statut des joueurs de Top 14 et Pro D2. À faire juste après l’étape 13 (demande du joueur). *(fait : le statut par joueur est réservé aux abonnés d’allrugby, donc estimé ; chaque club est calé sur ses vrais chiffres 2026-27 (moyenne, contrats pro, JIFF), promus Vannes/Narbonne/Nice, limite de non-JIFF `jiffCapNon`.)*

## 🔁 En continu

- Améliorer les notes des joueurs dès qu'une erreur est repérée (citer le joueur).
- Garder la Pro D2 en dessous du Top 14, sans descente programmée : un promu bien géré peut se maintenir puis viser le titre.

## 🧰 Outils

- **Claude Code** depuis le 14 octobre 2026 : le projet est un dossier de plusieurs fichiers, versionné avec git et testé directement sur l'ordinateur (`node tests/test.js`).
