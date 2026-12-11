'use strict';
// ==== CORRECTIONS DE NOTES ====
// Quand une note de REAL est corrigée, on l'ajoute ici pour que les parties déjà commencées en profitent aussi
// (appliqué une seule fois par sauvegarde dans migrateSave ; les nouvelles parties ont directement la bonne note).
// [nom, ancienne note, nouvelle note, date]
const NOTEFIX=[
  ['Marius Domon',71,75,'2026-10-14'],
  // étape 22 : temps de jeu officiel LNR (saisons 2023-24 à 2026-27)
  ['Romeo Bonnard-Martin',55,59,'2026-12-11'],
  ['Celian Pouzelgues',59,61,'2026-12-11'],
  ['Romain Gardrat',54,58,'2026-12-11'],
  ['Elyjah Ibsaiene',56,59,'2026-12-11'],
  ['Léo Ametlla',55,60,'2026-12-11'],
  ['Rayan Rebbadj',60,62,'2026-12-11'],
  ['Karl Sorin',57,60,'2026-12-11'],
  ['Sacha Elissalde',60,63,'2026-12-11'],
  ['Shingi Manyarara',57,62,'2026-12-11'],
  ['Valentin Welsch',58,60,'2026-12-11'],
  ['Lyam Akrab',58,60,'2026-12-11'],
  ['Maël Perrin',57,59,'2026-12-11'],
  ['Melvyn Rates',57,61,'2026-12-11'],
  ['Mathis Ibo',57,60,'2026-12-11'],
  ['Thibaut Motassi',59,62,'2026-12-11'],
  ['Hugo Parrou',57,60,'2026-12-11'],
  ['Guillaume Martocq',63,66,'2026-12-11'],
  ['Lorencio Boyer Gallardo',55,59,'2026-12-11'],
  ['Leny Broncan',57,60,'2026-12-11'],
  ['Georges Shvelidze',57,59,'2026-12-11'],
  ['Jules Bousquet',52,55,'2026-12-11'],
  ['Jean Seux',52,56,'2026-12-11'],
  ['Giga Tutisani',52,57,'2026-12-11'],
  ['Hugo Descube',59,62,'2026-12-11'],
  ['Katende Tumba',52,54,'2026-12-11'],
  ['Guillem Calmon',59,62,'2026-12-11'],
  ['Fred Guillet',57,60,'2026-12-11'],
  ['Luvuyo Pupuma',57,60,'2026-12-11'],
  ['Pierre Strippoli',58,61,'2026-12-11'],
  ['Baptiste Moreno',56,59,'2026-12-11'],
  ['Massimo Ortolan',55,57,'2026-12-11'],
  ['Thomas Cretu',52,54,'2026-12-11'],
  ['Jules Veyrier',55,57,'2026-12-11'],
  ['Morgan Maga',59,61,'2026-12-11'],
  ['Lukas Amati',58,61,'2026-12-11'],
  ['Joé Quere-Karaba',60,63,'2026-12-11'],
  ['Valentin Bouju',60,61,'2026-12-11'],
  ['Charles Kanté-Samba',61,65,'2026-12-11'],
  ['Nathan Bollengier',57,61,'2026-12-11'],
  ['Peni Torau Vuetimaiwai',54,57,'2026-12-11'],
  ['Christian Luaki',54,57,'2026-12-11'],
  ['Arthur Roche',57,59,'2026-12-11'],
  ['Lehopa Leota',53,59,'2026-12-11'],
  ['Yannick Lodjro',59,61,'2026-12-11'],
  ['Brent Liufau',58,61,'2026-12-11'],
  ['Quentin Valentino',57,59,'2026-12-11'],
  ['Clément Paul',55,59,'2026-12-11'],
  ['Diego Miranda',56,59,'2026-12-11'],
  ['Alexandre Etchebéhère',54,61,'2026-12-11'],
  ['Louis Vermeulen',53,59,'2026-12-11'],
  ['Antoine Chalus-Cercy',56,57,'2026-12-11'],
  ['Mate Gurtskaia',54,59,'2026-12-11'],
  ['Diego Mascarenc',58,61,'2026-12-11'],
  ['Maxim Granell',58,63,'2026-12-11'],
  ['Robin Taccola',61,65,'2026-12-11'],
  ['Valentin Ibanez',54,57,'2026-12-11'],
  ['Luke Griffiths',52,59,'2026-12-11'],
  ['Bastien Massé',52,57,'2026-12-11'],
  ['Guillaume Laffont',54,57,'2026-12-11'],
  ['Jean Penetro',53,57,'2026-12-11'],
  ['Nicolas Ragoevi',56,61,'2026-12-11'],
  ['Jioji Koroinawai',55,61,'2026-12-11'],
  ['Yanis Brillant',53,59,'2026-12-11'],
  ['Enoal Joguet',48,55,'2026-12-11'],
  ['Pablo Barbaste',57,59,'2026-12-11'],
  // internationaux 2026 et meilleurs marqueurs
  ['Florian Verhaeghe',79,86,'2026-12-11b'],
  ['Matthieu Jalibert',87,90,'2026-12-11b'],
  ['Théo Forner',68,75,'2026-12-11b'],
  ['Guillaume Cramont',66,72,'2026-12-11b'],
  ['Karl Sorin',60,68,'2026-12-11b'],
  ['Tani Vili',66,71,'2026-12-11b'],
  ['Axel Desperes',71,74,'2026-12-11b'],
  ['Loïc Crédoz',71,73,'2026-12-11b'],
  ['Mathis Ferté',74,76,'2026-12-11b'],
  ['Louis Morland',63,68,'2026-12-11b'],
  ['Léo Drouet',66,69,'2026-12-11b'],
  ['Enzo Benmegal',65,68,'2026-12-11b'],
  ['Clément Martinez',66,68,'2026-12-11b'],
  ['Maxime Espeut',68,70,'2026-12-11b'],
  ['Ben Healy',74,72,'2026-12-11b'],
  ['Brian Alainu\'uese',75,73,'2026-12-11b']
];

// ==== BLEUETS 2025-26 (France U20) ====
// Listes officielles : stage du Tournoi des Six Nations U20 2026 (FFR, 43 joueurs) et Mondial U20 2026 en Géorgie (30 joueurs, MOND).
// Un jeune pro de cette liste tire son potentiel dans le haut de sa fourchette ; un espoir de la liste est international jeunes.
const U20SN=['Lucas Andjisseramatchi','Yanis Basse','Roméo Bonnard Martin','Liam Couturier','Rémi Couty','Mathéo Frisach','Gabin Garault','Lohann Gil','Edouard-Junior Jabea Njocke','Matis Julien','Tana Keletaona','Dany Lamataki','Rémy Lanen','Alexandre Langlois','Marceau Marzullo','Régis Omby','Ruben Pargade','Alban Portat','Nils Punti','Antonio Ratavo','Ethan Tia','Maël Turpin','Baptiste Veschambre','Hugo Avogadro','Martin Blum','Dylan Cazemajou','Paul Cellio Zwiler','Nolhann Couillaud','Adrien Drault','Colin Dupuy','Timéo Frier','Axel Guillaud','Luka Keletaona','Gabin Kretchmann','Joseph Laharrague','Merlin Leflamand','Charly Mignot','Bastien Rasal','Melvyn Rates','Tyreese Robin','Joachim Senga Kouo','Quentin Valentino'];
const U20MOND=['Lucas Andjisseramatchi','Raphaël Audebert','Lilian Baret','Yanis Basse','Bobby Bissu','Roméo Bonnard Martin','Mathéo Frisach','Gabin Garault','Elyjah Ibsaiene','Edouard-Junior Jabea Njocke','Alexandre Langlois','Sacha Lonchampt','Léo Michaux','Alban Portat','Zak Price','Maël Turpin','Baptiste Veschambre','Dylan Cazemajou','Timéo Frier','Axel Guillaud','Valentin Hutteau','Diego Jurd','Luka Keletaona','Tom Levêque','Nathan Llaveria','Diego Mascarenc','Bastien Rasal','Melvyn Rates','Baptiste Tilloles','Quentin Valentino'];
// clé de comparaison : sans accents, tirets ni espaces (« Cazemajou » trouve « Dylan Cazemajou-Noudofinin »)
const u20Key=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z]/g,'');
const U20K=[...new Set(U20SN.concat(U20MOND))].map(n=>[u20Key(n),U20MOND.includes(n)?2:1]);
// 0 = pas dans les listes, 1 = Six Nations U20, 2 = Mondial U20
function bleuet(name){const k=u20Key(name);let b=0;for(const [x,v] of U20K)if(k===x||k.startsWith(x))b=Math.max(b,v);return b}
