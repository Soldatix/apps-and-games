/* =====================================================
   APPS & GAMES
===================================================== */

const translations = window.APP_I18N || {};
const cardTranslations = window.APP_CARD_I18N || {};
const mobileCoverageCardTranslations = {
    "en": [
        "Explore interactive 4G/5G mobile network coverage and real-world speed maps for nine countries, powered by nPerf.",
        [
            "4G / 5G",
            "Coverage",
            "nPerf"
        ]
    ],
    "hr": [
        "Istraži pokrivenost 4G/5G mrežama i stvarne brzine mobilnog interneta na interaktivnim nPerf kartama za devet država.",
        [
            "4G / 5G",
            "Pokrivenost",
            "nPerf"
        ]
    ],
    "de": [
        "Entdecke 4G/5G-Mobilfunkabdeckung und gemessene mobile Internetgeschwindigkeiten auf interaktiven nPerf-Karten für neun Länder.",
        [
            "4G / 5G",
            "Netzabdeckung",
            "nPerf"
        ]
    ],
    "it": [
        "Esplora la copertura mobile 4G/5G e le velocità misurate su mappe interattive nPerf per nove paesi.",
        [
            "4G / 5G",
            "Copertura",
            "nPerf"
        ]
    ],
    "es": [
        "Explora la cobertura móvil 4G/5G y las velocidades medidas en mapas interactivos de nPerf para nueve países.",
        [
            "4G / 5G",
            "Cobertura",
            "nPerf"
        ]
    ],
    fr: [
      "Explorez les cartes interactives de couverture mobile 4G/5G et de débits réels dans neuf pays, propulsées par nPerf.",
      [
        "4G / 5G",
        "Couverture",
        "nPerf"
      ]
    ]
};

const supportedLanguages = ["en", "hr", "de", "it", "es", "fr"];
const languageSelect = document.getElementById("languageSelect");

// Language and theme are optional preferences, not consent storage.
function readPortalPreference(key) { try { return localStorage.getItem(key); } catch { return null; } }
function writePortalPreference(key, value) { try { localStorage.setItem(key, value); } catch {} }

function getInitialLanguage() {
    const requestedLanguage = new URLSearchParams(location.search).get("lang");
    if (supportedLanguages.includes(requestedLanguage)) return requestedLanguage;
    const savedLanguage = readPortalPreference("appsGamesLanguage");
    if (supportedLanguages.includes(savedLanguage)) return savedLanguage;

    const browserLanguage = (navigator.language || "en").slice(0, 2).toLowerCase();
    return supportedLanguages.includes(browserLanguage) ? browserLanguage : "en";
}

let currentLanguage = getInitialLanguage();

const modernSnakeI18n = {
    en: {
        pageDescription: "Discover free apps and browser games including Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man and Modern Snake.",
        gamesText: "Choose from puzzle and arcade-style games and start playing directly in your browser. The current collection includes Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man and Modern Snake.",
        aboutText2: "Many projects run directly in a web browser, while selected apps are also available as downloadable Windows and Android versions. The collection combines practical apps such as Digital Clock, Date Lotto Generator, Emoji Copy & Paste and Unit Converter with browser games such as Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man and Modern Snake.",
        card: ["Play a modern Snake game with three lives, timed bonus food, keyboard and mouse controls, saved progress and a local leaderboard.", ["Arcade", "Snake", "Bonuses"]]
    },
    hr: {
        pageDescription: "Otkrijte besplatne aplikacije i igre za preglednik, uključujući Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man i Modern Snake.",
        gamesText: "Odaberite slagalice ili arkadne igre i odmah ih pokrenite u pregledniku. Trenutačna kolekcija uključuje Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man i Modern Snake.",
        aboutText2: "Mnogi projekti rade izravno u web-pregledniku, dok su odabrane aplikacije dostupne i kao Windows i Android verzije za preuzimanje. Kolekcija spaja praktične aplikacije kao što su Digital Clock, Date Lotto Generator, Emoji Copy & Paste i Unit Converter s igrama Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man i Modern Snake.",
        card: ["Igrajte moderni Snake s tri života, vremenski ograničenom bonus hranom, upravljanjem tipkovnicom i mišem, spremanjem i lokalnom rang-listom.", ["Arkadna", "Snake", "Bonusi"]]
    },
    de: {
        pageDescription: "Entdecke kostenlose Apps und Browserspiele wie Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man und Modern Snake.",
        gamesText: "Wähle Puzzle- oder Arcade-Spiele und spiele direkt im Browser. Die aktuelle Sammlung umfasst Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man und Modern Snake.",
        aboutText2: "Viele Projekte laufen direkt im Webbrowser, während ausgewählte Apps zusätzlich als Windows- und Android-Versionen zum Download verfügbar sind. Die Sammlung verbindet praktische Apps wie Digital Clock, Date Lotto Generator, Emoji Copy & Paste und Unit Converter mit Spielen wie Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man und Modern Snake.",
        card: ["Spiele Modern Snake mit drei Leben, zeitlich begrenztem Bonusfutter, Tastatur- und Maussteuerung, Speicherfunktion und lokaler Bestenliste.", ["Arcade", "Snake", "Bonusse"]]
    },
    it: {
        pageDescription: "Scopri app gratuite e giochi per browser come Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man e Modern Snake.",
        gamesText: "Scegli tra rompicapi e giochi arcade e gioca direttamente nel browser. La raccolta attuale include Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man e Modern Snake.",
        aboutText2: "Molti progetti funzionano direttamente nel browser, mentre alcune app sono disponibili anche come versioni Windows e Android da scaricare. La raccolta unisce app pratiche come Digital Clock, Date Lotto Generator, Emoji Copy & Paste e Unit Converter a giochi come Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man e Modern Snake.",
        card: ["Gioca a Modern Snake con tre vite, cibo bonus a tempo, comandi da tastiera e mouse, salvataggio e classifica locale.", ["Arcade", "Snake", "Bonus"]]
    },
    es: {
        pageDescription: "Descubre aplicaciones gratuitas y juegos de navegador como Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man y Modern Snake.",
        gamesText: "Elige entre puzles y juegos arcade y empieza a jugar directamente en el navegador. La colección actual incluye Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man y Modern Snake.",
        aboutText2: "Muchos proyectos funcionan directamente en el navegador, mientras que algunas apps también están disponibles como versiones descargables para Windows y Android. La colección combina apps prácticas como Digital Clock, Date Lotto Generator, Emoji Copy & Paste y Unit Converter con juegos como Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man y Modern Snake.",
        card: ["Juega a Modern Snake con tres vidas, comida bonus temporal, controles de teclado y ratón, guardado y clasificación local.", ["Arcade", "Snake", "Bonus"]]
    },
    fr: {
      "pageDescription": "Découvrez des applications et jeux de navigateur gratuits, notamment Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man et Modern Snake.",
      "gamesText": "Choisissez des jeux de réflexion ou d’arcade et jouez directement dans votre navigateur. La collection actuelle comprend Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man et Modern Snake.",
      "aboutText2": "De nombreux projets fonctionnent directement dans un navigateur Web. Certains proposent également des versions Windows et Android à télécharger. La collection associe des applications pratiques comme Digital Clock, Date Lotto Generator, Emoji Copy & Paste et Unit Converter à des jeux de navigateur comme Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man et Modern Snake.",
      "card": [
        "Jouez à un Snake moderne avec trois vies, des aliments bonus à durée limitée, des commandes au clavier et à la souris, une sauvegarde et un classement local.",
        [
          "Arcade",
          "Snake",
          "Bonus"
        ]
      ]
    }
};

supportedLanguages.forEach(language => {
    const snakeText = modernSnakeI18n[language];
    if (!snakeText) return;

    if (translations[language]) {
        Object.assign(translations[language], {
            pageDescription: snakeText.pageDescription,
            gamesText: snakeText.gamesText,
            aboutText2: snakeText.aboutText2
        });
    }

    if (!Array.isArray(cardTranslations[language])) cardTranslations[language] = [];
    cardTranslations[language][8] = snakeText.card;
});

const crosswordPortalI18n = {
    en: {
        pageDescription: "Discover free apps and browser games including Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man and Modern Snake.",
        appsText: "Explore practical apps for everyday use. Current projects include Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter and Crossword, with more apps planned as the collection grows.",
        aboutText2: "Many projects run directly in a web browser, while selected apps are also available as downloadable Windows and Android versions. The collection combines practical apps such as Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter and Crossword with browser games such as Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man and Modern Snake.",
        card: ["Create your own crosswords or solve 500 ready-made puzzles across five languages and ten categories, then print or share them online.", ["Crossword", "Puzzle", "Creator"]]
    },
    hr: {
        pageDescription: "Otkrijte besplatne aplikacije i igre za preglednik, uključujući Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man i Modern Snake.",
        appsText: "Otvorite praktične aplikacije za svakodnevnu upotrebu. Trenutačna kolekcija uključuje Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter i Crossword, a nove aplikacije dodavat ćemo i dalje.",
        aboutText2: "Mnogi projekti rade izravno u web-pregledniku, dok su odabrane aplikacije dostupne i kao Windows i Android verzije za preuzimanje. Kolekcija spaja praktične aplikacije kao što su Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter i Crossword s igrama Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man i Modern Snake.",
        card: ["Izradite vlastite križaljke ili rješavajte 500 gotovih križaljki na pet jezika i u deset kategorija, zatim ih ispišite ili podijelite online.", ["Križaljke", "Slagalica", "Kreator"]]
    },
    de: {
        pageDescription: "Entdecke kostenlose Apps und Browserspiele wie Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man und Modern Snake.",
        appsText: "Entdecke praktische Apps für den Alltag. Zur aktuellen Sammlung gehören Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter und Crossword; weitere Apps sind geplant.",
        aboutText2: "Viele Projekte laufen direkt im Webbrowser, während ausgewählte Apps zusätzlich als Windows- und Android-Versionen zum Download verfügbar sind. Die Sammlung verbindet praktische Apps wie Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter und Crossword mit Spielen wie Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man und Modern Snake.",
        card: ["Erstelle eigene Kreuzworträtsel oder löse 500 fertige Rätsel in fünf Sprachen und zehn Kategorien und drucke oder teile sie online.", ["Kreuzworträtsel", "Puzzle", "Editor"]]
    },
    it: {
        pageDescription: "Scopri app gratuite e giochi per browser come Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man e Modern Snake.",
        appsText: "Scopri app pratiche per l'uso quotidiano. La raccolta attuale include Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter e Crossword, con altre app in arrivo.",
        aboutText2: "Molti progetti funzionano direttamente nel browser, mentre alcune app sono disponibili anche come versioni Windows e Android da scaricare. La raccolta unisce app pratiche come Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter e Crossword a giochi come Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man e Modern Snake.",
        card: ["Crea i tuoi cruciverba o risolvi 500 puzzle pronti in cinque lingue e dieci categorie, poi stampali o condividili online.", ["Cruciverba", "Puzzle", "Creatore"]]
    },
    es: {
        pageDescription: "Descubre aplicaciones gratuitas y juegos de navegador como Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man y Modern Snake.",
        appsText: "Explora aplicaciones prácticas para el uso diario. La colección actual incluye Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter y Crossword, y seguirá creciendo.",
        aboutText2: "Muchos proyectos funcionan directamente en el navegador, mientras que algunas apps también están disponibles como versiones descargables para Windows y Android. La colección combina apps prácticas como Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter y Crossword con juegos como Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man y Modern Snake.",
        card: ["Crea tus propios crucigramas o resuelve 500 crucigramas preparados en cinco idiomas y diez categorías, y después imprímelos o compártelos online.", ["Crucigrama", "Puzzle", "Creador"]]
    },
    fr: {
      "pageDescription": "Découvrez des applications et jeux de navigateur gratuits, notamment Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man et Modern Snake.",
      "appsText": "Découvrez des applications pratiques pour le quotidien. Les projets actuels comprennent Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter et Crossword. D’autres applications sont prévues au fil du développement de la collection.",
      "aboutText2": "De nombreux projets fonctionnent directement dans un navigateur Web. Certains proposent également des versions Windows et Android à télécharger. La collection associe des applications pratiques comme Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter et Crossword à des jeux de navigateur comme Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man et Modern Snake.",
      "card": [
        "Créez vos mots croisés ou résolvez 500 grilles prêtes à l’emploi dans cinq langues et dix catégories, puis imprimez-les ou partagez-les en ligne.",
        [
          "Mots croisés",
          "Réflexion",
          "Création"
        ]
      ]
    }
};

supportedLanguages.forEach(language => {
    const crosswordText = crosswordPortalI18n[language];
    if (!crosswordText) return;

    if (translations[language]) {
        Object.assign(translations[language], {
            pageDescription: crosswordText.pageDescription,
            appsText: crosswordText.appsText,
            aboutText2: crosswordText.aboutText2
        });
    }

    if (!Array.isArray(cardTranslations[language])) cardTranslations[language] = [];
    cardTranslations[language][10] = crosswordText.card;
});

const memoryGamePortalI18n = {
    en: {
        pageDescription: "Discover free apps and browser games including Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man, Modern Snake and Memory Game.",
        gamesText: "Choose from puzzle and arcade-style games and start playing directly in your browser. The current collection includes Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake and Memory Game.",
        aboutText2: "Many projects run directly in a web browser, while selected apps are also available as downloadable Windows and Android versions. The collection combines practical apps such as Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter and Crossword with browser games such as Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake and Memory Game.",
        card: ["Train your memory with themed matching pairs across Brain, Daily, Kids, Animals, Food and Travel, with four difficulty levels and saved progress.", ["Memory", "Puzzle", "Brain"]]
    },
    hr: {
        pageDescription: "Otkrijte besplatne aplikacije i igre za preglednik, uključujući Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man, Modern Snake i Memory Game.",
        gamesText: "Odaberite slagalice ili arkadne igre i odmah ih pokrenite u pregledniku. Trenutačna kolekcija uključuje Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake i Memory Game.",
        aboutText2: "Mnogi projekti rade izravno u web-pregledniku, dok su odabrane aplikacije dostupne i kao Windows i Android verzije za preuzimanje. Kolekcija spaja praktične aplikacije kao što su Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter i Crossword s igrama Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake i Memory Game.",
        card: ["Vježbajte pamćenje spajanjem tematskih parova u sekcijama Mozak, Svakodnevno, Djeca, Životinje, Hrana i Putovanja, uz četiri razine težine i spremanje napretka.", ["Memorija", "Slagalica", "Mozak"]]
    },
    de: {
        pageDescription: "Entdecke kostenlose Apps und Browserspiele wie Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man, Modern Snake und Memory Game.",
        gamesText: "Wähle Puzzle- oder Arcade-Spiele und spiele direkt im Browser. Die aktuelle Sammlung umfasst Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake und Memory Game.",
        aboutText2: "Viele Projekte laufen direkt im Webbrowser, während ausgewählte Apps zusätzlich als Windows- und Android-Versionen zum Download verfügbar sind. Die Sammlung verbindet praktische Apps wie Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter und Crossword mit Spielen wie Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake und Memory Game.",
        card: ["Trainiere dein Gedächtnis mit thematischen Kartenpaaren aus Gehirn, Alltag, Kinder, Tiere, Essen und Reisen, vier Schwierigkeitsstufen und gespeichertem Fortschritt.", ["Gedächtnis", "Puzzle", "Gehirn"]]
    },
    it: {
        pageDescription: "Scopri app gratuite e giochi per browser come Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man, Modern Snake e Memory Game.",
        gamesText: "Scegli tra rompicapi e giochi arcade e gioca direttamente nel browser. La raccolta attuale include Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake e Memory Game.",
        aboutText2: "Molti progetti funzionano direttamente nel browser, mentre alcune app sono disponibili anche come versioni Windows e Android da scaricare. La raccolta unisce app pratiche come Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter e Crossword a giochi come Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake e Memory Game.",
        card: ["Allena la memoria abbinando coppie a tema nelle sezioni Cervello, Quotidiano, Bambini, Animali, Cibo e Viaggi, con quattro livelli di difficoltà e salvataggio dei progressi.", ["Memoria", "Puzzle", "Cervello"]]
    },
    es: {
        pageDescription: "Descubre aplicaciones gratuitas y juegos de navegador como Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man, Modern Snake y Memory Game.",
        gamesText: "Elige entre puzles y juegos arcade y empieza a jugar directamente en el navegador. La colección actual incluye Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake y Memory Game.",
        aboutText2: "Muchos proyectos funcionan directamente en el navegador, mientras que algunas apps también están disponibles como versiones descargables para Windows y Android. La colección combina apps prácticas como Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter y Crossword con juegos como Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake y Memory Game.",
        card: ["Entrena la memoria emparejando cartas temáticas de Cerebro, Diario, Niños, Animales, Comida y Viajes, con cuatro niveles de dificultad y progreso guardado.", ["Memoria", "Puzle", "Cerebro"]]
    },
    fr: {
      "pageDescription": "Découvrez des applications et jeux de navigateur gratuits, notamment Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake et Memory Game.",
      "gamesText": "Choisissez des jeux de réflexion ou d’arcade et jouez directement dans votre navigateur. La collection actuelle comprend Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake et Memory Game.",
      "aboutText2": "De nombreux projets fonctionnent directement dans un navigateur Web. Certains proposent également des versions Windows et Android à télécharger. La collection associe des applications pratiques comme Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter et Crossword à des jeux de navigateur comme Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake et Memory Game.",
      "card": [
        "Entraînez votre mémoire avec des paires thématiques dans les catégories Cerveau, Quotidien, Enfants, Animaux, Alimentation et Voyages, avec quatre niveaux de difficulté et une progression sauvegardée.",
        [
          "Mémoire",
          "Réflexion",
          "Cerveau"
        ]
      ]
    }
};

supportedLanguages.forEach(language => {
    const memoryText = memoryGamePortalI18n[language];
    if (!memoryText) return;

    if (translations[language]) {
        Object.assign(translations[language], {
            pageDescription: memoryText.pageDescription,
            gamesText: memoryText.gamesText,
            aboutText2: memoryText.aboutText2
        });
    }

    if (!Array.isArray(cardTranslations[language])) cardTranslations[language] = [];
    cardTranslations[language][9] = memoryText.card;
});

const habitTrackerPortalI18n = {
    en: {
        pageDescription: "Discover free apps and browser games including Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Habit Tracker / Daily Planner, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man, Modern Snake and Memory Game.",
        appsText: "Explore practical apps for everyday use. Current projects include Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword and Habit Tracker / Daily Planner, with more apps planned as the collection grows.",
        aboutText2: "Many projects run directly in a web browser, while selected apps are also available as downloadable Windows and Android versions. The collection combines practical apps such as Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword and Habit Tracker / Daily Planner with browser games such as Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake and Memory Game.",
        card: ["Build recurring habits, plan daily tasks, track streaks and seven-day progress, and keep your data locally in the browser.", ["Habits", "Planner", "Productivity"]]
    },
    hr: {
        pageDescription: "Otkrijte besplatne aplikacije i igre za preglednik, uključujući Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Habit Tracker / Daily Planner, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man, Modern Snake i Memory Game.",
        appsText: "Otvorite praktične aplikacije za svakodnevnu upotrebu. Trenutačna kolekcija uključuje Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword i Habit Tracker / Daily Planner, a nove aplikacije dodavat ćemo i dalje.",
        aboutText2: "Mnogi projekti rade izravno u web-pregledniku, dok su odabrane aplikacije dostupne i kao Windows i Android verzije za preuzimanje. Kolekcija spaja praktične aplikacije kao što su Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword i Habit Tracker / Daily Planner s igrama Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake i Memory Game.",
        card: ["Gradite ponavljajuće navike, planirajte dnevne zadatke, pratite nizove i napredak zadnjih sedam dana te podatke čuvajte lokalno u pregledniku.", ["Navike", "Planer", "Produktivnost"]]
    },
    de: {
        pageDescription: "Entdecke kostenlose Apps und Browserspiele wie Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Habit Tracker / Daily Planner, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man, Modern Snake und Memory Game.",
        appsText: "Entdecke praktische Apps für den Alltag. Zur aktuellen Sammlung gehören Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword und Habit Tracker / Daily Planner; weitere Apps sind geplant.",
        aboutText2: "Viele Projekte laufen direkt im Webbrowser, während ausgewählte Apps zusätzlich als Windows- und Android-Versionen zum Download verfügbar sind. Die Sammlung verbindet praktische Apps wie Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword und Habit Tracker / Daily Planner mit Spielen wie Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake und Memory Game.",
        card: ["Baue wiederkehrende Gewohnheiten auf, plane tägliche Aufgaben, verfolge Serien und den Sieben-Tage-Fortschritt und speichere Daten lokal im Browser.", ["Gewohnheiten", "Planer", "Produktivität"]]
    },
    it: {
        pageDescription: "Scopri app gratuite e giochi per browser come Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Habit Tracker / Daily Planner, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man, Modern Snake e Memory Game.",
        appsText: "Scopri app pratiche per l'uso quotidiano. La raccolta attuale include Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword e Habit Tracker / Daily Planner, con altre app in arrivo.",
        aboutText2: "Molti progetti funzionano direttamente nel browser, mentre alcune app sono disponibili anche come versioni Windows e Android da scaricare. La raccolta unisce app pratiche come Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword e Habit Tracker / Daily Planner a giochi come Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake e Memory Game.",
        card: ["Crea abitudini ricorrenti, pianifica attività quotidiane, segui serie e progressi di sette giorni e conserva i dati localmente nel browser.", ["Abitudini", "Planner", "Produttività"]]
    },
    es: {
        pageDescription: "Descubre aplicaciones gratuitas y juegos de navegador como Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Habit Tracker / Daily Planner, Tetris, UFO Invaders, Phoenix Arcade, Neon Pac-Man, Modern Snake y Memory Game.",
        appsText: "Explora aplicaciones prácticas para el uso diario. La colección actual incluye Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword y Habit Tracker / Daily Planner, y seguirá creciendo.",
        aboutText2: "Muchos proyectos funcionan directamente en el navegador, mientras que algunas apps también están disponibles como versiones descargables para Windows y Android. La colección combina apps prácticas como Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword y Habit Tracker / Daily Planner con juegos como Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake y Memory Game.",
        card: ["Crea hábitos recurrentes, planifica tareas diarias, sigue rachas y progreso de siete días y conserva los datos localmente en el navegador.", ["Hábitos", "Planificador", "Productividad"]]
    },
    fr: {
      "pageDescription": "Découvrez des applications et jeux de navigateur gratuits, notamment Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword, Habit Tracker / Daily Planner, Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake et Memory Game.",
      "appsText": "Découvrez des applications pratiques pour le quotidien. Les projets actuels comprennent Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword et Habit Tracker / Daily Planner. D’autres applications sont prévues au fil du développement de la collection.",
      "aboutText2": "De nombreux projets fonctionnent directement dans un navigateur Web. Certains proposent également des versions Windows et Android à télécharger. La collection associe des applications pratiques comme Digital Clock, Date Lotto Generator, Emoji Copy & Paste, Unit Converter, Crossword et Habit Tracker / Daily Planner à des jeux de navigateur comme Tetris, UFO Invaders: Neon Defense, Phoenix Arcade, Neon Pac-Man, Modern Snake et Memory Game.",
      "card": [
        "Adoptez des habitudes récurrentes, planifiez vos tâches quotidiennes, suivez vos séries et vos progrès sur sept jours et conservez vos données localement dans le navigateur.",
        [
          "Habitudes",
          "Planificateur",
          "Productivité"
        ]
      ]
    }
};

supportedLanguages.forEach(language => {
    const habitText = habitTrackerPortalI18n[language];
    if (!habitText) return;

    if (translations[language]) {
        Object.assign(translations[language], {
            pageDescription: habitText.pageDescription,
            appsText: habitText.appsText,
            aboutText2: habitText.aboutText2
        });
    }

    if (!Array.isArray(cardTranslations[language])) cardTranslations[language] = [];
    cardTranslations[language][11] = habitText.card;
});

const wizardChessPortalI18n = {
  "en": {
    "card": [
      "Animated 3D chess: six AI levels, offline play, private online multiplayer and rematches with automatic color swaps on Web/PWA and Windows V1.2.0.",
      [
        "Chess",
        "3D",
        "Strategy"
      ]
    ],
    "extra": "Discover Animated 3D Chess."
  },
  "hr": {
    "card": [
      "3D šah sa šest AI razina, offline igranjem, privatnim online partijama i revanšem uz automatsku zamjenu boja na Web/PWA i Windows V1.2.0.",
      [
        "Šah",
        "3D",
        "Strategija"
      ]
    ],
    "extra": "Otkrijte Animated 3D Chess."
  },
  "de": {
    "card": [
      "3D-Schach mit sechs KI-Stufen, Offline-Spiel, privaten Online-Partien und Revanchen mit automatischem Farbwechsel auf Web/PWA und Windows V1.2.0.",
      [
        "Schach",
        "3D",
        "Strategie"
      ]
    ],
    "extra": "Entdecke Animated 3D Chess."
  },
  "it": {
    "card": [
      "Scacchi 3D con sei livelli IA, gioco offline, partite online private e rivincite con cambio automatico dei colori su Web/PWA e Windows V1.2.0.",
      [
        "Scacchi",
        "3D",
        "Strategia"
      ]
    ],
    "extra": "Scopri Animated 3D Chess."
  },
  "es": {
    "card": [
      "Ajedrez 3D con seis niveles de IA, juego sin conexión, partidas online privadas y revanchas con cambio automático de colores en Web/PWA y Windows V1.2.0.",
      [
        "Ajedrez",
        "3D",
        "Estrategia"
      ]
    ],
    "extra": "Descubre Animated 3D Chess."
  },
    fr: {
      "card": [
        "Échecs 3D animés : six niveaux d’IA, jeu hors ligne, parties multijoueurs privées en ligne et revanches avec inversion automatique des couleurs sur Web/PWA et Windows V1.2.0.",
        [
          "Échecs",
          "3D",
          "Stratégie"
        ]
      ],
      "extra": "Découvrez Animated 3D Chess."
    }
};
supportedLanguages.forEach(language => {
    const entry = wizardChessPortalI18n[language];
    if (!entry) return;
    if (translations[language]) translations[language].gamesText = (translations[language].gamesText || "") + " " + entry.extra;
    if (!Array.isArray(cardTranslations[language])) cardTranslations[language] = [];
    cardTranslations[language][12] = entry.card;
});

const speedTestCardI18n = {
  en: ["Check your internet download speed, upload speed and latency in your browser using the official nPerf test.", ["Speed", "Internet", "nPerf"]],
  hr: ["Provjerite brzinu preuzimanja, slanja i latenciju interneta u pregledniku uz službeni nPerf test.", ["Brzina", "Internet", "nPerf"]],
  de: ["Prüfe Download, Upload und Latenz deiner Internetverbindung direkt im Browser mit nPerf.", ["Speedtest", "Internet", "nPerf"]],
  it: ["Controlla velocità di download, upload e latenza nel browser con il test nPerf ufficiale.", ["Velocità", "Internet", "nPerf"]],
  es: ["Comprueba velocidad de descarga, subida y latencia directamente en el navegador con nPerf.", ["Velocidad", "Internet", "nPerf"]],
    fr: [
      "Vérifiez le débit descendant, le débit montant et la latence de votre connexion dans votre navigateur avec le test officiel nPerf.",
      [
        "Débit",
        "Internet",
        "nPerf"
      ]
    ]
};
supportedLanguages.forEach(lang => {
  if (!Array.isArray(cardTranslations[lang])) cardTranslations[lang] = [];
  cardTranslations[lang][13] = speedTestCardI18n[lang];
});


// QR Code Generator: product-specific card strings, existing portal labels are reused.
const qrCodeGeneratorCardI18n = {
  "en": [
    "Generate eight QR types for Wi-Fi, links, text, e-mail, phone, SMS, contacts and locations — in your browser or on Windows.",
    [
      "QR Code",
      "Wi-Fi",
      "Privacy"
    ]
  ],
  "hr": [
    "Izradite osam vrsta QR kodova za Wi-Fi, poveznice, tekst, e-poštu, telefon, SMS, kontakte i lokacije — u pregledniku ili na Windowsu.",
    [
      "QR kod",
      "Wi-Fi",
      "Privatnost"
    ]
  ],
  "de": [
    "Erstelle acht QR-Code-Typen für WLAN, Links, Text, E-Mail, Telefon, SMS, Kontakte und Orte – im Browser oder unter Windows.",
    [
      "QR-Code",
      "WLAN",
      "Datenschutz"
    ]
  ],
  "it": [
    "Crea otto tipi di QR per Wi-Fi, link, testo, e-mail, telefono, SMS, contatti e luoghi, nel browser o su Windows.",
    [
      "Codice QR",
      "Wi-Fi",
      "Privacy"
    ]
  ],
  "es": [
    "Crea ocho tipos de QR para Wi-Fi, enlaces, texto, correo, teléfono, SMS, contactos y ubicaciones en tu navegador o en Windows.",
    [
      "Código QR",
      "Wi-Fi",
      "Privacidad"
    ]
  ],
    fr: [
      "Générez huit types de codes QR pour le Wi-Fi, les liens, le texte, les e-mails, le téléphone, les SMS, les contacts et les lieux, dans votre navigateur ou sous Windows.",
      [
        "Code QR",
        "Wi-Fi",
        "Confidentialité"
      ]
    ]
};
supportedLanguages.forEach(lang => {
    if (!Array.isArray(cardTranslations[lang])) cardTranslations[lang] = [];
    cardTranslations[lang][15] = qrCodeGeneratorCardI18n[lang];
});

function t(key) {
    return translations[currentLanguage]?.[key] ?? translations.en?.[key] ?? key;
}

function applyLanguage(language, shouldTrack = false) {
    currentLanguage = supportedLanguages.includes(language) ? language : "en";
    document.documentElement.lang = currentLanguage;

    if (languageSelect) languageSelect.value = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        if (translations[currentLanguage]?.[key]) {
            element.textContent = t(key);
        }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
        element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
    });

    document.querySelectorAll('a[href="privacy-policy.html"],a[href="/privacy-policy-fr"]').forEach(link => {
        link.href = currentLanguage === "fr" ? "/privacy-policy-fr" : "privacy-policy.html";
    });
    document.title = t("pageTitle");
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) descriptionMeta.setAttribute("content", t("pageDescription"));

    document.querySelectorAll("[data-ht-home]").forEach(link => {
        link.href = "/how-to-tips/" + (currentLanguage === "en" || currentLanguage === "fr" ? "" : currentLanguage + "/");
    });
    writePortalPreference("appsGamesLanguage", currentLanguage);
    renderApps();

    if (shouldTrack) trackEvent("language_change", { language: currentLanguage });
}

if (languageSelect) {
    languageSelect.addEventListener("change", event => {
        applyLanguage(event.target.value, true);
        const url = new URL(location.href);
        if (url.searchParams.has("lang")) {
            url.searchParams.set("lang", currentLanguage);
            history.replaceState(history.state, "", url);
        }
    });
}

const apps = [
    {
        category: "utility",
        badge: "APP",
        name: "Digital Clock",
        description: "A multifunctional digital clock for web, Windows and Android with a large customizable display and useful everyday tools.",
        image: "assets/images/digital-clock.png",
        button: "OPEN APP →",
        url: "https://digitalclock.appsandgames.org/",
        detailsUrl: "digital-clock",
        hasDownload: true,
        platforms: ["Web / PWA", "Windows", "Android"],
        tags: ["Clock", "App", "Tools"],
        status: "LIVE",
        analyticsEvent: "open_app"
    },
    {
        category: "utility",
        badge: "APP",
        name: "Date Lotto Generator",
        description: "Generate repeatable lotto combinations from a selected date using a Personal Key or custom formats.",
        image: "assets/images/lotto-date-generator.png",
        button: "OPEN APP →",
        url: "https://lotto.appsandgames.org/",
        detailsUrl: "date-lotto-generator",
        hasDownload: true,
        platforms: ["Web / PWA", "Windows", "Android"],
        tags: ["Lotto", "Personal Key", "Custom Formats"],
        status: "LIVE",
        analyticsEvent: "open_app"
    },
    {
        category: "utility",
        badge: "APP",
        name: "Emoji Copy & Paste",
        description: "Find emoji meanings by category, copy emojis instantly and paste country flags into Word as real images.",
        image: "assets/images/emoji-copy-paste.svg",
        button: "OPEN APP →",
        url: "https://emoji.appsandgames.org/",
        detailsUrl: "emoji-copy-paste",
        hasDownload: true,
        platforms: ["Web / PWA"],
        tags: ["Emoji", "Copy & Paste", "Symbols"],
        status: "LIVE",
        analyticsEvent: "open_app"
    },
    {
        category: "utility",
        badge: "APP",
        name: "Unit Converter",
        description: "Convert everyday, technical and digital measurement units quickly across 17 categories and 115 units.",
        image: "assets/images/unit-converter.svg",
        button: "OPEN APP →",
        url: "https://unitconverter.appsandgames.org/",
        detailsUrl: "unit-converter",
        hasDownload: true,
        platforms: ["Web / PWA"],
        tags: ["Converter", "Measurements", "Tools"],
        status: "LIVE",
        analyticsEvent: "open_app"
    },
    {
        category: "game",
        badge: "GAME",
        name: "Tetris",
        description: "Modern Tetris browser game with a stylish neon interface, smooth gameplay and instant play in your browser.",
        image: "assets/images/tetris-neon-cover.webp",
        button: "PLAY GAME →",
        url: "https://tetris.appsandgames.org/",
        detailsUrl: "tetris",
        hasDownload: true,
        platforms: ["Web / PWA"],
        tags: ["Arcade", "Puzzle", "Browser"],
        status: "LIVE",
        analyticsEvent: "play_game"
    },
    {
        category: "game",
        badge: "GAME",
        name: "UFO Invaders: Neon Defense",
        description: "Defend Earth in a modern neon arcade battle with challenging waves, power-ups, bunkers and instant browser gameplay.",
        image: "assets/images/ufo-invaders-neon-defense.webp",
        button: "PLAY GAME →",
        url: "https://ufo-invaders.appsandgames.org/",
        detailsUrl: "ufo-invaders",
        hasDownload: true,
        platforms: ["Web / PWA"],
        tags: ["Arcade", "Shooter", "Browser"],
        status: "LIVE",
        analyticsEvent: "play_game"
    },
    {
        category: "game",
        badge: "GAME",
        name: "Phoenix Arcade",
        description: "Defend the last star gate in a modern neon arcade shooter with diving Phoenix enemies, collectible power-ups and instant browser play.",
        image: "assets/images/phoenix-arcade-cover.png",
        button: "PLAY GAME →",
        url: "https://phoenix-arcade.appsandgames.org/",
        detailsUrl: "phoenix-arcade",
        hasDownload: true,
        platforms: ["Web / PWA"],
        tags: ["Arcade", "Shooter", "Power-ups"],
        status: "LIVE",
        analyticsEvent: "play_game"
    },
    {
        category: "game",
        badge: "GAME",
        name: "Neon Pac-Man",
        description: "Guide Neon Pac-Man through a glowing maze, collect every dot, use power pellets and chase a place on the local leaderboard.",
        image: "assets/images/neon-pacman-cover.webp",
        button: "PLAY GAME →",
        url: "https://neonpacman.appsandgames.org/",
        detailsUrl: "neon-pacman",
        hasDownload: true,
        platforms: ["Web / PWA"],
        tags: ["Arcade", "Maze", "Retro"],
        status: "LIVE",
        analyticsEvent: "play_game"
    },
    {
        category: "game",
        badge: "GAME",
        name: "Modern Snake",
        description: "Play a modern Snake game with three lives, timed bonus food, keyboard and mouse controls, saved progress and a local leaderboard.",
        image: "assets/images/modern-snake-cover.webp",
        button: "PLAY GAME →",
        url: "https://snake.appsandgames.org/",
        detailsUrl: "modern-snake",
        hasDownload: true,
        platforms: ["Web / PWA"],
        tags: ["Arcade", "Snake", "Bonuses"],
        status: "LIVE",
        analyticsEvent: "play_game"
    },
    {
        category: "game",
        badge: "GAME",
        name: "Memory Game",
        description: "Train your memory with themed matching pairs, four difficulty levels, saved progress and a multilingual interface.",
        image: "assets/images/memory-game-cover.webp",
        button: "PLAY GAME →",
        url: "https://memory.appsandgames.org/",
        detailsUrl: "memory-game",
        hasDownload: true,
        platforms: ["Web / PWA"],
        tags: ["Memory", "Puzzle", "Brain"],
        status: "LIVE",
        analyticsEvent: "play_game"
    },
    {
        category: "utility",
        badge: "APP",
        name: "Crossword",
        description: "Create, solve, print and share custom crosswords, or play from a multilingual library of 500 ready-made puzzles.",
        image: "assets/images/crossword-cover.svg",
        button: "OPEN APP →",
        url: "https://crossword.appsandgames.org/",
        detailsUrl: "crossword",
        hasDownload: true,
        platforms: ["Web / PWA"],
        tags: ["Crossword", "Puzzle", "Creator"],
        status: "LIVE",
        analyticsEvent: "open_app"
    },
    {
        category: "utility",
        badge: "APP",
        name: "Habit Tracker / Daily Planner",
        description: "Build recurring habits, plan daily tasks, track streaks and seven-day progress, and keep your data locally in the browser.",
        image: "assets/images/habit-tracker-cover.webp",
        button: "OPEN APP →",
        url: "https://habit-tracker.appsandgames.org/",
        detailsUrl: "habit-tracker",
        hasDownload: true,
        platforms: ["Web / PWA"],
        tags: ["Habits", "Planner", "Productivity"],
        status: "LIVE",
        analyticsEvent: "open_app"
    },
    {
        category: "game",
        badge: "GAME",
        name: "Animated 3D Chess",
        description: "Animated 3D chess: six AI levels, offline play, private online multiplayer and rematches with automatic color swaps on Web/PWA and Windows V1.2.0.",
        image: "assets/images/wizard-chess-3d-side.png",
        button: "PLAY GAME →",
        url: "https://chess.appsandgames.org/",
        detailsUrl: "wizard-chess-3d",
        hasDownload: true,
        platforms: ["Web / PWA", "Windows (Microsoft Store)", "Windows Portable"],
        tags: ["Chess", "3D", "Strategy"],
        status: "LIVE",
        analyticsEvent: "play_game"
    },
    {
        category: "utility",
        badge: "APP",
        name: "Internet Speed Test",
        description: "Check your internet download speed, upload speed and latency in your browser using the official nPerf test.",
        image: "assets/images/speed-test-neon.webp",
        button: "OPEN APP →",
        url: "speed-test/",
        detailsUrl: "speed-test/",
        hasDownload: false,
        platforms: ["Web"],
        tags: ["Speed", "Internet", "nPerf"],
        status: "LIVE",
        analyticsEvent: "open_app"
    },
    {
        category: "utility",
        badge: "APP",
        name: "Mobile Network Coverage",
        description: "Explore interactive 4G/5G mobile network coverage and real-world speed maps for nine countries, powered by nPerf.",
        image: "assets/images/mobile-coverage-neon.webp",
        button: "OPEN APP →",
        url: "https://mobile-coverage.appsandgames.org/",
        detailsUrl: "https://mobile-coverage.appsandgames.org/",
        hasDownload: false,
        platforms: ["Web"],
        tags: ["4G / 5G", "Coverage", "nPerf"],
        status: "LIVE",
        analyticsEvent: "open_app"
    },
    {
        category: "utility",
        badge: "APP",
        name: "QR Code Generator",
        description: "Generate eight QR types for Wi-Fi, links, text, e-mail, phone, SMS, contacts and locations — in your browser or on Windows.",
        image: "assets/images/qr-code-generator-cover.webp",
        button: "OPEN APP →",
        url: "/qr-code-generator/",
        detailsUrl: "qr-code-generator",
        hasDownload: true,
        platforms: ["Web / PWA", "Windows (Microsoft Store)", "Windows Portable"],
        tags: ["QR Code", "Wi-Fi", "Privacy"],
        status: "LIVE",
        analyticsEvent: "open_app"
    }
];

// Template Studio: append only; existing product indexes are unchanged.
const templateStudioCardIndex=apps.length;
apps.push({"category":"utility","badge":"APP","name":"Template Studio","description":"Create, edit, compare and organize text templates, prompts and revisions locally.","image":"assets/images/template-studio-cover.webp","button":"OPEN APP","url":"/template-studio/","detailsUrl":"https://template-studio.appsandgames.org/","hasDownload":true,"platforms":["Web / PWA"],"tags":["Productivity","Offline","Privacy"],"status":"LIVE","analyticsEvent":null});
const templateStudioCardI18n={"en":["Create, edit, compare and organize text templates, prompts and revisions locally.",["Productivity","Offline","Privacy"]],"hr":["Stvarajte, uređujte, uspoređujte i organizirajte tekstualne predloške, promptove i revizije lokalno.",["Produktivnost","Offline","Privatnost"]],"de":["Textvorlagen, Prompts und Revisionen lokal erstellen, bearbeiten, vergleichen und organisieren.",["Produktivität","Offline","Datenschutz"]],"it":["Crea, modifica, confronta e organizza modelli di testo, prompt e revisioni in locale.",["Produttività","Offline","Privacy"]],"es":["Crea, edita, compara y organiza plantillas de texto, prompts y revisiones localmente.",["Productividad","Sin conexión","Privacidad"]],"fr":["Créez, modifiez, comparez et organisez localement vos modèles de texte, prompts et révisions.",["Productivité","Hors ligne","Confidentialité"]]};
supportedLanguages.forEach(lang=>{if(!Array.isArray(cardTranslations[lang]))cardTranslations[lang]=[];cardTranslations[lang][templateStudioCardIndex]=templateStudioCardI18n[lang];});

function patchModernSnakeSeo() {
    const keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (keywordsMeta && !keywordsMeta.content.toLowerCase().includes("modern snake")) {
        keywordsMeta.content += ", Modern Snake, snake game";
    }

    const structuredData = document.querySelector('script[type="application/ld+json"]');
    if (!structuredData) return;

    try {
        const data = JSON.parse(structuredData.textContent);
        const graph = Array.isArray(data?.["@graph"]) ? data["@graph"] : [];
        const itemList = graph.find(item => item?.["@type"] === "ItemList");
        if (!itemList || !Array.isArray(itemList.itemListElement)) return;

        const neonPacManEntry = itemList.itemListElement.find(entry => entry?.item?.name === "Neon Pac-Man");
        if (neonPacManEntry?.item) {
            neonPacManEntry.item.url = "https://neonpacman.appsandgames.org/";
        }

        const hasSnake = itemList.itemListElement.some(entry => entry?.item?.name === "Modern Snake");
        if (!hasSnake) {
            itemList.itemListElement.push({
                "@type": "ListItem",
                position: itemList.itemListElement.length + 1,
                item: {
                    "@type": "VideoGame",
                    name: "Modern Snake",
                    url: "https://snake.appsandgames.org/",
                    image: "https://appsandgames.org/assets/images/modern-snake-cover.webp",
                    description: "A modern Snake browser game with three lives, timed bonus food, keyboard and mouse controls, saved progress and a local leaderboard.",
                    gamePlatform: "Web browser",
                    isAccessibleForFree: true
                }
            });
        }

        itemList.numberOfItems = itemList.itemListElement.length;
        structuredData.textContent = JSON.stringify(data);
    } catch {
        // Leave existing structured data unchanged if it cannot be parsed.
    }
}

patchModernSnakeSeo();

function patchCrosswordSeo() {
    const keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (keywordsMeta && !keywordsMeta.content.toLowerCase().includes("crossword")) {
        keywordsMeta.content += ", Crossword, crossword maker, crossword generator, križaljke";
    }

    const structuredData = document.querySelector('script[type="application/ld+json"]');
    if (!structuredData) return;

    try {
        const data = JSON.parse(structuredData.textContent);
        const graph = Array.isArray(data?.["@graph"]) ? data["@graph"] : [];
        const itemList = graph.find(item => item?.["@type"] === "ItemList");
        if (!itemList || !Array.isArray(itemList.itemListElement)) return;

        const hasCrossword = itemList.itemListElement.some(entry => entry?.item?.name === "Crossword");
        if (!hasCrossword) {
            itemList.itemListElement.push({
                "@type": "ListItem",
                position: itemList.itemListElement.length + 1,
                item: {
                    "@type": "SoftwareApplication",
                    name: "Crossword",
                    url: "https://crossword.appsandgames.org/",
                    image: "https://appsandgames.org/assets/images/crossword-cover.svg",
                    description: "Create, solve, print and share custom crosswords, with 500 ready-made puzzles in five languages and ten categories.",
                    applicationCategory: "EducationalApplication",
                    operatingSystem: "Any",
                    isAccessibleForFree: true,
                    inLanguage: ["en", "hr", "de", "it", "es"]
                }
            });
        }

        itemList.numberOfItems = itemList.itemListElement.length;
        structuredData.textContent = JSON.stringify(data);
    } catch {
        // Leave existing structured data unchanged if it cannot be parsed.
    }
}

patchCrosswordSeo();

function patchMemoryGameSeo() {
    const keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (keywordsMeta && !keywordsMeta.content.toLowerCase().includes("memory game")) {
        keywordsMeta.content += ", Memory Game, matching pairs, memory puzzle, brain game";
    }

    const structuredData = document.querySelector('script[type="application/ld+json"]');
    if (!structuredData) return;

    try {
        const data = JSON.parse(structuredData.textContent);
        const graph = Array.isArray(data?.["@graph"]) ? data["@graph"] : [];
        const itemList = graph.find(item => item?.["@type"] === "ItemList");
        if (!itemList || !Array.isArray(itemList.itemListElement)) return;

        const hasMemoryGame = itemList.itemListElement.some(entry => entry?.item?.name === "Memory Game");
        if (!hasMemoryGame) {
            itemList.itemListElement.push({
                "@type": "ListItem",
                position: itemList.itemListElement.length + 1,
                item: {
                    "@type": "VideoGame",
                    name: "Memory Game",
                    url: "https://memory.appsandgames.org/",
                    image: "https://appsandgames.org/assets/images/memory-game-cover.webp",
                    description: "A free multilingual browser memory game with themed matching pairs, four difficulty levels and saved progress.",
                    gamePlatform: "Web browser",
                    isAccessibleForFree: true,
                    inLanguage: ["en", "hr", "de", "it", "es"]
                }
            });
        }

        itemList.numberOfItems = itemList.itemListElement.length;
        structuredData.textContent = JSON.stringify(data);
    } catch {
        // Leave existing structured data unchanged if it cannot be parsed.
    }
}

patchMemoryGameSeo();

function patchHabitTrackerSeo() {
    const keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (keywordsMeta && !keywordsMeta.content.toLowerCase().includes("habit tracker")) {
        keywordsMeta.content += ", Habit Tracker, Daily Planner, habit planner, task planner, productivity app";
    }

    const structuredData = document.querySelector('script[type="application/ld+json"]');
    if (!structuredData) return;

    try {
        const data = JSON.parse(structuredData.textContent);
        const graph = Array.isArray(data?.["@graph"]) ? data["@graph"] : [];
        const itemList = graph.find(item => item?.["@type"] === "ItemList");
        if (!itemList || !Array.isArray(itemList.itemListElement)) return;

        const hasHabitTracker = itemList.itemListElement.some(entry => entry?.item?.name === "Habit Tracker / Daily Planner");
        if (!hasHabitTracker) {
            itemList.itemListElement.push({
                "@type": "ListItem",
                position: itemList.itemListElement.length + 1,
                item: {
                    "@type": "WebApplication",
                    name: "Habit Tracker / Daily Planner",
                    url: "https://habit-tracker.appsandgames.org/",
                    image: "https://appsandgames.org/assets/images/habit-tracker-cover.webp",
                    description: "A free multilingual habit tracker and daily planner with recurring habits, dated tasks, streaks, seven-day progress and local browser storage.",
                    applicationCategory: "ProductivityApplication",
                    operatingSystem: "Any",
                    isAccessibleForFree: true,
                    inLanguage: ["en", "hr", "de", "it", "es"]
                }
            });
        }

        itemList.numberOfItems = itemList.itemListElement.length;
        structuredData.textContent = JSON.stringify(data);
    } catch {
        // Leave existing structured data unchanged if it cannot be parsed.
    }
}

patchHabitTrackerSeo();

/* =====================================================
   GOOGLE ANALYTICS EVENT HELPER
===================================================== */

function trackEvent(eventName, parameters = {}) {
    if (typeof window.gtag === "function") {
        window.gtag("event", eventName, parameters);
    }
}

/* =====================================================
   RENDER APPS & GAMES
===================================================== */

// Reuse locally generated SVGs from the static catalog, including the no-JS fallback.
// Match the canonical production destination, never the localhost preview URL.
const agPhoneQrTemplates = new Map(
    Array.from(document.querySelectorAll("[data-static-catalog] .ag-phone-qr"), node => [node.dataset.agPhoneUrl, node.cloneNode(true)])
);
const agPhoneQrCopy = {
    en: ["Open on phone", "Hide QR", "Scan with your phone camera to open the web version.", "QR code"],
    hr: ["Otvori na mobitelu", "Sakrij QR", "Skenirajte kamerom mobitela za otvaranje web-verzije.", "QR kod"],
    de: ["Auf dem Handy öffnen", "QR ausblenden", "Mit der Handykamera scannen, um die Webversion zu öffnen.", "QR-Code"],
    it: ["Apri sul telefono", "Nascondi QR", "Scansiona con la fotocamera del telefono per aprire la versione web.", "Codice QR"],
    es: ["Abrir en el móvil", "Ocultar QR", "Escanea con la cámara del móvil para abrir la versión web.", "Código QR"],
    fr: [
      "Ouvrir sur le téléphone",
      "Masquer le code QR",
      "Scannez avec l’appareil photo de votre téléphone pour ouvrir la version Web.",
      "Code QR"
    ]
};
function agPhoneQrFor(app, language, wasOpen) {
    if (app.status !== "LIVE" || !app.platforms?.some(platform => platform.startsWith("Web"))) return null;
    const url = new URL(app.url, "https://appsandgames.org/").href;
    const template = agPhoneQrTemplates.get(url);
    if (!template) return null;
    const node = template.cloneNode(true);
    const copy = agPhoneQrCopy[language] || agPhoneQrCopy.en;
    node.querySelector(".ag-phone-show").textContent = "📱 " + copy[0];
    node.querySelector(".ag-phone-hide").textContent = copy[1];
    node.querySelector(".ag-phone-hint").textContent = copy[2];
    node.querySelector("svg").setAttribute("aria-label", copy[3] + " — " + app.name);
    node.open = wasOpen.has(url);
    return node;
}

function renderApps() {
    const appsGrid = document.getElementById("utilitiesGrid");
    const gamesGrid = document.getElementById("gamesGrid");

    if (!appsGrid || !gamesGrid) return;

    const openPhoneUrls = new Set(Array.from(document.querySelectorAll(".ag-phone-qr[open]"), node => node.dataset.agPhoneUrl));
    appsGrid.innerHTML = "";
    gamesGrid.innerHTML = "";

    apps.forEach((app, index) => {
        const localizedCard = (app.name === "Mobile Network Coverage" && mobileCoverageCardTranslations[currentLanguage])
            || cardTranslations[currentLanguage]?.[index]
            || cardTranslations.en?.[index]
            || [app.description, app.tags];
        const localizedDescription = localizedCard[0];
        const localizedTags = localizedCard[1];
        const platforms = app.platforms || ["Web"];
        const isGame = app.category === "game";

        const card = document.createElement("article");
        card.className = "app-card";

        const tagsHTML = localizedTags
            .map(tag => `<span class="meta-pill">${tag}</span>`)
            .join("");

        card.innerHTML = `
            <div class="app-image-wrap">
                <img src="${app.image}" alt="${app.name}" class="app-image" loading="lazy">
                <span class="app-badge ${app.category}">${t(isGame ? "gameBadge" : "appBadge")}</span>
            </div>
            <div class="app-content">
                <div class="app-title-row">
                    <h3>${app.name}</h3>
                    <span class="app-status">${app.status === "COMING_SOON" ? t("comingSoon") : t("live")}</span>
                </div>
                <p class="app-description">${localizedDescription}</p>
                <div class="app-platforms">
                    <span>${t("availableOn")}</span>
                    <strong>${platforms.join(" · ")}</strong>
                </div>
                <div class="app-meta">${tagsHTML}</div>
                <a
                    class="secondary-button"
                    style="width:100%; margin-bottom:10px;"
                    href="${app.detailsUrl === "https://template-studio.appsandgames.org/" ? "/template-studio-info-link/" + encodeURIComponent(currentLanguage) : app.detailsUrl}"
                    aria-label="${t(app.hasDownload ? "infoDownload" : "learnMore")} ${app.name}"
                >${t(app.hasDownload ? "infoDownload" : "learnMore")}</a>
                <a
                    class="app-button"
                    href="${app.url}"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-app-name="${app.name}"
                    ${app.analyticsEvent ? `data-ga-event="${app.analyticsEvent}"` : ""}
                >${t(isGame ? "playGame" : "openApp")}</a>
            </div>
        `;

        const phoneQr = agPhoneQrFor(app, currentLanguage, openPhoneUrls);
        if (phoneQr) card.querySelector(".app-content").appendChild(phoneQr);

        if (app.category === "utility") {
            appsGrid.appendChild(card);
        } else if (app.category === "game") {
            gamesGrid.appendChild(card);
        }
    });

    setupAppTracking();
}

/* =====================================================
   APP / GAME ANALYTICS
===================================================== */

function setupAppTracking() {
    document.querySelectorAll(".app-button[data-ga-event]").forEach(button => {
        button.addEventListener("click", () => {
            const eventName = button.dataset.gaEvent;
            const appName = button.dataset.appName;

            if (eventName === "play_game") {
                trackEvent("play_game", { game_name: appName });
            } else {
                trackEvent("open_app", { app_name: appName });
            }
        });
    });
}

/* =====================================================
   DONATION ANALYTICS
===================================================== */

document
    .querySelectorAll("[data-ga-event='donation_paypal'], [data-ga-event='donation_stripe']")
    .forEach(link => {
        link.addEventListener("click", () => {
            trackEvent(link.dataset.gaEvent, {
                support_method: link.dataset.gaEvent === "donation_paypal" ? "PayPal" : "Stripe"
            });
        });
    });

/* =====================================================
   THEME
===================================================== */

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    if (theme === "light") {
        document.documentElement.setAttribute("data-theme", "light");
        if (themeToggle) themeToggle.textContent = "🌙";
    } else {
        document.documentElement.removeAttribute("data-theme");
        if (themeToggle) themeToggle.textContent = "☀️";
    }
}

const savedTheme = readPortalPreference("theme");
const htSystemTheme = window.matchMedia("(prefers-color-scheme: light)");
function htApplySystemTheme() {
    if (readPortalPreference("theme") === "system") applyTheme(htSystemTheme.matches ? "light" : "dark");
}
applyTheme(savedTheme === "system" ? (htSystemTheme.matches ? "light" : "dark") : savedTheme === "light" ? "light" : "dark");
htSystemTheme.addEventListener("change", htApplySystemTheme);

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = currentTheme === "light" ? "dark" : "light";

        applyTheme(newTheme);
        writePortalPreference("theme", newTheme);
        trackEvent("theme_change", { theme: newTheme });
    });
}

/* =====================================================
   COPY CRYPTO
===================================================== */

document.querySelectorAll(".copy-button").forEach(button => {
    button.addEventListener("click", async () => {
        const value = button.dataset.copy;
        const currency = button.dataset.currency || "unknown";

        try {
            await navigator.clipboard.writeText(value);
            showCopied(button);
            trackEvent("crypto_copy", { crypto_currency: currency });
        } catch {
            fallbackCopy(value, button, currency);
        }
    });
});

function showCopied(button) {
    button.textContent = t("copied");
    button.classList.add("copied");

    setTimeout(() => {
        button.textContent = t("copy");
        button.classList.remove("copied");
    }, 1600);
}

function fallbackCopy(text, button, currency) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    try {
        document.execCommand("copy");
        showCopied(button);
        trackEvent("crypto_copy", { crypto_currency: currency });
    } catch {
        button.textContent = t("copyFailed");
    }

    document.body.removeChild(textarea);
}

/* =====================================================
   FOOTER YEAR + INITIALIZE
===================================================== */

const currentYear = document.getElementById("currentYear");
if (currentYear) currentYear.textContent = new Date().getFullYear();

applyLanguage(currentLanguage);
