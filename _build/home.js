/* Générateur des deux pages d'accueil : index.html (EN) et fr/index.html (FR).
   Lancer : node _build/home.js   (depuis la racine du site)
   Une seule source pour les deux langues : modifier ici, jamais dans les pages produites.
   Nouvelle version de l'app : changer version.json (la version) et SIZE plus bas (la taille), puis relancer.
   Images : _build/images.py. Pages légales et sitemap : node _build/build.js. */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://karmaaoptimizer.com';
const STRIPE = 'https://buy.stripe.com/28EaEX6g1gVM2kmftp53O07';
const DISCORD = 'https://discord.gg/6hES7Hn3u7';
const { version: VERSION } = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
const SIZE = 14; // Mo
const SETUP = `https://api.keygen.sh/v1/accounts/ed8b4216-32e6-4907-9fa5-d7ac75a678fa/artifacts/KarmaaOptimizer-Setup-${VERSION}.exe?product=d4a482f2-34c2-4bec-824a-615f3516a647`;
const TODAY = '2026-12-23';
const V = { css: 27, img: 1, demo: 1, checkout: 3, extras: 4, og: 60 };

/* Mêmes tracés que dans l'app (rust/app/ui/theme.slint et rust/app/src/view/icons.rs). */
const ICON = {
  leaf: 'M5 19C5 9 11 5 20 5c0 9-4 14-12 12M5 20l8-8',
  pad: 'M8 8h8c4 0 5 9 3 10s-3-3-5-3h-4c-2 0-3 4-5 3S4 8 8 8ZM8 10v3M6.5 11.5h3M15.5 11h.1M17 13h.1',
  bolt: 'M13 3 5 14h6l-1 7 9-11h-6Z',
  shield: 'M12 3l7 3v5.5c0 4.5-3 8-7 9.5-4-1.5-7-5-7-9.5V6ZM8.8 12l2.4 2.4 4.2-4.6',
  play: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM10.2 8.8l5 3.2-5 3.2Z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4',
  back: 'M19 12a7 7 0 1 1-2.5-5.4M17 3v4h-4',
  gauge: 'M4 17a8.5 8.5 0 1 1 16 0M12 14l4-5M12 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z',
  wrench: 'M20 7a5 5 0 0 1-6.5 5.5L7 19a2 2 0 0 1-2.5-2.5l6.5-6A5 5 0 0 1 16.5 4L14 7l1 2.5 2.5.5Z',
  mouse: 'M12 3a6 6 0 0 1 6 6v6a6 6 0 0 1-12 0V9a6 6 0 0 1 6-6ZM12 7v3',
  net: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18',
  check: 'M5 12.5 9.5 17 19 7.5',
};
const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;

/* Menu de l'app : identifiant de l'image, haut du bouton (en pixels dans une fenêtre de 1180 × 820). */
const MENU = [['accueil-2', 26], ['profils', 64], ['jeux', 130], ['mode-jeu', 168], ['fps', 206], ['applications', 244], ['temperatures', 310], ['ventilateurs', 348], ['manette', 386], ['materiel', 424], ['reglages', 490], ['windows', 528], ['entretien', 566], ['internet', 604], ['options', 654]];
/* Boutons cliquables à l'intérieur des pages : pages où il est là, x, y, largeur, hauteur, page ouverte, clé du nom. */
const ZONES = [
  ['accueil-1 accueil-2 accueil-3', 786, 108, 344, 58, 'accueil-1', 'daily'],
  ['accueil-1 accueil-2 accueil-3', 786, 170, 344, 58, 'accueil-2', 'games'],
  ['accueil-1 accueil-2 accueil-3', 786, 232, 344, 58, 'accueil-3', 'comp'],
  ['profils', 1048, 350, 86, 40, 'note-basse', 'check'],
  ['note-basse', 398, 185, 136, 38, 'note', 'fix'],
  ['jeux', 240, 142, 296, 78, 'call-of-duty', 'cod'],
  ['fps', 240, 288, 450, 78, 'hud', 'hud'],
  ['fps', 704, 288, 450, 78, 'cores', 'cores'],
  ['entretien', 240, 529, 450, 78, 'gpu', 'gpu'],
  ['call-of-duty', 242, 24, 36, 36, 'jeux', 'back'],
  ['hud cores', 242, 24, 36, 36, 'fps', 'back'],
  ['gpu', 242, 24, 36, 36, 'entretien', 'back'],
  ['note note-basse', 242, 24, 36, 36, 'profils', 'back'],
];
/* Entrée du menu allumée quand la page ouverte n'y est pas. */
const PARENT = { 'accueil-1': 'accueil-2', 'accueil-3': 'accueil-2', 'call-of-duty': 'jeux', hud: 'fps', cores: 'fps', gpu: 'entretien', note: 'profils', 'note-basse': 'profils' };

const T = {
  fr: {
    path: '/fr/', other: '/', up: '../', locale: 'fr_FR', altLocale: 'en_US', otherLang: 'en',
    title: 'Optimiser Windows 11 pour le gaming | KarmaaOptimizer',
    desc: 'Optimise Windows 11 et 10 pour les jeux : plus de FPS, moins d’input lag. PC noté de A+ à F, 250 réglages réversibles, rien d’injecté. Gratuit, Premium 30 € à vie.',
    ogAlt: 'KarmaaOptimizer : optimiser Windows 11 pour le gaming, page d’accueil de l’application',
    skip: 'Aller au contenu', mainNav: 'Navigation principale', footNav: 'Navigation du pied de page', legalNav: 'Informations légales',
    nav: [['Comment ça marche', '#comment'], ['Fonctionnalités', '#features'], ['Prix', '#offre'], ['FAQ', '#faq']],
    langShort: 'EN', langTitle: 'English version',
    get: 'Télécharger gratuitement', getShort: 'Télécharger',
    h1: 'Des jeux plus fluides.<br>Le même PC.',
    sub: 'KarmaaOptimizer trouve ce qui ralentit ton PC et le règle pour jouer. Tu vois chaque changement avant, et tout se défait en un clic.',
    prices: 'Voir les prix',
    meta: `Windows 10 et 11 · ${SIZE} Mo · Version ${VERSION}`,
    demoTitle: 'Visite l’app',
    demoHint: 'Clique dans le menu de l’app : elle répond.',
    demoHintSmall: 'Choisis une page de l’app :',
    demoNote: `Vraies pages de la version ${VERSION}. Les mesures affichées sont des exemples.`,
    pages: { 'accueil-1': 'Accueil, profil Quotidien', 'accueil-2': 'Accueil', 'accueil-3': 'Accueil, profil Compétition', profils: 'Profils', jeux: 'Mes jeux', 'mode-jeu': 'Mode jeu', fps: 'FPS et latence', applications: 'Applications', temperatures: 'Températures', ventilateurs: 'Ventilateurs', manette: 'Manette', materiel: 'Souris, écran, son', reglages: 'Réglages', windows: 'Windows', entretien: 'Entretien', internet: 'Internet', options: 'Options', note: 'Note de ton PC', 'note-basse': 'Note de ton PC, à améliorer', 'call-of-duty': 'Call of Duty', hud: 'Compteur FPS en jeu', cores: 'Cœurs du processeur', gpu: 'Carte graphique' },
    zones: { daily: 'Choisir le profil Quotidien', games: 'Choisir le profil Jeux', comp: 'Choisir le profil Compétition', check: 'Vérifier la note du PC', fix: 'Tout corriger', cod: 'Ouvrir Call of Duty', hud: 'Ouvrir le compteur FPS', cores: 'Ouvrir les cœurs du processeur', gpu: 'Ouvrir la carte graphique', back: 'Retour' },
    alt: (n) => `KarmaaOptimizer, page « ${n} »`,

    howH: 'Regarde, choisis, joue.',
    how: [
      ['Regarde où tu en es', '24 points vérifiés en quelques secondes : Windows, pilote graphique, écran, mémoire. Tu obtiens une note sur 100 et la liste de ce qui te freine.', 'note-basse', 'Note du PC avec les points à améliorer'],
      ['Choisis un profil', 'Quotidien, Jeux ou Compétition. L’app te montre tout ce que le profil change, puis tu décides.', 'accueil', 'Choix entre les profils Quotidien, Jeux et Compétition'],
      ['Joue, puis compare', 'L’app note tes FPS et tes températures pendant tes parties. Tu vois ce que tu as gagné, jeu par jeu.', 'mode-jeu', 'Mode jeu, qui note les FPS et les températures'],
    ],

    featH: 'Ce qu’elle règle pour toi',
    feats: [
      { id: 'jeux', size: 'wide', img: 'jeu', alt: 'Réglages de Call of Duty, avec ce qui va changer', h: 'Les meilleurs réglages, écrits dans le jeu', p: 'Call of Duty, Fortnite, VALORANT, Apex Legends, Counter-Strike 2, Rocket League et 4 autres. Tu vois chaque ligne qui change, et une copie de ton fichier est gardée.' },
      { id: 'cores', size: 'slim', img: 'cores', alt: 'Test des cœurs du processeur, du meilleur au moins bon', tag: 'Nouveau', h: 'Tes meilleurs cœurs pour tes jeux', p: 'Un test de 5 secondes compare les cœurs de ton processeur. S’il y a mieux, tes jeux restent dessus. S’il n’y a rien à gagner, l’app te le dit.' },
      { id: 'fans', size: 'slim', img: 'fans', alt: 'Courbe d’un ventilateur selon la température', h: 'Silencieux au bureau, à fond en jeu', p: 'Une courbe par ventilateur, à tirer à la souris. Si le PC chauffe trop, tout passe à 100 %.' },
      { id: 'hud', size: 'wide', img: 'hud', alt: 'Compteur FPS et températures affiché par-dessus un jeu', tag: 'Gratuit', h: 'Tes FPS par-dessus le jeu', p: 'FPS et températures dans un coin de l’écran. Alt + G l’affiche ou le cache. Rien n’est injecté dans le jeu.' },
      { id: 'guard', size: 'third', img: 'guard', alt: 'Surveillance des réglages après une mise à jour de Windows', h: 'Une mise à jour de Windows ne casse plus rien', p: 'L’app vérifie que tes réglages tiennent. Si l’un saute, elle te prévient ou le remet toute seule.' },
      { id: 'gpu', size: 'third', img: 'gpu', alt: 'Réglages du pilote de la carte graphique', h: 'Le pilote graphique réglé pour jouer', p: 'NVIDIA ou AMD : moins de délai entre ton clic et l’image. Tes réglages d’origine sont gardés.' },
      { id: 'pad', size: 'third', img: 'pad', alt: 'Test des sticks et des gâchettes d’une manette', h: 'Ta manette répond plus vite', p: 'Fréquence USB augmentée, zones mortes, courbes des sticks et des gâchettes, un profil par jeu.' },
    ],
    toolsH: '28 outils, rangés comme dans l’app',
    tools: [
      ['gauge', 'FPS et latence', [['Diagnostic FPS', 'Ce qui te coûte des images par seconde'], ['Latence du système', 'Des pilotes qui font saccader tes jeux ?'], ['Compteur FPS en jeu', 'FPS et températures à l’écran'], ['Cœurs du processeur', 'Réserve des cœurs à ton jeu'], ['Avant / après', 'Le vrai gain, dans ton jeu'], ['Puissance du processeur', 'Ce que valent tes cœurs']]],
      ['mouse', 'Souris, écran, son', [['Son', 'Mieux entendre les pas, réparer le son'], ['Souris et latence USB', 'La meilleure prise, sans mise en veille'], ['Sensibilité entre jeux', 'Garde la même visée partout'], ['Écran', 'Fréquence, pixels morts, traînées'], ['Microphone', 'Tes amis t’entendent bien ?'], ['Souris et clavier', 'Fréquence, doubles clics, touches'], ['Réflexes et visée', 'Ton temps de réaction, ta précision']]],
      ['wrench', 'Entretien', [['Programmes ouverts', 'Qui utilise ton PC en ce moment'], ['Démarrage de Windows', 'Ce qui se lance avec ton PC'], ['Désinstaller', 'Un logiciel et ce qu’il laisse derrière lui'], ['Nettoyage', 'Des gigas en plus, sans risque'], ['Réparer Windows', 'Les outils de Microsoft, en un clic'], ['Carte graphique', 'Le pilote réglé pour jouer, NVIDIA ou AMD'], ['Pilotes', 'À jour, sans vieilles versions'], ['Alimentation', 'Ton processeur prêt à tout donner'], ['BIOS', 'Les réglages qui comptent pour jouer']]],
      ['net', 'Internet', [['Vitesse de connexion', 'Débit, ping, et tenue en charge'], ['Serveurs de jeu', 'La région la plus proche de toi'], ['Ping et chemin', 'Où le temps se perd en route'], ['Mode Jeu ou Téléchargement', 'Le ping le plus bas, ou la vitesse'], ['DNS', 'Le plus rapide pour toi'], ['Connexions ouvertes', 'Quel programme parle à qui']]],
    ],

    profH: 'Choisis jusqu’où tu vas',
    profLead: 'Plus le profil est poussé, plus il change de réglages. Tu peux revenir en arrière à tout moment.',
    unit: 'réglages',
    profs: [
      ['shield', 'Essentiel', 'Les bases, sans risque.', 7, 'Gratuit'],
      ['leaf', 'Quotidien', 'Windows plus léger, pour tous les jours.', 60, 'Premium'],
      ['pad', 'Jeux', 'Plus de puissance pour jouer.', 121, 'Premium'],
      ['bolt', 'Compétition', 'Latence au minimum. Le PC chauffe et consomme plus.', 222, 'Premium'],
    ],
    profNote: 'Certains réglages dépendent de ton matériel. L’app ne montre que ceux qui existent sur ton PC.',

    trustH: 'Rien dans ton dos',
    trust: [
      ['shield', 'Rien d’injecté dans tes jeux', 'L’app règle Windows, tes pilotes et les options du jeu. Elle ne touche jamais au jeu en marche.'],
      ['search', 'Rien de caché', 'Chaque réglage est listé, avec ce qu’il fait et ce qu’il coûte.'],
      ['back', 'Rien de définitif', 'Un clic remet tout comme avant, un par un ou d’un coup.'],
      ['gauge', 'Pas de « +200 FPS » promis', 'Le gain dépend de ton PC. Tu le mesures dans tes jeux, et l’app te dit s’il est trop petit pour compter.'],
    ],

    offerH: 'Gratuit. Premium à 30 €.',
    free: { name: 'Gratuit', price: '0 €', per: 'pour toujours', cta: 'Télécharger gratuitement', list: ['Note du PC sur 100, et ce qui le freine', 'Profil Essentiel', 'Températures en direct', 'Compteur FPS en jeu', 'Nettoyage du PC', 'Mises à jour automatiques'] },
    prem: { name: 'Premium', price: '30 €', per: 'une seule fois, à vie, pour 1 PC', cta: 'Acheter la licence', intro: 'Tout le gratuit, et en plus :', list: ['Les profils Quotidien, Jeux et Compétition', 'Plus de 250 réglages, un par un', 'Les réglages écrits dans tes jeux', 'Mode jeu, et tes FPS avant / après', 'Ventilateurs, manette et cœurs du processeur', 'La surveillance de tes réglages', 'Tous les outils de diagnostic, d’entretien et d’internet', 'Karmaa IA, qui répond à tes questions'] },
    offerNote: 'Paiement par carte, sécurisé par Stripe. Ta licence arrive par e-mail en quelques minutes.',

    faqH: 'Questions',
    faq: [
      ['Il y a une version gratuite ?', 'Oui. L’app est gratuite à télécharger : note du PC, profil Essentiel, températures, compteur FPS en jeu et nettoyage. La licence Premium (30 €, à vie) ajoute les 3 profils, les réglages dans tes jeux, le mode jeu, les ventilateurs, la manette, les autres outils et Karmaa IA.'],
      ['J’ai déjà la version 1.4 : je dois refaire quelque chose ?', 'Non. La version 2.0.0 s’installe toute seule. Ta licence, tes réglages et tes courbes de ventilateurs sont gardés.'],
      ['Comment optimiser Windows 11 pour les jeux ?', 'Ouvre l’app et vérifie la note de ton PC : 24 points (mode Jeu, alimentation, services, pilote graphique, écran…) te montrent ce qui le freine. Applique ensuite un profil, ou les réglages un par un, puis compare tes FPS avant et après. Tout s’annule en un clic.'],
      ['Mes réglages restent après un redémarrage ?', 'Oui. Ils sont enregistrés dans Windows. Si une mise à jour ou un autre logiciel en annule un, l’app le voit au démarrage suivant : elle te prévient, ou le remet toute seule si tu l’as choisi.'],
      ['Comment augmenter ses FPS sur PC ?', 'Commence par ce qui bride le plus : alimentation, mode Jeu, programmes en arrière-plan, pilote graphique à jour et fréquence d’écran bien réglée. L’app vérifie ces points et les corrige. Dans 10 jeux, elle règle aussi les options du jeu lui-même.'],
      ['Comment réduire l’input lag sur Windows 11 ?', 'Active NVIDIA Reflex dans tes jeux, coupe la V-Sync, choisis un plan d’alimentation performant et une souris à 1000 Hz ou plus. KarmaaOptimizer mesure aussi la latence des pilotes, cœur par cœur, pour trouver ceux qui causent des micro-saccades.'],
      ['Quels jeux sont réglés par l’app ?', 'Call of Duty, Fortnite, VALORANT, Apex Legends, Counter-Strike 2, Rocket League, Marvel Rivals, THE FINALS, Cyberpunk 2077 et Minecraft : tu vois ce qui change, puis l’app l’écrit dans le jeu et garde une copie. Pour GTA V, Overwatch 2, League of Legends et Black Myth: Wukong, elle te donne les bons réglages. Tous les autres jeux profitent des réglages de Windows.'],
      ['Il faut un PC puissant ?', 'Non. L’app fonctionne sur les PC sous Windows 10 et 11. Les réglages aident surtout quand le processeur ou des programmes en arrière-plan limitent tes FPS, ce qui arrive aussi sur les PC récents.'],
      ['Est-ce que je risque un ban anti-triche ?', 'L’app n’injecte rien dans tes jeux et ne lit pas leur mémoire. Elle change des réglages de Windows, du pilote et des options que tu pourrais changer toi-même.'],
      ['Je peux annuler les changements ?', 'Oui, en un clic, un réglage à la fois ou tout d’un coup. Rien n’est caché.'],
      ['Combien ça coûte ?', 'L’app est gratuite. Premium coûte 30 €, payé une fois : une licence à vie pour 1 PC.'],
      ['Comment j’obtiens ma licence ?', 'Achète-la sur ce site, par carte, avec Stripe. Ta licence et le lien de téléchargement arrivent par e-mail en quelques minutes. Si tu as une question, on répond sur Discord.'],
      ['Quotidien, Jeux ou Compétition ?', 'Commence par Quotidien. Jeux donne plus de puissance aux jeux gourmands. Compétition vise la latence la plus basse, mais le PC chauffe et consomme plus.'],
    ],

    endH: 'Regarde la note de ton PC.',
    endP: 'C’est gratuit, et rien ne change tant que tu ne cliques pas.',
    footP: 'L’optimiseur Windows pour les joueurs.',
    legal: [['Mentions légales', 'mentions-legales'], ['CGV', 'cgv'], ['Confidentialité', 'confidentialite'], ['Remboursement', 'remboursement'], ['Contact', 'contact']], legalBase: '/fr/legal/',
    footHelp: 'De l’aide sur Discord, 7 jours sur 7', footOther: 'English version',
    updated: 'Mis à jour le 23 décembre 2026',
    ld: { free: 'KarmaaOptimizer (version gratuite)', prem: 'KarmaaOptimizer Premium (licence à vie, 1 PC)', altName: 'KarmaaOptimizer, optimiseur PC gaming pour Windows', features: ['Note du PC sur 100, de A+ à F, avec 24 points vérifiés', '250 réglages Windows réversibles', '4 profils : Essentiel, Quotidien, Jeux, Compétition', 'Réglages optimisés dans 10 jeux : Call of Duty, Fortnite, VALORANT, Apex Legends, Counter-Strike 2, Rocket League, Marvel Rivals, THE FINALS, Cyberpunk 2077, Minecraft', 'Compteur FPS et températures en jeu, sans injection', 'Test des cœurs du processeur', 'Courbes de ventilateurs', 'Réglage de la manette et fréquence USB', 'Profil du pilote graphique NVIDIA et AMD', 'Comparaison des FPS avant et après', 'Vérification des réglages après une mise à jour de Windows', '28 outils de diagnostic, d’entretien et de réseau', 'Guide BIOS', 'Assistant Karmaa IA'] },
  },

  en: {
    path: '/', other: '/fr/', up: '', locale: 'en_US', altLocale: 'fr_FR', otherLang: 'fr',
    title: 'Optimize Windows 11 for Gaming | KarmaaOptimizer',
    desc: 'Optimize Windows 11 and 10 for gaming: more FPS, less input lag. PC graded A+ to F, 250 reversible settings, nothing injected. Free download, Premium €30 for life.',
    ogAlt: 'KarmaaOptimizer: optimize Windows 11 for gaming, home page of the app',
    skip: 'Skip to content', mainNav: 'Main navigation', footNav: 'Footer navigation', legalNav: 'Legal',
    nav: [['How it works', '#comment'], ['Features', '#features'], ['Price', '#offre'], ['FAQ', '#faq']],
    langShort: 'FR', langTitle: 'Version française',
    get: 'Download for free', getShort: 'Download',
    h1: 'Smoother games.<br>Same PC.',
    sub: 'KarmaaOptimizer finds what slows your PC down and sets it up for gaming. You see every change first, and everything undoes in one click.',
    prices: 'See prices',
    meta: `Windows 10 and 11 · ${SIZE} MB · Version ${VERSION}`,
    demoTitle: 'Tour the app',
    demoHint: 'Click the app’s menu: it responds.',
    demoHintSmall: 'Pick a page of the app:',
    demoNote: `Real pages from version ${VERSION}. The readings shown are examples.`,
    pages: { 'accueil-1': 'Home, Everyday profile', 'accueil-2': 'Home', 'accueil-3': 'Home, Competitive profile', profils: 'Profiles', jeux: 'My games', 'mode-jeu': 'Game mode', fps: 'FPS and latency', applications: 'Apps', temperatures: 'Temperatures', ventilateurs: 'Fans', manette: 'Controller', materiel: 'Devices', reglages: 'Settings', windows: 'Windows', entretien: 'Upkeep', internet: 'Internet', options: 'Options', note: 'Your PC’s score', 'note-basse': 'Your PC’s score, to improve', 'call-of-duty': 'Call of Duty', hud: 'In-game FPS counter', cores: 'Processor cores', gpu: 'Graphics card' },
    zones: { daily: 'Choose the Everyday profile', games: 'Choose the Games profile', comp: 'Choose the Competitive profile', check: 'Check the PC’s score', fix: 'Fix everything', cod: 'Open Call of Duty', hud: 'Open the FPS counter', cores: 'Open processor cores', gpu: 'Open graphics card', back: 'Back' },
    alt: (n) => `KarmaaOptimizer, “${n}” page`,

    howH: 'Look, choose, play.',
    how: [
      ['See where you stand', '24 points checked in a few seconds: Windows, graphics driver, screen, memory. You get a score out of 100 and the list of what holds you back.', 'note-basse', 'PC score with the points to improve'],
      ['Choose a profile', 'Everyday, Games or Competitive. The app shows everything the profile changes, then you decide.', 'accueil', 'Choice between the Everyday, Games and Competitive profiles'],
      ['Play, then compare', 'The app records your FPS and temperatures while you play. You see what you gained, game by game.', 'mode-jeu', 'Game mode, which records FPS and temperatures'],
    ],

    featH: 'What it sets up for you',
    feats: [
      { id: 'jeux', size: 'wide', img: 'jeu', alt: 'Call of Duty settings, with what will change', h: 'The best settings, written into the game', p: 'Call of Duty, Fortnite, VALORANT, Apex Legends, Counter-Strike 2, Rocket League and 4 more. You see every line that changes, and a copy of your file is kept.' },
      { id: 'cores', size: 'slim', img: 'cores', alt: 'Processor core test, best to worst', tag: 'New', h: 'Your best cores for your games', p: 'A 5-second test compares the cores of your processor. If some are better, your games stay on them. If there is nothing to gain, the app tells you.' },
      { id: 'fans', size: 'slim', img: 'fans', alt: 'Fan curve by temperature', h: 'Quiet at your desk, full speed in game', p: 'One curve per fan, dragged with the mouse. If the PC gets too hot, everything goes to 100%.' },
      { id: 'hud', size: 'wide', img: 'hud', alt: 'FPS and temperature counter shown on top of a game', tag: 'Free', h: 'Your FPS on top of the game', p: 'FPS and temperatures in a corner of the screen. Alt + G shows or hides it. Nothing is injected into the game.' },
      { id: 'guard', size: 'third', img: 'guard', alt: 'Settings watched after a Windows update', h: 'Windows updates stop breaking things', p: 'The app checks that your settings hold. If one is undone, it tells you or puts it back on its own.' },
      { id: 'gpu', size: 'third', img: 'gpu', alt: 'Graphics driver settings', h: 'Your graphics driver, set up for gaming', p: 'NVIDIA or AMD: less delay between your click and the image. Your original settings are kept.' },
      { id: 'pad', size: 'third', img: 'pad', alt: 'Stick and trigger test of a controller', h: 'A controller that answers faster', p: 'Higher USB rate, dead zones, stick and trigger curves, one profile per game.' },
    ],
    toolsH: '28 tools, sorted like in the app',
    tools: [
      ['gauge', 'FPS and latency', [['FPS check-up', 'What costs you frames per second'], ['System latency', 'Drivers making your games stutter?'], ['In-game FPS counter', 'FPS and temperatures on screen'], ['Processor cores', 'Keep some cores for your game'], ['Before / after', 'The real gain, in your game'], ['Processor power', 'What your cores are worth']]],
      ['mouse', 'Devices', [['Sound', 'Hear footsteps better, fix the sound'], ['Mouse and USB latency', 'The best port, never asleep'], ['Sensitivity between games', 'Keep the same aim everywhere'], ['Screen', 'Refresh rate, dead pixels, ghosting'], ['Microphone', 'Can your friends hear you?'], ['Mouse and keyboard', 'Rate, double clicks, keys'], ['Reflexes and aim', 'Your reaction time, your accuracy']]],
      ['wrench', 'Upkeep', [['Open programs', 'What is using your PC right now'], ['Windows startup', 'What starts with your PC'], ['Uninstall', 'Software and what it leaves behind'], ['Cleaning', 'More gigabytes, no risk'], ['Repair Windows', 'Microsoft’s tools, in one click'], ['Graphics card', 'The driver set up for gaming, NVIDIA or AMD'], ['Drivers', 'Up to date, no old versions'], ['Power', 'Your processor ready to go all out'], ['BIOS', 'The settings that matter for gaming']]],
      ['net', 'Internet', [['Connection speed', 'Speed, ping, and how it holds up'], ['Game servers', 'The region closest to you'], ['Ping and path', 'Where time is lost on the way'], ['Game or Download mode', 'The lowest ping, or top speed'], ['DNS', 'The fastest one for you'], ['Open connections', 'Which program talks to whom']]],
    ],

    profH: 'Choose how far you go',
    profLead: 'The further the profile goes, the more settings it changes. You can go back at any time.',
    unit: 'settings',
    profs: [
      ['shield', 'Essential', 'The basics, risk-free.', 7, 'Free'],
      ['leaf', 'Everyday', 'A lighter Windows, for every day.', 60, 'Premium'],
      ['pad', 'Games', 'More power for gaming.', 121, 'Premium'],
      ['bolt', 'Competitive', 'Lowest latency. The PC runs hotter and uses more power.', 222, 'Premium'],
    ],
    profNote: 'Some settings depend on your hardware. The app only shows the ones that exist on your PC.',

    trustH: 'Nothing behind your back',
    trust: [
      ['shield', 'Nothing injected into your games', 'The app sets up Windows, your drivers and the game’s options. It never touches a running game.'],
      ['search', 'Nothing hidden', 'Every setting is listed, with what it does and what it costs.'],
      ['back', 'Nothing permanent', 'One click puts everything back, one by one or all at once.'],
      ['gauge', 'No “+200 FPS” promise', 'The gain depends on your PC. You measure it in your games, and the app tells you when it is too small to matter.'],
    ],

    offerH: 'Free. Premium for €30.',
    free: { name: 'Free', price: '€0', per: 'forever', cta: 'Download for free', list: ['PC score out of 100, and what holds it back', 'Essential profile', 'Live temperatures', 'In-game FPS counter', 'PC cleaning', 'Automatic updates'] },
    prem: { name: 'Premium', price: '€30', per: 'paid once, for life, for 1 PC', cta: 'Buy the license', intro: 'Everything in Free, plus:', list: ['The Everyday, Games and Competitive profiles', 'More than 250 settings, one by one', 'Settings written into your games', 'Game mode, and your FPS before / after', 'Fans, controller and processor cores', 'The watch on your settings', 'Every check-up, upkeep and internet tool', 'Karmaa AI, which answers your questions'] },
    offerNote: 'Card payment, secured by Stripe. Your license arrives by email within minutes.',

    faqH: 'Questions',
    faq: [
      ['Is there a free version?', 'Yes. The app is free to download: PC score, Essential profile, temperatures, in-game FPS counter and cleaning. A Premium license (€30, for life) adds the 3 profiles, the settings in your games, game mode, fans, controller, the other tools and Karmaa AI.'],
      ['I already have version 1.4: do I need to redo anything?', 'No. Version 2.0.0 installs on its own. Your license, your settings and your fan curves are kept.'],
      ['How do I optimize Windows 11 for gaming?', 'Open the app and check your PC’s score: 24 points (Game Mode, power, services, graphics driver, screen…) show what holds it back. Then apply a profile, or the settings one by one, and compare your FPS before and after. Everything undoes in one click.'],
      ['Do my settings stay after a restart?', 'Yes. They are saved in Windows. If an update or other software undoes one, the app sees it at the next startup: it tells you, or puts it back on its own if you chose that.'],
      ['How do I get more FPS on PC?', 'Start with what holds it back the most: power, Game Mode, background programs, an up-to-date graphics driver and the right refresh rate. The app checks these points and fixes them. In 10 games, it also sets the game’s own options.'],
      ['How do I reduce input lag on Windows 11?', 'Turn on NVIDIA Reflex in your games, turn off V-Sync, choose a high-performance power plan and a mouse at 1000 Hz or more. KarmaaOptimizer also measures driver latency, core by core, to find the ones that cause micro-stutters.'],
      ['Which games does the app set up?', 'Call of Duty, Fortnite, VALORANT, Apex Legends, Counter-Strike 2, Rocket League, Marvel Rivals, THE FINALS, Cyberpunk 2077 and Minecraft: you see what changes, then the app writes it into the game and keeps a copy. For GTA V, Overwatch 2, League of Legends and Black Myth: Wukong, it gives you the right settings. Every other game benefits from the Windows settings.'],
      ['Do I need a powerful PC?', 'No. The app works on PCs running Windows 10 and 11. The settings help most when the processor or background programs limit your FPS, which happens on recent PCs too.'],
      ['Will it get me banned by anti-cheat?', 'The app injects nothing into your games and does not read their memory. It changes Windows, driver and game options that you could change yourself.'],
      ['Can I undo the changes?', 'Yes, in one click, one setting at a time or all at once. Nothing is hidden.'],
      ['How much is it?', 'The app is free. Premium costs €30, paid once: a lifetime license for 1 PC.'],
      ['How do I get my license?', 'Buy it on this site, by card, with Stripe. Your license and the download link arrive by email within minutes. If you have a question, we answer on Discord.'],
      ['Everyday, Games or Competitive?', 'Start with Everyday. Games gives more power to demanding games. Competitive goes for the lowest latency, but the PC runs hotter and uses more power.'],
    ],

    endH: 'Check your PC’s score.',
    endP: 'It’s free, and nothing changes until you click.',
    footP: 'The Windows optimizer for gamers.',
    legal: [['Legal notice', 'legal-notice'], ['Terms of sale', 'terms'], ['Privacy policy', 'privacy'], ['Refund policy', 'refund'], ['Contact', 'contact']], legalBase: '/legal/',
    footHelp: 'Help on Discord, 7 days a week', footOther: 'Version française',
    updated: 'Updated December 23, 2026',
    ld: { free: 'KarmaaOptimizer (free version)', prem: 'KarmaaOptimizer Premium (lifetime license, 1 PC)', altName: 'KarmaaOptimizer, gaming PC optimizer for Windows', features: ['PC score out of 100, graded A+ to F, with 24 points checked', '250 reversible Windows settings', '4 profiles: Essential, Everyday, Games, Competitive', 'Optimized settings in 10 games: Call of Duty, Fortnite, VALORANT, Apex Legends, Counter-Strike 2, Rocket League, Marvel Rivals, THE FINALS, Cyberpunk 2077, Minecraft', 'In-game FPS and temperature counter, no injection', 'Processor core test', 'Fan curves', 'Controller settings and USB rate', 'NVIDIA and AMD graphics driver profile', 'FPS comparison before and after', 'Settings checked after a Windows update', '28 check-up, upkeep and network tools', 'BIOS guide', 'Karmaa AI assistant'] },
  },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/* Taille d'un webp (VP8, VP8L ou VP8X), pour que la page ne saute pas au chargement. */
function size(file) {
  const b = fs.readFileSync(path.join(ROOT, file));
  const kind = b.toString('latin1', 12, 16);
  if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  const n = b.readUInt32LE(21);
  return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1];
}

function jsonld(l, t) {
  const url = SITE + t.path;
  const og = `${SITE}/assets/og-${l}.jpg?v=${V.og}`;
  const shot = (n) => ({ '@type': 'ImageObject', url: `${SITE}/assets/img/app/${l}/${n}.webp`, width: 1770, height: 1230 });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'KarmaaOptimizer', url: `${SITE}/`, logo: { '@type': 'ImageObject', url: `${SITE}/assets/logo.png?v=3`, width: 512, height: 512 }, sameAs: [DISCORD] },
    { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'KarmaaOptimizer', inLanguage: ['fr', 'en'], publisher: { '@id': `${SITE}/#org` } },
    { '@type': 'WebPage', '@id': url, url, name: t.title, description: t.desc, inLanguage: l, isPartOf: { '@id': `${SITE}/#site` }, about: { '@id': `${url}#app` }, dateModified: TODAY, primaryImageOfPage: { '@type': 'ImageObject', url: og, width: 1200, height: 630 } },
    { '@type': 'SoftwareApplication', '@id': `${url}#app`, name: 'KarmaaOptimizer', alternateName: t.ld.altName, applicationCategory: 'UtilitiesApplication', applicationSubCategory: 'PC optimization', operatingSystem: 'Windows 10, Windows 11', description: t.desc, image: og, url, inLanguage: l, softwareVersion: VERSION, fileSize: `${SIZE}MB`, downloadUrl: SETUP, isAccessibleForFree: true, publisher: { '@id': `${SITE}/#org` }, featureList: t.ld.features,
      offers: [
        { '@type': 'Offer', name: t.ld.free, price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock', url: SETUP },
        { '@type': 'Offer', name: t.ld.prem, price: '30', priceCurrency: 'EUR', availability: 'https://schema.org/InStock', url: STRIPE, priceValidUntil: '2027-12-31', itemCondition: 'https://schema.org/NewCondition' }],
      screenshot: ['accueil-2', 'profils', 'jeux', 'ventilateurs'].map(shot) },
    { '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: l, mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ] });
}

const pct = (n, of) => `${+((n / of) * 100).toFixed(3)}%`;

function page(l) {
  const t = T[l];
  const u = t.up;
  const url = SITE + t.path;
  const q = `?v=${V.img}`;
  const app = (n, small) => `${u}assets/img/app/${l}/${small ? 'm/' : ''}${n}.webp${q}`;
  const cut = (n, alt) => {
    const file = `assets/img/cut/${l}/${n}.webp`;
    const [w, h] = size(file);
    return `<img src="${u}${file}${q}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
  };
  const buy = `href="${STRIPE}" target="_blank" rel="noopener noreferrer"`;
  const place = (x, y, w, h) => `left:${pct(x, 1180)};top:${pct(y, 820)};width:${pct(w, 1180)};height:${pct(h, 820)}`;
  const first = 'accueil-2';
  const [mw, mh] = size(`assets/img/app/${l}/m/${first}.webp`);
  const og = `${SITE}/assets/og-${l}.jpg?v=${V.og}`;

  return `<!doctype html>
<!-- Page produite par _build/home.js : modifier là-bas, pas ici. -->
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<script>
/* Langue de l'appareil : français → /fr/, sinon anglais. Le choix fait avec le lien EN / FR est retenu.
   Robots et aperçus de liens (Google, Discord…) : jamais redirigés, chaque page reste indexée. */
(function(){try{var here='${l}';
var bot=/bot|crawl|spider|slurp|preview|facebookexternalhit|discord|twitter|whatsapp|telegram|slack|lighthouse/i.test(navigator.userAgent);
var pick=null;try{pick=localStorage.getItem('ko-lang')}catch(_){}
var dev=String((navigator.languages&&navigator.languages[0])||navigator.language||'en').toLowerCase().indexOf('fr')===0?'fr':'en';
var want=pick==='fr'||pick==='en'?pick:dev;
if(!bot&&want!==here)location.replace((want==='fr'?'/fr/':'/')+location.search+location.hash);
}catch(_){}})();
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[hreflang]');if(a)try{localStorage.setItem('ko-lang',a.getAttribute('hreflang'))}catch(_){}});
</script>
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta name="theme-color" content="#0b122a">
<meta name="color-scheme" content="dark">
<meta name="author" content="KarmaaOptimizer">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="fr" href="${SITE}/fr/">
<link rel="alternate" hreflang="en" href="${SITE}/">
<link rel="alternate" hreflang="x-default" href="${SITE}/">
<meta property="og:type" content="website"><meta property="og:site_name" content="KarmaaOptimizer">
<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${esc(t.ogAlt)}">
<meta property="og:locale" content="${t.locale}"><meta property="og:locale:alternate" content="${t.altLocale}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.desc)}"><meta name="twitter:image" content="${og}"><meta name="twitter:image:alt" content="${esc(t.ogAlt)}">
<link rel="apple-touch-icon" href="${u}assets/logo.png?v=3">
<link rel="icon" href="${u}assets/logo.png?v=3">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${u}styles.css?v=${V.css}">
<script type="application/ld+json">${jsonld(l, t)}</script>
</head>
<body class="home">
<a class="skip" href="#main">${t.skip}</a>
<header class="top">
  <a href="#hero" class="logo" aria-label="KarmaaOptimizer"><img src="${u}assets/logo.png?v=3" alt="" width="30" height="30">KarmaaOptimizer</a>
  <nav aria-label="${t.mainNav}">${t.nav.map(([n, h]) => `<a href="${h}">${n}</a>`).join('')}</nav>
  <a class="lang" href="${u || 'fr/'}" hreflang="${t.otherLang}" lang="${t.otherLang}" title="${t.langTitle}">${t.langShort}</a>
  <a class="btn" href="${SETUP}"><span class="hide-sm">${t.get}</span><span class="only-sm">${t.getShort}</span></a>
</header>

<main id="main">
<section id="hero">
  <div class="hero-head">
    <h1>${t.h1}</h1>
    <div class="hero-side">
      <p class="sub">${t.sub}</p>
      <div class="cta"><a class="btn big-btn" href="${SETUP}">${t.get}</a><a class="btn big-btn ghost" href="#offre">${t.prices}</a></div>
      <p class="dl-meta">${t.meta}</p>
    </div>
  </div>
  <div class="demo" id="demo" role="group" aria-label="${t.demoTitle}" data-app="${u}assets/img/app/${l}/" data-v="${q}" data-parent="${esc(JSON.stringify(PARENT))}" data-names="${esc(JSON.stringify(Object.fromEntries(Object.entries(t.pages).map(([k, n]) => [k, t.alt(n)]))))}">
    <p class="demo-hint" hidden><span class="hide-sm">${t.demoHint}</span><span class="only-sm">${t.demoHintSmall}</span></p>
    <div class="demo-tabs" hidden>${MENU.map(([id]) => `<button type="button" data-go="${id}" aria-pressed="${id === first}">${t.pages[id]}</button>`).join('')}</div>
    <div class="win">
      <div class="win-bar" aria-hidden="true"><img src="${u}assets/logo.png?v=3" alt="" width="16" height="16"><span>KarmaaOptimizer</span><i><svg viewBox="0 0 12 12"><path d="M1 6h10"/></svg></i><i><svg viewBox="0 0 12 12"><path d="M1.5 1.5h9v9h-9Z"/></svg></i><i><svg viewBox="0 0 12 12"><path d="m1 1 10 10M11 1 1 11"/></svg></i></div>
      <div class="win-page">
        <picture><source media="(max-width:760px)" srcset="${app(first, true)}" width="${mw}" height="${mh}"><img class="shot" src="${app(first)}" width="1770" height="1230" alt="${esc(t.alt(t.pages[first]))}" fetchpriority="high" decoding="async"></picture>
        <div class="win-hot" hidden>
          ${MENU.map(([id, y]) => `<button type="button" data-go="${id}" aria-pressed="${id === first}" aria-label="${esc(t.pages[id])}" style="${place(24, y, 190, 36)}"></button>`).join('')}
          ${ZONES.map(([on, x, y, w, h, to, name]) => `<button type="button" class="zone" data-on="${on}" data-go="${to}" aria-label="${esc(t.zones[name])}" style="${place(x, y, w, h)}"${on.split(' ').includes(first) ? '' : ' hidden'}></button>`).join('')}
        </div>
      </div>
    </div>
    <p class="demo-note" id="demo-note">${t.demoNote}</p>
  </div>
</section>

<section id="comment" aria-labelledby="h-how">
  <h2 id="h-how">${t.howH}</h2>
  <ol class="steps">${t.how.map(([h, p, img, alt], i) => `<li><div class="peek">${cut(`pas-${img}`, alt)}</div><span class="n" aria-hidden="true">${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
</section>

<section id="features" aria-labelledby="h-feat">
  <h2 id="h-feat">${t.featH}</h2>
  <div class="bento">
    ${t.feats.map((f) => `<article class="glass f-${f.size}"><div class="f-text"><h3>${f.h}${f.tag ? ` <span class="tag">${f.tag}</span>` : ''}</h3><p>${f.p}</p></div><div class="peek">${cut(`f-${f.img}`, f.alt)}</div></article>`).join('\n    ')}
  </div>
  <h3 class="sub-h" id="outils">${t.toolsH}</h3>
  <div class="tools">
    ${t.tools.map(([ic, name, list]) => `<div><h4>${icon(ic)}${name}</h4><ul>${list.map(([n, a]) => `<li><b>${n}</b><span>${a}</span></li>`).join('')}</ul></div>`).join('\n    ')}
  </div>
</section>

<section id="profils" aria-labelledby="h-prof">
  <div class="split"><h2 id="h-prof">${t.profH}</h2><p class="lead">${t.profLead}</p></div>
  <ul class="glass rows profs">${t.profs.map(([ic, n, d, c, tag]) => `<li><span class="bubble">${icon(ic)}</span><div><h3>${n} <span class="tag">${tag}</span></h3><p>${d}</p></div><div class="count"><b>${c}</b> ${t.unit}<i aria-hidden="true"><s style="width:${pct(c, 252)}"></s></i></div></li>`).join('')}</ul>
  <p class="small">${t.profNote}</p>
</section>

<section id="confiance" aria-labelledby="h-trust">
  <h2 id="h-trust">${t.trustH}</h2>
  <ul class="trust">${t.trust.map(([ic, h, p]) => `<li><span class="bubble">${icon(ic)}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ul>
</section>

<section id="offre" aria-labelledby="h-offer">
  <h2 id="h-offer">${t.offerH}</h2>
  <div class="plans">
    <div class="glass plan"><h3>${t.free.name}</h3><p class="amt"><b>${t.free.price}</b> ${t.free.per}</p><a class="btn big-btn ghost" href="${SETUP}">${t.free.cta}</a><ul>${t.free.list.map((x) => `<li>${icon('check')}${x}</li>`).join('')}</ul></div>
    <div class="glass plan prem"><h3>${t.prem.name}</h3><p class="amt"><b>${t.prem.price}</b> ${t.prem.per}</p><a class="btn big-btn" ${buy}>${t.prem.cta}</a><p class="plus">${t.prem.intro}</p><ul>${t.prem.list.map((x) => `<li>${icon('check')}${x}</li>`).join('')}</ul></div>
  </div>
  <p class="small">${t.offerNote}</p>
</section>

<section id="faq" aria-labelledby="h-faq">
  <h2 id="h-faq">${t.faqH}</h2>
  <div class="glass faqlist">${t.faq.map(([a, b]) => `<details><summary><h3>${esc(a)}</h3></summary><p>${esc(b)}</p></details>`).join('')}</div>
</section>

<section id="fin" aria-labelledby="h-end">
  <div>
    <h2 id="h-end">${t.endH}</h2>
    <p class="lead">${t.endP}</p>
    <a class="btn big-btn" href="${SETUP}">${t.get}</a>
    <p class="dl-meta">${t.meta}</p>
  </div>
</section>
</main>

<footer id="footer">
  <div class="foot-grid">
    <div class="foot-brand">
      <a href="#hero" class="logo"><img src="${u}assets/logo.png?v=3" alt="" width="30" height="30" loading="lazy">KarmaaOptimizer</a>
      <p>${t.footP}</p>
    </div>
    <nav class="foot-nav" aria-label="${t.footNav}">${t.nav.map(([n, h]) => `<a href="${h}">${n}</a>`).join('')}</nav>
    <nav class="foot-nav" aria-label="${t.legalNav}">${t.legal.map(([n, s]) => `<a href="${t.legalBase}${s}/">${n}</a>`).join('')}</nav>
    <div class="foot-side">
      <a href="${DISCORD}" target="_blank" rel="noopener noreferrer">Discord</a>
      <span>${t.footHelp}</span>
      <a href="${u || 'fr/'}" hreflang="${t.otherLang}" lang="${t.otherLang}">${t.footOther}</a>
    </div>
  </div>
  <div class="foot"><span>© 2026 KarmaaOptimizer</span><span><time datetime="${TODAY}">${t.updated}</time></span></div>
</footer>

<script defer src="${u}js/demo.js?v=${V.demo}"></script>
<script defer src="${u}js/checkout.js?v=${V.checkout}"></script>
<script defer src="${u}js/extras.js?v=${V.extras}"></script>
</body>
</html>
`;
}

for (const [l, file] of [['en', 'index.html'], ['fr', 'fr/index.html']]) {
  const html = page(l);
  fs.writeFileSync(path.join(ROOT, file), html);
  const d = T[l].desc.length;
  console.log(`${file} : ${(html.length / 1024).toFixed(0)} Ko, titre ${T[l].title.length}, description ${d}${d > 165 ? ' (trop longue)' : ''}`);
}
