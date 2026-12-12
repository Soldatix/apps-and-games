(() => {
    const SUPPORTED = ["en", "hr", "de", "it", "es", "fr"];

    function ensureStandardLanguageMenu() {
        const select = document.getElementById("languageSelect");
        if (select) select.setAttribute("data-ag-language-menu", "");

        if (window.AppsGamesLanguageMenu) {
            window.AppsGamesLanguageMenu.enhanceAll(document);
            return;
        }

        if (document.querySelector('script[data-ag-language-menu-loader]')) return;
        const script = document.createElement("script");
        script.src = "assets/js/ag-language-menu.js";
        script.defer = true;
        script.dataset.agLanguageMenuLoader = "1";
        document.head.appendChild(script);
    }
    const STORAGE_KEY = "appsGamesLanguage";
    const slug = "template-studio";

    const common = {
        en: { navApps:"Apps", navGames:"Games", navInfo:"Info", selectLanguage:"Select language", theme:"Toggle theme", home:"Home", privacy:"Privacy Policy", aboutApp:"ABOUT THE APP", aboutGame:"ABOUT THE GAME" },
        hr: { navApps:"Aplikacije", navGames:"Igre", navInfo:"Info", selectLanguage:"Odaberi jezik", theme:"Promijeni temu", home:"Početna", privacy:"Pravila privatnosti", aboutApp:"O APLIKACIJI", aboutGame:"O IGRI" },
        de: { navApps:"Apps", navGames:"Spiele", navInfo:"Info", selectLanguage:"Sprache auswählen", theme:"Design wechseln", home:"Startseite", privacy:"Datenschutzerklärung", aboutApp:"ÜBER DIE APP", aboutGame:"ÜBER DAS SPIEL" },
        it: { navApps:"App", navGames:"Giochi", navInfo:"Info", selectLanguage:"Seleziona lingua", theme:"Cambia tema", home:"Home", privacy:"Informativa sulla privacy", aboutApp:"INFORMAZIONI SULL'APP", aboutGame:"INFORMAZIONI SUL GIOCO" },
        es: { navApps:"Apps", navGames:"Juegos", navInfo:"Info", selectLanguage:"Seleccionar idioma", theme:"Cambiar tema", home:"Inicio", privacy:"Política de privacidad", aboutApp:"ACERCA DE LA APP", aboutGame:"ACERCA DEL JUEGO" }
    };

    const pages = {
        "digital-clock": {
            kind: "app",
            name: "Digital Clock",
            hr: {
                title: "Digital Clock — Windows, Android i Web | Apps & Games",
                description: "Besplatan prilagodljiv Digital Clock za Windows, Android i web s alarmima, timerom, svjetskim satom, štopericom i opcionalnim OLED-friendly čuvarom zaslona.",
                badge: "APP • SAT • WINDOWS • ANDROID • WEB",
                subtitle: "Prilagodljiv digitalni sat za svaki zaslon",
                text: "Digital Clock je besplatan višenamjenski sat za Windows, Android i web. Veliki prilagodljivi prikaz kombinira s alarmima, mjeračem vremena, štopericom, svjetskim satom, noćnim načinom i drugim praktičnim funkcijama.",
                primary: "Otvori Digital Clock →",
                back: "Natrag na aplikacije",
                info: `<h2>O aplikaciji Digital Clock</h2><p>Digital Clock je prilagodljiv digitalni sat za Windows, Android i web.</p><h3>Glavne funkcije</h3><ul><li>Veliki prikaz vremena i datuma, boje, fontovi i cijeli zaslon.</li><li>Alarmi, odbrojavanje, štoperica i svjetski sat.</li><li>Bedside način i čuvar zaslona unutar aplikacije.</li><li>Lokalne postavke te sigurnosne kopije i vraćanje u Windows Portable verziji.</li></ul><h3>Windows Installer i čuvar zaslona</h3><p>Standardni Windows Installer uključuje zasebni Windows <code>.scr</code> čuvar zaslona. Aktivacija je opcionalna i početno isključena. Za razliku od Portable verzije, čuvar se može povezati s Windows postavkama čuvara zaslona. Sat se polako pomiče kako bi smanjio dugotrajni statični prikaz, ali to ne jamči sprječavanje OLED burn-ina. Pri promjeni verzije sačuvaj postojeću aplikaciju i sigurnosne kopije.</p><p>Rust Windows Installer v3.0.1 dostupan je za preuzimanje. Stara .NET verzija ostaje zasebna; sačuvajte sigurnosne kopije i vlastite zvučne datoteke.</p><h3>Digital Clock Windows Portable</h3><p>Preuzmi ZIP za Windows 10/11 x64, raspakiraj sve datoteke i pokreni <strong>digital-clock-rust-portable.exe</strong>. Instalacija i WebView2 nisu potrebni. Zadrži mapu <strong>Data</strong> prilikom nadogradnje.</p><p>Ugrađeni čuvar zaslona radi unutar aplikacije i ne instalira Windows <code>.scr</code> čuvar zaslona. Microsoft Store izdanje zasebna je verzija.</p><h3>Dostupne platforme</h3><p>Web/PWA, Windows Portable, zasebno Microsoft Store izdanje i Android.</p><h3>Česta pitanja</h3><p><strong>Je li Digital Clock besplatan?</strong> Da.</p><p><strong>Treba li Windows instalaciju?</strong> Ne, samo raspakiraj ZIP.</p><h3>Privatnost</h3><p>Nije potreban Apps &amp; Games račun. Postavke se spremaju lokalno gdje je podržano. Pročitaj <a href="privacy-policy"><u>Pravila privatnosti</u></a>.</p>`
            },
            de: {
                title: "Digital Clock — Windows, Android & Web | Apps & Games",
                description: "Kostenlose anpassbare Digitaluhr für Windows, Android und Web mit Weckern, Timer, Weltzeituhr, Stoppuhr und optionalem OLED-freundlichem Bildschirmschoner.",
                badge: "APP • UHR • WINDOWS • ANDROID • WEB",
                subtitle: "Eine anpassbare Digitaluhr für jeden Bildschirm",
                text: "Digital Clock ist eine kostenlose multifunktionale Uhr für Windows, Android und das Web. Sie kombiniert eine grosse anpassbare Anzeige mit Weckern, Timer, Stoppuhr, Weltzeituhr, Nachttischmodus und weiteren praktischen Funktionen.",
                primary: "Digital Clock öffnen →",
                back: "Zurück zu den Apps",
                info: `<h2>Über Digital Clock</h2><p>Digital Clock ist eine anpassbare Digitaluhr für Windows, Android und Web.</p><h3>Hauptfunktionen</h3><ul><li>Grosse Zeit- und Datumsanzeige, Farben, Schriftarten und Vollbild.</li><li>Wecker, Countdown, Stoppuhr und Weltzeituhr.</li><li>Nachttischmodus und Bildschirmschoner innerhalb der App.</li><li>Lokale Einstellungen, Backup und Wiederherstellung in Windows Portable.</li></ul><h3>Windows-Installer und Bildschirmschoner</h3><p>Der Windows-Installer enthält einen separaten Windows-<code>.scr</code>-Bildschirmschoner. Seine Aktivierung ist optional und standardmäßig deaktiviert. Anders als die Portable-Version kann er in die Windows-Bildschirmschoner-Einstellungen eingebunden werden. Die Uhr bewegt sich langsam, um dauerhaft statische Inhalte zu reduzieren; ein Schutz vor OLED-Einbrennen ist jedoch nicht garantiert. Vor dem Versionswechsel bestehende Installation und Backups behalten.</p><p>Der Rust Windows Installer v3.0.1 steht zum Download bereit. Die alte .NET-Version bleibt getrennt; behalten Sie Ihre Sicherungen und eigenen Audiodateien.</p><h3>Digital Clock Windows Portable</h3><p>ZIP für Windows 10/11 x64 herunterladen, vollständig entpacken und <strong>digital-clock-rust-portable.exe</strong> starten. Keine Installation oder WebView2 erforderlich. Den Ordner <strong>Data</strong> beim Aktualisieren behalten.</p><p>Der integrierte Bildschirmschoner funktioniert in der App und installiert keinen Windows-<code>.scr</code>-Bildschirmschoner. Die Microsoft-Store-Version ist separat.</p><h3>Plattformen</h3><p>Web/PWA, Windows Portable, separate Microsoft-Store-Version und Android.</p><h3>Häufige Fragen</h3><p><strong>Ist Digital Clock kostenlos?</strong> Ja.</p><p><strong>Ist eine Windows-Installation nötig?</strong> Nein, ZIP entpacken.</p><h3>Datenschutz</h3><p>Kein Apps-&amp;-Games-Konto erforderlich. Einstellungen werden soweit unterstützt lokal gespeichert. Siehe <a href="privacy-policy"><u>Datenschutzerklärung</u></a>.</p>`
            },
            it: {
                title: "Digital Clock — Windows, Android e Web | Apps & Games",
                description: "Digital Clock gratuito e personalizzabile per Windows, Android e web con sveglie, timer, orologio mondiale, cronometro e salvaschermo OLED-friendly opzionale.",
                badge: "APP • OROLOGIO • WINDOWS • ANDROID • WEB",
                subtitle: "Un orologio digitale personalizzabile per ogni schermo",
                text: "Digital Clock è un orologio multifunzione gratuito per Windows, Android e web. Combina un ampio display personalizzabile con sveglie, timer, cronometro, orologio mondiale, modalità comodino e altre funzioni pratiche.",
                primary: "Apri Digital Clock →",
                back: "Torna alle app",
                info: `<h2>Informazioni su Digital Clock</h2><p>Digital Clock è un orologio digitale personalizzabile per Windows, Android e Web.</p><h3>Funzioni principali</h3><ul><li>Ora e data grandi con colori, font e schermo intero.</li><li>Sveglie, timer, cronometro e orologio mondiale.</li><li>Modalità comodino e salvaschermo interno all'app.</li><li>Impostazioni locali, backup e ripristino nella versione Windows Portable.</li></ul><h3>Installer Windows e salvaschermo</h3><p>L'Installer Windows include uno screensaver Windows <code>.scr</code> separato. L'attivazione è facoltativa e inizialmente disabilitata. A differenza della versione Portable, può integrarsi nelle impostazioni screensaver di Windows. L'orologio si sposta lentamente per ridurre le immagini statiche prolungate, senza garantire la prevenzione del burn-in OLED. Conserva installazione e backup esistenti durante il passaggio.</p><p>Rust Windows Installer v3.0.1 è disponibile per il download. La precedente versione .NET rimane separata; conserva i backup e i file audio personalizzati.</p><h3>Digital Clock Windows Portable</h3><p>Scarica lo ZIP per Windows 10/11 x64, estrai tutto e avvia <strong>digital-clock-rust-portable.exe</strong>. Non servono installazione o WebView2. Conserva la cartella <strong>Data</strong> durante gli aggiornamenti.</p><p>Il salvaschermo integrato funziona dentro l'app e non installa un salvaschermo Windows <code>.scr</code>. La versione Microsoft Store è separata.</p><h3>Piattaforme</h3><p>Web/PWA, Windows Portable, versione Microsoft Store separata e Android.</p><h3>Domande frequenti</h3><p><strong>È gratuito?</strong> Sì.</p><p><strong>Serve installazione su Windows?</strong> No, estrai lo ZIP.</p><h3>Privacy</h3><p>Non serve un account Apps &amp; Games. Le impostazioni sono salvate localmente dove supportato. Consulta <a href="privacy-policy"><u>l'Informativa sulla privacy</u></a>.</p>`
            },
            es: {
                title: "Digital Clock — Windows, Android y Web | Apps & Games",
                description: "Digital Clock gratuito y personalizable para Windows, Android y web con alarmas, temporizador, reloj mundial, cronómetro y protector de pantalla OLED-friendly opcional.",
                badge: "APP • RELOJ • WINDOWS • ANDROID • WEB",
                subtitle: "Un reloj digital personalizable para cada pantalla",
                text: "Digital Clock es un reloj multifunción gratuito para Windows, Android y web. Combina una gran pantalla personalizable con alarmas, temporizador, cronómetro, reloj mundial, modo de mesita y otras funciones prácticas.",
                primary: "Abrir Digital Clock →",
                back: "Volver a las apps",
                info: `<h2>Acerca de Digital Clock</h2><p>Digital Clock es un reloj digital personalizable para Windows, Android y la web.</p><h3>Funciones principales</h3><ul><li>Hora y fecha grandes con colores, fuentes y pantalla completa.</li><li>Alarmas, temporizador, cronómetro y reloj mundial.</li><li>Modo de mesita y protector de pantalla dentro de la aplicación.</li><li>Configuración local y copia/restauración en Windows Portable.</li></ul><h3>Instalador Windows y protector de pantalla</h3><p>El instalador Windows incluye un protector de pantalla <code>.scr</code> independiente. Su activación es opcional y está desactivada de forma predeterminada. A diferencia de Portable, puede integrarse con la configuración del protector de pantalla de Windows. El reloj se desplaza lentamente para reducir las imágenes estáticas prolongadas, pero no garantiza evitar el desgaste OLED. Conserva la instalación y las copias de seguridad existentes al cambiar de versión.</p><p>Rust Windows Installer v3.0.1 está disponible para descargar. La edición .NET anterior sigue siendo independiente; conserva las copias de seguridad y los archivos de sonido personalizados.</p><h3>Digital Clock Windows Portable</h3><p>Descarga el ZIP para Windows 10/11 x64, extrae todos los archivos y ejecuta <strong>digital-clock-rust-portable.exe</strong>. No necesita instalación ni WebView2. Conserva la carpeta <strong>Data</strong> al actualizar.</p><p>El protector integrado funciona dentro de la app y no instala un protector de Windows <code>.scr</code>. La edición de Microsoft Store es independiente.</p><h3>Plataformas</h3><p>Web/PWA, Windows Portable, edición independiente de Microsoft Store y Android.</p><h3>Preguntas frecuentes</h3><p><strong>¿Es gratuito?</strong> Sí.</p><p><strong>¿Necesita instalación en Windows?</strong> No, extrae el ZIP.</p><h3>Privacidad</h3><p>No necesitas cuenta Apps &amp; Games. La configuración se guarda localmente cuando se admite. Consulta la <a href="privacy-policy"><u>Política de privacidad</u></a>.</p>`
            }
        },

        "date-lotto-generator": {
            kind: "app",
            name: "Date Lotto Generator",
            en: {
                windowsPortableTitle: "Windows Portable",
                windowsPortableDownload: "Download Portable ZIP",
                windowsPortableDescription: "Windows 10/11 (x64) · No installer. Extract the ZIP and run the EXE. Requires Microsoft Edge WebView2 Runtime. Updates are manual; saved data may reside in your Windows user profile.",
                windowsPortableChecksum: "SHA-256 checksum",
                windowsStoreTitle: "Windows",
                windowsStoreDownload: "Download from Microsoft Store",
                windowsStoreDescription: "Windows 10/11 (x64) · Version 1.0.2.0. Install directly from Microsoft Store. Updates are managed by Microsoft Store according to your Windows settings.",
                webTitle: "Web App",
                webOpen: "Install Web App",
                webDescription: "Runs directly in your browser and does not require a traditional installer. Works on Windows and Mac (macOS) computers as well as iPhone, iPad and Android devices in supported browsers and can be installed as a web app (PWA). After the first successful load, the core generator also works offline. Your settings and history are stored locally on your device, and no Apps & Games account is required.",
                androidTitle: "Android",
                androidDownload: "Download for Android",
                androidDescription: "Android 7.0+ · Version 1.0.1 · Free universal APK. Works offline and includes five languages, themes, saved History and Backup/Restore. Manual update checks are available in Settings.",
                androidChecksum: "SHA-256 checksum",
                title: "Date Lotto Generator — Repeatable Lotto Combinations | Apps & Games",
                description: "Create repeatable lotto combinations from a date with six presets, custom formats and an optional Personal Key. Free multilingual Web/PWA, Windows and Android app with local storage.",
                badge: "APP • NUMBERS • GENERATOR",
                subtitle: "Create repeatable number combinations from a date",
                text: "Date Lotto Generator is a free multilingual number generator available as Web/PWA, Windows and Android. It creates deterministic, repeatable combinations from a selected date, one of six preset formats or a Custom setup, and an optional Personal Key.",
                primary: "Open Lotto Generator →",
                back: "Back to Apps",
                info: `<h2>How the generator works</h2><p>Select a date, choose a lotto format and optionally enter a Personal Key. The app deterministically derives a combination from those inputs: the same date, format, ranges and Personal Key produce the same result, so a combination can be recreated later.</p><p>The generator is intended for entertainment and convenient number selection. It does not use future draw data or a prediction method, and it cannot guarantee a result.</p><h3>Preset and custom formats</h3><p>Six preset formats cover common lottery structures, including formats with main and additional numbers. Custom mode lets you define the number counts and ranges for a different game.</p><h3>Features and controls</h3><ul><li>Deterministic, repeatable combinations based on the selected date and settings.</li><li>Six preset lotto formats plus Custom number counts and ranges.</li><li>An optional Personal Key for an additional personal input.</li><li>History for up to 30 saved combinations, with Copy for quick reuse.</li><li>English, Croatian, German, Italian and Spanish interfaces.</li><li>Light, Dark and System themes.</li><li>Backup and Restore for local app data, plus Reset stored data.</li><li>Installable PWA support and offline use after the first successful load.</li></ul><h3>Privacy and local data</h3><p>Settings, the Personal Key and saved History stay in the browser's localStorage. No account is required, and user combinations are not stored on an Apps & Games server. Backup, Restore and Reset give you control of the data saved in that browser.</p><h3>Important lottery note</h3><p>Date Lotto Generator does not predict future lottery draws and does not improve the mathematical odds of winning. Every valid combination in a fair lottery has the same chance of being drawn.</p><h3>Using the app</h3><p>Choose a date and one of the six presets or a Custom format, optionally add a Personal Key, and generate the combination. Copy it directly or keep it in History. After the first successful load, the PWA can also run offline on a supported browser.</p><p>For information about analytics, advertising and privacy choices on Apps & Games, see the <a href="privacy-policy"><u>Privacy Policy</u></a>.</p>`
            },
            hr: {
                windowsPortableTitle: "Windows Portable",
                windowsPortableDownload: "Preuzmi Portable ZIP",
                windowsPortableDescription: "Windows 10/11 (x64) · Bez instalacije. Raspakirajte ZIP i pokrenite EXE. Potreban je Microsoft Edge WebView2 Runtime. Ažuriranja su ručna; podaci se mogu spremati u Windows korisnički profil.",
                windowsPortableChecksum: "SHA-256 kontrolni zbroj",
                windowsStoreTitle: "Windows",
                windowsStoreDownload: "Preuzmi iz Microsoft Storea",
                windowsStoreDescription: "Windows 10/11 (x64) · Verzija 1.0.2.0. Instalirajte izravno iz Microsoft Storea. Ažuriranja se odvijaju putem Microsoft Storea prema vašim postavkama Windowsa.",
                webTitle: "Web App",
                webOpen: "Instaliraj web aplikaciju",
                webDescription: "Radi izravno u pregledniku i ne zahtijeva klasičnu instalaciju. Radi na Windows i Mac (macOS) računalima te iPhone, iPad i Android uređajima u podržanim preglednicima i može se instalirati kao web aplikacija (PWA). Nakon prvog uspješnog učitavanja osnovni generator radi i bez internetske veze. Postavke i povijest spremaju se lokalno na uređaju i nije potreban Apps & Games račun.",
                androidTitle: "Android",
                androidDownload: "Preuzmi za Android",
                androidDescription: "Android 7.0+ · Verzija 1.0.1 · Besplatan univerzalni APK. Radi offline i uključuje pet jezika, teme, spremljenu Povijest i Backup/Restore. Ručna provjera ažuriranja dostupna je u Postavkama.",
                androidChecksum: "SHA-256 kontrolni zbroj",
                title: "Date Lotto Generator — ponovljive loto kombinacije | Apps & Games",
                description: "Stvorite ponovljive loto kombinacije iz datuma uz šest predložaka, prilagođene formate i opcionalni Personal Key. Besplatna višejezična Web/PWA, Windows i Android aplikacija s lokalnom pohranom.",
                badge: "APP • BROJEVI • GENERATOR",
                subtitle: "Stvorite ponovljive kombinacije brojeva iz datuma",
                text: "Date Lotto Generator je besplatan višejezični generator brojeva dostupan kao Web/PWA, Windows i Android aplikacija. Stvara determinističke, ponovljive kombinacije iz odabranog datuma, jednog od šest zadanih formata ili prilagođenih postavki te opcionalnog Personal Keya.",
                primary: "Otvori Lotto Generator →",
                back: "Natrag na aplikacije",
                info: `<h2>Kako generator radi</h2><p>Odaberite datum, loto format i po želji unesite Personal Key. Aplikacija deterministički izvodi kombinaciju iz tih podataka: isti datum, format, rasponi i Personal Key daju isti rezultat pa kombinaciju možete ponovno dobiti.</p><p>Generator služi zabavi i praktičnom odabiru brojeva. Ne koristi buduće podatke o izvlačenjima ni metodu predviđanja i ne može jamčiti rezultat.</p><h3>Zadani i prilagođeni formati</h3><p>Šest zadanih formata pokriva uobičajene strukture lota, uključujući igre s glavnim i dodatnim brojevima. Prilagođeni format omogućuje određivanje broja i raspona brojeva za druge igre.</p><h3>Funkcije i postavke</h3><ul><li>Determinističke, ponovljive kombinacije prema datumu i postavkama.</li><li>Šest zadanih loto formata i prilagođeni format.</li><li>Opcionalni Personal Key kao dodatni osobni unos.</li><li>Povijest do 30 spremljenih kombinacija i funkcija Kopiraj.</li><li>Sučelje na engleskom, hrvatskom, njemačkom, talijanskom i španjolskom.</li><li>Svijetla, tamna i sistemska tema.</li><li>Sigurnosna kopija i vraćanje lokalnih podataka te poništavanje spremljenih podataka.</li><li>PWA instalacija i offline rad nakon prvog uspješnog učitavanja.</li></ul><h3>Privatnost i lokalni podaci</h3><p>Postavke, Personal Key i spremljena povijest ostaju u localStorage pohrani preglednika. Račun nije potreban, a korisničke kombinacije ne spremaju se na Apps & Games poslužitelj. Sigurnosna kopija, vraćanje i poništavanje daju vam nadzor nad podacima u tom pregledniku.</p><h3>Važna loto napomena</h3><p>Date Lotto Generator ne predviđa buduće dobitne brojeve i ne povećava matematičke izglede za dobitak. Svaka valjana kombinacija u poštenoj lutriji ima jednaku vjerojatnost izvlačenja.</p><h3>Korištenje aplikacije</h3><p>Odaberite datum i jedan od šest formata ili prilagođene postavke, po želji dodajte Personal Key i generirajte kombinaciju. Kopirajte je ili spremite u Povijest. Nakon prvog uspješnog učitavanja PWA može raditi i offline u podržanom pregledniku.</p><p>Za informacije o analitici, oglašavanju i privatnosti pogledajte <a href="privacy-policy"><u>Pravila privatnosti</u></a>.</p>`
            },
            de: {
                windowsPortableTitle: "Windows Portable",
                windowsPortableDownload: "Portable-ZIP herunterladen",
                windowsPortableDescription: "Windows 10/11 (x64) · Ohne Installation. ZIP entpacken und EXE starten. Microsoft Edge WebView2 Runtime erforderlich. Updates erfolgen manuell; Daten können im Windows-Benutzerprofil gespeichert werden.",
                windowsPortableChecksum: "SHA-256-Prüfsumme",
                windowsStoreTitle: "Windows",
                windowsStoreDownload: "Im Microsoft Store herunterladen",
                windowsStoreDescription: "Windows 10/11 (x64) · Version 1.0.2.0. Direkt über den Microsoft Store installieren. Updates werden entsprechend deinen Windows-Einstellungen über den Microsoft Store verwaltet.",
                webTitle: "Web-App",
                webOpen: "Web-App installieren",
                webDescription: "Läuft direkt im Browser und benötigt kein klassisches Installationsprogramm. Funktioniert auf Windows- und Mac-Computern (macOS) sowie auf iPhone-, iPad- und Android-Geräten in unterstützten Browsern und kann als Web-App (PWA) installiert werden. Nach dem ersten erfolgreichen Laden funktioniert der eigentliche Generator auch offline. Deine Einstellungen und dein Verlauf werden lokal auf deinem Gerät gespeichert. Ein Konto bei Apps & Games ist nicht erforderlich.",
                androidTitle: "Android",
                androidDownload: "Für Android herunterladen",
                androidDescription: "Android 7.0+ · Version 1.0.1 · Kostenlose universelle APK. Funktioniert offline und bietet fünf Sprachen, Designs, gespeicherten Verlauf sowie Backup/Wiederherstellung. Die manuelle Update-Prüfung ist in den Einstellungen verfügbar.",
                androidChecksum: "SHA-256-Prüfsumme",
                title: "Date Lotto Generator — wiederholbare Lotto-Kombinationen | Apps & Games",
                description: "Erstelle wiederholbare Lotto-Kombinationen aus einem Datum mit sechs Vorlagen, eigenen Formaten und optionalem Personal Key. Kostenlose mehrsprachige Web/PWA-, Windows- und Android-App mit lokaler Speicherung.",
                badge: "APP • ZAHLEN • GENERATOR",
                subtitle: "Wiederholbare Zahlenkombinationen aus einem Datum erstellen",
                text: "Date Lotto Generator ist ein kostenloser mehrsprachiger Zahlengenerator für Web/PWA, Windows und Android. Er erstellt aus einem Datum, einer von sechs Vorlagen oder einem eigenen Format und einem optionalen Personal Key deterministische, wiederholbare Kombinationen.",
                primary: "Lotto Generator öffnen →",
                back: "Zurück zu den Apps",
                info: `<h2>So funktioniert der Generator</h2><p>Wähle ein Datum, ein Lottoformat und optional einen Personal Key. Die App leitet daraus deterministisch eine Kombination ab: Dasselbe Datum, Format, dieselben Bereiche und derselbe Personal Key liefern dasselbe Ergebnis.</p><p>Der Generator dient der Unterhaltung und der praktischen Zahlenauswahl. Er verwendet keine zukünftigen Ziehungsdaten oder Vorhersagemethode und kann kein Ergebnis garantieren.</p><h3>Vorlagen und eigene Formate</h3><p>Sechs Vorlagen decken gängige Lotto-Strukturen mit Haupt- und Zusatzzahlen ab. Im eigenen Format kannst du Anzahl und Bereiche für ein anderes Spiel selbst festlegen.</p><h3>Funktionen und Einstellungen</h3><ul><li>Deterministische, wiederholbare Kombinationen aus Datum und Einstellungen.</li><li>Sechs Lotto-Vorlagen plus eigenes Format.</li><li>Optionaler Personal Key als zusätzliche persönliche Eingabe.</li><li>Verlauf mit bis zu 30 gespeicherten Kombinationen und Kopierfunktion.</li><li>Oberfläche auf Englisch, Kroatisch, Deutsch, Italienisch und Spanisch.</li><li>Helles, dunkles und System-Design.</li><li>Backup und Wiederherstellung lokaler Daten sowie Zurücksetzen gespeicherter Daten.</li><li>Installierbare PWA und Offline-Nutzung nach dem ersten erfolgreichen Laden.</li></ul><h3>Datenschutz und lokale Daten</h3><p>Einstellungen, Personal Key und Verlauf bleiben im localStorage des Browsers. Ein Konto ist nicht erforderlich und Benutzerkombinationen werden nicht auf einem Apps-&-Games-Server gespeichert. Backup, Wiederherstellung und Zurücksetzen geben dir die Kontrolle über die Daten in diesem Browser.</p><h3>Wichtiger Lotto-Hinweis</h3><p>Date Lotto Generator sagt keine zukünftigen Gewinnzahlen voraus und verbessert die mathematische Gewinnchance nicht. Jede gültige Kombination hat bei einer fairen Ziehung dieselbe Chance.</p><h3>App verwenden</h3><p>Wähle ein Datum und eine der sechs Vorlagen oder ein eigenes Format, füge optional einen Personal Key hinzu und erzeuge die Kombination. Kopiere sie oder speichere sie im Verlauf. Nach dem ersten erfolgreichen Laden kann die PWA in einem unterstützten Browser auch offline funktionieren.</p><p>Informationen zu Analyse, Werbung und Datenschutz findest du in der <a href="privacy-policy"><u>Datenschutzerklärung</u></a>.</p>`
            },
            it: {
                windowsPortableTitle: "Windows Portable",
                windowsPortableDownload: "Scarica ZIP portatile",
                windowsPortableDescription: "Windows 10/11 (x64) · Senza installazione. Estrai lo ZIP e avvia l'EXE. Richiede Microsoft Edge WebView2 Runtime. Gli aggiornamenti sono manuali; i dati possono essere salvati nel profilo utente Windows.",
                windowsPortableChecksum: "Checksum SHA-256",
                windowsStoreTitle: "Windows",
                windowsStoreDownload: "Scarica da Microsoft Store",
                windowsStoreDescription: "Windows 10/11 (x64) · Versione 1.0.2.0. Installa direttamente da Microsoft Store. Gli aggiornamenti sono gestiti da Microsoft Store in base alle impostazioni di Windows.",
                webTitle: "App web",
                webOpen: "Installa app web",
                webDescription: "Funziona direttamente nel browser e non richiede un programma di installazione tradizionale. Funziona su computer Windows e Mac (macOS) e su dispositivi iPhone, iPad e Android nei browser supportati e può essere installata come app web (PWA). Dopo il primo caricamento riuscito, le funzioni principali del generatore sono disponibili anche offline. Le impostazioni e la cronologia vengono salvate localmente sul dispositivo e non è necessario un account Apps & Games.",
                androidTitle: "Android",
                androidDownload: "Scarica per Android",
                androidDescription: "Android 7.0+ · Versione 1.0.1 · APK universale gratuita. Funziona offline e include cinque lingue, temi, Cronologia salvata e Backup/Ripristino. Il controllo manuale degli aggiornamenti è disponibile nelle Impostazioni.",
                androidChecksum: "Checksum SHA-256",
                title: "Date Lotto Generator — combinazioni del lotto ripetibili | Apps & Games",
                description: "Crea combinazioni del lotto ripetibili da una data con sei formati predefiniti, formati personalizzati e una Chiave personale opzionale. App gratuita e multilingue per Web/PWA, Windows e Android con dati locali.",
                badge: "APP • NUMERI • GENERATORE",
                subtitle: "Crea combinazioni ripetibili a partire da una data",
                text: "Date Lotto Generator è un generatore di numeri gratuito e multilingue disponibile per Web/PWA, Windows e Android. Crea combinazioni deterministiche e ripetibili da una data, uno dei sei formati predefiniti o un formato personalizzato e una Chiave personale opzionale.",
                primary: "Apri Lotto Generator →",
                back: "Torna alle app",
                info: `<h2>Come funziona il generatore</h2><p>Seleziona una data, un formato del lotto e, se vuoi, una Chiave personale. L'app ricava la combinazione in modo deterministico: la stessa data, lo stesso formato, gli stessi intervalli e la stessa chiave producono lo stesso risultato.</p><p>Il generatore è pensato per l'intrattenimento e la selezione pratica dei numeri. Non usa dati di estrazioni future o metodi di previsione e non può garantire un risultato.</p><h3>Formati predefiniti e personalizzati</h3><p>Sei formati predefiniti coprono strutture comuni con numeri principali e aggiuntivi. Il formato personalizzato permette di definire quantità e intervalli per un gioco diverso.</p><h3>Funzioni e impostazioni</h3><ul><li>Combinazioni deterministiche e ripetibili basate su data e impostazioni.</li><li>Sei formati del lotto predefiniti più un formato personalizzato.</li><li>Chiave personale opzionale come ulteriore dato personale.</li><li>Cronologia fino a 30 combinazioni salvate e funzione Copia.</li><li>Interfaccia in inglese, croato, tedesco, italiano e spagnolo.</li><li>Tema chiaro, scuro e di sistema.</li><li>Backup e ripristino dei dati locali, oltre alla reimpostazione dei dati salvati.</li><li>PWA installabile e uso offline dopo il primo caricamento riuscito.</li></ul><h3>Privacy e dati locali</h3><p>Impostazioni, Chiave personale e Cronologia restano nel localStorage del browser. Non serve un account e le combinazioni dell'utente non vengono salvate su un server di Apps & Games. Backup, ripristino e reimpostazione consentono di controllare i dati memorizzati nel browser.</p><h3>Nota importante sul lotto</h3><p>Date Lotto Generator non prevede i numeri vincenti futuri e non aumenta le probabilità matematiche di vincita. Ogni combinazione valida ha la stessa probabilità in una lotteria corretta.</p><h3>Uso dell'app</h3><p>Scegli una data e uno dei sei formati o un formato personalizzato, aggiungi eventualmente una Chiave personale e genera la combinazione. Copiala o conservala nella Cronologia. Dopo il primo caricamento riuscito, la PWA può funzionare anche offline in un browser supportato.</p><p>Per analisi, pubblicità e privacy consulta l'<a href="privacy-policy"><u>Informativa sulla privacy</u></a>.</p>`
            },
            es: {
                windowsPortableTitle: "Windows Portable",
                windowsPortableDownload: "Descargar ZIP portátil",
                windowsPortableDescription: "Windows 10/11 (x64) · Sin instalación. Extrae el ZIP y ejecuta el EXE. Requiere Microsoft Edge WebView2 Runtime. Las actualizaciones son manuales; los datos pueden guardarse en el perfil de usuario de Windows.",
                windowsPortableChecksum: "Suma de verificación SHA-256",
                windowsStoreTitle: "Windows",
                windowsStoreDownload: "Descargar desde Microsoft Store",
                windowsStoreDescription: "Windows 10/11 (x64) · Versión 1.0.2.0. Instala directamente desde Microsoft Store. Las actualizaciones se gestionan a través de Microsoft Store según la configuración de Windows.",
                webTitle: "Aplicación web",
                webOpen: "Instalar aplicación web",
                webDescription: "Funciona directamente en el navegador y no requiere un instalador tradicional. Funciona en ordenadores Windows y Mac (macOS), así como en dispositivos iPhone, iPad y Android con navegadores compatibles, y se puede instalar como aplicación web (PWA). Después de la primera carga correcta, las funciones principales del generador también están disponibles sin conexión. Los ajustes y el historial se guardan localmente en tu dispositivo y no necesitas una cuenta de Apps & Games.",
                androidTitle: "Android",
                androidDownload: "Descargar para Android",
                androidDescription: "Android 7.0+ · Versión 1.0.1 · APK universal gratuita. Funciona sin conexión e incluye cinco idiomas, temas, Historial guardado y Copia de seguridad/Restauración. La búsqueda manual de actualizaciones está disponible en Configuración.",
                androidChecksum: "Suma de verificación SHA-256",
                title: "Date Lotto Generator — combinaciones de lotería repetibles | Apps & Games",
                description: "Crea combinaciones de lotería repetibles desde una fecha con seis formatos predefinidos, formatos personalizados y una Clave personal opcional. Aplicación gratuita y multilingüe para Web/PWA, Windows y Android con datos locales.",
                badge: "APP • NÚMEROS • GENERADOR",
                subtitle: "Crea combinaciones repetibles a partir de una fecha",
                text: "Date Lotto Generator es un generador de números gratuito y multilingüe disponible para Web/PWA, Windows y Android. Crea combinaciones deterministas y repetibles desde una fecha, uno de seis formatos predefinidos o un formato personalizado y una Clave personal opcional.",
                primary: "Abrir Lotto Generator →",
                back: "Volver a las apps",
                info: `<h2>Cómo funciona el generador</h2><p>Selecciona una fecha, un formato de lotería y, si quieres, una Clave personal. La aplicación obtiene la combinación de forma determinista: la misma fecha, el mismo formato, los mismos rangos y la misma clave producen el mismo resultado.</p><p>El generador está pensado para el entretenimiento y la selección práctica de números. No usa datos de sorteos futuros ni métodos de predicción y no puede garantizar un resultado.</p><h3>Formatos predefinidos y personalizados</h3><p>Seis formatos predefinidos cubren estructuras habituales con números principales y adicionales. El formato personalizado permite definir cantidades y rangos para otro juego.</p><h3>Funciones y ajustes</h3><ul><li>Combinaciones deterministas y repetibles basadas en la fecha y los ajustes.</li><li>Seis formatos de lotería predefinidos más un formato personalizado.</li><li>Clave personal opcional como dato personal adicional.</li><li>Historial de hasta 30 combinaciones guardadas y función Copiar.</li><li>Interfaz en inglés, croata, alemán, italiano y español.</li><li>Tema claro, oscuro y del sistema.</li><li>Copia de seguridad y restauración de datos locales, además del restablecimiento de los datos guardados.</li><li>PWA instalable y uso sin conexión después de la primera carga correcta.</li></ul><h3>Privacidad y datos locales</h3><p>Los ajustes, la Clave personal y el Historial permanecen en el localStorage del navegador. No se necesita una cuenta y las combinaciones del usuario no se guardan en un servidor de Apps & Games. La copia de seguridad, la restauración y el restablecimiento permiten controlar los datos de ese navegador.</p><h3>Nota importante sobre la lotería</h3><p>Date Lotto Generator no predice futuros números ganadores ni aumenta las probabilidades matemáticas de ganar. Cada combinación válida tiene la misma probabilidad en una lotería justa.</p><h3>Uso de la app</h3><p>Elige una fecha y uno de los seis formatos o un formato personalizado, añade opcionalmente una Clave personal y genera la combinación. Cópiala o guárdala en el Historial. Después de la primera carga correcta, la PWA también puede funcionar sin conexión en un navegador compatible.</p><p>Para información sobre analítica, publicidad y privacidad consulta la <a href="privacy-policy"><u>Política de privacidad</u></a>.</p>`
            }
        },

        "emoji-copy-paste": {
            kind: "app",
            name: "Emoji Copy & Paste",
            hr: {
                title: "Emoji Copy & Paste — besplatna online aplikacija | Apps & Games",
                description: "Pregledajte značenja emojija, kopirajte ih jednim klikom, sastavljajte kombinacije i kopirajte zastave kao slike za Word.",
                badge: "APP • EMOJI • KOPIRAJ I ZALIJEPI",
                subtitle: "Pronađite pravi emoji i odmah ga kopirajte",
                text: "Emoji Copy & Paste je besplatna višejezična aplikacija za preglednik s popularnim emojijima razvrstanima u jasne kategorije. Svaki emoji ima kratko objašnjenje, a jednim klikom možete ga kopirati u dokument, poruku ili online obrazac.",
                primary: "Otvori Emoji aplikaciju →",
                back: "Natrag na aplikacije",
                info: `<h2>Emojiji s jasnim značenjima</h2><p>Pregledajte smajliće, ljude, životinje, hranu, aktivnosti, putovanja, predmete, simbole i zastave država. Svaki element ima kratki opis kako biste prije kopiranja razumjeli njegovo uobičajeno značenje.</p><p>Aplikacija je korisna kada znate što želite izraziti, ali niste sigurni koji emoji najbolje odgovara. Pregled po kategorijama i pretraživanje pomažu brzo suziti izbor prije kopiranja.</p><h3>Kopiranje i kombiniranje</h3><p>Kliknite emoji da ga odmah kopirate ili dodajte više emojija u zbirku i kopirajte cijelu kombinaciju odjednom. Omiljeni i nedavno korišteni emojiji spremaju se na uređaju radi bržeg pristupa.</p><h3>Gdje je Emoji Copy & Paste koristan</h3><p>Kopirane emojije možete koristiti u porukama, objavama na društvenim mrežama, komentarima, dokumentima, bilješkama i online obrascima. Alat za kombiniranje koristan je kada želite pripremiti više simbola zajedno prije lijepljenja u drugu aplikaciju.</p><p>Favoriti olakšavaju pristup simbolima koje često koristite, a popis nedavno korištenih omogućuje ponovno kopiranje bez novog pretraživanja.</p><h3>Zastave država u Microsoft Wordu</h3><p>Neki Windows programi prikazuju Unicode zastave kao dvoslovne oznake država. Zato kartice zastava mogu kopirati stvarnu PNG sliku za lijepljenje u Word, dok je zasebno dostupno i kopiranje standardnog Unicode emojija zastave.</p><p>Tako možete odabrati standardnu Unicode zastavu kada je odredišna aplikacija pravilno prikazuje ili PNG verziju kada želite da se zastava pojavi kao slika.</p><h3>Pet jezika sučelja</h3><ul><li>Engleski</li><li>Hrvatski</li><li>Njemački</li><li>Talijanski</li><li>Španjolski</li></ul><h3>Prilagođeno svakom zaslonu</h3><p>Responzivno sučelje radi na računalima, tabletima i mobitelima. Uključuje svijetlu i tamnu temu, navigaciju po kategorijama, pretraživanje, favorite i nedavno korištene emojije.</p><h3>Besplatno korištenje</h3><p>Apps & Games račun nije potreban. Otvorite aplikaciju i odmah počnite kopirati emojije. Za analitiku, oglašavanje i privatnost pogledajte <a href="privacy-policy"><u>Pravila privatnosti</u></a>.</p>`
            },
            de: {
                title: "Emoji Copy & Paste — kostenlose Online-App | Apps & Games",
                description: "Emoji-Bedeutungen durchsuchen, Emojis sofort kopieren, Kombinationen erstellen und Länderflaggen als Bilder für Word kopieren.",
                badge: "APP • EMOJI • KOPIEREN & EINFÜGEN",
                subtitle: "Das passende Emoji finden und sofort kopieren",
                text: "Emoji Copy & Paste ist eine kostenlose mehrsprachige Browser-App mit beliebten Emojis in übersichtlichen Kategorien. Jedes Emoji enthält eine kurze Bedeutung und lässt sich mit einem Klick für Dokumente, Nachrichten oder Online-Formulare kopieren.",
                primary: "Emoji-App öffnen →",
                back: "Zurück zu den Apps",
                info: `<h2>Emojis mit klaren Bedeutungen</h2><p>Durchsuche Smileys, Personen, Tiere, Essen, Aktivitäten, Reisen, Gegenstände, Symbole und Länderflaggen. Jeder Eintrag enthält eine kurze Beschreibung, damit du die übliche Bedeutung vor dem Kopieren kennst.</p><p>Die App ist praktisch, wenn du weisst, was du ausdrücken möchtest, aber noch nicht sicher bist, welches Emoji am besten passt. Kategorien und Suche helfen dabei, die Auswahl schnell einzugrenzen.</p><h3>Kopieren und kombinieren</h3><p>Klicke auf ein Emoji, um es sofort zu kopieren, oder sammle mehrere Emojis und kopiere die komplette Kombination auf einmal. Favoriten und zuletzt verwendete Emojis werden auf deinem Gerät gespeichert.</p><h3>Wofür Emoji Copy & Paste nützlich ist</h3><p>Kopierte Emojis kannst du in Nachrichten, Social-Media-Beiträgen, Kommentaren, Dokumenten, Notizen und Online-Formularen verwenden. Die Kombinationsfunktion ist hilfreich, wenn du mehrere Symbole vorbereiten und anschliessend gemeinsam in eine andere App einfügen möchtest.</p><p>Favoriten erleichtern den Zugriff auf häufig verwendete Symbole, während die Liste der zuletzt verwendeten Emojis schnelles Wiederverwenden ohne erneute Suche ermöglicht.</p><h3>Länderflaggen in Microsoft Word</h3><p>Einige Windows-Programme zeigen Unicode-Länderflaggen als zweibuchstabige Ländercodes. Deshalb können Flaggenkarten ein echtes PNG-Bild für Word kopieren; zusätzlich bleibt die Standard-Unicode-Flagge separat verfügbar.</p><p>So kannst du die normale Unicode-Flagge verwenden, wenn das Zielprogramm sie korrekt darstellt, oder die PNG-Version wählen, wenn die Flagge als Bild erscheinen soll.</p><h3>Fünf Oberflächensprachen</h3><ul><li>Englisch</li><li>Kroatisch</li><li>Deutsch</li><li>Italienisch</li><li>Spanisch</li></ul><h3>Für jeden Bildschirm</h3><p>Die responsive Oberfläche funktioniert auf Desktop, Tablet und Smartphone. Sie bietet helle und dunkle Darstellung, Kategorienavigation, Suche, Favoriten und zuletzt verwendete Emojis.</p><h3>Kostenlos nutzbar</h3><p>Ein Apps-&-Games-Konto ist nicht erforderlich. Öffne die App und beginne sofort mit dem Kopieren. Informationen zu Analyse, Werbung und Datenschutz findest du in der <a href="privacy-policy"><u>Datenschutzerklärung</u></a>.</p>`
            },
            it: {
                title: "Emoji Copy & Paste — app online gratuita | Apps & Games",
                description: "Sfoglia i significati degli emoji, copiali subito, crea combinazioni e copia le bandiere come immagini per Word.",
                badge: "APP • EMOJI • COPIA E INCOLLA",
                subtitle: "Trova l'emoji giusto e copialo subito",
                text: "Emoji Copy & Paste è un'app gratuita e multilingue per browser con emoji popolari organizzati in categorie chiare. Ogni emoji include una breve spiegazione e può essere copiato con un clic in documenti, messaggi e moduli online.",
                primary: "Apri l'app Emoji →",
                back: "Torna alle app",
                info: `<h2>Emoji con significati chiari</h2><p>Sfoglia faccine, persone, animali, cibo, attività, viaggi, oggetti, simboli e bandiere. Ogni elemento contiene una descrizione breve per aiutarti a capire il significato più comune prima di copiarlo.</p><p>L'app è utile quando sai cosa vuoi esprimere ma non sei sicuro di quale emoji scegliere. Le categorie e la ricerca aiutano a restringere rapidamente la scelta prima di copiare.</p><h3>Copia e combina</h3><p>Fai clic su un emoji per copiarlo subito oppure aggiungine diversi alla raccolta e copia l'intera combinazione in una volta. Preferiti ed emoji recenti vengono salvati sul dispositivo.</p><h3>Dove può essere utile Emoji Copy & Paste</h3><p>Puoi usare gli emoji copiati in messaggi, post sui social, commenti, documenti, note e moduli online. Lo strumento di combinazione è utile quando vuoi preparare più simboli insieme prima di incollarli in un'altra app.</p><p>I preferiti velocizzano l'accesso ai simboli che usi spesso, mentre l'elenco dei recenti permette di riutilizzare rapidamente ciò che hai appena copiato senza effettuare una nuova ricerca.</p><h3>Bandiere in Microsoft Word</h3><p>Alcuni programmi Windows mostrano le bandiere Unicode come codici paese di due lettere. Per questo le schede delle bandiere possono copiare una vera immagine PNG da incollare in Word, mantenendo anche l'opzione separata per l'emoji Unicode standard.</p><p>Puoi quindi usare la bandiera Unicode quando l'app di destinazione la visualizza correttamente oppure scegliere la versione PNG quando vuoi che appaia come immagine.</p><h3>Cinque lingue dell'interfaccia</h3><ul><li>Inglese</li><li>Croato</li><li>Tedesco</li><li>Italiano</li><li>Spagnolo</li></ul><h3>Progettata per ogni schermo</h3><p>L'interfaccia responsiva funziona su computer, tablet e telefoni e include tema chiaro/scuro, categorie, ricerca, preferiti ed emoji usati di recente.</p><h3>Gratuita</h3><p>Non serve un account Apps & Games. Apri l'app e inizia subito a copiare emoji. Per analisi, pubblicità e privacy consulta l'<a href="privacy-policy"><u>Informativa sulla privacy</u></a>.</p>`
            },
            es: {
                title: "Emoji Copy & Paste — aplicación online gratuita | Apps & Games",
                description: "Consulta significados de emojis, cópialos al instante, crea combinaciones y copia banderas como imágenes para Word.",
                badge: "APP • EMOJI • COPIAR Y PEGAR",
                subtitle: "Encuentra el emoji adecuado y cópialo al instante",
                text: "Emoji Copy & Paste es una aplicación gratuita y multilingüe para navegador con emojis populares organizados en categorías claras. Cada emoji incluye una explicación breve y puede copiarse con un clic para documentos, mensajes y formularios online.",
                primary: "Abrir la app Emoji →",
                back: "Volver a las apps",
                info: `<h2>Emojis con significados claros</h2><p>Explora caras, personas, animales, comida, actividades, viajes, objetos, símbolos y banderas. Cada elemento incluye una descripción breve para comprender su significado habitual antes de copiarlo.</p><p>La aplicación resulta útil cuando sabes qué quieres expresar pero no tienes claro qué emoji encaja mejor. Las categorías y la búsqueda ayudan a reducir rápidamente las opciones antes de copiar.</p><h3>Copiar y combinar</h3><p>Haz clic en un emoji para copiarlo inmediatamente o añade varios a tu colección y copia toda la combinación de una vez. Los favoritos y los emojis recientes se guardan en tu dispositivo.</p><h3>Dónde resulta útil Emoji Copy & Paste</h3><p>Puedes usar los emojis copiados en mensajes, publicaciones sociales, comentarios, documentos, notas y formularios online. La herramienta de combinaciones resulta práctica cuando quieres preparar varios símbolos juntos antes de pegarlos en otra aplicación.</p><p>Los favoritos facilitan el acceso a los símbolos que utilizas con frecuencia, mientras que la lista de recientes permite reutilizar rápidamente algo que acabas de copiar sin volver a buscarlo.</p><h3>Banderas en Microsoft Word</h3><p>Algunos programas de Windows muestran las banderas Unicode como códigos de país de dos letras. Por eso las tarjetas de banderas pueden copiar una imagen PNG real para pegarla en Word, mientras sigue disponible la opción del emoji Unicode estándar.</p><p>Así puedes usar la bandera Unicode normal cuando la aplicación de destino la muestre correctamente o elegir la versión PNG cuando necesites que la bandera aparezca como imagen.</p><h3>Cinco idiomas de interfaz</h3><ul><li>Inglés</li><li>Croata</li><li>Alemán</li><li>Italiano</li><li>Español</li></ul><h3>Diseñada para cualquier pantalla</h3><p>La interfaz adaptable funciona en ordenador, tableta y móvil e incluye temas claro y oscuro, navegación por categorías, búsqueda, favoritos y emojis usados recientemente.</p><h3>Uso gratuito</h3><p>No necesitas una cuenta de Apps & Games. Abre la app y empieza a copiar emojis inmediatamente. Para analítica, publicidad y privacidad consulta la <a href="privacy-policy"><u>Política de privacidad</u></a>.</p>`
            }
        },

        "qr-code-generator": {
    "kind": "app",
    "name": "QR Code Generator",
    "en": {
        "title": "QR Code Generator — Free Private QR Creator | Apps & Games",
        "description": "Create free Wi-Fi, website, text, e-mail, phone, SMS, contact and GPS location QR codes directly in your browser. Export PNG or SVG.",
        "badge": "APP • QR CODE • BROWSER",
        "subtitle": "One scan. Endless possibilities.",
        "text": "Create eight types of QR codes in your browser. No account and no server upload of your QR content; export a printable PNG or SVG.",
        "primary": "Open QR Code Generator →",
        "back": "Back to Apps",
        "info": "<h2>About this app</h2><p>Create scannable QR codes for Wi-Fi access, website links, text, e-mail, international telephone numbers, SMS drafts, vCard contacts and GPS locations.</p><h3>What you can do</h3><ul><li>Eight QR types</li><li>PNG and SVG downloads, printing and image copying where supported</li><li>Six interface languages: English, Croatian, German, Italian, Spanish and French</li><li>Light, dark and system themes; responsive mobile layout</li></ul><h3>How to use it</h3><p>Choose a QR type, enter the details and click Generate. Scan the result with your phone before sharing or printing. For locations, you can enter coordinates or request your device location with permission.</p><h3>Privacy and security</h3><p>QR payloads are generated in your browser; the generator has no advertising, analytics or external scripts. Only language and theme preferences are saved. Location access requires your permission; Google Maps receives coordinates only if you open its link.</p><h3>Web / PWA</h3><p>Use in your browser or install the PWA on supported devices. Core QR generation works offline after the first successful setup.</p><h3>See donation options</h3><p>The app is free. You can optionally support further Apps &amp; Games development through the official portal.</p><p><a href=\"https://appsandgames.org/#info\" target=\"_blank\" rel=\"noopener noreferrer\"><u>See donation options ↗</u></a></p><h3>Official links</h3><p><a href=\"/\">Apps &amp; Games</a> · <a href=\"/privacy-policy.html\">Privacy Policy</a></p><figure><img class=\"qr-detail-cover\" src=\"assets/social/qr-code-generator.jpg\" width=\"1200\" height=\"630\" alt=\"QR Code Generator Apps &amp; Games cover\" loading=\"lazy\"></figure>",
        "webinstall": "Install PWA",
        "webtitle": "Web / PWA",
        "webtext": "Use in a browser or install as a PWA. Core QR tools work offline after setup.",
        "ad": "Advertisement — a banner appears here only if you consent to advertising."
    },
    "hr": {
        "title": "QR Code Generator — besplatna izrada QR kodova | Apps & Games",
        "description": "Besplatno izradite QR kodove za Wi-Fi, web, tekst, e-poštu, telefon, SMS, kontakte i GPS lokacije. Preuzmite PNG ili SVG.",
        "badge": "APLIKACIJA • QR KOD • PREGLEDNIK",
        "subtitle": "Jedno skeniranje. Bezbroj mogućnosti.",
        "text": "Izradite osam vrsta QR kodova izravno u pregledniku. Bez registracije i slanja sadržaja QR koda na server; izvezite PNG ili SVG za ispis.",
        "primary": "Otvori QR Code Generator →",
        "back": "Natrag na aplikacije",
        "info": "<h2>O aplikaciji</h2><p>Izradite QR kodove za Wi-Fi mrežu, web-poveznice, tekst, e-poštu, međunarodne telefonske brojeve, SMS poruke, vCard kontakte i GPS lokacije.</p><h3>Što sve možete</h3><ul><li>Osam vrsta QR kodova</li><li>Preuzimanje PNG/SVG, ispis i kopiranje slike gdje je podržano</li><li>Šest jezika: engleski, hrvatski, njemački, talijanski, španjolski i francuski</li><li>Svijetla, tamna i sistemska tema te mobilni prikaz</li></ul><h3>Kako koristiti aplikaciju</h3><p>Odaberite vrstu QR koda, unesite podatke i kliknite Generiraj. Prije dijeljenja ili ispisa skenirajte ga mobitelom. Za lokaciju možete unijeti koordinate ili uz dopuštenje koristiti lokaciju uređaja.</p><h3>Privatnost i sigurnost</h3><p>Sadržaj QR kodova obrađuje se lokalno u pregledniku; u generatoru nema aktivnih oglasa, analitike ni vanjskih skripti. Spremaju se samo jezik i tema. Lokacija se traži uz dopuštenje; Google Karte dobivaju koordinate samo ako otvorite poveznicu.</p><h3>Web / PWA</h3><p>Koristi u pregledniku ili instaliraj PWA na podržanim uređajima. Osnovni QR alati rade bez interneta nakon prve uspješne pripreme.</p><h3>Pogledaj mogućnosti doniranja</h3><p>Aplikacija je besplatna. Ako želite, možete dobrovoljno podržati daljnji razvoj Apps &amp; Games na službenom portalu.</p><p><a href=\"https://appsandgames.org/#info\" target=\"_blank\" rel=\"noopener noreferrer\"><u>Pogledaj mogućnosti doniranja ↗</u></a></p><h3>Službene poveznice</h3><p><a href=\"/\">Apps &amp; Games</a> · <a href=\"/privacy-policy.html\">Privacy Policy</a></p><figure><img class=\"qr-detail-cover\" src=\"assets/social/qr-code-generator.jpg\" width=\"1200\" height=\"630\" alt=\"QR Code Generator Apps &amp; Games cover\" loading=\"lazy\"></figure>",
        "webinstall": "Instaliraj PWA",
        "webtitle": "Web / PWA",
        "webtext": "Radi u pregledniku ili kao instalirana PWA. Osnovni QR alati dostupni su i bez interneta nakon pripreme.",
        "ad": "Oglasni prostor — banner se prikazuje samo uz privolu za oglašavanje."
    },
    "de": {
        "title": "QR Code Generator — kostenloser privater QR-Generator | Apps & Games",
        "description": "Kostenlose QR-Codes für WLAN, Webseiten, Text, E-Mail, Telefon, SMS, Kontakte und GPS-Orte. PNG und SVG direkt im Browser.",
        "badge": "APP • QR-CODE • BROWSER",
        "subtitle": "Ein Scan. Unzählige Möglichkeiten.",
        "text": "Erstelle acht QR-Code-Typen direkt im Browser. Ohne Konto oder Server-Upload der QR-Inhalte; als PNG oder SVG speichern.",
        "primary": "QR Code Generator öffnen →",
        "back": "Zurück zu den Apps",
        "info": "<h2>Über die App</h2><p>Erstelle QR-Codes für WLAN, Weblinks, Text, E-Mail, internationale Telefonnummern, SMS-Entwürfe, vCard-Kontakte und GPS-Standorte.</p><h3>Funktionen</h3><ul><li>Acht QR-Code-Typen</li><li>PNG/SVG-Download, Druck und Kopieren der Grafik, soweit unterstützt</li><li>Sechs Sprachen: Englisch, Kroatisch, Deutsch, Italienisch, Spanisch und Französisch</li><li>Hell, dunkel oder Systemdesign; mobiloptimiert</li></ul><h3>So funktioniert es</h3><p>Wähle den QR-Typ, gib die Daten ein und klicke auf Generieren. Vor dem Teilen oder Drucken den Code mit dem Handy testen. Für Orte kannst du Koordinaten eingeben oder nach Zustimmung den Gerätestandort verwenden.</p><h3>Datenschutz und Sicherheit</h3><p>QR-Inhalte werden lokal im Browser erstellt; im Generator laufen keine Anzeigen-, Analyse- oder externen Skripte. Nur Sprache und Design werden gespeichert. Standortfreigabe erfordert deine Zustimmung; Google Maps erhält Koordinaten erst beim Öffnen des Links.</p><h3>Web / PWA</h3><p>Im Browser nutzen oder auf unterstützten Geräten als PWA installieren. Die QR-Grundfunktionen sind nach der ersten Einrichtung offline verfügbar.</p><h3>Spendenmöglichkeiten ansehen</h3><p>Die App ist kostenlos. Du kannst die Weiterentwicklung von Apps &amp; Games freiwillig auf dem offiziellen Portal unterstützen.</p><p><a href=\"https://appsandgames.org/#info\" target=\"_blank\" rel=\"noopener noreferrer\"><u>Spendenmöglichkeiten ansehen ↗</u></a></p><h3>Offizielle Links</h3><p><a href=\"/\">Apps &amp; Games</a> · <a href=\"/privacy-policy.html\">Privacy Policy</a></p><figure><img class=\"qr-detail-cover\" src=\"assets/social/qr-code-generator.jpg\" width=\"1200\" height=\"630\" alt=\"QR Code Generator Apps &amp; Games cover\" loading=\"lazy\"></figure>",
        "webinstall": "PWA installieren",
        "webtitle": "Web / PWA",
        "webtext": "Im Browser nutzbar oder als PWA installierbar. Die QR-Grundfunktionen funktionieren nach Einrichtung auch offline.",
        "ad": "Werbefläche – ein Banner erscheint nur mit Ihrer Einwilligung in Werbung."
    },
    "it": {
        "title": "QR Code Generator — genera QR gratis e in privato | Apps & Games",
        "description": "Crea QR per Wi-Fi, siti web, testo, e-mail, telefono, SMS, contatti e luoghi GPS. Scarica PNG o SVG senza registrazione.",
        "badge": "APP • CODICE QR • BROWSER",
        "subtitle": "Una scansione. Infinite possibilità.",
        "text": "Crea otto tipi di codici QR direttamente nel browser. Nessun account e nessun invio dei dati QR a server; esporta PNG o SVG.",
        "primary": "Apri QR Code Generator →",
        "back": "Torna alle app",
        "info": "<h2>Informazioni sull’app</h2><p>Crea codici QR per reti Wi-Fi, link, testo, e-mail, numeri telefonici internazionali, bozze SMS, contatti vCard e posizioni GPS.</p><h3>Funzionalità</h3><ul><li>Otto tipi di QR</li><li>Download PNG/SVG, stampa e copia immagine dove supportata</li><li>Sei lingue: inglese, croato, tedesco, italiano, spagnolo e francese</li><li>Temi chiaro, scuro e sistema; layout mobile</li></ul><h3>Come usarla</h3><p>Scegli il tipo di QR, inserisci i dati e premi Genera. Prova il codice con lo smartphone prima di condividerlo o stamparlo. Per una posizione inserisci le coordinate o autorizza la geolocalizzazione.</p><h3>Privacy e sicurezza</h3><p>Il contenuto QR viene elaborato nel browser; il generatore non carica script pubblicitari, analitici o esterni. Vengono salvate solo lingua e tema. La posizione richiede autorizzazione; Google Maps riceve coordinate solo quando apri il collegamento.</p><h3>Web / PWA</h3><p>Usa nel browser o installa la PWA sui dispositivi supportati. Le funzioni QR principali sono disponibili offline dopo la prima configurazione.</p><h3>Vedi le opzioni di donazione</h3><p>L’app è gratuita. Puoi sostenere volontariamente lo sviluppo di Apps &amp; Games tramite il portale ufficiale.</p><p><a href=\"https://appsandgames.org/#info\" target=\"_blank\" rel=\"noopener noreferrer\"><u>Vedi le opzioni di donazione ↗</u></a></p><h3>Link ufficiali</h3><p><a href=\"/\">Apps &amp; Games</a> · <a href=\"/privacy-policy.html\">Privacy Policy</a></p><figure><img class=\"qr-detail-cover\" src=\"assets/social/qr-code-generator.jpg\" width=\"1200\" height=\"630\" alt=\"QR Code Generator Apps &amp; Games cover\" loading=\"lazy\"></figure>",
        "webinstall": "Installa PWA",
        "webtitle": "Web / PWA",
        "webtext": "Funziona nel browser o come PWA installata. Gli strumenti QR principali funzionano offline dopo la configurazione.",
        "ad": "Spazio pubblicitario — il banner appare solo con il consenso alla pubblicità."
    },
    "es": {
        "title": "QR Code Generator — crea QR gratis y en privado | Apps & Games",
        "description": "Crea QR para Wi-Fi, webs, texto, correo, teléfono, SMS, contactos y ubicaciones GPS. Descarga PNG o SVG en tu navegador.",
        "badge": "APP • CÓDIGO QR • NAVEGADOR",
        "subtitle": "Un escaneo. Infinitas posibilidades.",
        "text": "Crea ocho tipos de QR directamente en tu navegador. Sin cuenta ni envío del contenido QR a servidores; exporta PNG o SVG.",
        "primary": "Abrir QR Code Generator →",
        "back": "Volver a las apps",
        "info": "<h2>Sobre la app</h2><p>Crea QR para redes Wi-Fi, enlaces, texto, correo electrónico, números internacionales, borradores SMS, contactos vCard y ubicaciones GPS.</p><h3>Funciones</h3><ul><li>Ocho tipos de QR</li><li>Descarga PNG/SVG, impresión y copia de imagen cuando se admite</li><li>Seis idiomas: inglés, croata, alemán, italiano, español y francés</li><li>Temas claro, oscuro y sistema; diseño móvil</li></ul><h3>Cómo utilizarla</h3><p>Elige el tipo de QR, introduce los datos y pulsa Generar. Prueba el QR con tu móvil antes de compartirlo o imprimirlo. Para ubicaciones, introduce coordenadas o autoriza la ubicación del dispositivo.</p><h3>Privacidad y seguridad</h3><p>Los QR se generan localmente en el navegador; el generador no ejecuta scripts publicitarios, analíticos ni externos. Solo guarda idioma y tema. La ubicación requiere permiso; Google Maps recibe coordenadas solo si abres el enlace.</p><h3>Web / PWA</h3><p>Úsala en el navegador o instala la PWA en dispositivos compatibles. Las funciones QR básicas están disponibles sin conexión después de la configuración inicial.</p><h3>Ver opciones de donación</h3><p>La app es gratuita. Si quieres, puedes apoyar voluntariamente Apps &amp; Games desde el portal oficial.</p><p><a href=\"https://appsandgames.org/#info\" target=\"_blank\" rel=\"noopener noreferrer\"><u>Ver opciones de donación ↗</u></a></p><h3>Enlaces oficiales</h3><p><a href=\"/\">Apps &amp; Games</a> · <a href=\"/privacy-policy.html\">Privacy Policy</a></p><figure><img class=\"qr-detail-cover\" src=\"assets/social/qr-code-generator.jpg\" width=\"1200\" height=\"630\" alt=\"QR Code Generator Apps &amp; Games cover\" loading=\"lazy\"></figure>",
        "webinstall": "Instalar PWA",
        "webtitle": "Web / PWA",
        "webtext": "Úsala en el navegador o como PWA instalada. Las funciones QR básicas funcionan sin conexión después de configurarla.",
        "ad": "Espacio publicitario — el banner aparece solo si aceptas la publicidad."
    }
},

        "unit-converter": {
            kind: "app",
            name: "Unit Converter",
            hr: {
                title: "Unit Converter — besplatna aplikacija za pretvorbu | Apps & Games",
                description: "Pretvarajte duljinu, masu, volumen, površinu, vrijeme, brzinu, energiju, snagu, podatke i druge mjerne jedinice u višejezičnoj aplikaciji.",
                badge: "APP • KONVERTER • PREGLEDNIK",
                subtitle: "Brze pretvorbe svakodnevnih i tehničkih mjernih jedinica",
                text: "Unit Converter je besplatna aplikacija za preglednik za brze pretvorbe u 17 korisnih kategorija i 115 mjernih jedinica. Na jednom mjestu kombinira svakodnevne, tehničke, energetske i digitalne jedinice u preglednom višejezičnom sučelju.",
                primary: "Otvori Unit Converter →",
                back: "Natrag na aplikacije",
                info: `<h2>Što radi Unit Converter</h2><p>Unesite broj, odaberite početnu i ciljnu jedinicu i pretvorena vrijednost prikazuje se odmah. Oba polja možete uređivati, pa lako računate u oba smjera bez ponovnog postavljanja pretvorbe.</p><p>Aplikacija uključuje duljinu, vrijeme, volumen, površinu, masu, temperaturu, brzinu, energiju, snagu, tlak, kut, frekvenciju, potrošnju goriva, silu, okretni moment, digitalnu pohranu i brzinu prijenosa podataka.</p><h3>Glavne prednosti</h3><ul><li>17 praktičnih kategorija i 115 mjernih jedinica.</li><li>Nazivi jedinica prevedeni su na odabrani jezik sučelja.</li><li>Hrvatski, engleski, njemački, talijanski i španjolski.</li><li>Metričke, imperijalne, tehničke i digitalne pretvorbe.</li><li>Prilagodljiv prikaz za računalo, tablet i mobitel.</li><li>Besplatno bez Apps & Games računa.</li></ul><h3>Primjeri korisnih pretvorbi</h3><p>Možete pretvarati kilometre i milje, kilograme i funte, litre i galone, kvadratne metre i acre, kilovate i KS, bitove i bajtove, joule i kWh, newtone, okretni moment i brzine prijenosa podataka.</p><h3>Kako koristiti aplikaciju</h3><p>Otvorite aplikaciju, odaberite kategoriju i dvije jedinice te unesite vrijednost u bilo koje polje. Jezik sučelja možete promijeniti u bilo kojem trenutku.</p><h3>Privatnost i dostupnost</h3><p>Za Unit Converter nije potreban Apps & Games račun. Izračuni se izvršavaju izravno u pregledniku. Više o analitici, oglašavanju i privatnosti nalazi se u dokumentu <a href="privacy-policy"><u>Pravila privatnosti</u></a>.</p>`
            },
            de: {
                title: "Unit Converter — kostenlose Umrechner-App | Apps & Games",
                description: "Länge, Masse, Volumen, Fläche, Zeit, Geschwindigkeit, Energie, Leistung, Daten und weitere Einheiten kostenlos umrechnen.",
                badge: "APP • UMRECHNER • BROWSER",
                subtitle: "Schnelle Umrechnungen für Alltags- und Technikeinheiten",
                text: "Unit Converter ist eine kostenlose Browser-App für schnelle Umrechnungen in 17 Kategorien mit 115 Einheiten. Sie verbindet Alltags-, Technik-, Energie- und Dateneinheiten in einer übersichtlichen mehrsprachigen Oberfläche.",
                primary: "Unit Converter öffnen →",
                back: "Zurück zu den Apps",
                info: `<h2>Was Unit Converter macht</h2><p>Gib einen Wert ein, wähle Ausgangs- und Zieleinheit und das umgerechnete Ergebnis erscheint sofort. Beide Wertefelder können bearbeitet werden, sodass du ohne neue Einrichtung in beide Richtungen rechnen kannst.</p><p>Enthalten sind Länge, Zeit, Volumen, Fläche, Masse, Temperatur, Geschwindigkeit, Energie, Leistung, Druck, Winkel, Frequenz, Kraftstoffverbrauch, Kraft, Drehmoment, Datenspeicher und Datenübertragungsrate.</p><h3>Die wichtigsten Vorteile</h3><ul><li>17 praktische Kategorien mit 115 Einheiten.</li><li>Alle Einheitsnamen werden mit der gewählten Sprache übersetzt.</li><li>Englisch, Kroatisch, Deutsch, Italienisch und Spanisch.</li><li>Metrische, imperiale, technische und digitale Umrechnungen.</li><li>Responsive Darstellung für Desktop, Tablet und Smartphone.</li><li>Kostenlos ohne Apps-&-Games-Konto.</li></ul><h3>Nützliche Beispiele</h3><p>Rechne Kilometer und Meilen, Kilogramm und Pfund, Liter und Gallonen, Quadratmeter und Acres, Kilowatt und metrische PS, Bits und Bytes, Joule und Kilowattstunden, Newton, Drehmoment sowie Datenraten um.</p><h3>So verwendest du die App</h3><p>Öffne die App, wähle eine Kategorie und zwei Einheiten und gib einen Wert in eines der Felder ein. Die Sprache lässt sich jederzeit ändern.</p><h3>Datenschutz und Verfügbarkeit</h3><p>Für Unit Converter ist kein Apps-&-Games-Konto nötig. Die Berechnungen laufen direkt im Browser. Informationen zu Analyse, Werbung und Datenschutz findest du in der <a href="privacy-policy"><u>Datenschutzerklärung</u></a>.</p>`
            },
            it: {
                title: "Unit Converter — convertitore online gratuito | Apps & Games",
                description: "Converti lunghezza, massa, volume, area, tempo, velocità, energia, potenza, dati e altre unità in un'app multilingue gratuita.",
                badge: "APP • CONVERTITORE • BROWSER",
                subtitle: "Conversioni rapide per unità quotidiane e tecniche",
                text: "Unit Converter è un'app gratuita per browser che offre conversioni rapide in 17 categorie e 115 unità. Riunisce unità quotidiane, tecniche, energetiche e digitali in un'interfaccia chiara e multilingue.",
                primary: "Apri Unit Converter →",
                back: "Torna alle app",
                info: `<h2>Cosa fa Unit Converter</h2><p>Inserisci un numero, scegli l'unità di partenza e quella di destinazione e il valore convertito appare subito. Entrambi i campi sono modificabili, quindi puoi calcolare facilmente in entrambe le direzioni.</p><p>L'app include lunghezza, tempo, volume, area, massa, temperatura, velocità, energia, potenza, pressione, angolo, frequenza, consumo carburante, forza, coppia, memoria digitale e velocità di trasferimento dati.</p><h3>Vantaggi principali</h3><ul><li>17 categorie pratiche con 115 unità.</li><li>Tutti i nomi delle unità seguono la lingua selezionata.</li><li>Inglese, croato, tedesco, italiano e spagnolo.</li><li>Conversioni metriche, imperiali, tecniche e digitali.</li><li>Layout adattabile a desktop, tablet e mobile.</li><li>Gratuito senza account Apps & Games.</li></ul><h3>Esempi utili</h3><p>Converti chilometri e miglia, chilogrammi e libbre, litri e galloni, metri quadrati e acri, kilowatt e cavalli metrici, bit e byte, joule e kilowattora, newton, coppia e velocità dati.</p><h3>Come usarla</h3><p>Apri l'app, scegli una categoria e due unità, poi inserisci un valore in uno dei campi. Puoi cambiare lingua in qualsiasi momento.</p><h3>Privacy e disponibilità</h3><p>Unit Converter non richiede un account Apps & Games. I calcoli avvengono direttamente nel browser. Per analisi, pubblicità e privacy consulta l'<a href="privacy-policy"><u>Informativa sulla privacy</u></a>.</p>`
            },
            es: {
                title: "Unit Converter — conversor online gratuito | Apps & Games",
                description: "Convierte longitud, masa, volumen, área, tiempo, velocidad, energía, potencia, datos y otras unidades en una app multilingüe gratuita.",
                badge: "APP • CONVERSOR • NAVEGADOR",
                subtitle: "Conversiones rápidas para unidades cotidianas y técnicas",
                text: "Unit Converter es una aplicación gratuita para navegador con conversiones rápidas en 17 categorías y 115 unidades. Reúne unidades cotidianas, técnicas, energéticas y digitales en una interfaz clara y multilingüe.",
                primary: "Abrir Unit Converter →",
                back: "Volver a las apps",
                info: `<h2>Qué hace Unit Converter</h2><p>Introduce un número, selecciona la unidad de origen y la de destino y el valor convertido aparece inmediatamente. Ambos campos se pueden editar, por lo que puedes calcular fácilmente en cualquier dirección.</p><p>La app incluye longitud, tiempo, volumen, área, masa, temperatura, velocidad, energía, potencia, presión, ángulo, frecuencia, consumo de combustible, fuerza, par, almacenamiento digital y velocidad de transferencia de datos.</p><h3>Ventajas principales</h3><ul><li>17 categorías prácticas con 115 unidades.</li><li>Los nombres de las unidades se traducen con el idioma seleccionado.</li><li>Inglés, croata, alemán, italiano y español.</li><li>Conversiones métricas, imperiales, técnicas y digitales.</li><li>Diseño adaptable para ordenador, tableta y móvil.</li><li>Uso gratuito sin cuenta de Apps & Games.</li></ul><h3>Ejemplos útiles</h3><p>Convierte kilómetros y millas, kilogramos y libras, litros y galones, metros cuadrados y acres, kilovatios y caballos métricos, bits y bytes, julios y kilovatios-hora, newtons, par y velocidades de datos.</p><h3>Cómo usarla</h3><p>Abre la app, elige una categoría y dos unidades e introduce un valor en cualquiera de los campos. Puedes cambiar el idioma en cualquier momento.</p><h3>Privacidad y disponibilidad</h3><p>Unit Converter no requiere una cuenta de Apps & Games. Los cálculos se realizan directamente en el navegador. Para analítica, publicidad y privacidad consulta la <a href="privacy-policy"><u>Política de privacidad</u></a>.</p>`
            }
        },

        "wizard-chess-3d": {
          "kind": "game",
          "name": "Animated 3D Chess",
          "en": {
            "title": "Animated 3D Chess — Free Chess Game | Apps & Games",
            "description": "Free 3D chess with six AI levels, offline play and private online multiplayer across Web/PWA V1.2.0 and Windows V1.2.0.",
            "badge": "GAME • 3D • STRATEGY",
            "subtitle": "3D chess for Web/PWA and Windows — online multiplayer and rematches in V1.2.0",
            "text": "Challenge six AI levels, play locally or create a private online room with a friend using Web/PWA V1.2.0 or Windows V1.2.0. Offline modes remain available. Enjoy rematches with automatic color swaps. Windows V1.2.0 also improves reconnection and offers Check for updates in Info.",
            "primary": "Play Animated 3D Chess →",
            "back": "Back to Games",
            "info": "<h2>How to play</h2><p>Choose a computer level or two players on one device; select a piece and a legal destination.</p><h3>Game features</h3><ul><li>Six AI levels, including bundled local Stockfish at level 6</li><li>Two players on one device with optional camera flip</li><li>Legal chess rules, undo, save and load</li><li>Five languages, installable PWA</li></ul><h3>Online Multiplayer — Web/PWA V1.2.0 and Windows V1.2.0</h3><p>Play across browsers and Windows PCs: White creates a private room and shares its 10-character code; Black joins. Both players need internet for online play. No Apps & Games account is required. Both Web/PWA V1.2.0 and Windows V1.2.0 support online multiplayer.</p><p>Rematches with automatic color swaps require both players to use a V1.2-compatible client.</p><p>Enjoy rematches with automatic color swaps. Windows V1.2.0 also improves reconnection and offers Check for updates in Info.</p><figure><img src=\"assets/images/wizard-chess-3d-cover.png\" alt=\"Animated 3D Chess board\" loading=\"lazy\" style=\"width:100%;height:auto;border-radius:14px\"><figcaption>Animated 3D Chess</figcaption></figure><figure><img src=\"assets/images/wizard-chess-3d-side.png\" alt=\"Animated 3D Chess side perspective\" loading=\"lazy\" style=\"width:100%;height:auto;border-radius:14px\"></figure><h3>Offline and installation</h3><p>After a complete first load, core chess modes and 3D models work offline. Stockfish level 6 also requires its engine files to be cached while online.</p><p><a href=\"privacy-policy#animated-3d-chess\"><u>Privacy Policy</u></a></p>"
          },
          "hr": {
            "title": "Animated 3D Chess — besplatni 3D šah | Apps & Games",
            "description": "Besplatni 3D šah sa šest AI razina, offline igrom i online multiplayerom za Web/PWA V1.2.0 i Windows V1.2.0.",
            "badge": "IGRA • 3D • STRATEGIJA",
            "subtitle": "3D šah za Web/PWA i Windows — online partije i revanš u V1.2.0",
            "text": "Igrajte protiv šest AI razina, lokalno ili online s prijateljem putem Web/PWA V1.2.0 ili Windows V1.2.0. Offline način rada ostaje dostupan. Uživajte u revanšu uz automatsku zamjenu boja. Windows V1.2.0 donosi i poboljšano ponovno povezivanje te provjeru ažuriranja u Info kartici.",
            "primary": "Igraj Animated 3D Chess →",
            "back": "Natrag na igre",
            "info": "<h2>Kako igrati</h2><p>Odaberite razinu računala ili lokalna dva igrača, zatim figuru i dopušteno polje.</p><h3>Funkcije igre</h3><ul><li>Šest AI razina, uključujući lokalni Stockfish na razini 6</li><li>Dva igrača na istom uređaju uz opcionalno okretanje kamere</li><li>Šahovska pravila, poništavanje, spremanje i učitavanje</li><li>Pet jezika, instalacijska PWA</li></ul><h3>Online Multiplayer — Web/PWA V1.2.0 i Windows V1.2.0</h3><p>Igrajte s prijateljem između preglednika i Windows računala: bijeli stvara privatnu sobu i dijeli 10-znakovni kod, a crni se pridružuje. Za online igru potreban je internet, ali nije potreban Apps & Games račun. Online multiplayer podržavaju Web/PWA V1.2.0 i Windows V1.2.0.</p><p>Revanš uz automatsku zamjenu boja zahtijeva da oba igrača koriste klijent kompatibilan s V1.2.</p><p>Uživajte u revanšu uz automatsku zamjenu boja. Windows V1.2.0 donosi i poboljšano ponovno povezivanje te provjeru ažuriranja u Info kartici.</p><figure><img src=\"assets/images/wizard-chess-3d-cover.png\" alt=\"Animated 3D Chess board\" loading=\"lazy\" style=\"width:100%;height:auto;border-radius:14px\"><figcaption>Animated 3D Chess</figcaption></figure><figure><img src=\"assets/images/wizard-chess-3d-side.png\" alt=\"Animated 3D Chess side perspective\" loading=\"lazy\" style=\"width:100%;height:auto;border-radius:14px\"></figure><h3>Offline igranje i instalacija</h3><p>Nakon prvog potpunog učitavanja, osnovna igra i 3D modeli rade offline. Stockfish razina 6 zahtijeva prethodno učitane datoteke motora.</p><p><a href=\"privacy-policy#animated-3d-chess\"><u>Privacy Policy</u></a></p>"
          },
          "de": {
            "title": "Animated 3D Chess — kostenloses 3D-Schach | Apps & Games",
            "description": "Kostenloses 3D-Schach mit sechs KI-Stufen, Offline-Spiel und privaten Online-Partien in Web/PWA V1.2.0 und Windows V1.2.0.",
            "badge": "SPIEL • 3D • STRATEGIE",
            "subtitle": "3D-Schach für Web/PWA und Windows — Online-Partien und Revanchen in V1.2.0",
            "text": "Spiele gegen sechs KI-Stufen, lokal oder online mit Freunden per Web/PWA V1.2.0 oder Windows V1.2.0. Offline-Modi bleiben verfügbar. Spiele Revanchen mit automatischem Farbwechsel. Windows V1.2.0 verbessert zudem die Wiederverbindung und bietet eine Update-Prüfung unter Info.",
            "primary": "Animated 3D Chess spielen →",
            "back": "Zurück zu den Spielen",
            "info": "<h2>Spielanleitung</h2><p>Wähle eine Computerstufe oder zwei Spieler, dann eine Figur und ein legales Zielfeld.</p><h3>Spielfunktionen</h3><ul><li>Sechs KI-Stufen einschließlich lokaler Stockfish-Engine auf Stufe 6</li><li>Zwei Spieler an einem Gerät mit optionalem Kamerawechsel</li><li>Schachregeln, Rücknahme, Speichern und Laden</li><li>Fünf Sprachen, installierbare PWA</li></ul><h3>Online-Multiplayer — Web/PWA V1.2.0 und Windows V1.2.0</h3><p>Spiele zwischen Browser und Windows-PC: Weiß erstellt einen privaten Raum mit 10-stelligem Code, Schwarz tritt bei. Beide benötigen Internet für Online-Partien; ein Apps & Games-Konto ist nicht nötig. Web/PWA V1.2.0 und Windows V1.2.0 unterstützen Online-Multiplayer.</p><p>Revanchen mit automatischem Farbwechsel erfordern bei beiden Spielern einen V1.2-kompatiblen Client.</p><p>Spiele Revanchen mit automatischem Farbwechsel. Windows V1.2.0 verbessert zudem die Wiederverbindung und bietet eine Update-Prüfung unter Info.</p><figure><img src=\"assets/images/wizard-chess-3d-cover.png\" alt=\"Animated 3D Chess board\" loading=\"lazy\" style=\"width:100%;height:auto;border-radius:14px\"><figcaption>Animated 3D Chess</figcaption></figure><figure><img src=\"assets/images/wizard-chess-3d-side.png\" alt=\"Animated 3D Chess side perspective\" loading=\"lazy\" style=\"width:100%;height:auto;border-radius:14px\"></figure><h3>Offline und Installation</h3><p>Nach dem vollständigen ersten Laden funktionieren das Grundspiel und die 3D-Modelle offline. Stockfish Stufe 6 benötigt zuvor geladene Engine-Dateien.</p><p><a href=\"privacy-policy#animated-3d-chess\"><u>Privacy Policy</u></a></p>"
          },
          "it": {
            "title": "Animated 3D Chess — scacchi 3D gratis | Apps & Games",
            "description": "Scacchi 3D gratis con sei livelli IA, gioco offline e partite online private su Web/PWA V1.2.0 e Windows V1.2.0.",
            "badge": "GIOCO • 3D • STRATEGIA",
            "subtitle": "Scacchi 3D per Web/PWA e Windows — multiplayer online e rivincite in V1.2.0",
            "text": "Sfida sei livelli IA, gioca in locale o online con gli amici tramite Web/PWA V1.2.0 o Windows V1.2.0. Le modalità offline restano disponibili. Gioca rivincite con cambio automatico dei colori. Windows V1.2.0 migliora anche la riconnessione e offre il controllo degli aggiornamenti in Info.",
            "primary": "Gioca a Animated 3D Chess →",
            "back": "Torna ai giochi",
            "info": "<h2>Come si gioca</h2><p>Scegli un livello del computer o due giocatori, quindi seleziona un pezzo e una casa legale.</p><h3>Funzioni</h3><ul><li>Sei livelli IA con Stockfish locale al livello 6</li><li>Due giocatori sullo stesso dispositivo con rotazione opzionale</li><li>Regole degli scacchi, annullamento, salvataggio e caricamento</li><li>Cinque lingue, PWA installabile</li></ul><h3>Multiplayer online — Web/PWA V1.2.0 e Windows V1.2.0</h3><p>Gioca tra browser e PC Windows: il Bianco crea una stanza privata e condivide il codice di 10 caratteri, il Nero entra. Serve Internet, ma non un account Apps & Games. Il multiplayer online è disponibile su Web/PWA V1.2.0 e Windows V1.2.0.</p><p>La rivincita con cambio automatico dei colori richiede un client compatibile con V1.2 per entrambi i giocatori.</p><p>Gioca rivincite con cambio automatico dei colori. Windows V1.2.0 migliora anche la riconnessione e offre il controllo degli aggiornamenti in Info.</p><figure><img src=\"assets/images/wizard-chess-3d-cover.png\" alt=\"Animated 3D Chess board\" loading=\"lazy\" style=\"width:100%;height:auto;border-radius:14px\"><figcaption>Animated 3D Chess</figcaption></figure><figure><img src=\"assets/images/wizard-chess-3d-side.png\" alt=\"Animated 3D Chess side perspective\" loading=\"lazy\" style=\"width:100%;height:auto;border-radius:14px\"></figure><h3>Offline e installazione</h3><p>Dopo il primo caricamento completo, il gioco base e i modelli 3D funzionano offline. Stockfish livello 6 richiede prima il download dei file del motore.</p><p><a href=\"privacy-policy#animated-3d-chess\"><u>Privacy Policy</u></a></p>"
          },
          "es": {
            "title": "Animated 3D Chess — ajedrez 3D gratis | Apps & Games",
            "description": "Ajedrez 3D gratis con seis niveles de IA, juego sin conexión y partidas online privadas en Web/PWA V1.2.0 y Windows V1.2.0.",
            "badge": "JUEGO • 3D • ESTRATEGIA",
            "subtitle": "Ajedrez 3D para Web/PWA y Windows — partidas online y revanchas en V1.2.0",
            "text": "Juega contra seis niveles de IA, localmente o en línea con amigos desde Web/PWA V1.2.0 o Windows V1.2.0. Los modos sin conexión siguen disponibles. Disfruta de revanchas con cambio automático de colores. Windows V1.2.0 también mejora la reconexión y permite buscar actualizaciones en Info.",
            "primary": "Jugar a Animated 3D Chess →",
            "back": "Volver a los juegos",
            "info": "<h2>Cómo jugar</h2><p>Elige un nivel del ordenador o dos jugadores, después una pieza y una casilla legal.</p><h3>Funciones del juego</h3><ul><li>Seis niveles IA con Stockfish local en el nivel 6</li><li>Dos jugadores en un dispositivo con giro opcional de cámara</li><li>Reglas del ajedrez, deshacer, guardar y cargar</li><li>Cinco idiomas, PWA instalable</li></ul><h3>Multijugador online — Web/PWA V1.2.0 y Windows V1.2.0</h3><p>Juega entre navegadores y equipos Windows: las blancas crean una sala privada y comparten su código de 10 caracteres; las negras se unen. Ambos necesitan Internet, pero no una cuenta de Apps & Games. Web/PWA V1.2.0 y Windows V1.2.0 admiten partidas en línea.</p><p>La revancha con cambio automático de colores requiere que ambos jugadores utilicen un cliente compatible con V1.2.</p><p>Disfruta de revanchas con cambio automático de colores. Windows V1.2.0 también mejora la reconexión y permite buscar actualizaciones en Info.</p><figure><img src=\"assets/images/wizard-chess-3d-cover.png\" alt=\"Animated 3D Chess board\" loading=\"lazy\" style=\"width:100%;height:auto;border-radius:14px\"><figcaption>Animated 3D Chess</figcaption></figure><figure><img src=\"assets/images/wizard-chess-3d-side.png\" alt=\"Animated 3D Chess side perspective\" loading=\"lazy\" style=\"width:100%;height:auto;border-radius:14px\"></figure><h3>Sin conexión e instalación</h3><p>Tras una primera carga completa, las funciones básicas y los modelos 3D funcionan sin conexión. Stockfish nivel 6 requiere precargar los archivos del motor.</p><p><a href=\"privacy-policy#animated-3d-chess\"><u>Privacy Policy</u></a></p>"
          }
        },

        "tetris": {
            kind: "game",
            name: "Tetris",
            hr: {
                title: "Tetris — besplatna igra za preglednik | Apps & Games",
                description: "Saznajte više o besplatnoj Tetris igri za preglednik s modernim neonskim sučeljem i klasičnim slaganjem padajućih blokova.",
                badge: "IGRA • SLAGALICA • PREGLEDNIK",
                subtitle: "Klasično slaganje padajućih blokova u modernom sučelju",
                text: "Ova verzija Tetrisa za preglednik zadržava poznatu ideju: pomičite i rotirajte padajuće figure, popunjavajte vodoravne redove i spriječite da se polje napuni. Moderna neonska izvedba prilagođena je brzom igranju na računalu i mobilnim uređajima.",
                primary: "Igraj Tetris →",
                back: "Natrag na igre",
                info: `<h2>Kako igrati</h2><p>Različiti oblici blokova padaju jedan po jedan. Cilj je pomicati i rotirati svaki komad tako da nastanu potpuni vodoravni redovi. Popunjeni red nestaje i oslobađa prostor. Igra završava kada naslagani blokovi dosegnu vrh.</p><p>Izazov raste dok planirate nekoliko poteza unaprijed, izbjegavate rupe i održavate polje urednim.</p><h3>Što sučelje nudi</h3><ul><li>Jasno glavno polje s modernim neonskim izgledom.</li><li>Rezultat i informacije o igri uz polje.</li><li>Pregled sljedeće figure.</li><li>Prilagodljiv raspored za manje zaslone.</li><li>Kontrole na zaslonu na podržanim mobilnim uređajima.</li></ul><h3>Igranje na računalu i mobitelu</h3><p>Na računalu se igra oslanja na tipkovnicu radi brzog pomicanja i rotacije. Na uređajima na dodir mogu se koristiti kontrole na zaslonu. Točan raspored može ovisiti o veličini zaslona.</p><h3>Savjeti za strategiju</h3><p>Pokušajte održavati naslagane blokove što ravnijima, izbjegavajte zatvorene rupe i ostavite prostor za duge figure. Pregled sljedećeg komada može biti presudan kada se polje počne puniti.</p><h3>Odmah u pregledniku</h3><p>Igra radi izravno u pregledniku i ne zahtijeva Apps & Games račun. Otvorite je gumbom iznad i započnite novu partiju kad god želite.</p><p>Za analitiku, oglase i privatnost pogledajte <a href="privacy-policy"><u>Pravila privatnosti</u></a>.</p>`
            },
            de: {
                title: "Tetris — kostenloses Browserspiel | Apps & Games",
                description: "Mehr über das kostenlose Tetris-Browserspiel mit moderner Neonoberfläche und klassischem Falling-Block-Spielprinzip erfahren.",
                badge: "SPIEL • PUZZLE • BROWSER",
                subtitle: "Klassisches Falling-Block-Spiel mit moderner Browseroberfläche",
                text: "Diese Browser-Version von Tetris behält das bekannte Prinzip bei: fallende Steine bewegen und drehen, horizontale Reihen vervollständigen und verhindern, dass sich das Spielfeld bis oben füllt. Die moderne Neonoberfläche ist für schnelles Spielen auf Desktop und Mobilgeräten ausgelegt.",
                primary: "Tetris spielen →",
                back: "Zurück zu den Spielen",
                info: `<h2>So wird gespielt</h2><p>Verschiedene Blockformen fallen nacheinander ins Spielfeld. Du bewegst und drehst sie so, dass vollständige horizontale Reihen entstehen. Eine volle Reihe verschwindet und schafft Platz. Das Spiel endet, wenn der Stapel den oberen Rand erreicht.</p><p>Die Herausforderung steigt, wenn du mehrere Züge vorausplanst, schwierige Lücken vermeidest und das Feld übersichtlich hältst.</p><h3>Was die Oberfläche bietet</h3><ul><li>Übersichtliches Hauptspielfeld im modernen Neonstil.</li><li>Punkte und Spielinformationen neben dem Feld.</li><li>Vorschau auf den nächsten Stein.</li><li>Responsive Anpassung für kleinere Bildschirme.</li><li>Bildschirmsteuerung auf unterstützten Mobilgeräten.</li></ul><h3>Desktop und Mobil</h3><p>Auf Desktop und Laptop erfolgt die schnelle Steuerung über die Tastatur. Auf Touch-Geräten stehen je nach Layout Bildschirmtasten zur Verfügung. Die genaue Position kann je nach Bildschirmgrösse variieren.</p><h3>Strategietipps</h3><p>Halte den Stapel möglichst flach, vermeide eingeschlossene Löcher und lasse Platz für lange Steine. Ein Blick auf die Vorschau hilft besonders, wenn das Feld voller wird.</p><h3>Sofort im Browser spielen</h3><p>Das Spiel läuft direkt im Browser und benötigt kein Apps-&-Games-Konto. Öffne es mit der Schaltfläche oben und starte jederzeit eine neue Runde.</p><p>Informationen zu Analyse, Werbung und Datenschutz findest du in der <a href="privacy-policy"><u>Datenschutzerklärung</u></a>.</p>`
            },
            it: {
                title: "Tetris — gioco gratuito per browser | Apps & Games",
                description: "Scopri il Tetris gratuito per browser con interfaccia neon moderna e classico gameplay a blocchi cadenti.",
                badge: "GIOCO • PUZZLE • BROWSER",
                subtitle: "Blocchi cadenti classici con una moderna interfaccia browser",
                text: "Questa versione di Tetris per browser mantiene l'idea classica: sposta e ruota i pezzi, completa le righe orizzontali e impedisci che il campo si riempia. La presentazione neon moderna è pensata per partite rapide su desktop e dispositivi mobili.",
                primary: "Gioca a Tetris →",
                back: "Torna ai giochi",
                info: `<h2>Come si gioca</h2><p>Forme diverse cadono nel campo una alla volta. Devi spostarle e ruotarle per creare righe orizzontali complete. Una riga completa scompare e libera spazio. La partita finisce quando i blocchi raggiungono la parte alta del campo.</p><p>La difficoltà cresce quando devi pianificare più mosse, evitare buchi e mantenere l'area ordinata.</p><h3>Cosa offre l'interfaccia</h3><ul><li>Campo di gioco chiaro con stile neon moderno.</li><li>Punteggio e informazioni accanto all'area di gioco.</li><li>Anteprima del pezzo successivo.</li><li>Layout adattabile agli schermi piccoli.</li><li>Controlli su schermo sui dispositivi supportati.</li></ul><h3>Desktop e mobile</h3><p>Su desktop e laptop il gioco usa la tastiera per movimenti e rotazioni veloci. Sui dispositivi touch sono disponibili controlli a schermo quando supportati.</p><h3>Consigli di strategia</h3><p>Mantieni la pila il più possibile piatta, evita buchi chiusi e lascia spazio ai pezzi lunghi. Controllare il pezzo successivo può fare la differenza quando il campo si riempie.</p><h3>Gioca subito nel browser</h3><p>Il gioco funziona direttamente nel browser e non richiede un account Apps & Games. Aprilo con il pulsante in alto e inizia una nuova partita.</p><p>Per analisi, pubblicità e privacy consulta l'<a href="privacy-policy"><u>Informativa sulla privacy</u></a>.</p>`
            },
            es: {
                title: "Tetris — juego gratuito para navegador | Apps & Games",
                description: "Descubre el Tetris gratuito para navegador con interfaz de neón moderna y el clásico juego de bloques que caen.",
                badge: "JUEGO • PUZLE • NAVEGADOR",
                subtitle: "Bloques clásicos con una moderna interfaz para navegador",
                text: "Esta versión de Tetris para navegador mantiene la idea conocida: mueve y gira las piezas, completa líneas horizontales y evita que el tablero se llene. La presentación de neón está diseñada para partidas rápidas en ordenador y dispositivos móviles.",
                primary: "Jugar a Tetris →",
                back: "Volver a los juegos",
                info: `<h2>Cómo jugar</h2><p>Diferentes formas caen al tablero una por una. Tu objetivo es mover y girar cada pieza para completar líneas horizontales. Una línea completa desaparece y crea más espacio. La partida termina cuando los bloques alcanzan la parte superior.</p><p>El reto aumenta al planificar varios movimientos, evitar huecos difíciles y mantener el tablero ordenado.</p><h3>Qué ofrece la interfaz</h3><ul><li>Tablero claro con estilo de neón moderno.</li><li>Puntuación e información junto al área de juego.</li><li>Vista previa de la siguiente pieza.</li><li>Diseño adaptable para pantallas pequeñas.</li><li>Controles en pantalla en dispositivos compatibles.</li></ul><h3>Ordenador y móvil</h3><p>En ordenador se usa el teclado para mover y girar rápidamente. En dispositivos táctiles pueden aparecer controles en pantalla. La posición exacta depende del tamaño del dispositivo.</p><h3>Consejos de estrategia</h3><p>Intenta mantener la pila plana, evita huecos cerrados y deja espacio para las piezas largas. Mirar la siguiente pieza ayuda mucho cuando el tablero empieza a llenarse.</p><h3>Juega directamente en el navegador</h3><p>El juego funciona en el navegador y no requiere una cuenta de Apps & Games. Ábrelo con el botón superior y empieza una nueva partida cuando quieras.</p><p>Para analítica, publicidad y privacidad consulta la <a href="privacy-policy"><u>Política de privacidad</u></a>.</p>`
            }
        },

        "ufo-invaders": {
            kind: "game",
            name: "UFO Invaders: Neon Defense",
            hr: {
                title: "UFO Invaders: Neon Defense — besplatna igra | Apps & Games",
                description: "Saznajte više o UFO Invaders: Neon Defense, besplatnoj neonskoj arkadnoj pucačini s valovima neprijatelja, bunkerima i bonusima.",
                badge: "IGRA • ARKADNA • PUCAČINA",
                subtitle: "Obranite Zemlju od sve opasnijih valova neprijatelja",
                text: "UFO Invaders: Neon Defense je moderna arkadna pucačina za preglednik nadahnuta klasičnim igrama obrane od svemirskih napadača. Upravljate obrambenim brodom, gađate neprijatelje koji se spuštaju, koristite bunkere kao zaklon i skupljate bonuse dok borba postaje sve intenzivnija.",
                primary: "Igraj UFO Invaders →",
                back: "Natrag na igre",
                info: `<h2>Arkadna obrana u modernom neonskom stilu</h2><p>Glavni cilj je jednostavan: preživite svaki val i spriječite napadače da preplave vaš položaj. Neprijatelji se kreću u formaciji, ali postaju opasniji kako val napreduje, pa treba kombinirati napad i pažljivo kretanje.</p><p>Tamna svemirska pozadina i svijetli neonski efekti pomažu da projektili, neprijatelji, obrambeni objekti i status budu jasno vidljivi.</p><h3>Elementi igre</h3><ul><li>Više valova neprijateljskih UFO i alien jedinica.</li><li>Kretanje igrača i brzo arkadno pucanje.</li><li>Bunkeri za privremenu zaštitu.</li><li>Bonusi koji mogu promijeniti tijek vala.</li><li>Prikaz rezultata, života i ostalih podataka.</li><li>Tipkovnica na računalu i dodirne kontrole na podržanim mobilnim uređajima.</li></ul><h3>Korištenje bunkera</h3><p>Bunkeri pomažu kada je neprijateljsku vatru teško izbjeći, ali nisu trajna zaštita. Pametno korištenje može kupiti dovoljno vremena za čišćenje opasnog dijela formacije.</p><h3>Bonusi i preživljavanje</h3><p>Bonusi mogu privremeno pojačati napad ili obranu. Najbolji trenutak ovisi o trenutnom valu, količini neprijateljske vatre i prostoru za manevar.</p><h3>Kontrole i uređaji</h3><p>Igra je prilagođena tipkovnici na računalu i vidljivim dodirnim kontrolama na podržanim telefonima i tabletima. Dostupne su i funkcije poput pauze.</p><h3>Igrajte izravno u pregledniku</h3><p>Apps & Games račun nije potreban. Otvorite igru gumbom iznad i odmah započnite.</p><p>Za analitiku, oglase i privatnost pogledajte <a href="privacy-policy"><u>Pravila privatnosti</u></a>.</p>`
            },
            de: {
                title: "UFO Invaders: Neon Defense — kostenloses Browserspiel | Apps & Games",
                description: "Mehr über UFO Invaders: Neon Defense erfahren, einen kostenlosen Neon-Arcade-Shooter mit Gegnerwellen, Bunkern und Power-ups.",
                badge: "SPIEL • ARCADE • SHOOTER",
                subtitle: "Verteidige die Erde gegen immer gefährlichere Gegnerwellen",
                text: "UFO Invaders: Neon Defense ist ein moderner Browser-Arcade-Shooter, inspiriert von klassischen Alien-Verteidigungsspielen. Du steuerst ein Verteidigungsfahrzeug, schiesst auf herabkommende Gegner, nutzt Bunker als Deckung und sammelst Power-ups, während die Schlacht immer intensiver wird.",
                primary: "UFO Invaders spielen →",
                back: "Zurück zu den Spielen",
                info: `<h2>Arcade-Verteidigung im modernen Neonstil</h2><p>Das Ziel ist leicht zu verstehen: Überstehe jede Welle und verhindere, dass die Invasoren deine Position überwältigen. Die Gegner bewegen sich als Formation und werden im Verlauf einer Welle gefährlicher.</p><p>Dunkler Weltraum und helle Neon-Effekte sorgen dafür, dass Geschosse, Gegner, Schutzobjekte und Statusanzeigen gut zu erkennen bleiben.</p><h3>Spielelemente</h3><ul><li>Mehrere Wellen feindlicher UFO- und Alien-Gegner.</li><li>Schnelle Bewegung und Arcade-Schüsse.</li><li>Bunker als vorübergehender Schutz.</li><li>Sammelbare Power-ups und Boni.</li><li>Punkte, Leben und weitere Informationen im Interface.</li><li>Tastatur am Desktop und Touch-Steuerung auf unterstützten Mobilgeräten.</li></ul><h3>Bunker richtig nutzen</h3><p>Bunker helfen bei dichtem Gegnerfeuer, sind aber kein dauerhafter Schutz. Kluge Nutzung kann genug Zeit schaffen, um einen gefährlichen Teil der Formation auszuschalten.</p><h3>Power-ups und Überleben</h3><p>Power-ups können Angriff oder Verteidigung vorübergehend verbessern. Der beste Zeitpunkt hängt von Welle, Gegnerfeuer und verfügbarem Bewegungsraum ab.</p><h3>Steuerung und Geräte</h3><p>Das Spiel unterstützt Tastatursteuerung am Desktop und sichtbare Touch-Steuerung auf geeigneten Smartphones und Tablets. Eine Pausefunktion erleichtert längere Runden.</p><h3>Direkt im Browser spielen</h3><p>Ein Apps-&-Games-Konto ist nicht erforderlich. Öffne das Spiel mit der Schaltfläche oben und starte sofort.</p><p>Informationen zu Analyse, Werbung und Datenschutz findest du in der <a href="privacy-policy"><u>Datenschutzerklärung</u></a>.</p>`
            },
            it: {
                title: "UFO Invaders: Neon Defense — gioco gratuito | Apps & Games",
                description: "Scopri UFO Invaders: Neon Defense, uno sparatutto arcade neon gratuito con ondate di nemici, bunker e potenziamenti.",
                badge: "GIOCO • ARCADE • SPARATUTTO",
                subtitle: "Difendi la Terra da ondate di nemici sempre più pericolose",
                text: "UFO Invaders: Neon Defense è un moderno sparatutto arcade per browser ispirato ai classici giochi di difesa dagli alieni. Controlli un mezzo difensivo, spari ai nemici in discesa, usi i bunker come copertura e raccogli potenziamenti mentre la battaglia diventa più intensa.",
                primary: "Gioca a UFO Invaders →",
                back: "Torna ai giochi",
                info: `<h2>Difesa arcade con stile neon moderno</h2><p>L'obiettivo è semplice: sopravvivere a ogni ondata e impedire agli invasori di sopraffare la posizione difensiva. I nemici si muovono in formazione e diventano più minacciosi durante l'ondata.</p><p>Lo sfondo spaziale scuro e gli effetti neon aiutano a distinguere proiettili, nemici, difese e informazioni di stato.</p><h3>Elementi di gioco</h3><ul><li>Più ondate di UFO e nemici alieni.</li><li>Movimento rapido e tiro arcade.</li><li>Bunker per protezione temporanea.</li><li>Potenziamenti e bonus raccoglibili.</li><li>Punteggio, vite e altre informazioni nell'interfaccia.</li><li>Tastiera su desktop e controlli touch sui dispositivi supportati.</li></ul><h3>Uso dei bunker</h3><p>I bunker sono utili quando il fuoco nemico è difficile da evitare, ma non offrono protezione permanente. Usarli bene può dare il tempo necessario per eliminare una zona pericolosa.</p><h3>Potenziamenti e sopravvivenza</h3><p>I bonus possono migliorare temporaneamente attacco o difesa. Il momento migliore dipende dall'ondata, dal fuoco nemico e dallo spazio per muoversi.</p><h3>Controlli e dispositivi</h3><p>Il gioco supporta la tastiera su desktop e controlli touch visibili su telefoni e tablet compatibili, oltre alla pausa.</p><h3>Gioca nel browser</h3><p>Non serve un account Apps & Games. Apri il gioco con il pulsante qui sopra e inizia subito.</p><p>Per analisi, pubblicità e privacy consulta l'<a href="privacy-policy"><u>Informativa sulla privacy</u></a>.</p>`
            },
            es: {
                title: "UFO Invaders: Neon Defense — juego gratuito | Apps & Games",
                description: "Descubre UFO Invaders: Neon Defense, un shooter arcade de neón gratuito con oleadas, búnkeres y potenciadores.",
                badge: "JUEGO • ARCADE • DISPAROS",
                subtitle: "Defiende la Tierra de oleadas de enemigos cada vez más peligrosas",
                text: "UFO Invaders: Neon Defense es un shooter arcade moderno para navegador inspirado en los clásicos juegos de defensa contra alienígenas. Controlas una nave defensiva, disparas a los enemigos que descienden, utilizas búnkeres como cobertura y recoges potenciadores mientras la batalla se intensifica.",
                primary: "Jugar a UFO Invaders →",
                back: "Volver a los juegos",
                info: `<h2>Defensa arcade con un aspecto de neón moderno</h2><p>El objetivo es sencillo: sobrevivir a cada oleada y evitar que los invasores superen tu posición defensiva. Los enemigos se mueven en formación y se vuelven más peligrosos a medida que avanza la oleada.</p><p>El fondo espacial oscuro y los efectos de neón ayudan a distinguir proyectiles, enemigos, defensas e información de estado.</p><h3>Elementos del juego</h3><ul><li>Varias oleadas de UFO y enemigos alienígenas.</li><li>Movimiento rápido y disparos arcade.</li><li>Búnkeres para protección temporal.</li><li>Potenciadores y bonificaciones.</li><li>Puntuación, vidas y otra información visible.</li><li>Teclado en ordenador y controles táctiles en dispositivos compatibles.</li></ul><h3>Uso de los búnkeres</h3><p>Los búnkeres ayudan cuando el fuego enemigo es difícil de evitar, pero no son una protección permanente. Usarlos bien puede darte el tiempo necesario para limpiar una zona peligrosa.</p><h3>Potenciadores y supervivencia</h3><p>Los potenciadores pueden mejorar temporalmente el ataque o la defensa. El mejor momento depende de la oleada, el fuego enemigo y el espacio disponible para maniobrar.</p><h3>Controles y dispositivos</h3><p>El juego admite teclado en ordenador y controles táctiles visibles en móviles y tabletas compatibles, además de funciones como pausa.</p><h3>Juega directamente en el navegador</h3><p>No necesitas una cuenta de Apps & Games. Abre el juego con el botón superior y empieza inmediatamente.</p><p>Para analítica, publicidad y privacidad consulta la <a href="privacy-policy"><u>Política de privacidad</u></a>.</p>`
            }
        },

        "phoenix-arcade": {
            kind: "game",
            name: "Phoenix Arcade",
            hr: {
                title: "Phoenix Arcade — besplatna igra za preglednik | Apps & Games",
                description: "Saznajte više o Phoenix Arcade, besplatnoj pucačini s Phoenix neprijateljima, bonusima, valovima i modernim arkadnim izgledom.",
                badge: "IGRA • ARKADNA • BONUSI",
                subtitle: "Obranite posljednja zvjezdana vrata od Phoenix neprijatelja",
                text: "Phoenix Arcade je brza pucačina za preglednik zasnovana na valovima, pokretnim neprijateljskim formacijama i iznenadnim napadima obrušavanjem. Cilj je zadržati obrambeni položaj, uništavati Phoenix neprijatelje i koristiti prikupljene bonuse za preživljavanje sve težih razina.",
                primary: "Igraj Phoenix Arcade →",
                back: "Natrag na igre",
                info: `<h2>Svemirska borba u valovima</h2><p>Phoenix Arcade spaja klasično pucanje na fiksnom ekranu s dinamičnijim kretanjem neprijatelja. Neki ostaju u formaciji, dok se drugi odvajaju i obrušavaju prema igraču.</p><p>Moderan neonski izgled zadržava jasne kontrole i jednostavan cilj: preživjeti val, uništiti što više neprijatelja i iskoristiti bonuse prije sljedećeg težeg napada.</p><h3>Glavne značajke</h3><ul><li>Phoenix neprijatelji koji se obrušavaju i mijenjaju obrasce napada.</li><li>Napredovanje kroz valove s rastućim pritiskom.</li><li>Bonusi koji mogu ojačati napad ili obranu.</li><li>Brzo vodoravno kretanje i arkadno pucanje.</li><li>Rezultat i status prikazani tijekom igre.</li><li>Igranje u pregledniku bez Apps & Games računa.</li></ul><h3>Bonusi</h3><p>Bonusi mogu privremeno promijeniti način igre. Jače oružje pomaže pri čišćenju guste formacije, a obrambeni bonus pruža zaštitu tijekom težih napada.</p><h3>Kako dulje preživjeti</h3><p>Pratite neprijatelje koji napuštaju formaciju, ne ostajte predugo na istom mjestu i prvo uklanjajte opasne napadače. Održavanje prostora za kretanje često je važnije od svakog mogućeg pogotka.</p><h3>Kontrole i prikaz</h3><p>Igra je prilagođena izravnom igranju u pregledniku, s tipkovnicom na računalu i responzivnim rasporedom na manjim zaslonima. Zvuk, pauza i puni zaslon pomažu prilagoditi iskustvo uređaju.</p><h3>Počnite igrati</h3><p>Otvorite Phoenix Arcade gumbom iznad. Igra radi online u kompatibilnom pregledniku bez zasebne instalacije.</p><p>Za analitiku, oglase i privatnost pogledajte <a href="privacy-policy"><u>Pravila privatnosti</u></a>.</p>`
            },
            de: {
                title: "Phoenix Arcade — kostenloses Browserspiel | Apps & Games",
                description: "Mehr über Phoenix Arcade erfahren, einen kostenlosen Browser-Shooter mit tauchenden Phoenix-Gegnern, Power-ups und Wellen.",
                badge: "SPIEL • ARCADE • POWER-UPS",
                subtitle: "Verteidige das letzte Sternentor gegen tauchende Phoenix-Gegner",
                text: "Phoenix Arcade ist ein schneller Browser-Shooter mit Wellenkämpfen, beweglichen Gegnerformationen und plötzlichen Sturzangriffen. Deine Aufgabe ist es, die Verteidigung zu halten, Phoenix-Gegner zu zerstören und gesammelte Boni zu nutzen, um immer schwierigere Abschnitte zu überstehen.",
                primary: "Phoenix Arcade spielen →",
                back: "Zurück zu den Spielen",
                info: `<h2>Weltraumkampf in Wellen</h2><p>Phoenix Arcade verbindet klassisches Fixed-Screen-Shooting mit dynamischeren Gegnerbewegungen. Einige Gegner bleiben in Formation, andere lösen sich und stürzen auf den Spieler zu.</p><p>Die moderne Neonoptik hält Steuerung und Ziel übersichtlich: Welle überstehen, möglichst viele Gegner zerstören und Boni nutzen, bevor das nächste Angriffsmuster schwieriger wird.</p><h3>Wichtige Spielelemente</h3><ul><li>Tauchende Phoenix-Gegner mit wechselnden Angriffsmustern.</li><li>Wellenfortschritt mit zunehmendem Druck.</li><li>Power-ups für Angriff oder Verteidigung.</li><li>Schnelle horizontale Bewegung und Arcade-Schüsse.</li><li>Punkte und Status während des Spiels.</li><li>Browserspiel ohne Apps-&-Games-Konto.</li></ul><h3>Power-ups</h3><p>Boni können deine Spielweise vorübergehend verändern. Stärkere Waffen helfen gegen dichte Formationen, defensive Boni schützen in schwierigen Angriffen.</p><h3>Länger überleben</h3><p>Achte auf Gegner, die die Formation verlassen, bleibe nicht zu lange an derselben Position und beseitige gefährliche Angreifer zuerst. Freier Bewegungsraum ist oft wichtiger als jeder mögliche Treffer.</p><h3>Steuerung und Darstellung</h3><p>Das Spiel ist für direkte Browsersteuerung mit Tastatur am Desktop und responsive Layouts auf kleineren Bildschirmen ausgelegt. Sound, Pause und Vollbild helfen bei der Anpassung.</p><h3>Jetzt spielen</h3><p>Öffne Phoenix Arcade mit der Schaltfläche oben. Das Spiel läuft online in einem kompatiblen Browser ohne separate Installation.</p><p>Informationen zu Analyse, Werbung und Datenschutz findest du in der <a href="privacy-policy"><u>Datenschutzerklärung</u></a>.</p>`
            },
            it: {
                title: "Phoenix Arcade — gioco gratuito per browser | Apps & Games",
                description: "Scopri Phoenix Arcade, uno sparatutto gratuito con nemici Phoenix in picchiata, potenziamenti, ondate e stile arcade moderno.",
                badge: "GIOCO • ARCADE • POTENZIAMENTI",
                subtitle: "Difendi l'ultimo portale stellare dai Phoenix in picchiata",
                text: "Phoenix Arcade è uno sparatutto veloce per browser basato su combattimenti a ondate, formazioni nemiche in movimento e improvvisi attacchi in picchiata. Devi mantenere la posizione, distruggere i nemici Phoenix e usare i bonus raccolti per superare livelli sempre più difficili.",
                primary: "Gioca a Phoenix Arcade →",
                back: "Torna ai giochi",
                info: `<h2>Combattimento spaziale a ondate</h2><p>Phoenix Arcade unisce il classico tiro a schermo fisso con movimenti nemici più dinamici. Alcuni avversari restano in formazione, mentre altri si staccano e si lanciano verso il giocatore.</p><p>Lo stile neon moderno mantiene controlli e obiettivo semplici: sopravvivi all'ondata, distruggi più nemici possibile e sfrutta i bonus prima del prossimo attacco.</p><h3>Caratteristiche principali</h3><ul><li>Nemici Phoenix in picchiata con schemi variabili.</li><li>Progressione a ondate sempre più intensa.</li><li>Potenziamenti offensivi e difensivi.</li><li>Movimento orizzontale rapido e tiro arcade.</li><li>Punteggio e stato visibili durante la partita.</li><li>Gioco nel browser senza account Apps & Games.</li></ul><h3>Potenziamenti</h3><p>I bonus possono cambiare temporaneamente il modo di giocare. Armi più forti aiutano a eliminare formazioni dense, mentre i bonus difensivi proteggono durante gli attacchi più difficili.</p><h3>Come sopravvivere più a lungo</h3><p>Osserva i nemici che lasciano la formazione, non restare troppo a lungo nello stesso punto e elimina prima gli attaccanti più pericolosi. Mantenere spazio per muoversi è spesso più importante di inseguire ogni colpo.</p><h3>Controlli e presentazione</h3><p>Il gioco usa la tastiera su desktop e layout responsivi sugli schermi piccoli. Audio, pausa e schermo intero permettono di adattare l'esperienza.</p><h3>Inizia a giocare</h3><p>Apri Phoenix Arcade con il pulsante qui sopra. Il gioco funziona online in un browser compatibile senza installazione separata.</p><p>Per analisi, pubblicità e privacy consulta l'<a href="privacy-policy"><u>Informativa sulla privacy</u></a>.</p>`
            },
            es: {
                title: "Phoenix Arcade — juego gratuito para navegador | Apps & Games",
                description: "Descubre Phoenix Arcade, un shooter gratuito con enemigos Phoenix en picado, potenciadores, oleadas y estilo arcade moderno.",
                badge: "JUEGO • ARCADE • POTENCIADORES",
                subtitle: "Defiende la última puerta estelar de los Phoenix en picado",
                text: "Phoenix Arcade es un shooter rápido para navegador basado en combates por oleadas, formaciones enemigas móviles y ataques repentinos en picado. Debes mantener la defensa, destruir enemigos Phoenix y usar los bonus recogidos para sobrevivir a fases cada vez más difíciles.",
                primary: "Jugar a Phoenix Arcade →",
                back: "Volver a los juegos",
                info: `<h2>Combate espacial por oleadas</h2><p>Phoenix Arcade combina los disparos clásicos de pantalla fija con movimientos enemigos más dinámicos. Algunos permanecen en formación y otros se separan para lanzarse contra el jugador.</p><p>El estilo de neón mantiene controles y objetivo claros: sobrevive a la oleada, destruye tantos enemigos como puedas y aprovecha los bonus antes del siguiente patrón de ataque.</p><h3>Características principales</h3><ul><li>Enemigos Phoenix en picado con patrones cambiantes.</li><li>Oleadas que aumentan la presión.</li><li>Potenciadores ofensivos y defensivos.</li><li>Movimiento horizontal rápido y disparos arcade.</li><li>Puntuación y estado visibles durante el juego.</li><li>Juego en navegador sin cuenta de Apps & Games.</li></ul><h3>Potenciadores</h3><p>Los bonus pueden cambiar temporalmente tu forma de jugar. Un arma más fuerte ayuda contra formaciones densas y las mejoras defensivas protegen durante ataques difíciles.</p><h3>Cómo sobrevivir más tiempo</h3><p>Vigila a los enemigos que abandonan la formación, evita permanecer demasiado tiempo en el mismo lugar y elimina primero a los atacantes más peligrosos. Mantener espacio para moverte suele ser más importante que buscar cada disparo posible.</p><h3>Controles y presentación</h3><p>El juego utiliza teclado en ordenador y diseños adaptables en pantallas pequeñas. Sonido, pausa y pantalla completa ayudan a ajustar la experiencia.</p><h3>Empieza a jugar</h3><p>Abre Phoenix Arcade con el botón superior. Funciona online en un navegador compatible sin instalación independiente.</p><p>Para analítica, publicidad y privacidad consulta la <a href="privacy-policy"><u>Política de privacidad</u></a>.</p>`
            }
        },

        "neon-pacman": {
            kind: "game",
            name: "Neon Pac-Man",
            hr: {
                title: "Neon Pac-Man — besplatna igra labirinta | Apps & Games",
                description: "Igrajte Neon Pac-Man, modernu besplatnu igru labirinta s neonskim 3D izgledom, energetskim kuglama, spremanjem i lokalnom rang-listom.",
                badge: "IGRA • ARKADNA • LABIRINT",
                subtitle: "Očistite svjetleći labirint i nadmudrite duhove",
                text: "Neon Pac-Man donosi klasično igranje kroz labirint u modernom neonskom izdanju s 3D izgledom likova, animiranim bonusima, višejezičnim kontrolama i trajnom lokalnom rang-listom.",
                primary: "Igraj Neon Pac-Man →",
                back: "Natrag na igre",
                info: `<h2>Moderan neonski lov kroz labirint</h2><p>Pojedite sve točkice da završite razinu i pritom izbjegavajte duhove. Velike energetske kugle privremeno okreću situaciju i omogućuju vam lov na duhove za bonus bodove. Brzina se postupno povećava kroz razine, pa kasnije treba brže reagirati i pažljivije planirati put kroz labirint.</p><p>Neonski prikaz daje klasičnoj igri moderniji izgled s 3D stilom likova, svijetlim zidovima labirinta i animiranim bonus efektima, dok cilj igre ostaje jednostavan i odmah razumljiv.</p><h3>Glavne značajke</h3><ul><li>Moderan 3D izgled Pac-Mana, duhova, zidova i animiranih bonusa.</li><li>Tipkovnica, WASD, dodirne kontrole i puni zaslon.</li><li>Hrvatski, engleski, njemački, talijanski i španjolski.</li><li>Odvojene kontrole zvučnih efekata i retro pozadinske glazbe.</li><li>Spremi i izađi, izlaz bez spremanja i Play Again.</li><li>Spremljene postavke i lokalna Top 10 rang-lista na uređaju.</li></ul><h3>Bodovi, razine i rang-lista</h3><p>Bodove skupljate dok čistite labirint, a energetske kugle privremeno pretvaraju duhove u priliku za dodatne bodove. Nakon završene razine igra prelazi u bržu rundu, pa dobar rezultat ovisi o sigurnom kretanju i pravom trenutku za korištenje energetskih kugli.</p><p>Lokalna Top 10 rang-lista sprema najbolje rezultate na trenutačnom uređaju. Tako uvijek imate jasan rezultat koji možete pokušati nadmašiti bez online računa ili javnog profila.</p><h3>Spremanje i nastavak kasnije</h3><p>Ako želite prekinuti igru, opcija Spremi i izađi čuva trenutačni napredak kako biste kasnije mogli nastaviti na istom uređaju i u istom pregledniku. Možete i izaći bez spremanja ako ne želite da trenutačna igra zamijeni postojeću spremljenu poziciju.</p><h3>Kako igrati</h3><p>Držite strelice ili W, A, S i D za kretanje, a otpustite ih za zaustavljanje. Na mobitelu koristite smjerove ili povucite prstom preko labirinta. Pratite kretanje duhova prije ulaska u uske prolaze i energetske kugle koristite kada je više duhova dovoljno blizu za dodatne bodove.</p><h3>Igranje na računalu i mobitelu</h3><p>Na računalu ili laptopu tipkovnica omogućuje najbržu kontrolu. Na mobitelima i tabletima možete koristiti dodirni smjerni pad ili povlačenje prstom bez fizičke tipkovnice. Puni zaslon može dati više prostora za igru na manjim ekranima.</p><h3>Počnite igrati</h3><p>Otvorite Neon Pac-Man gumbom iznad u modernom kompatibilnom pregledniku. Nije potreban Apps & Games račun niti posebna instalacija.</p><p>Za analitiku, oglase i privatnost pogledajte <a href="privacy-policy"><u>Pravila privatnosti</u></a>.</p>`
            },
            de: {
                title: "Neon Pac-Man — kostenloses Labyrinthspiel | Apps & Games",
                description: "Spiele Neon Pac-Man, ein modernes kostenloses Labyrinthspiel mit Neon-3D-Optik, Power-Pellets, Speicherfunktion und lokaler Bestenliste.",
                badge: "SPIEL • ARCADE • LABYRINTH",
                subtitle: "Leere das leuchtende Labyrinth und überliste die Geister",
                text: "Neon Pac-Man bringt das klassische Maze-Chase-Spielprinzip in eine moderne Neonwelt mit 3D-artigen Figuren, animierten Boni, mehrsprachigen Steuerelementen und einer dauerhaft gespeicherten lokalen Bestenliste.",
                primary: "Neon Pac-Man spielen →",
                back: "Zurück zu den Spielen",
                info: `<h2>Moderne Neon-Labyrinthjagd</h2><p>Sammle alle Punkte, um das Level zu beenden, und weiche dabei den Geistern aus. Grosse Power-Pellets drehen die Rollen vorübergehend um und lassen dich die Geister für Bonuspunkte jagen. Die Geschwindigkeit steigt mit dem Fortschritt, sodass spätere Level schnellere Entscheidungen und bessere Routenplanung verlangen.</p><p>Die Neon-Darstellung gibt dem klassischen Maze-Chase-Prinzip einen modernen Look mit 3D-artigen Figuren, leuchtenden Wänden und animierten Bonus-Effekten, während das Spielziel leicht verständlich bleibt.</p><h3>Wichtige Funktionen</h3><ul><li>Moderne 3D-Optik für Pac-Man, Geister, Mauern und animierte Boni.</li><li>Tastatur, WASD, Touch-Steuerung und Vollbild.</li><li>Englisch, Kroatisch, Deutsch, Italienisch und Spanisch.</li><li>Getrennte Regler für Soundeffekte und Retro-Hintergrundmusik.</li><li>Speichern &amp; Beenden, ohne Speichern beenden und erneut spielen.</li><li>Gespeicherte Einstellungen und lokale Top-10-Bestenliste.</li></ul><h3>Punkte, Level und Bestenliste</h3><p>Deine Punktzahl steigt, während du das Labyrinth leerst und Power-Pellets nutzt, um Geister vorübergehend in zusätzliche Punkte zu verwandeln. Nach jedem abgeschlossenen Level folgt eine schnellere Runde; ein gutes Ergebnis hängt deshalb von sicheren Wegen und dem richtigen Zeitpunkt für die Power-Pellets ab.</p><p>Die lokale Top-10-Bestenliste speichert die besten Ergebnisse auf dem aktuellen Gerät. So hast du ein klares Ziel, das du ohne Online-Konto oder öffentliches Profil verbessern kannst.</p><h3>Speichern und später weiterspielen</h3><p>Mit Speichern &amp; Beenden sicherst du deinen aktuellen Fortschritt und kannst später auf demselben Gerät und im selben Browser weiterspielen. Wenn der aktuelle Lauf den gespeicherten Spielstand nicht ersetzen soll, kannst du auch ohne Speichern beenden.</p><h3>So wird gespielt</h3><p>Halte die Pfeiltasten oder W, A, S und D zum Bewegen gedrückt und lasse sie zum Stoppen los. Auf Mobilgeräten nutzt du das Steuerkreuz oder Wischgesten. Beobachte die Geister vor engen Passagen und setze Power-Pellets ein, wenn mehrere Geister nahe genug für zusätzliche Punkte sind.</p><h3>Desktop und Mobilgeräte</h3><p>Auf Desktop und Laptop bietet die Tastatur die schnellste Steuerung. Auf Smartphones und Tablets funktionieren Steuerkreuz und Wischgesten ohne physische Tastatur. Der Vollbildmodus kann auf kleineren Displays mehr Platz für das Spielfeld schaffen.</p><h3>Jetzt spielen</h3><p>Öffne Neon Pac-Man mit der Schaltfläche oben in einem kompatiblen modernen Browser. Ein Apps-&-Games-Konto oder eine separate Installation ist nicht nötig.</p><p>Informationen zu Analyse, Werbung und Datenschutz findest du in der <a href="privacy-policy"><u>Datenschutzerklärung</u></a>.</p>`
            },
            it: {
                title: "Neon Pac-Man — gioco labirinto gratuito | Apps & Games",
                description: "Gioca a Neon Pac-Man, un moderno gioco gratuito con grafica neon 3D, power pellet, salvataggio e classifica locale.",
                badge: "GIOCO • ARCADE • LABIRINTO",
                subtitle: "Completa il labirinto luminoso e supera in astuzia i fantasmi",
                text: "Neon Pac-Man porta il classico gameplay da labirinto in una moderna presentazione neon con personaggi in stile 3D, bonus animati, controlli multilingue e una classifica locale persistente.",
                primary: "Gioca a Neon Pac-Man →",
                back: "Torna ai giochi",
                info: `<h2>Un moderno inseguimento neon nel labirinto</h2><p>Mangia tutti i puntini per completare il livello evitando i fantasmi. I grandi power pellet ribaltano temporaneamente la situazione e ti permettono di inseguire i fantasmi per punti bonus. La velocità aumenta gradualmente, quindi i livelli successivi richiedono decisioni più rapide e una migliore pianificazione del percorso.</p><p>La presentazione neon rinnova il classico gameplay da labirinto con personaggi in stile 3D, pareti luminose ed effetti bonus animati, mantenendo un obiettivo semplice da capire.</p><h3>Caratteristiche principali</h3><ul><li>Pac-Man, fantasmi, pareti e bonus animati in moderno stile 3D.</li><li>Tastiera, WASD, touch e schermo intero.</li><li>Inglese, croato, tedesco, italiano e spagnolo.</li><li>Controlli separati per effetti sonori e musica retro.</li><li>Salva ed esci, esci senza salvare e gioca di nuovo.</li><li>Impostazioni salvate e classifica locale Top 10.</li></ul><h3>Punteggio, livelli e classifica</h3><p>Il punteggio cresce mentre pulisci il labirinto e usi i power pellet per trasformare temporaneamente i fantasmi in occasioni di punti extra. Dopo ogni livello completato arriva un round più veloce, quindi un buon risultato dipende sia da movimenti sicuri sia dal momento giusto per usare i power pellet.</p><p>La classifica locale Top 10 conserva i migliori risultati sul dispositivo corrente. Hai così un obiettivo chiaro da superare senza account online o profilo pubblico.</p><h3>Salva e continua più tardi</h3><p>Con Salva ed esci puoi conservare i progressi della partita e riprendere più tardi sullo stesso dispositivo e browser. Puoi anche uscire senza salvare quando non vuoi sostituire la partita già memorizzata.</p><h3>Come si gioca</h3><p>Tieni premuti i tasti freccia o W, A, S e D per muoverti e rilasciali per fermarti. Su mobile usa i pulsanti direzionali o scorri sul labirinto. Osserva i fantasmi prima di entrare nei passaggi stretti e usa i power pellet quando più fantasmi sono abbastanza vicini da creare un'opportunità di punteggio.</p><h3>Desktop e dispositivi mobili</h3><p>Su desktop e laptop la tastiera offre il controllo più rapido. Su telefoni e tablet puoi usare il pad direzionale o i gesti di scorrimento senza una tastiera fisica. La modalità a schermo intero può offrire più spazio sui display piccoli.</p><h3>Inizia a giocare</h3><p>Apri Neon Pac-Man con il pulsante qui sopra in un browser moderno compatibile. Non serve un account Apps & Games né un'installazione separata.</p><p>Per analisi, pubblicità e privacy consulta l'<a href="privacy-policy"><u>Informativa sulla privacy</u></a>.</p>`
            },
            es: {
                title: "Neon Pac-Man — juego de laberinto gratuito | Apps & Games",
                description: "Juega a Neon Pac-Man, un moderno juego gratuito con estilo 3D de neón, bolas de poder, guardado y clasificación local.",
                badge: "JUEGO • ARCADE • LABERINTO",
                subtitle: "Limpia el laberinto brillante y burla a los fantasmas",
                text: "Neon Pac-Man lleva el clásico juego de persecución por laberintos a una presentación moderna de neón con personajes de estilo 3D, bonus animados, controles multilingües y una clasificación local persistente.",
                primary: "Jugar a Neon Pac-Man →",
                back: "Volver a los juegos",
                info: `<h2>Una persecución moderna de neón</h2><p>Come todos los puntos para completar el nivel mientras evitas a los fantasmas. Las grandes bolas de poder cambian temporalmente la situación y te permiten perseguir a los fantasmas para conseguir puntos extra. La velocidad aumenta poco a poco, por lo que los niveles posteriores requieren decisiones más rápidas y una mejor planificación de la ruta.</p><p>La presentación de neón moderniza el clásico juego de laberintos con personajes de estilo 3D, paredes brillantes y efectos de bonus animados, manteniendo un objetivo sencillo de entender.</p><h3>Características principales</h3><ul><li>Pac-Man, fantasmas, paredes y bonus animados con estilo 3D moderno.</li><li>Teclado, WASD, controles táctiles y pantalla completa.</li><li>Inglés, croata, alemán, italiano y español.</li><li>Controles separados para efectos de sonido y música retro.</li><li>Guardar y salir, salir sin guardar y volver a jugar.</li><li>Ajustes guardados y clasificación local Top 10.</li></ul><h3>Puntuación, niveles y clasificación</h3><p>Tu puntuación aumenta mientras limpias el laberinto y utilizas las bolas de poder para convertir temporalmente a los fantasmas en oportunidades de puntos extra. Al completar un nivel comienza una ronda más rápida, así que un buen resultado depende de moverse con seguridad y elegir bien cuándo usar cada bola de poder.</p><p>La clasificación local Top 10 guarda los mejores resultados en el dispositivo actual. Así tienes un objetivo claro que superar sin una cuenta online ni un perfil público.</p><h3>Guardar y continuar más tarde</h3><p>Con Guardar y salir puedes conservar el progreso actual y continuar más tarde en el mismo dispositivo y navegador. También puedes salir sin guardar cuando no quieras sustituir la partida ya almacenada.</p><h3>Cómo jugar</h3><p>Mantén pulsadas las flechas o W, A, S y D para moverte y suéltalas para detenerte. En móvil utiliza el pad direccional o desliza sobre el laberinto. Observa a los fantasmas antes de entrar en pasillos estrechos y usa las bolas de poder cuando varios fantasmas estén suficientemente cerca para crear una oportunidad de puntuación.</p><h3>Juego en ordenador y móvil</h3><p>En ordenador o portátil, el teclado ofrece el control más rápido. En teléfonos y tabletas puedes usar el pad táctil o los gestos de deslizamiento sin teclado físico. El modo de pantalla completa puede ofrecer más espacio en pantallas pequeñas.</p><h3>Empieza a jugar</h3><p>Abre Neon Pac-Man con el botón superior en un navegador moderno compatible. No necesitas una cuenta de Apps & Games ni una instalación independiente.</p><p>Para analítica, publicidad y privacidad consulta la <a href="privacy-policy"><u>Política de privacidad</u></a>.</p>`
            }
        },

        "modern-snake": {
            kind: "game",
            name: "Modern Snake",
            hr: {
                title: "Modern Snake — besplatna Snake igra | Apps & Games",
                description: "Igrajte Modern Snake, besplatnu igru s tri života, vremenskim bonusima, tipkovnicom i mišem, spremanjem i lokalnom rang-listom.",
                badge: "IGRA • ARKADNA • SNAKE",
                subtitle: "Rastite, preživite i lovite novi najbolji rezultat",
                text: "Modern Snake osvježava klasičnu Snake formulu s tri života, vremenski ograničenom bonus hranom, postupnim ubrzavanjem, kontrolom mišem i tipkovnicom, mobilnim povlačenjem prsta i trajnom lokalnom rang-listom.",
                primary: "Igraj Modern Snake →",
                back: "Natrag na igre",
                info: `<h2>Moderna verzija klasične igre Snake</h2><p>Jedite zlatnu hranu kako bi zmija rasla i skupljajte bodove, pritom izbjegavajući zidove i vlastito tijelo. Počinjete s tri života, pa jedan sudar ne završava cijelu igru. Brzina raste s razinom.</p><h3>Glavne značajke</h3><ul><li>Tri života uz očuvanje rezultata i razine nakon izgubljenog života.</li><li>Vremenski bonusi: srca vraćaju život, a zvijezde daju dodatne bodove.</li><li>Tipkovnica: strelice ili WASD.</li><li>Kontrola mišem uz Pointer Lock: jednom kliknite polje pa upravljajte pomicanjem miša; Esc vraća kursor.</li><li>Povlačenje prstom i tipke smjera za mobitele i tablete.</li><li>Hrvatski, engleski, njemački, talijanski i španjolski.</li><li>Puni zaslon, zvuk, Save & Exit, Exit without Save i Play Again.</li><li>Spremljene postavke, napredak i lokalna Top 10 rang-lista.</li></ul><h3>Kako igrati mišem</h3><p>Odaberite Mouse ili Keyboard + Mouse. Kliknite jednom na polje da uključite Pointer Lock. Uobičajeni kursor nestaje, a označena glava zmije postaje vizualna referenca. Pomaknite miš lijevo, desno, gore ili dolje za skretanje. Pritisnite Esc za oslobađanje kursora.</p><h3>Počnite igrati</h3><p>Otvorite Modern Snake gumbom iznad u kompatibilnom modernom pregledniku. Apps & Games račun i zasebna instalacija nisu potrebni.</p><p>Za analitiku, oglase i privatnost pogledajte <a href="privacy-policy"><u>Pravila privatnosti</u></a>.</p>`
            },
            de: {
                title: "Modern Snake — kostenloses Snake-Browserspiel | Apps & Games",
                description: "Spiele Modern Snake mit drei Leben, zeitlich begrenzten Boni, Tastatur- und Maussteuerung, Speicherfunktion und lokaler Bestenliste.",
                badge: "SPIEL • ARCADE • SNAKE",
                subtitle: "Wachse, überlebe und jage einen neuen Highscore",
                text: "Modern Snake modernisiert das klassische Snake-Prinzip mit drei Leben, zeitlich begrenztem Bonusfutter, steigender Geschwindigkeit, Maus- und Tastatursteuerung, Wischsteuerung auf Mobilgeräten und einer dauerhaft gespeicherten lokalen Bestenliste.",
                primary: "Modern Snake spielen →",
                back: "Zurück zu den Spielen",
                info: `<h2>Eine moderne Version des klassischen Snake-Spiels</h2><p>Friss das goldene Futter, damit die Schlange wächst, und sammle Punkte, ohne Wände oder den eigenen Körper zu berühren. Du startest mit drei Leben, sodass eine Kollision nicht sofort das ganze Spiel beendet. Die Geschwindigkeit steigt mit dem Level.</p><h3>Wichtige Funktionen</h3><ul><li>Drei Leben; Punkte und Level bleiben nach einem verlorenen Leben erhalten.</li><li>Zeitboni: Herzen können ein Leben zurückgeben, Sterne bringen Bonuspunkte.</li><li>Tastatursteuerung mit Pfeiltasten oder WASD.</li><li>Maussteuerung mit Pointer Lock: Spielfeld einmal anklicken, dann durch Mausbewegung steuern; Esc gibt den Cursor frei.</li><li>Wischgesten und Bildschirmtasten auf Smartphones und Tablets.</li><li>Englisch, Kroatisch, Deutsch, Italienisch und Spanisch.</li><li>Vollbild, Sound, Save & Exit, Exit without Save und Play Again.</li><li>Gespeicherte Einstellungen, Spielstand und lokale Top-10-Bestenliste.</li></ul><h3>Mit der Maus spielen</h3><p>Wähle Mouse oder Keyboard + Mouse und klicke einmal auf das Spielfeld, um Pointer Lock zu aktivieren. Der normale Cursor verschwindet und der markierte Schlangenkopf dient als visuelle Referenz. Bewege die Maus nach links, rechts, oben oder unten zum Abbiegen. Mit Esc wird der Cursor wieder freigegeben.</p><h3>Jetzt spielen</h3><p>Öffne Modern Snake mit der Schaltfläche oben in einem kompatiblen modernen Browser. Ein Apps-&-Games-Konto oder eine separate Installation ist nicht nötig.</p><p>Informationen zu Analyse, Werbung und Datenschutz findest du in der <a href="privacy-policy"><u>Datenschutzerklärung</u></a>.</p>`
            },
            it: {
                title: "Modern Snake — gioco Snake gratuito | Apps & Games",
                description: "Gioca a Modern Snake con tre vite, bonus a tempo, tastiera e mouse, salvataggio e classifica locale.",
                badge: "GIOCO • ARCADE • SNAKE",
                subtitle: "Cresci, sopravvivi e insegui un nuovo record",
                text: "Modern Snake rinnova la formula classica con tre vite, cibo bonus a tempo, velocità progressiva, controlli con mouse e tastiera, swipe su mobile e una classifica locale persistente.",
                primary: "Gioca a Modern Snake →",
                back: "Torna ai giochi",
                info: `<h2>Una versione moderna del classico Snake</h2><p>Mangia il cibo dorato per far crescere il serpente e raccogli punti evitando pareti e corpo. Inizi con tre vite, quindi una collisione non termina subito l'intera partita. La velocità aumenta con il livello.</p><h3>Caratteristiche principali</h3><ul><li>Tre vite con punteggio e livello mantenuti dopo una vita persa.</li><li>Bonus a tempo: i cuori possono ripristinare una vita e le stelle danno punti extra.</li><li>Controlli da tastiera con frecce o WASD.</li><li>Controllo mouse con Pointer Lock: clicca una volta sul campo e guida muovendo il mouse; Esc libera il cursore.</li><li>Swipe e pulsanti direzionali su telefoni e tablet.</li><li>Inglese, croato, tedesco, italiano e spagnolo.</li><li>Schermo intero, audio, Save & Exit, Exit without Save e Play Again.</li><li>Impostazioni, partita e classifica locale Top 10 salvate.</li></ul><h3>Come giocare con il mouse</h3><p>Seleziona Mouse o Keyboard + Mouse e fai clic una volta sul campo per attivare Pointer Lock. Il cursore normale scompare e la testa evidenziata del serpente diventa il riferimento visivo. Muovi il mouse a sinistra, destra, in alto o in basso per girare. Premi Esc per liberare il cursore.</p><h3>Inizia a giocare</h3><p>Apri Modern Snake con il pulsante qui sopra in un browser moderno compatibile. Non serve un account Apps & Games né un'installazione separata.</p><p>Per analisi, pubblicità e privacy consulta l'<a href="privacy-policy"><u>Informativa sulla privacy</u></a>.</p>`
            },
            es: {
                title: "Modern Snake — juego Snake gratuito | Apps & Games",
                description: "Juega a Modern Snake con tres vidas, bonus temporales, teclado y ratón, guardado y clasificación local.",
                badge: "JUEGO • ARCADE • SNAKE",
                subtitle: "Crece, sobrevive y busca una nueva puntuación máxima",
                text: "Modern Snake renueva la fórmula clásica con tres vidas, comida bonus temporal, velocidad progresiva, controles con ratón y teclado, gestos en móvil y una clasificación local persistente.",
                primary: "Jugar a Modern Snake →",
                back: "Volver a los juegos",
                info: `<h2>Una versión moderna del clásico Snake</h2><p>Come la comida dorada para hacer crecer la serpiente y conseguir puntos evitando las paredes y tu propio cuerpo. Empiezas con tres vidas, así que una colisión no termina toda la partida. La velocidad aumenta con el nivel.</p><h3>Características principales</h3><ul><li>Tres vidas con puntuación y nivel conservados después de perder una vida.</li><li>Bonus temporales: los corazones pueden recuperar una vida y las estrellas dan puntos extra.</li><li>Controles de teclado con flechas o WASD.</li><li>Control con ratón usando Pointer Lock: haz clic una vez en el tablero y dirige moviendo el ratón; Esc libera el cursor.</li><li>Gestos y controles de dirección en móviles y tabletas.</li><li>Inglés, croata, alemán, italiano y español.</li><li>Pantalla completa, sonido, Save & Exit, Exit without Save y Play Again.</li><li>Ajustes, progreso y clasificación local Top 10 guardados.</li></ul><h3>Cómo jugar con el ratón</h3><p>Selecciona Mouse o Keyboard + Mouse y haz clic una vez en el tablero para activar Pointer Lock. El cursor normal desaparece y la cabeza resaltada de la serpiente se convierte en la referencia visual. Mueve el ratón a izquierda, derecha, arriba o abajo para girar. Pulsa Esc para liberar el cursor.</p><h3>Empieza a jugar</h3><p>Abre Modern Snake con el botón superior en un navegador moderno compatible. No necesitas una cuenta de Apps & Games ni una instalación independiente.</p><p>Para analítica, publicidad y privacidad consulta la <a href="privacy-policy"><u>Política de privacidad</u></a>.</p>`
            }
        }
    };

    // Staged French dictionaries; SUPPORTED remains unchanged until release integration.
    common.fr = {"navApps":"Applications","navGames":"Jeux","navInfo":"Infos","selectLanguage":"Choisir la langue","theme":"Changer de thème","home":"Accueil","privacy":"Politique de confidentialité","aboutApp":"À PROPOS DE L’APPLICATION","aboutGame":"À PROPOS DU JEU"};
    pages["tetris"].fr = {"title":"Tetris — Jeu gratuit pour navigateur | Apps & Games","description":"Découvrez le jeu Tetris gratuit pour navigateur, avec une interface néon moderne et le principe classique des blocs qui tombent.","badge":"JEU • RÉFLEXION • NAVIGATEUR","subtitle":"Le jeu classique des blocs qui tombent dans une interface moderne","text":"Cette version de Tetris pour navigateur reprend le principe familier : déplacez et faites pivoter les pièces qui tombent, complétez des lignes horizontales et empêchez le plateau de se remplir. Le style néon moderne convient aux parties rapides sur ordinateur et mobile.","primary":"Jouer à Tetris →","back":"Retour aux jeux","info":"<h2>Comment jouer</h2><p>Des blocs de formes différentes tombent un par un. Déplacez et faites pivoter chaque pièce pour former des lignes horizontales complètes. Une ligne remplie disparaît et libère de l’espace. La partie se termine lorsque les blocs empilés atteignent le haut du plateau.</p><p>Le défi augmente lorsque vous anticipez plusieurs coups, évitez les trous et maintenez un plateau ordonné.</p><h3>Les atouts de l’interface</h3><ul><li>Plateau clair au style néon moderne.</li><li>Score et informations de jeu à côté du plateau.</li><li>Aperçu de la pièce suivante.</li><li>Disposition adaptée aux petits écrans.</li><li>Commandes à l’écran sur les appareils mobiles compatibles.</li></ul><h3>Jouer sur ordinateur et mobile</h3><p>Sur ordinateur, le clavier permet de déplacer et de faire pivoter rapidement les pièces. Sur les appareils tactiles, les commandes à l’écran peuvent être utilisées. La disposition exacte peut dépendre de la taille de l’écran.</p><h3>Conseils de stratégie</h3><p>Gardez la pile aussi plane que possible, évitez les trous fermés et laissez de la place pour les pièces longues. L’aperçu de la pièce suivante peut être décisif lorsque le plateau se remplit.</p><h3>Directement dans le navigateur</h3><p>Le jeu fonctionne dans le navigateur et ne nécessite pas de compte Apps &amp; Games. Ouvrez-le avec le bouton ci-dessus et commencez une partie quand vous le souhaitez.</p><p>Pour les statistiques, la publicité et la confidentialité, consultez la <a href=\"/privacy-policy-fr\"><u>politique de confidentialité</u></a>.</p>"};
    pages["ufo-invaders"].fr = {"title":"UFO Invaders: Neon Defense — Jeu gratuit pour navigateur | Apps & Games","description":"Découvrez UFO Invaders: Neon Defense, un jeu de tir arcade néon gratuit avec des vagues d’ennemis, des bunkers et des bonus.","badge":"JEU • ARCADE • TIR","subtitle":"Défendez la Terre contre des vagues d’ennemis de plus en plus dangereuses","text":"UFO Invaders: Neon Defense est un jeu de tir arcade moderne pour navigateur, inspiré des classiques de défense contre les envahisseurs de l’espace. Pilotez un vaisseau de défense, tirez sur les ennemis qui descendent, utilisez les bunkers comme abris et récupérez les bonus alors que le combat s’intensifie.","primary":"Jouer à UFO Invaders: Neon Defense →","back":"Retour aux jeux","info":"<h2>Défense arcade dans un style néon moderne</h2><p>L’objectif est simple : survivez à chaque vague et empêchez les envahisseurs de submerger votre position. Les ennemis se déplacent en formation et deviennent plus dangereux au fil de la vague ; combinez attaque et déplacements prudents.</p><p>Le fond spatial sombre et les effets néon lumineux permettent de bien distinguer les projectiles, les ennemis, les structures défensives et l’état du jeu.</p><h3>Éléments du jeu</h3><ul><li>Plusieurs vagues d’OVNI et d’unités extraterrestres ennemies.</li><li>Déplacements du joueur et tirs arcade rapides.</li><li>Bunkers offrant une protection temporaire.</li><li>Bonus pouvant modifier le déroulement de la vague.</li><li>Affichage du score, des vies et d’autres informations.</li><li>Clavier sur ordinateur et commandes tactiles sur les appareils mobiles compatibles.</li></ul><h3>Utiliser les bunkers</h3><p>Les bunkers aident lorsque les tirs ennemis sont difficiles à éviter, mais ils ne constituent pas une protection permanente. Bien utilisés, ils peuvent vous donner le temps d’éliminer une partie dangereuse de la formation.</p><h3>Bonus et survie</h3><p>Les bonus peuvent renforcer temporairement l’attaque ou la défense. Le meilleur moment dépend de la vague actuelle, de l’intensité des tirs ennemis et de l’espace disponible pour manœuvrer.</p><h3>Commandes et appareils</h3><p>Le jeu est adapté au clavier sur ordinateur et aux commandes tactiles visibles sur les téléphones et tablettes compatibles. Des fonctions comme la pause sont également disponibles.</p><h3>Jouez directement dans le navigateur</h3><p>Aucun compte Apps &amp; Games n’est requis. Ouvrez le jeu avec le bouton ci-dessus et commencez immédiatement.</p><p>Pour les statistiques, la publicité et la confidentialité, consultez la <a href=\"/privacy-policy-fr\"><u>politique de confidentialité</u></a>.</p>"};
    pages["phoenix-arcade"].fr = {"title":"Phoenix Arcade — Jeu gratuit pour navigateur | Apps & Games","description":"Découvrez Phoenix Arcade, un jeu de tir gratuit avec des ennemis Phoenix, des bonus, des vagues et un style arcade moderne.","badge":"JEU • ARCADE • BONUS","subtitle":"Défendez la dernière porte stellaire contre les ennemis Phoenix","text":"Phoenix Arcade est un jeu de tir rapide pour navigateur, fondé sur des vagues, des formations ennemies mobiles et des attaques soudaines en piqué. Maintenez votre position défensive, éliminez les ennemis Phoenix et utilisez les bonus collectés pour survivre à des niveaux de plus en plus difficiles.","primary":"Jouer à Phoenix Arcade →","back":"Retour aux jeux","info":"<h2>Combat spatial par vagues</h2><p>Phoenix Arcade associe le tir classique sur écran fixe à des mouvements ennemis plus dynamiques. Certains restent en formation, tandis que d’autres s’en détachent et plongent vers le joueur.</p><p>Le style néon moderne conserve des commandes claires et un objectif simple : survivre à la vague, éliminer autant d’ennemis que possible et utiliser les bonus avant l’attaque suivante, plus difficile.</p><h3>Principales fonctionnalités</h3><ul><li>Ennemis Phoenix qui plongent et changent de mode d’attaque.</li><li>Progression par vagues avec une pression croissante.</li><li>Bonus pouvant renforcer l’attaque ou la défense.</li><li>Déplacements horizontaux rapides et tir arcade.</li><li>Score et état affichés pendant la partie.</li><li>Jeu dans le navigateur sans compte Apps &amp; Games.</li></ul><h3>Bonus</h3><p>Les bonus peuvent modifier temporairement le jeu. Une arme plus puissante aide à éliminer une formation dense ; un bonus défensif protège pendant les attaques plus difficiles.</p><h3>Comment survivre plus longtemps</h3><p>Surveillez les ennemis qui quittent la formation, ne restez pas trop longtemps au même endroit et éliminez d’abord les attaquants dangereux. Conserver de l’espace pour se déplacer est souvent plus important que de réussir chaque tir possible.</p><h3>Commandes et affichage</h3><p>Le jeu est conçu pour une utilisation directe dans le navigateur, avec le clavier sur ordinateur et une disposition adaptative sur les petits écrans. Le son, la pause et le plein écran permettent d’adapter l’expérience à l’appareil.</p><h3>Commencez à jouer</h3><p>Ouvrez Phoenix Arcade avec le bouton ci-dessus. Le jeu fonctionne en ligne dans un navigateur compatible, sans installation séparée.</p><p>Pour les statistiques, la publicité et la confidentialité, consultez la <a href=\"/privacy-policy-fr\"><u>politique de confidentialité</u></a>.</p>"};
    pages["neon-pacman"].fr = {"title":"Neon Pac-Man — Jeu gratuit pour navigateur | Apps & Games","description":"Jouez à Neon Pac-Man, un jeu de labyrinthe gratuit et moderne au style néon 3D, avec super-gommes, sauvegarde et classement local.","badge":"JEU • ARCADE • LABYRINTHE","subtitle":"Nettoyez le labyrinthe lumineux et déjouez les fantômes","text":"Neon Pac-Man propose le jeu de labyrinthe classique dans une version néon moderne, avec des personnages au style 3D, des bonus animés, des commandes multilingues et un classement local persistant.","primary":"Jouer à Neon Pac-Man →","back":"Retour aux jeux","info":"<h2>Une chasse moderne dans un labyrinthe néon</h2><p>Mangez tous les points pour terminer le niveau tout en évitant les fantômes. Les grandes super-gommes renversent temporairement la situation et vous permettent de chasser les fantômes pour obtenir des points supplémentaires. La vitesse augmente progressivement au fil des niveaux ; il faut ensuite réagir plus vite et planifier plus soigneusement son trajet.</p><p>L’affichage néon modernise le jeu classique avec des personnages au style 3D, des murs lumineux et des effets de bonus animés, tout en conservant un objectif simple et immédiatement compréhensible.</p><h3>Principales fonctionnalités</h3><ul><li>Style 3D moderne de Pac-Man, des fantômes, des murs et des bonus animés.</li><li>Clavier, WASD, commandes tactiles et plein écran.</li><li>Croate, anglais, allemand, italien et espagnol.</li><li>Commandes séparées pour les effets sonores et la musique de fond rétro.</li><li>Enregistrer et quitter, quitter sans enregistrer et Play Again.</li><li>Paramètres enregistrés et classement local Top 10 sur l’appareil.</li></ul><h3>Points, niveaux et classement</h3><p>Vous gagnez des points en nettoyant le labyrinthe. Les super-gommes transforment temporairement les fantômes en occasions de points supplémentaires. Une fois le niveau terminé, la partie passe à une manche plus rapide ; un bon score dépend de déplacements sûrs et du bon moment pour utiliser les super-gommes.</p><p>Le classement local Top 10 conserve les meilleurs scores sur l’appareil actuel. Vous disposez ainsi d’un résultat à dépasser sans compte en ligne ni profil public.</p><h3>Enregistrer et reprendre plus tard</h3><p>Pour interrompre la partie, l’option Enregistrer et quitter conserve la progression afin de reprendre plus tard sur le même appareil et dans le même navigateur. Vous pouvez également quitter sans enregistrer si vous ne souhaitez pas remplacer une sauvegarde existante.</p><h3>Comment jouer</h3><p>Maintenez les flèches ou W, A, S et D pour vous déplacer, puis relâchez-les pour vous arrêter. Sur mobile, utilisez les directions ou faites glisser le doigt sur le labyrinthe. Surveillez les fantômes avant d’entrer dans les passages étroits et utilisez les super-gommes lorsque plusieurs fantômes sont assez proches pour gagner des points supplémentaires.</p><h3>Jouer sur ordinateur et mobile</h3><p>Sur ordinateur, le clavier offre les commandes les plus rapides. Sur téléphone ou tablette, utilisez le pavé directionnel tactile ou les gestes de balayage sans clavier physique. Le plein écran peut offrir davantage d’espace sur les petits écrans.</p><h3>Commencez à jouer</h3><p>Ouvrez Neon Pac-Man avec le bouton ci-dessus dans un navigateur moderne compatible. Aucun compte Apps &amp; Games ni installation particulière n’est requis.</p><p>Pour les statistiques, la publicité et la confidentialité, consultez la <a href=\"/privacy-policy-fr\"><u>politique de confidentialité</u></a>.</p>"};
    pages["modern-snake"].fr = {"title":"Modern Snake — Jeu gratuit pour navigateur | Apps & Games","description":"Jouez à Modern Snake, un jeu gratuit avec trois vies, bonus temporaires, clavier et souris, sauvegarde et classement local.","badge":"JEU • ARCADE • SNAKE","subtitle":"Grandissez, survivez et tentez de battre votre record","text":"Modern Snake modernise le principe classique de Snake avec trois vies, de la nourriture bonus à durée limitée, une accélération progressive, des commandes à la souris et au clavier, des gestes tactiles sur mobile et un classement local persistant.","primary":"Jouer à Modern Snake →","back":"Retour aux jeux","info":"<h2>Une version moderne du jeu Snake classique</h2><p>Mangez la nourriture dorée pour faire grandir le serpent et gagner des points, tout en évitant les murs et votre propre corps. Vous commencez avec trois vies : une collision ne met donc pas fin à toute la partie. La vitesse augmente avec le niveau.</p><h3>Principales fonctionnalités</h3><ul><li>Trois vies avec conservation du score et du niveau après la perte d’une vie.</li><li>Bonus temporaires : les cœurs rendent une vie et les étoiles donnent des points supplémentaires.</li><li>Clavier : flèches ou WASD.</li><li>Commande à la souris avec Pointer Lock : cliquez une fois sur le plateau, puis dirigez le serpent en déplaçant la souris ; Échap libère le curseur.</li><li>Gestes de balayage et boutons directionnels pour téléphones et tablettes.</li><li>Croate, anglais, allemand, italien et espagnol.</li><li>Plein écran, son, Save &amp; Exit, Exit without Save et Play Again.</li><li>Paramètres et progression enregistrés, classement local Top 10.</li></ul><h3>Comment jouer à la souris</h3><p>Sélectionnez Mouse ou Keyboard + Mouse. Cliquez une fois sur le plateau pour activer Pointer Lock. Le curseur habituel disparaît et la tête marquée du serpent devient votre repère visuel. Déplacez la souris à gauche, à droite, en haut ou en bas pour tourner. Appuyez sur Échap pour libérer le curseur.</p><h3>Commencez à jouer</h3><p>Ouvrez Modern Snake avec le bouton ci-dessus dans un navigateur moderne compatible. Aucun compte Apps &amp; Games ni installation séparée n’est requis.</p><p>Pour les statistiques, la publicité et la confidentialité, consultez la <a href=\"/privacy-policy-fr\"><u>politique de confidentialité</u></a>.</p>"};
    pages["digital-clock"].fr = {"title":"Digital Clock — Windows, Android et Web | Apps & Games","description":"Horloge numérique gratuite et personnalisable pour Windows, Android et le Web, avec alarmes, minuteur, horloge mondiale, chronomètre et économiseur d’écran optionnel adapté aux OLED.","badge":"APP • HORLOGE • WINDOWS • ANDROID • WEB","subtitle":"Une horloge numérique personnalisable pour chaque écran","text":"Digital Clock est une horloge multifonction gratuite pour Windows, Android et le Web. Elle combine un grand affichage personnalisable avec des alarmes, un minuteur, un chronomètre, une horloge mondiale, un mode chevet et d’autres fonctions pratiques.","primary":"Ouvrir Digital Clock →","back":"Retour aux applications","info":"<h2>À propos de Digital Clock</h2><p>Digital Clock est une horloge numérique personnalisable pour Windows, Android et le Web.</p><h3>Principales fonctionnalités</h3><ul><li>Grand affichage de l’heure et de la date, couleurs, polices et plein écran.</li><li>Alarmes, compte à rebours, chronomètre et horloge mondiale.</li><li>Mode chevet et économiseur d’écran intégré à l’application.</li><li>Paramètres locaux, sauvegarde et restauration dans Windows Portable.</li></ul><h3>Programme d’installation Windows et économiseur d’écran</h3><p>Le programme d’installation Windows standard comprend un économiseur d’écran Windows <code>.scr</code> distinct. Son activation est facultative et désactivée par défaut. Contrairement à la version Portable, il peut être intégré aux paramètres d’économiseur d’écran de Windows. L’horloge se déplace lentement pour réduire l’affichage statique prolongé, sans garantir la prévention du marquage OLED. Conservez l’application existante et vos sauvegardes lorsque vous changez de version.</p><p>Rust Windows Installer v3.0.1 est disponible au téléchargement. L’ancienne édition .NET reste distincte ; conservez vos sauvegardes et fichiers audio personnalisés.</p><h3>Digital Clock Windows Portable</h3><p>Téléchargez le ZIP pour Windows 10/11 x64, extrayez tous les fichiers et lancez <strong>digital-clock-rust-portable.exe</strong>. Aucune installation ni WebView2 n’est nécessaire. Conservez le dossier <strong>Data</strong> lors des mises à jour.</p><p>L’économiseur d’écran intégré fonctionne dans l’application et n’installe pas d’économiseur Windows <code>.scr</code>. L’édition Microsoft Store est distincte.</p><h3>Plateformes disponibles</h3><p>Web/PWA, Windows Portable, édition Microsoft Store distincte et Android.</p><h3>Questions fréquentes</h3><p><strong>Digital Clock est-il gratuit ?</strong> Oui.</p><p><strong>Une installation Windows est-elle nécessaire ?</strong> Non, il suffit d’extraire le ZIP.</p><h3>Confidentialité</h3><p>Aucun compte Apps &amp; Games n’est requis. Les paramètres sont conservés localement lorsque cette fonction est prise en charge. Consultez la <a href=\"/privacy-policy-fr\"><u>politique de confidentialité</u></a>.</p>"};
    pages["date-lotto-generator"].fr = {"title":"Date Lotto Generator — Combinaisons de loto reproductibles | Apps & Games","description":"Créez des combinaisons de loto reproductibles à partir d’une date, avec six formats prédéfinis, des formats personnalisés et une clé personnelle facultative. Application gratuite multilingue Web/PWA, Windows et Android avec stockage local.","badge":"APP • NOMBRES • GÉNÉRATEUR","subtitle":"Créez des combinaisons de nombres reproductibles à partir d’une date","text":"Date Lotto Generator est un générateur de nombres gratuit et multilingue disponible en Web/PWA, Windows et Android. Il crée des combinaisons déterministes et reproductibles à partir d’une date sélectionnée, de l’un des six formats prédéfinis ou d’une configuration personnalisée et d’une clé personnelle facultative.","primary":"Ouvrir Lotto Generator →","back":"Retour aux applications","info":"<h2>Comment fonctionne le générateur</h2><p>Sélectionnez une date, choisissez un format de loto et saisissez éventuellement une clé personnelle. L’application calcule une combinaison de façon déterministe à partir de ces données : la même date, le même format, les mêmes plages et la même clé personnelle donnent le même résultat. Vous pouvez ainsi recréer une combinaison ultérieurement.</p><p>Le générateur est destiné au divertissement et à la sélection pratique de nombres. Il n’utilise ni les données de tirages futurs ni une méthode de prédiction, et ne peut garantir aucun résultat.</p><h3>Formats prédéfinis et personnalisés</h3><p>Six formats prédéfinis couvrent des structures courantes de loterie, notamment avec des nombres principaux et complémentaires. Le mode personnalisé permet de définir le nombre de valeurs et leurs plages pour un autre jeu.</p><h3>Fonctionnalités et commandes</h3><ul><li>Combinaisons déterministes et reproductibles selon la date et les paramètres sélectionnés.</li><li>Six formats prédéfinis et des nombres de valeurs et plages personnalisés.</li><li>Clé personnelle facultative comme donnée supplémentaire.</li><li>Historique de 30 combinaisons enregistrées au maximum, avec copie pour une réutilisation rapide.</li><li>Interfaces en anglais, croate, allemand, italien et espagnol.</li><li>Thèmes clair, sombre et système.</li><li>Sauvegarde et restauration des données locales, ainsi que réinitialisation des données enregistrées.</li><li>PWA installable et utilisation hors ligne après le premier chargement réussi.</li></ul><h3>Confidentialité et données locales</h3><p>Les paramètres, la clé personnelle et l’historique enregistré restent dans le localStorage du navigateur. Aucun compte n’est requis et les combinaisons ne sont pas stockées sur un serveur Apps &amp; Games. Les fonctions de sauvegarde, de restauration et de réinitialisation vous donnent le contrôle des données enregistrées dans ce navigateur.</p><h3>Remarque importante sur le loto</h3><p>Date Lotto Generator ne prédit pas les tirages futurs et n’améliore pas les probabilités mathématiques de gain. Dans une loterie équitable, chaque combinaison valide a la même probabilité d’être tirée.</p><h3>Utilisation de l’application</h3><p>Choisissez une date et l’un des six formats prédéfinis ou un format personnalisé, ajoutez éventuellement une clé personnelle, puis générez la combinaison. Copiez-la directement ou conservez-la dans l’historique. Après le premier chargement réussi, la PWA peut également fonctionner hors ligne dans un navigateur compatible.</p><p>Pour en savoir plus sur les statistiques, la publicité et les choix de confidentialité d’Apps &amp; Games, consultez la <a href=\"/privacy-policy-fr\"><u>politique de confidentialité</u></a>.</p>","windowsPortableTitle":"Windows Portable","windowsPortableDownload":"Télécharger le ZIP Portable","windowsPortableDescription":"Windows 10/11 (x64) · Sans installation. Extrayez le ZIP et lancez le fichier EXE. Nécessite Microsoft Edge WebView2 Runtime. Les mises à jour sont manuelles ; les données enregistrées peuvent se trouver dans votre profil utilisateur Windows.","windowsPortableChecksum":"Somme de contrôle SHA-256","windowsStoreTitle":"Windows","windowsStoreDownload":"Télécharger depuis le Microsoft Store","windowsStoreDescription":"Windows 10/11 (x64) · Version 1.0.2.0. Installez directement depuis le Microsoft Store. Les mises à jour sont gérées par le Microsoft Store selon vos paramètres Windows.","webTitle":"Application Web","webOpen":"Installer l’application Web","webDescription":"Fonctionne directement dans votre navigateur sans programme d’installation traditionnel. Compatible avec Windows, Mac (macOS), iPhone, iPad et Android dans les navigateurs pris en charge, et installable comme application Web (PWA). Après le premier chargement réussi, le générateur principal fonctionne également hors ligne. Vos paramètres et votre historique sont enregistrés localement sur votre appareil ; aucun compte Apps & Games n’est requis.","androidTitle":"Android","androidDownload":"Télécharger pour Android","androidDescription":"Android 7.0+ · Version 1.0.1 · APK universel gratuit. Fonctionne hors ligne et comprend cinq langues, des thèmes, l’historique enregistré et les fonctions de sauvegarde et de restauration. La recherche manuelle des mises à jour est disponible dans les paramètres.","androidChecksum":"Somme de contrôle SHA-256"};
    pages["emoji-copy-paste"].fr = {"title":"Emoji Copy & Paste — Application en ligne gratuite | Apps & Games","description":"Consultez la signification des émojis, copiez-les en un clic, composez des combinaisons et copiez les drapeaux sous forme d’images pour Word.","badge":"APP • ÉMOJIS • COPIER-COLLER","subtitle":"Trouvez le bon émoji et copiez-le immédiatement","text":"Emoji Copy & Paste est une application multilingue gratuite pour navigateur, avec des émojis populaires organisés en catégories claires. Chaque émoji est accompagné d’une courte explication et peut être copié en un clic dans un document, un message ou un formulaire en ligne.","primary":"Ouvrir Emoji Copy & Paste →","back":"Retour aux applications","info":"<h2>Des émojis à la signification claire</h2><p>Parcourez les visages, personnes, animaux, aliments, activités, voyages, objets, symboles et drapeaux de pays. Chaque élément comporte une courte description pour vous aider à comprendre son sens courant avant de le copier.</p><p>L’application est utile lorsque vous savez ce que vous voulez exprimer, mais ne savez pas quel émoji convient le mieux. Les catégories et la recherche permettent d’affiner rapidement votre choix avant la copie.</p><h3>Copier et combiner</h3><p>Cliquez sur un émoji pour le copier immédiatement ou ajoutez-en plusieurs à une collection et copiez la combinaison entière. Les favoris et les émojis utilisés récemment sont enregistrés sur l’appareil pour un accès plus rapide.</p><h3>Quand utiliser Emoji Copy &amp; Paste</h3><p>Vous pouvez utiliser les émojis copiés dans des messages, des publications sur les réseaux sociaux, des commentaires, des documents, des notes et des formulaires en ligne. L’outil de combinaison est utile pour préparer plusieurs symboles ensemble avant de les coller dans une autre application.</p><p>Les favoris facilitent l’accès aux symboles fréquemment utilisés et la liste des éléments récents permet de les recopier sans nouvelle recherche.</p><h3>Drapeaux de pays dans Microsoft Word</h3><p>Certains logiciels Windows affichent les drapeaux Unicode sous forme de codes pays à deux lettres. Les cartes de drapeaux peuvent donc copier une véritable image PNG à coller dans Word ; la copie de l’émoji de drapeau Unicode standard reste également disponible séparément.</p><p>Vous pouvez ainsi choisir le drapeau Unicode standard lorsque l’application de destination l’affiche correctement ou la version PNG lorsque vous souhaitez afficher une image.</p><h3>Cinq langues d’interface</h3><ul><li>Anglais</li><li>Croate</li><li>Allemand</li><li>Italien</li><li>Espagnol</li></ul><h3>Adapté à chaque écran</h3><p>L’interface adaptative fonctionne sur ordinateur, tablette et téléphone. Elle comprend les thèmes clair et sombre, la navigation par catégories, la recherche, les favoris et les émojis récents.</p><h3>Utilisation gratuite</h3><p>Aucun compte Apps &amp; Games n’est requis. Ouvrez l’application et commencez immédiatement à copier des émojis. Pour les statistiques, la publicité et la confidentialité, consultez la <a href=\"/privacy-policy-fr\"><u>politique de confidentialité</u></a>.</p>"};
    pages["qr-code-generator"].fr = {"title":"QR Code Generator — Créateur de QR gratuit et privé | Apps & Games","description":"Créez gratuitement des codes QR pour le Wi-Fi, les sites Web, le texte, les e-mails, le téléphone, les SMS, les contacts et les positions GPS directement dans votre navigateur. Exportez en PNG ou SVG.","badge":"APP • CODE QR • NAVIGATEUR","subtitle":"Un scan. Des possibilités infinies.","text":"Créez huit types de codes QR dans votre navigateur. Aucun compte ni envoi du contenu QR vers un serveur ; exportez un PNG ou un SVG imprimable.","primary":"Ouvrir QR Code Generator →","back":"Retour aux applications","info":"<h2>À propos de cette application</h2><p>Créez des codes QR lisibles pour l’accès Wi-Fi, les liens Web, le texte, les e-mails, les numéros de téléphone internationaux, les brouillons de SMS, les contacts vCard et les positions GPS.</p><h3>Ce que vous pouvez faire</h3><ul><li>Huit types de QR</li><li>Téléchargements PNG et SVG, impression et copie d’image lorsque ces fonctions sont prises en charge</li><li>Six langues d’interface : anglais, croate, allemand, italien, espagnol et français</li><li>Thèmes clair, sombre et système ; mise en page mobile adaptative</li></ul><h3>Comment utiliser l’application</h3><p>Choisissez un type de QR, saisissez les informations et cliquez sur Generate. Scannez le résultat avec votre téléphone avant de le partager ou de l’imprimer. Pour les positions, saisissez les coordonnées ou demandez la position de votre appareil avec votre autorisation.</p><h3>Confidentialité et sécurité</h3><p>Le contenu des QR est généré dans votre navigateur ; le générateur ne comporte ni publicité, ni statistiques, ni scripts externes. Seules les préférences de langue et de thème sont enregistrées. L’accès à la position nécessite votre autorisation ; Google Maps ne reçoit les coordonnées que si vous ouvrez son lien.</p><h3>Web / PWA</h3><p>Utilisez l’application dans votre navigateur ou installez la PWA sur un appareil compatible. Les fonctions principales de génération QR fonctionnent hors ligne après la première configuration réussie.</p><h3>Voir les options de don</h3><p>L’application est gratuite. Vous pouvez, si vous le souhaitez, soutenir le développement d’Apps &amp; Games via le portail officiel.</p><p><a href=\"https://appsandgames.org/#info\" target=\"_blank\" rel=\"noopener noreferrer\"><u>Voir les options de don ↗</u></a></p><h3>Liens officiels</h3><p><a href=\"/\">Apps &amp; Games</a> · <a href=\"/privacy-policy-fr\">Politique de confidentialité</a></p><figure><img class=\"qr-detail-cover\" src=\"assets/social/qr-code-generator.jpg\" width=\"1200\" height=\"630\" alt=\"Visuel de QR Code Generator Apps &amp; Games\" loading=\"lazy\"></figure>","webinstall":"Installer la PWA","webtitle":"Web / PWA","webtext":"Utilisez l’application dans un navigateur ou installez-la comme PWA. Les outils QR principaux fonctionnent hors ligne après la configuration.","ad":"Publicité — une bannière apparaît ici uniquement si vous consentez à la publicité."};
    pages["unit-converter"].fr = {"title":"Unit Converter — Convertisseur d’unités gratuit | Apps & Games","description":"Convertissez des unités de longueur, masse, volume, surface, temps, vitesse, énergie, puissance, données et d’autres mesures dans une application multilingue.","badge":"APP • CONVERTISSEUR • NAVIGATEUR","subtitle":"Conversions rapides des unités courantes et techniques","text":"Unit Converter est une application gratuite pour navigateur permettant des conversions rapides dans 17 catégories utiles et 115 unités de mesure. Elle réunit les unités courantes, techniques, énergétiques et numériques dans une interface multilingue claire.","primary":"Ouvrir Unit Converter →","back":"Retour aux applications","info":"<h2>Ce que fait Unit Converter</h2><p>Saisissez un nombre, choisissez l’unité de départ et l’unité cible ; la valeur convertie s’affiche immédiatement. Les deux champs sont modifiables, ce qui permet de calculer facilement dans les deux sens sans reconfigurer la conversion.</p><p>L’application couvre la longueur, le temps, le volume, la surface, la masse, la température, la vitesse, l’énergie, la puissance, la pression, les angles, la fréquence, la consommation de carburant, la force, le couple, le stockage numérique et le débit de données.</p><h3>Principaux avantages</h3><ul><li>17 catégories pratiques et 115 unités de mesure.</li><li>Les noms des unités sont traduits dans la langue d’interface choisie.</li><li>Croate, anglais, allemand, italien et espagnol.</li><li>Conversions métriques, impériales, techniques et numériques.</li><li>Affichage adaptatif pour ordinateur, tablette et téléphone.</li><li>Gratuit, sans compte Apps &amp; Games.</li></ul><h3>Exemples de conversions utiles</h3><p>Convertissez des kilomètres en miles, des kilogrammes en livres, des litres en gallons, des mètres carrés en acres, des kilowatts en chevaux-vapeur, des bits en octets, des joules en kWh, des newtons, des couples et des débits de données.</p><h3>Comment utiliser l’application</h3><p>Ouvrez l’application, choisissez une catégorie et deux unités, puis saisissez une valeur dans l’un des champs. Vous pouvez changer la langue d’interface à tout moment.</p><h3>Confidentialité et disponibilité</h3><p>Unit Converter ne nécessite pas de compte Apps &amp; Games. Les calculs sont effectués directement dans le navigateur. Pour en savoir plus sur les statistiques, la publicité et la confidentialité, consultez la <a href=\"/privacy-policy-fr\"><u>politique de confidentialité</u></a>.</p>"};
    pages["wizard-chess-3d"].fr = {"title":"Animated 3D Chess — Jeu d’échecs gratuit | Apps & Games","description":"Échecs 3D gratuits avec six niveaux d’IA, jeu hors ligne et multijoueur privé en ligne entre Web/PWA V1.2.0 et Windows V1.2.0.","badge":"JEU • 3D • STRATÉGIE","subtitle":"Échecs 3D pour Web/PWA et Windows — multijoueur en ligne et revanches dans la V1.2.0","text":"Affrontez six niveaux d’IA, jouez localement ou créez une salle privée en ligne avec un ami via Web/PWA V1.2.0 ou Windows V1.2.0. Les modes hors ligne restent disponibles. Profitez de revanches avec inversion automatique des couleurs. Windows V1.2.0 améliore également la reconnexion et propose la recherche de mises à jour dans Infos.","primary":"Jouer à Animated 3D Chess →","back":"Retour aux jeux","info":"<h2>Comment jouer</h2><p>Choisissez un niveau informatique ou deux joueurs sur un même appareil ; sélectionnez une pièce et une case de destination légale.</p><h3>Fonctionnalités du jeu</h3><ul><li>Six niveaux d’IA, dont Stockfish local intégré au niveau 6</li><li>Deux joueurs sur un même appareil avec rotation facultative de la caméra</li><li>Règles légales des échecs, annulation, sauvegarde et chargement</li><li>Cinq langues, PWA installable</li></ul><h3>Multijoueur en ligne — Web/PWA V1.2.0 et Windows V1.2.0</h3><p>Jouez entre navigateurs et PC Windows : les blancs créent une salle privée et partagent son code de 10 caractères ; les noirs la rejoignent. Les deux joueurs ont besoin d’Internet pour jouer en ligne. Aucun compte Apps &amp; Games n’est requis. Web/PWA V1.2.0 et Windows V1.2.0 prennent tous deux en charge le multijoueur en ligne.</p><p>Les revanches avec inversion automatique des couleurs nécessitent un client compatible V1.2 chez les deux joueurs.</p><p>Profitez de revanches avec inversion automatique des couleurs. Windows V1.2.0 améliore aussi la reconnexion et propose la recherche de mises à jour dans Infos.</p><figure><img src=\"assets/images/wizard-chess-3d-cover.png\" alt=\"Échiquier Animated 3D Chess\" loading=\"lazy\" style=\"width:100%;height:auto;border-radius:14px\"><figcaption>Animated 3D Chess</figcaption></figure><figure><img src=\"assets/images/wizard-chess-3d-side.png\" alt=\"Vue latérale d’Animated 3D Chess\" loading=\"lazy\" style=\"width:100%;height:auto;border-radius:14px\"></figure><h3>Hors ligne et installation</h3><p>Après un premier chargement complet, les modes d’échecs principaux et les modèles 3D fonctionnent hors ligne. Le niveau 6 Stockfish nécessite également la mise en cache des fichiers du moteur pendant la connexion.</p><p><a href=\"/privacy-policy-fr#animated-3d-chess\"><u>Politique de confidentialité</u></a></p>"};
    pages["template-studio"]={"kind":"app","en":{"title":"Template Studio — Productivity | Apps & Games","description":"Create, edit, compare and organize text templates, prompts and revisions locally.","badge":"APP · WEB / PWA","subtitle":"Your templates, your workspace.","text":"Create, edit, compare and organize text templates, prompts and revisions locally.","primary":"Open / Install Web App","back":"Back to Apps","info":"<h2>About Template Studio</h2><p>Import TXT, Markdown or Template Studio JSON, create documents, compare revisions and export backups. No account is required.</p><h3>Installation and offline use</h3><p>Open the web app in a supported browser. Use the browser’s install or Add to Home Screen option if available. After the first successful cache, core functions work offline. Updates require a connection.</p><h3>Local data and privacy</h3><p>Documents and revisions stay in browser storage; the app does not encrypt them. Export regular backups; clearing site data may erase the library. The editor has no ads, analytics or AI service integration.</p><p><a href=\"https://appsandgames.org/privacy-policy#template-studio\">Privacy policy</a></p>"},"hr":{"title":"Template Studio — Produktivnost | Apps & Games","description":"Stvarajte, uređujte, uspoređujte i organizirajte tekstualne predloške, promptove i revizije lokalno.","badge":"APP · WEB / PWA","subtitle":"Vaši predlošci, vaš radni prostor.","text":"Stvarajte, uređujte, uspoređujte i organizirajte tekstualne predloške, promptove i revizije lokalno.","primary":"Otvori / instaliraj web aplikaciju","back":"Natrag na aplikacije","info":"<h2>O Template Studiju</h2><p>Uvezite TXT, Markdown ili Template Studio JSON, stvarajte dokumente, uspoređujte revizije i izvozite sigurnosne kopije. Račun nije potreban.</p><h3>Instalacija i offline rad</h3><p>Otvorite web aplikaciju u podržanom pregledniku. Koristite instalaciju ili dodavanje na početni zaslon ako je dostupno. Nakon uspješnog prvog cacheiranja osnovne funkcije rade offline. Ažuriranja zahtijevaju vezu.</p><h3>Lokalni podaci i privatnost</h3><p>Dokumenti i revizije ostaju u pohrani preglednika; aplikacija ih ne šifrira. Redovito izvozite kopije; brisanje podataka stranice može ukloniti biblioteku. U uređivaču nema oglasa, analitike ni integracije AI servisa.</p><p><a href=\"https://appsandgames.org/privacy-policy#template-studio\">Pravila privatnosti</a></p>"},"de":{"title":"Template Studio — Produktivität | Apps & Games","description":"Textvorlagen, Prompts und Revisionen lokal erstellen, bearbeiten, vergleichen und organisieren.","badge":"APP · WEB / PWA","subtitle":"Ihre Vorlagen, Ihr Arbeitsbereich.","text":"Textvorlagen, Prompts und Revisionen lokal erstellen, bearbeiten, vergleichen und organisieren.","primary":"Web-App öffnen / installieren","back":"Zurück zu den Apps","info":"<h2>Über Template Studio</h2><p>TXT, Markdown oder Template Studio JSON importieren, Dokumente erstellen, Revisionen vergleichen und Sicherungen exportieren. Kein Konto nötig.</p><h3>Installation und Offline-Nutzung</h3><p>Web-App im unterstützten Browser öffnen. Falls verfügbar, Installieren oder Zum Startbildschirm hinzufügen wählen. Nach erfolgreichem erstmaligem Caching sind Grundfunktionen offline verfügbar. Updates benötigen Internet.</p><h3>Lokale Daten und Datenschutz</h3><p>Dokumente und Revisionen bleiben im Browserspeicher; die App verschlüsselt sie nicht. Regelmäßig Sicherungen exportieren. Das Löschen der Website-Daten kann die Bibliothek entfernen. Keine Werbung, Analyse oder KI-Dienste im Editor.</p><p><a href=\"https://appsandgames.org/privacy-policy#template-studio\">Datenschutzerklärung</a></p>"},"it":{"title":"Template Studio — Produttività | Apps & Games","description":"Crea, modifica, confronta e organizza modelli di testo, prompt e revisioni in locale.","badge":"APP · WEB / PWA","subtitle":"I tuoi modelli, il tuo spazio di lavoro.","text":"Crea, modifica, confronta e organizza modelli di testo, prompt e revisioni in locale.","primary":"Apri / installa app web","back":"Torna alle app","info":"<h2>Informazioni su Template Studio</h2><p>Importa TXT, Markdown o JSON di Template Studio, crea documenti, confronta revisioni ed esporta backup. Non serve un account.</p><h3>Installazione e uso offline</h3><p>Apri l’app web in un browser supportato. Usa Installa o Aggiungi alla schermata Home se disponibile. Dopo la prima cache riuscita, le funzioni principali operano offline. Gli aggiornamenti richiedono una connessione.</p><h3>Dati locali e privacy</h3><p>Documenti e revisioni restano nel browser; l’app non li cifra. Esporta backup regolarmente: cancellare i dati del sito può eliminare la libreria. L’editor non contiene pubblicità, analisi o integrazioni IA.</p><p><a href=\"https://appsandgames.org/privacy-policy#template-studio\">Informativa sulla privacy</a></p>"},"es":{"title":"Template Studio — Productividad | Apps & Games","description":"Crea, edita, compara y organiza plantillas de texto, prompts y revisiones localmente.","badge":"APP · WEB / PWA","subtitle":"Tus plantillas, tu espacio de trabajo.","text":"Crea, edita, compara y organiza plantillas de texto, prompts y revisiones localmente.","primary":"Abrir / instalar aplicación web","back":"Volver a las apps","info":"<h2>Acerca de Template Studio</h2><p>Importa TXT, Markdown o JSON de Template Studio, crea documentos, compara revisiones y exporta copias. No necesitas una cuenta.</p><h3>Instalación y uso sin conexión</h3><p>Abre la aplicación web en un navegador compatible. Usa Instalar o Añadir a la pantalla de inicio si está disponible. Tras la primera caché correcta, las funciones básicas funcionan sin conexión. Las actualizaciones requieren internet.</p><h3>Datos locales y privacidad</h3><p>Los documentos y revisiones permanecen en el navegador; la aplicación no los cifra. Exporta copias con regularidad: borrar los datos del sitio puede eliminar la biblioteca. El editor no contiene publicidad, analítica ni integración de IA.</p><p><a href=\"https://appsandgames.org/privacy-policy#template-studio\">Política de privacidad</a></p>"},"fr":{"title":"Template Studio — Productivité | Apps & Games","description":"Créez, modifiez, comparez et organisez localement vos modèles de texte, prompts et révisions.","badge":"APP · WEB / PWA","subtitle":"Vos modèles, votre espace de travail.","text":"Créez, modifiez, comparez et organisez localement vos modèles de texte, prompts et révisions.","primary":"Ouvrir / installer l’application Web","back":"Retour aux applications","info":"<h2>À propos de Template Studio</h2><p>Importez des fichiers TXT, Markdown ou JSON Template Studio, créez des documents, comparez les révisions et exportez des sauvegardes. Aucun compte requis.</p><h3>Installation et utilisation hors ligne</h3><p>Ouvrez l’application Web dans un navigateur compatible. Utilisez Installer ou Ajouter à l’écran d’accueil si disponible. Après la première mise en cache réussie, les fonctions principales sont disponibles hors ligne. Les mises à jour nécessitent une connexion.</p><h3>Données locales et confidentialité</h3><p>Les documents et révisions restent dans le navigateur ; l’application ne les chiffre pas. Exportez régulièrement des sauvegardes : effacer les données du site peut supprimer la bibliothèque. Aucun service publicitaire, analytique ou IA intégré à l’éditeur.</p><p><a href=\"https://appsandgames.org/privacy-policy-fr#template-studio\">Politique de confidentialité</a></p>"}};
    const page = pages[slug];
    if (!page) return;

    const qLang = new URLSearchParams(location.search).get("lang");
    const saved = localStorage.getItem(STORAGE_KEY);
    const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
    let language = SUPPORTED.includes(qLang) ? qLang : (SUPPORTED.includes(saved) ? saved : (SUPPORTED.includes(browser) ? browser : "en"));

    const header = document.querySelector(".header-content");
    const themeToggle = document.getElementById("themeToggle");
    if (header && themeToggle && !document.getElementById("languageSelect")) {
        const actions = document.createElement("div");
        actions.className = "header-actions";
        const label = document.createElement("label");
        label.className = "sr-only";
        label.htmlFor = "languageSelect";
        const select = document.createElement("select");
        select.id = "languageSelect";
        select.className = "language-select";
        select.setAttribute("data-ag-language-menu", "");
        select.innerHTML = '<option value="en">EN</option><option value="hr">HR</option><option value="de">DE</option><option value="it">IT</option><option value="es">ES</option><option value="fr">FR</option>';
        themeToggle.replaceWith(actions);
        actions.append(label, select, themeToggle);
    }

    ensureStandardLanguageMenu();

    const select = document.getElementById("languageSelect");
    const label = document.querySelector('label[for="languageSelect"]');
    const heroBadge = document.querySelector(".hero-badge");
    const heroSubtitle = document.querySelector(".hero-subtitle");
    const heroText = document.querySelector(".hero-text");
    const primary = document.querySelector(".hero-buttons .primary-button");
    const secondary = document.querySelector(".hero-buttons .secondary-button");
    const infoCard = document.querySelector(".info-card");
    const descriptionMeta = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');

    const original = {
        title: document.title,
        description: descriptionMeta?.content || "",
        badge: heroBadge?.textContent || "",
        subtitle: heroSubtitle?.textContent || "",
        text: heroText?.textContent || "",
        primary: primary?.textContent || "",
        back: secondary?.textContent || "",
        info: infoCard?.innerHTML || ""
    };

    function setCommon(lang) {
        const c = common[lang] || common.en;
        const navSpans = document.querySelectorAll(".main-nav a span");
        if (navSpans[0]) navSpans[0].textContent = c.navApps;
        if (navSpans[1]) navSpans[1].textContent = c.navGames;
        if (navSpans[2]) navSpans[2].textContent = c.navInfo;
        const logo = document.querySelector(".logo");
        if (logo) logo.setAttribute("aria-label", "Apps & Games " + c.home);
        const nav = document.querySelector(".main-nav");
        if (nav) nav.setAttribute("aria-label", c.navApps + " / " + c.navGames + " / " + c.navInfo);
        if (label) label.textContent = c.selectLanguage;
        if (select) select.setAttribute("aria-label", c.selectLanguage);
        if (themeToggle) themeToggle.setAttribute("aria-label", c.theme);
        const footerLinks = document.querySelectorAll(".footer-links a");
        if (footerLinks[0]) footerLinks[0].textContent = c.home;
        if (footerLinks[1]) footerLinks[1].textContent = c.navApps;
        if (footerLinks[2]) footerLinks[2].textContent = c.navGames;
        if (footerLinks[3]) {
            footerLinks[3].textContent = c.privacy;
            const link = footerLinks[3];
            if (lang === "fr") {
                if (!link.dataset.agOriginalPrivacy) link.dataset.agOriginalPrivacy = link.getAttribute("href");
                link.href = slug === "template-studio" ? "https://appsandgames.org/privacy-policy-fr#template-studio" : "/privacy-policy-fr";
            } else if (link.dataset.agOriginalPrivacy) link.href = link.dataset.agOriginalPrivacy;
        }
    }

    function applyLanguage(lang, updateUrl = false) {
        language = SUPPORTED.includes(lang) ? lang : "en";
        localStorage.setItem(STORAGE_KEY, language);
        document.documentElement.lang = language;
        if (select) select.value = language;
        setCommon(language);

        if (language === "en" && !page.en) {
            document.title = original.title;
            if (descriptionMeta) descriptionMeta.content = original.description;
            if (heroBadge) heroBadge.textContent = original.badge;
            if (heroSubtitle) heroSubtitle.textContent = original.subtitle;
            if (heroText) heroText.textContent = original.text;
            if (primary) primary.textContent = original.primary;
            if (secondary) secondary.textContent = original.back;
            if (infoCard) infoCard.innerHTML = original.info;
        } else {
            const d = page[language] || page.en || page.hr;
            document.title = d.title;
            if (descriptionMeta) descriptionMeta.content = d.description;
            if (heroBadge) heroBadge.textContent = d.badge;
            if (heroSubtitle) heroSubtitle.textContent = d.subtitle;
            if (heroText) heroText.textContent = d.text;
            if (primary) primary.textContent = d.primary;
            if (secondary) secondary.textContent = d.back;
            if (infoCard) infoCard.innerHTML = `<span class="section-label">${common[language][page.kind === "game" ? "aboutGame" : "aboutApp"]}</span>${d.info}`;
        }

        if (slug === "emoji-copy-paste") {
            const downloads = {
                en: {
                    webTitle: "Web App",
                    webOpen: "Install Web App",
                    webDescription: "Runs directly in your browser and does not require a traditional installer. Works on Windows and Mac (macOS) computers as well as iPhone, iPad and Android devices in supported browsers and can be installed as a web app (PWA). After the first successful load, core features also work offline. Favorites and recently used emojis are stored locally on your device, and no Apps & Games account is required."
                },
                hr: {
                    webTitle: "Web App",
                    webOpen: "Instaliraj web aplikaciju",
                    webDescription: "Radi izravno u pregledniku i ne zahtijeva klasični instalacijski program. Radi na Windows i Mac (macOS) računalima te iPhone, iPad i Android uređajima u podržanim preglednicima i može se instalirati kao web aplikacija (PWA). Nakon prvog uspješnog učitavanja osnovne funkcije rade i bez internetske veze. Favoriti i nedavno korišteni emojiji spremaju se lokalno na uređaju i nije potreban Apps & Games račun."
                },
                de: {
                    webTitle: "Web App",
                    webOpen: "Web-App installieren",
                    webDescription: "Läuft direkt im Browser und benötigt kein klassisches Installationsprogramm. Funktioniert auf Windows- und Mac-Computern (macOS) sowie auf iPhone-, iPad- und Android-Geräten in unterstützten Browsern und kann als Web-App (PWA) installiert werden. Nach dem ersten erfolgreichen Laden funktionieren die Grundfunktionen auch offline. Favoriten und zuletzt verwendete Emojis werden lokal auf deinem Gerät gespeichert, und ein Apps-&-Games-Konto ist nicht erforderlich."
                },
                it: {
                    webTitle: "Web App",
                    webOpen: "Installa Web App",
                    webDescription: "Funziona direttamente nel browser e non richiede un programma di installazione tradizionale. Funziona su computer Windows e Mac (macOS) e su dispositivi iPhone, iPad e Android nei browser supportati e può essere installata come app web (PWA). Dopo il primo caricamento riuscito, le funzioni principali funzionano anche offline. I preferiti e gli emoji usati di recente vengono salvati localmente sul dispositivo e non è richiesto un account Apps & Games."
                },
                es: {
                    webTitle: "Web App",
                    webOpen: "Instalar Web App",
                    webDescription: "Se ejecuta directamente en el navegador y no requiere un instalador tradicional. Funciona en ordenadores Windows y Mac (macOS), así como en dispositivos iPhone, iPad y Android con navegadores compatibles, y se puede instalar como aplicación web (PWA). Después de la primera carga correcta, las funciones principales también funcionan sin conexión. Los favoritos y los emojis usados recientemente se guardan localmente en el dispositivo y no se requiere una cuenta de Apps & Games."
                },
                fr: {"webTitle":"Application Web","webOpen":"Installer l’application Web","webDescription":"Fonctionne directement dans votre navigateur sans programme d’installation traditionnel. Compatible avec Windows, Mac (macOS), iPhone, iPad et Android dans les navigateurs pris en charge, et installable comme application Web (PWA). Après le premier chargement réussi, les fonctionnalités principales fonctionnent également hors ligne. Les favoris et les émojis utilisés récemment sont enregistrés localement sur votre appareil ; aucun compte Apps & Games n’est requis."}
            }[language];

            const webPlatformTitle = document.getElementById("web-platform-title");
            const webAppOpen = document.getElementById("web-app-open");
            const webAppDescription = document.getElementById("web-app-description");

            if (webPlatformTitle) webPlatformTitle.textContent = downloads.webTitle;
            if (webAppOpen) webAppOpen.textContent = downloads.webOpen;
            if (webAppDescription) webAppDescription.textContent = downloads.webDescription;
        }

        if (slug === "qr-code-generator") {
            infoCard?.querySelectorAll('a[href="https://appsandgames.org/#info"]').forEach(link => { link.href = "https://appsandgames.org/#donate"; });
            const extra = page[language] || page.en;
            const title = document.getElementById("qr-web-title");
            const description = document.getElementById("qr-web-description");
            const installLink = document.getElementById("qr-install-cta");
            const ad = document.querySelector(".qr-ad-placeholder");
            if (title) title.textContent = extra.webtitle;
            if (description) description.textContent = extra.webtext;
            if (installLink) installLink.textContent = extra.webinstall;
            const storeCopy = {
                en: ["Windows (Microsoft Store)", "Free Windows 11 x64 app from Microsoft Store. Create QR codes offline, with no ads or registration. Check for updates in About.", "Get from Microsoft Store"],
                hr: ["Windows (Microsoft Store)", "Besplatna aplikacija za Windows 11 x64 iz Microsoft Storea. Izrada QR kodova bez interneta, oglasa i registracije. Provjera ažuriranja u odjeljku O aplikaciji.", "Preuzmi iz Microsoft Storea"],
                de: ["Windows (Microsoft Store)", "Kostenlose App für Windows 11 x64 aus dem Microsoft Store. QR-Codes offline erstellen, ohne Werbung oder Registrierung. Updates im Info-Bereich prüfen.", "Aus dem Microsoft Store beziehen"],
                it: ["Windows (Microsoft Store)", "App gratuita per Windows 11 x64 dal Microsoft Store. Crea QR offline, senza pubblicità né registrazione. Verifica gli aggiornamenti nella sezione Informazioni.", "Scarica dal Microsoft Store"],
                es: ["Windows (Microsoft Store)", "App gratuita para Windows 11 x64 desde Microsoft Store. Crea QR sin conexión, sin anuncios ni registro. Busca actualizaciones en la sección Acerca de.", "Obtener en Microsoft Store"],
                fr: ["Windows (Microsoft Store)","Application gratuite pour Windows 11 x64 disponible sur le Microsoft Store. Créez des codes QR hors ligne, sans publicité ni inscription. Recherchez les mises à jour dans À propos.","Obtenir sur le Microsoft Store"]
            }[language] || ["Windows (Microsoft Store)", "Free Windows 11 x64 app from Microsoft Store. Create QR codes offline, with no ads or registration. Check for updates in About.", "Get from Microsoft Store"];
            const storeTitle = document.getElementById("qr-store-title");
            const storeDescription = document.getElementById("qr-store-description");
            const storeLink = document.getElementById("qr-store-link");
            if (storeTitle) storeTitle.textContent = storeCopy[0];
            if (storeDescription) storeDescription.textContent = storeCopy[1];
            if (storeLink) storeLink.textContent = storeCopy[2];
            const portableCopy = {
                "en": [
                    "Windows Portable",
                    "Free Windows 11 x64 app. No installation required; Microsoft Edge WebView2 Runtime is required. Extract the entire ZIP into a writable folder and run the EXE. Core QR tools work offline.",
                    "Download Portable ZIP"
                ],
                "hr": [
                    "Windows Portable",
                    "Besplatna aplikacija za Windows 11 x64. Instalacija aplikacije nije potrebna; potreban je Microsoft Edge WebView2 Runtime. Raspakirajte cijeli ZIP u mapu s pravom pisanja i pokrenite EXE. Osnovni QR alati rade bez interneta.",
                    "Preuzmi Portable ZIP"
                ],
                "de": [
                    "Windows Portable",
                    "Kostenlose App für Windows 11 x64. Keine Installation der App nötig; Microsoft Edge WebView2 Runtime ist erforderlich. Entpacke die gesamte ZIP-Datei in einen beschreibbaren Ordner und starte die EXE. Die QR-Grundfunktionen sind offline verfügbar.",
                    "Portable-ZIP herunterladen"
                ],
                "it": [
                    "Windows Portable",
                    "App gratuita per Windows 11 x64. Non richiede installazione; è necessario Microsoft Edge WebView2 Runtime. Estrai l'intero ZIP in una cartella scrivibile ed esegui il file EXE. Le funzioni QR principali funzionano offline.",
                    "Scarica ZIP Portable"
                ],
                "es": [
                    "Windows Portable",
                    "App gratuita para Windows 11 x64. No requiere instalación; necesita Microsoft Edge WebView2 Runtime. Extrae todo el ZIP en una carpeta con permisos de escritura y ejecuta el EXE. Las funciones QR básicas funcionan sin conexión.",
                    "Descargar ZIP Portable"
                ],
                fr: ["Windows Portable","Application gratuite pour Windows 11 x64. Aucune installation nécessaire ; Microsoft Edge WebView2 Runtime est requis. Extrayez l’intégralité du ZIP dans un dossier accessible en écriture et lancez le fichier EXE. Les outils QR principaux fonctionnent hors ligne.","Télécharger le ZIP Portable"]
            };
            const portable = portableCopy[language] || portableCopy.en;
            const portableTitle = document.getElementById("qr-portable-title");
            const portableDescription = document.getElementById("qr-portable-description");
            const portableLink = document.getElementById("qr-portable-link");
            if (portableTitle) portableTitle.textContent = portable[0];
            if (portableDescription) portableDescription.textContent = portable[1];
            if (portableLink) portableLink.textContent = portable[2];
            const portableSecurityCopy = {
                "en": [
                    "Windows SmartScreen",
                    "This EXE is not digitally signed. If Windows protected your PC reports an unrecognized app, verify that the ZIP came from our official GitHub Release, compare its SHA-256 with the value below and scan the extracted files. Only if these checks pass and you trust the source may you choose More info → Run anyway, if available and allowed by your device policy. Otherwise choose Don't run. Never bypass malware detections or disable SmartScreen.",
                    "Official GitHub Release",
                    "SHA-256 of the ZIP",
                    "In PowerShell, open the folder containing the downloaded ZIP and run:"
                ],
                "hr": [
                    "Windows SmartScreen",
                    "Ovaj EXE nije digitalno potpisan. Ako Windows protected your PC upozori na neprepoznatu aplikaciju, provjerite da ZIP potječe iz našeg službenog GitHub Releasea, usporedite SHA-256 s vrijednošću ispod i skenirajte raspakirane datoteke. Samo ako provjere prođu i vjerujete izvoru, možete odabrati More info → Run anyway, ako je dostupno i dopušteno pravilima uređaja. U suprotnom odaberite Don't run. Ne zaobilazite detekcije zlonamjernog softvera i ne isključujte SmartScreen.",
                    "Službeni GitHub Release",
                    "SHA-256 ZIP-a",
                    "U PowerShellu otvorite mapu s preuzetim ZIP-om i pokrenite:"
                ],
                "de": [
                    "Windows SmartScreen",
                    "Diese EXE ist nicht digital signiert. Wenn Windows protected your PC vor einer unbekannten App warnt, prüfen Sie, ob die ZIP-Datei aus unserem offiziellen GitHub Release stammt, vergleichen Sie den SHA-256-Wert unten und scannen Sie die entpackten Dateien. Nur wenn alle Prüfungen erfolgreich sind und Sie der Quelle vertrauen, können Sie Weitere Informationen → Trotzdem ausführen wählen, sofern verfügbar und durch die Geräterichtlinien erlaubt. Andernfalls Nicht ausführen wählen. Keine Malware-Erkennung umgehen oder SmartScreen deaktivieren.",
                    "Offizielles GitHub Release",
                    "SHA-256 der ZIP-Datei",
                    "Öffnen Sie in PowerShell den Ordner mit der heruntergeladenen ZIP-Datei und führen Sie Folgendes aus:"
                ],
                "it": [
                    "Windows SmartScreen",
                    "Questo EXE non è firmato digitalmente. Se Windows protected your PC segnala un'app non riconosciuta, verifica che lo ZIP provenga dal nostro GitHub Release ufficiale, confronta il suo SHA-256 con il valore qui sotto e analizza i file estratti. Solo se le verifiche hanno esito positivo e ritieni attendibile la fonte, puoi scegliere Ulteriori informazioni → Esegui comunque, se disponibile e consentito dai criteri del dispositivo. Altrimenti scegli Non eseguire. Non aggirare il rilevamento di malware e non disattivare SmartScreen.",
                    "GitHub Release ufficiale",
                    "SHA-256 dello ZIP",
                    "In PowerShell, apri la cartella contenente lo ZIP scaricato ed esegui:"
                ],
                "es": [
                    "Windows SmartScreen",
                    "Este EXE no tiene firma digital. Si Windows protected your PC advierte de una aplicación desconocida, comprueba que el ZIP proviene de nuestro GitHub Release oficial, compara su SHA-256 con el valor de abajo y analiza los archivos extraídos. Solo si las comprobaciones son satisfactorias y confías en el origen, puedes elegir Más información → Ejecutar de todas formas, si está disponible y permitido por las directivas del dispositivo. De lo contrario, selecciona No ejecutar. No eludas detecciones de malware ni desactives SmartScreen.",
                    "GitHub Release oficial",
                    "SHA-256 del ZIP",
                    "En PowerShell, abre la carpeta que contiene el ZIP descargado y ejecuta:"
                ],
                fr: ["Windows SmartScreen","Ce fichier EXE n’est pas signé numériquement. Si Windows protected your PC signale une application non reconnue, vérifiez que le ZIP provient de notre publication GitHub officielle, comparez sa somme SHA-256 à la valeur ci-dessous et analysez les fichiers extraits. Uniquement si ces vérifications réussissent et si vous faites confiance à la source, vous pouvez choisir Informations complémentaires → Exécuter quand même, si cette option est disponible et autorisée par les règles de votre appareil. Sinon, choisissez Ne pas exécuter. Ne contournez jamais les détections de logiciels malveillants et ne désactivez pas SmartScreen.","Publication GitHub officielle","SHA-256 du ZIP","Dans PowerShell, ouvrez le dossier contenant le ZIP téléchargé et exécutez :"]
            };
            const portableSecurity = portableSecurityCopy[language] || portableSecurityCopy.en;
            ["qr-portable-security-title", "qr-portable-security-text", "qr-portable-release-link", "qr-portable-sha-label", "qr-portable-hash-instruction"].forEach((id, i) => {
                const element = document.getElementById(id);
                if (element) element.textContent = portableSecurity[i];
            });
            if (ad) ad.textContent = extra.ad;
        }

        if (slug === "unit-converter") {
            const downloads = {
                en: {
                    webTitle: "Web App",
                    webOpen: "Open / Install Web App",
                    webDescription: "Runs directly in modern browsers on Windows, macOS, Android, iPhone/iPad and other modern devices. On supported browsers and devices, it can also be installed as a web app (PWA). After the first successful load, the converter can reopen with its core functionality without an internet connection. Theme and language preferences are stored locally on your device. No Apps & Games account is required."
                },
                hr: {
                    webTitle: "Web App",
                    webOpen: "Otvori / instaliraj Web App",
                    webDescription: "Radi izravno u modernim preglednicima na Windowsu, macOS-u, Androidu, iPhoneu/iPadu i drugim modernim uređajima. Na podržanim preglednicima i uređajima može se instalirati i kao web-aplikacija (PWA). Nakon prvog uspješnog učitavanja pretvarač se može ponovno otvoriti s osnovnim funkcijama i bez internetske veze. Postavke teme i jezika spremaju se lokalno na uređaju. Apps & Games račun nije potreban."
                },
                de: {
                    webTitle: "Web App",
                    webOpen: "Web-App öffnen / installieren",
                    webDescription: "Läuft direkt in modernen Browsern unter Windows, macOS, Android, auf iPhone/iPad und anderen modernen Geräten. Auf unterstützten Browsern und Geräten kann die App außerdem als Web-App (PWA) installiert werden. Nach dem ersten erfolgreichen Laden kann der Umrechner mit seinen Kernfunktionen auch ohne Internetverbindung erneut geöffnet werden. Design- und Spracheinstellungen werden lokal auf dem Gerät gespeichert. Ein Apps-&-Games-Konto ist nicht erforderlich."
                },
                it: {
                    webTitle: "Web App",
                    webOpen: "Apri / installa Web App",
                    webDescription: "Funziona direttamente nei browser moderni su Windows, macOS, Android, iPhone/iPad e altri dispositivi moderni. Nei browser e dispositivi supportati può anche essere installata come web app (PWA). Dopo il primo caricamento riuscito, il convertitore può essere riaperto con le funzioni principali anche senza connessione Internet. Le preferenze di tema e lingua vengono salvate localmente sul dispositivo. Non è richiesto un account Apps & Games."
                },
                es: {
                    webTitle: "Web App",
                    webOpen: "Abrir / instalar Web App",
                    webDescription: "Funciona directamente en navegadores modernos de Windows, macOS, Android, iPhone/iPad y otros dispositivos modernos. En navegadores y dispositivos compatibles también puede instalarse como aplicación web (PWA). Después de la primera carga correcta, el conversor puede volver a abrirse con sus funciones principales sin conexión a Internet. Las preferencias de tema e idioma se guardan localmente en el dispositivo. No se requiere una cuenta de Apps & Games."
                },
                fr: {"webTitle":"Application Web","webOpen":"Ouvrir / installer l’application Web","webDescription":"Fonctionne directement dans les navigateurs modernes sous Windows, macOS, Android, sur iPhone/iPad et sur d’autres appareils modernes. Sur les navigateurs et appareils compatibles, le convertisseur peut aussi être installé comme application Web (PWA). Après le premier chargement réussi, il peut être rouvert avec ses fonctionnalités principales sans connexion Internet. Les préférences de thème et de langue sont enregistrées localement sur votre appareil. Aucun compte Apps & Games n’est requis."}
            }[language];

            const webPlatformTitle = document.getElementById("web-platform-title");
            const webAppOpen = document.getElementById("web-app-open");
            const webAppDescription = document.getElementById("web-app-description");

            if (webPlatformTitle) webPlatformTitle.textContent = downloads.webTitle;
            if (webAppOpen) webAppOpen.textContent = downloads.webOpen;
            if (webAppDescription) webAppDescription.textContent = downloads.webDescription;
        }

        if (slug === "wizard-chess-3d") {
            const w = {
  "en": {
    "webTitle": "Web App",
    "webOpen": "Open / Install Web App",
    "webDescription": "Web/PWA V1.2.0 supports private online multiplayer, including against Windows V1.2.0. Internet is required for online play; offline AI and local two-player modes still work after caching. Stockfish level 6 needs its engine files cached. Rematches with automatic color swaps require both players to use a V1.2-compatible client.",
    "storeOpen": "Open in Microsoft Store",
    "storeDescription": "Free Windows V1.2.0 edition (Store package 1.2.0.0): play online with a friend using a private 10-character room code, including friends using Web/PWA V1.2.0. Enjoy rematches with automatic color swaps, improved reconnection and Check for updates in Info. Internet is required for online play; install and update through Microsoft Store."
  },
  "hr": {
    "webTitle": "Web App",
    "webOpen": "Otvori / instaliraj Web App",
    "webDescription": "Web/PWA V1.2.0 omogućuje privatne online partije, uključujući igranje protiv Windows V1.2.0 verzije. Za online igru potreban je internet; nakon učitavanja offline AI i lokalna igra ostaju dostupni. Stockfish razina 6 traži prethodno učitane datoteke. Revanš uz automatsku zamjenu boja zahtijeva da oba igrača koriste klijent kompatibilan s V1.2.",
    "storeOpen": "Otvori u Microsoft Storeu",
    "storeDescription": "Besplatna Windows V1.2.0 verzija (Store paket 1.2.0.0): igrajte privatne online partije s prijateljima na Windowsu ili Web/PWA V1.2.0 uz 10-znakovni kod sobe. Revanš uz automatsku zamjenu boja, poboljšano ponovno povezivanje i provjera ažuriranja u Info kartici. Za online igru potreban je internet; instalacija i ažuriranje putem Microsoft Storea."
  },
  "de": {
    "webTitle": "Web App",
    "webOpen": "Web-App öffnen / installieren",
    "webDescription": "Web/PWA V1.2.0 bietet private Online-Partien, auch gegen Windows V1.2.0. Für Online-Spiele ist Internet nötig; offline KI und lokale Partien bleiben nach dem Laden verfügbar. Stockfish Stufe 6 benötigt zuvor geladene Engine-Dateien. Revanchen mit automatischem Farbwechsel erfordern bei beiden Spielern einen V1.2-kompatiblen Client.",
    "storeOpen": "Im Microsoft Store öffnen",
    "storeDescription": "Kostenlose Windows-Version V1.2.0 (Store-Paket 1.2.0.0): private Online-Partien mit Freunden auf Windows oder Web/PWA V1.2.0 über einen 10-stelligen Raumcode. Revanchen mit automatischem Farbwechsel, verbesserte Wiederverbindung und Update-Prüfung unter Info. Internet ist für Online-Spiele erforderlich; Installation und Updates über Microsoft Store."
  },
  "it": {
    "webTitle": "Web App",
    "webOpen": "Apri / installa Web App",
    "webDescription": "Web/PWA V1.2.0 offre partite online private anche contro Windows V1.2.0. Serve Internet per il multiplayer; IA e partite locali restano disponibili offline dopo il caricamento. Stockfish livello 6 richiede i file del motore in cache. La rivincita con cambio automatico dei colori richiede un client compatibile con V1.2 per entrambi i giocatori.",
    "storeOpen": "Apri su Microsoft Store",
    "storeDescription": "Versione Windows V1.2.0 gratuita (pacchetto Store 1.2.0.0): partite online private con amici su Windows o Web/PWA V1.2.0 tramite un codice di stanza di 10 caratteri. Rivincite con cambio automatico dei colori, riconnessione migliorata e controllo degli aggiornamenti in Info. Serve Internet per giocare online; installazione e aggiornamenti tramite Microsoft Store."
  },
  "es": {
    "webTitle": "Web App",
    "webOpen": "Abrir / instalar Web App",
    "webDescription": "Web/PWA V1.2.0 admite partidas online privadas, incluso contra Windows V1.2.0. Se necesita Internet para jugar online; la IA y el juego local siguen disponibles sin conexión tras la carga. Stockfish nivel 6 requiere los archivos del motor en caché. La revancha con cambio automático de colores requiere que ambos jugadores utilicen un cliente compatible con V1.2.",
    "storeOpen": "Abrir en Microsoft Store",
    "storeDescription": "Versión gratuita de Windows V1.2.0 (paquete Store 1.2.0.0): partidas online privadas con amigos en Windows o Web/PWA V1.2.0 mediante un código de sala de 10 caracteres. Revanchas con cambio automático de colores, reconexión mejorada y búsqueda de actualizaciones en Info. Se necesita Internet para jugar online; instalación y actualizaciones en Microsoft Store."
  },
    fr: {"webTitle":"Application Web","webOpen":"Ouvrir / installer l’application Web","webDescription":"Web/PWA V1.2.0 prend en charge le multijoueur privé en ligne, y compris contre Windows V1.2.0. Internet est nécessaire pour jouer en ligne ; les modes IA hors ligne et deux joueurs locaux restent disponibles après la mise en cache. Le niveau 6 Stockfish nécessite les fichiers du moteur en cache. Les revanches avec inversion automatique des couleurs nécessitent un client compatible V1.2 chez les deux joueurs.","storeOpen":"Ouvrir dans le Microsoft Store","storeDescription":"Édition Windows V1.2.0 gratuite (package Store 1.2.0.0) : jouez en ligne avec un ami grâce à un code de salle privé de 10 caractères, y compris avec les amis utilisant Web/PWA V1.2.0. Profitez de revanches avec inversion automatique des couleurs, d’une reconnexion améliorée et de la recherche de mises à jour dans Infos. Internet est nécessaire pour jouer en ligne ; installation et mises à jour via le Microsoft Store."}
}[language];
            const title = document.getElementById("web-platform-title");
            const open = document.getElementById("web-app-open");
            const description = document.getElementById("web-app-description");
            if (title) title.textContent = w.webTitle;
            if (open) open.textContent = w.webOpen;
            if (description) description.textContent = w.webDescription;
            const storeOpen = document.getElementById("windows-store-open");
            const storeDescription = document.getElementById("windows-store-description");
            if (storeOpen) storeOpen.textContent = w.storeOpen;
            if (storeDescription) storeDescription.textContent = w.storeDescription;
            const chessPortable = {
  "en": [
    "Free Windows x64 game. No game installation required; Microsoft Edge WebView2 Evergreen Runtime is required. Extract the entire ZIP into a writable folder and run Animated3DChess.exe. Offline AI and local play work without internet; online multiplayer requires internet. Check for updates in Info; updates are installed manually.",
    "Download Portable ZIP",
    "Corresponding source code",
    "Windows SmartScreen",
    "This EXE is not digitally signed. If Windows protected your PC reports an unrecognized app, verify that the ZIP came from our official GitHub Release, compare its SHA-256 with the value below and scan the extracted files. Only if these checks pass and you trust the source may you choose More info → Run anyway, if available and allowed by your device policy. Otherwise choose Don't run. Never bypass malware detections or disable SmartScreen.",
    "Official GitHub Release",
    "SHA-256 of the ZIP",
    "In PowerShell, open the folder containing the downloaded ZIP and run:"
  ],
  "hr": [
    "Besplatna Windows x64 igra. Instalacija igre nije potrebna; potreban je Microsoft Edge WebView2 Evergreen Runtime. Raspakirajte cijeli ZIP u zapisivu mapu i pokrenite Animated3DChess.exe. AI i lokalna igra rade offline; online multiplayer zahtijeva internet. Provjerite ažuriranja u Info kartici; instaliraju se ručno.",
    "Preuzmi Portable ZIP",
    "Odgovarajući izvorni kod",
    "Windows SmartScreen",
    "Ovaj EXE nije digitalno potpisan. Ako Windows protected your PC upozori na neprepoznatu aplikaciju, provjerite da ZIP potječe iz našeg službenog GitHub Releasea, usporedite SHA-256 s vrijednošću ispod i skenirajte raspakirane datoteke. Samo ako provjere prođu i vjerujete izvoru, možete odabrati More info → Run anyway, ako je dostupno i dopušteno pravilima uređaja. U suprotnom odaberite Don't run. Ne zaobilazite detekcije zlonamjernog softvera i ne isključujte SmartScreen.",
    "Službeni GitHub Release",
    "SHA-256 ZIP-a",
    "U PowerShellu otvorite mapu s preuzetim ZIP-om i pokrenite:"
  ],
  "de": [
    "Kostenloses Windows-x64-Spiel. Keine Spielinstallation erforderlich; Microsoft Edge WebView2 Evergreen Runtime wird benötigt. Entpacken Sie die gesamte ZIP-Datei in einen beschreibbaren Ordner und starten Sie Animated3DChess.exe. KI und lokale Partien funktionieren offline; Online-Partien benötigen Internet. Updates unter Info prüfen und manuell installieren.",
    "Portable-ZIP herunterladen",
    "Zugehöriger Quellcode",
    "Windows SmartScreen",
    "Diese EXE ist nicht digital signiert. Wenn Windows protected your PC vor einer unbekannten App warnt, prüfen Sie, ob die ZIP-Datei aus unserem offiziellen GitHub Release stammt, vergleichen Sie den SHA-256-Wert unten und scannen Sie die entpackten Dateien. Nur wenn alle Prüfungen erfolgreich sind und Sie der Quelle vertrauen, können Sie Weitere Informationen → Trotzdem ausführen wählen, sofern verfügbar und durch die Geräterichtlinien erlaubt. Andernfalls Nicht ausführen wählen. Keine Malware-Erkennung umgehen oder SmartScreen deaktivieren.",
    "Offizielles GitHub Release",
    "SHA-256 der ZIP-Datei",
    "Öffnen Sie in PowerShell den Ordner mit der heruntergeladenen ZIP-Datei und führen Sie Folgendes aus:"
  ],
  "it": [
    "Gioco gratuito per Windows x64. Nessuna installazione del gioco; è richiesto Microsoft Edge WebView2 Evergreen Runtime. Estrai tutto lo ZIP in una cartella scrivibile e avvia Animated3DChess.exe. IA e gioco locale funzionano offline; il multiplayer online richiede Internet. Controlla gli aggiornamenti in Info e installali manualmente.",
    "Scarica ZIP portatile",
    "Codice sorgente corrispondente",
    "Windows SmartScreen",
    "Questo EXE non è firmato digitalmente. Se Windows protected your PC segnala un'app non riconosciuta, verifica che lo ZIP provenga dal nostro GitHub Release ufficiale, confronta il suo SHA-256 con il valore qui sotto e analizza i file estratti. Solo se le verifiche hanno esito positivo e ritieni attendibile la fonte, puoi scegliere Ulteriori informazioni → Esegui comunque, se disponibile e consentito dai criteri del dispositivo. Altrimenti scegli Non eseguire. Non aggirare il rilevamento di malware e non disattivare SmartScreen.",
    "GitHub Release ufficiale",
    "SHA-256 dello ZIP",
    "In PowerShell, apri la cartella contenente lo ZIP scaricato ed esegui:"
  ],
  "es": [
    "Juego gratuito para Windows x64. No requiere instalar el juego; se necesita Microsoft Edge WebView2 Evergreen Runtime. Extrae todo el ZIP en una carpeta con permisos de escritura y ejecuta Animated3DChess.exe. La IA y las partidas locales funcionan sin conexión; el multijugador online requiere Internet. Consulta las actualizaciones en Info e instálalas manualmente.",
    "Descargar ZIP portátil",
    "Código fuente correspondiente",
    "Windows SmartScreen",
    "Este EXE no tiene firma digital. Si Windows protected your PC advierte de una aplicación desconocida, comprueba que el ZIP proviene de nuestro GitHub Release oficial, compara su SHA-256 con el valor de abajo y analiza los archivos extraídos. Solo si las comprobaciones son satisfactorias y confías en el origen, puedes elegir Más información → Ejecutar de todas formas, si está disponible y permitido por las directivas del dispositivo. De lo contrario, selecciona No ejecutar. No eludas detecciones de malware ni desactives SmartScreen.",
    "GitHub Release oficial",
    "SHA-256 del ZIP",
    "En PowerShell, abre la carpeta que contiene el ZIP descargado y ejecuta:"
  ],
    fr: ["Jeu gratuit pour Windows x64. Aucune installation du jeu nécessaire ; Microsoft Edge WebView2 Evergreen Runtime est requis. Extrayez l’intégralité du ZIP dans un dossier accessible en écriture et lancez Animated3DChess.exe. L’IA hors ligne et le jeu local fonctionnent sans Internet ; le multijoueur en ligne nécessite Internet. Recherchez les mises à jour dans Infos ; elles s’installent manuellement.","Télécharger le ZIP Portable","Code source correspondant","Windows SmartScreen","Ce fichier EXE n’est pas signé numériquement. Si Windows protected your PC signale une application non reconnue, vérifiez que le ZIP provient de notre publication GitHub officielle, comparez sa somme SHA-256 à la valeur ci-dessous et analysez les fichiers extraits. Uniquement si ces vérifications réussissent et si vous faites confiance à la source, vous pouvez choisir Informations complémentaires → Exécuter quand même, si disponible et autorisé par les règles de votre appareil. Sinon, choisissez Ne pas exécuter. Ne contournez jamais les détections de logiciels malveillants et ne désactivez pas SmartScreen.","Publication GitHub officielle","SHA-256 du ZIP","Dans PowerShell, ouvrez le dossier contenant le ZIP téléchargé et exécutez :"]
};
            const chessPortableLabels = chessPortable[language] || chessPortable.en;
            ["chess-portable-description","chess-portable-download","chess-portable-source","chess-portable-security-title","chess-portable-security-text","chess-portable-release-link","chess-portable-sha-label","chess-portable-hash-instruction"].forEach((id, i) => {
                const el = document.getElementById(id);
                if (el) el.textContent = chessPortableLabels[i];
            });
        }

        if (slug === "tetris") {
            const downloads = {
                en: {
                    webTitle: "Web App",
                    webOpen: "Open / Install Web App",
                    webDescription: "Runs directly in modern browsers on Windows, macOS, Android, iPhone/iPad and other modern devices. On supported browsers and devices, it can also be installed as a web app (PWA). After the first successful load, the game can reopen with its core functionality without an internet connection. No Apps & Games account is required."
                },
                hr: {
                    webTitle: "Web App",
                    webOpen: "Otvori / instaliraj Web App",
                    webDescription: "Radi izravno u modernim preglednicima na Windowsu, macOS-u, Androidu, iPhoneu/iPadu i drugim modernim uređajima. Na podržanim preglednicima i uređajima može se instalirati i kao web-aplikacija (PWA). Nakon prvog uspješnog učitavanja igra se može ponovno otvoriti s osnovnim funkcijama i bez internetske veze. Apps & Games račun nije potreban."
                },
                de: {
                    webTitle: "Web App",
                    webOpen: "Web-App öffnen / installieren",
                    webDescription: "Läuft direkt in modernen Browsern unter Windows, macOS, Android, auf iPhone/iPad und anderen modernen Geräten. Auf unterstützten Browsern und Geräten kann das Spiel auch als Web-App (PWA) installiert werden. Nach dem ersten erfolgreichen Laden kann das Spiel mit seinen Kernfunktionen auch ohne Internetverbindung erneut geöffnet werden. Ein Apps-&-Games-Konto ist nicht erforderlich."
                },
                it: {
                    webTitle: "Web App",
                    webOpen: "Apri / installa Web App",
                    webDescription: "Funziona direttamente nei browser moderni su Windows, macOS, Android, iPhone/iPad e altri dispositivi moderni. Nei browser e dispositivi supportati può anche essere installato come web app (PWA). Dopo il primo caricamento riuscito, il gioco può essere riaperto con le funzioni principali anche senza connessione Internet. Non è richiesto un account Apps & Games."
                },
                es: {
                    webTitle: "Web App",
                    webOpen: "Abrir / instalar Web App",
                    webDescription: "Funciona directamente en navegadores modernos de Windows, macOS, Android, iPhone/iPad y otros dispositivos modernos. En navegadores y dispositivos compatibles también puede instalarse como aplicación web (PWA). Después de la primera carga correcta, el juego puede volver a abrirse con sus funciones principales sin conexión a Internet. No se requiere una cuenta de Apps & Games."
                },
                fr: {"webTitle":"Application Web","webOpen":"Ouvrir / installer l’application Web","webDescription":"Fonctionne directement dans les navigateurs modernes sous Windows, macOS, Android, sur iPhone/iPad et sur d’autres appareils modernes. Sur les navigateurs et appareils compatibles, le jeu peut aussi être installé comme application Web (PWA). Après le premier chargement réussi, le jeu peut être rouvert avec ses fonctionnalités principales sans connexion Internet. Aucun compte Apps & Games n’est requis."}
            }[language];

            const webPlatformTitle = document.getElementById("web-platform-title");
            const webAppOpen = document.getElementById("web-app-open");
            const webAppDescription = document.getElementById("web-app-description");

            if (webPlatformTitle) webPlatformTitle.textContent = downloads.webTitle;
            if (webAppOpen) webAppOpen.textContent = downloads.webOpen;
            if (webAppDescription) webAppDescription.textContent = downloads.webDescription;
        }
        if (slug === "ufo-invaders") {
            const downloads = {
                en: {
                    webTitle: "Web App",
                    webOpen: "Open / Install Web App",
                    webDescription: "Runs directly in modern browsers on Windows, macOS, Android, iPhone/iPad and other modern devices. On supported browsers and devices, it can also be installed as a web app (PWA). After the first successful load, the game can reopen with its core functionality without an internet connection. No Apps & Games account is required."
                },
                hr: {
                    webTitle: "Web App",
                    webOpen: "Otvori / instaliraj Web App",
                    webDescription: "Radi izravno u modernim preglednicima na Windowsu, macOS-u, Androidu, iPhoneu/iPadu i drugim modernim uređajima. Na podržanim preglednicima i uređajima može se instalirati i kao web-aplikacija (PWA). Nakon prvog uspješnog učitavanja igra se može ponovno otvoriti s osnovnim funkcijama i bez internetske veze. Apps & Games račun nije potreban."
                },
                de: {
                    webTitle: "Web App",
                    webOpen: "Web-App öffnen / installieren",
                    webDescription: "Läuft direkt in modernen Browsern unter Windows, macOS, Android, auf iPhone/iPad und anderen modernen Geräten. Auf unterstützten Browsern und Geräten kann das Spiel auch als Web-App (PWA) installiert werden. Nach dem ersten erfolgreichen Laden kann das Spiel mit seinen Kernfunktionen auch ohne Internetverbindung erneut geöffnet werden. Ein Apps-&-Games-Konto ist nicht erforderlich."
                },
                it: {
                    webTitle: "Web App",
                    webOpen: "Apri / installa Web App",
                    webDescription: "Funziona direttamente nei browser moderni su Windows, macOS, Android, iPhone/iPad e altri dispositivi moderni. Nei browser e dispositivi supportati può anche essere installato come web app (PWA). Dopo il primo caricamento riuscito, il gioco può essere riaperto con le funzioni principali anche senza connessione Internet. Non è richiesto un account Apps & Games."
                },
                es: {
                    webTitle: "Web App",
                    webOpen: "Abrir / instalar Web App",
                    webDescription: "Funciona directamente en navegadores modernos de Windows, macOS, Android, iPhone/iPad y otros dispositivos modernos. En navegadores y dispositivos compatibles también puede instalarse como aplicación web (PWA). Después de la primera carga correcta, el juego puede volver a abrirse con sus funciones principales sin conexión a Internet. No se requiere una cuenta de Apps & Games."
                },
                fr: {"webTitle":"Application Web","webOpen":"Ouvrir / installer l’application Web","webDescription":"Fonctionne directement dans les navigateurs modernes sous Windows, macOS, Android, sur iPhone/iPad et sur d’autres appareils modernes. Sur les navigateurs et appareils compatibles, le jeu peut aussi être installé comme application Web (PWA). Après le premier chargement réussi, le jeu peut être rouvert avec ses fonctionnalités principales sans connexion Internet. Aucun compte Apps & Games n’est requis."}
            }[language];

            const webPlatformTitle = document.getElementById("web-platform-title");
            const webAppOpen = document.getElementById("web-app-open");
            const webAppDescription = document.getElementById("web-app-description");

            if (webPlatformTitle) webPlatformTitle.textContent = downloads.webTitle;
            if (webAppOpen) webAppOpen.textContent = downloads.webOpen;
            if (webAppDescription) webAppDescription.textContent = downloads.webDescription;
        }

        if (slug === "phoenix-arcade") {
            const downloads = {
                en: {
                    webTitle: "Web App",
                    webOpen: "Open / Install Web App",
                    webDescription: "Runs directly in modern browsers on Windows, macOS, Android, iPhone/iPad and other modern devices. On supported browsers and devices, it can also be installed as a web app (PWA). After the first successful load, the game can reopen with its core functionality without an internet connection. Game progress, language, theme and sound preferences are stored locally in your browser. No Apps & Games account is required."
                },
                hr: {
                    webTitle: "Web App",
                    webOpen: "Otvori / instaliraj Web App",
                    webDescription: "Radi izravno u modernim preglednicima na Windowsu, macOS-u, Androidu, iPhoneu/iPadu i drugim modernim uređajima. Na podržanim preglednicima i uređajima može se instalirati i kao web-aplikacija (PWA). Nakon prvog uspješnog učitavanja igra se može ponovno otvoriti s osnovnim funkcijama i bez internetske veze. Napredak igre te postavke jezika, teme i zvuka spremaju se lokalno u pregledniku. Apps & Games račun nije potreban."
                },
                de: {
                    webTitle: "Web App",
                    webOpen: "Web-App öffnen / installieren",
                    webDescription: "Läuft direkt in modernen Browsern unter Windows, macOS, Android, auf iPhone/iPad und anderen modernen Geräten. Auf unterstützten Browsern und Geräten kann das Spiel auch als Web-App (PWA) installiert werden. Nach dem ersten erfolgreichen Laden kann das Spiel mit seinen Kernfunktionen auch ohne Internetverbindung erneut geöffnet werden. Spielfortschritt sowie Sprach-, Design- und Toneinstellungen werden lokal im Browser gespeichert. Ein Apps-&-Games-Konto ist nicht erforderlich."
                },
                it: {
                    webTitle: "Web App",
                    webOpen: "Apri / installa Web App",
                    webDescription: "Funziona direttamente nei browser moderni su Windows, macOS, Android, iPhone/iPad e altri dispositivi moderni. Nei browser e dispositivi supportati può anche essere installato come web app (PWA). Dopo il primo caricamento riuscito, il gioco può essere riaperto con le funzioni principali anche senza connessione Internet. I progressi di gioco e le preferenze di lingua, tema e audio vengono salvati localmente nel browser. Non è richiesto un account Apps & Games."
                },
                es: {
                    webTitle: "Web App",
                    webOpen: "Abrir / instalar Web App",
                    webDescription: "Funciona directamente en navegadores modernos de Windows, macOS, Android, iPhone/iPad y otros dispositivos modernos. En navegadores y dispositivos compatibles también puede instalarse como aplicación web (PWA). Después de la primera carga correcta, el juego puede volver a abrirse con sus funciones principales sin conexión a Internet. El progreso del juego y las preferencias de idioma, tema y sonido se guardan localmente en el navegador. No se requiere una cuenta de Apps & Games."
                },
                fr: {"webTitle":"Application Web","webOpen":"Ouvrir / installer l’application Web","webDescription":"Fonctionne directement dans les navigateurs modernes sous Windows, macOS, Android, sur iPhone/iPad et sur d’autres appareils modernes. Sur les navigateurs et appareils compatibles, le jeu peut aussi être installé comme application Web (PWA). Après le premier chargement réussi, le jeu peut être rouvert avec ses fonctionnalités principales sans connexion Internet. La progression du jeu et les préférences de langue, de thème et de son sont enregistrées localement dans votre navigateur. Aucun compte Apps & Games n’est requis."}
            }[language];

            const webPlatformTitle = document.getElementById("web-platform-title");
            const webAppOpen = document.getElementById("web-app-open");
            const webAppDescription = document.getElementById("web-app-description");

            if (webPlatformTitle) webPlatformTitle.textContent = downloads.webTitle;
            if (webAppOpen) webAppOpen.textContent = downloads.webOpen;
            if (webAppDescription) webAppDescription.textContent = downloads.webDescription;
        }


        if (slug === "neon-pacman") {
            const downloads = {
                en: {
                    webTitle: "Web App",
                    webOpen: "Open / Install Web App",
                    webDescription: "Runs directly in modern browsers on Windows, macOS, Android, iPhone/iPad and other modern devices. On supported browsers and devices, it can also be installed as a web app (PWA). After the first successful load, the game can reopen with its core functionality without an internet connection. Game progress, language, theme and sound preferences are stored locally in your browser. No Apps & Games account is required."
                },
                hr: {
                    webTitle: "Web App",
                    webOpen: "Otvori / instaliraj Web App",
                    webDescription: "Radi izravno u modernim preglednicima na Windowsu, macOS-u, Androidu, iPhoneu/iPadu i drugim modernim uređajima. Na podržanim preglednicima i uređajima može se instalirati i kao web-aplikacija (PWA). Nakon prvog uspješnog učitavanja igra se može ponovno otvoriti s osnovnim funkcijama i bez internetske veze. Napredak igre te postavke jezika, teme i zvuka spremaju se lokalno u pregledniku. Apps & Games račun nije potreban."
                },
                de: {
                    webTitle: "Web App",
                    webOpen: "Web-App öffnen / installieren",
                    webDescription: "Läuft direkt in modernen Browsern unter Windows, macOS, Android, auf iPhone/iPad und anderen modernen Geräten. Auf unterstützten Browsern und Geräten kann das Spiel auch als Web-App (PWA) installiert werden. Nach dem ersten erfolgreichen Laden kann das Spiel mit seinen Kernfunktionen auch ohne Internetverbindung erneut geöffnet werden. Spielfortschritt sowie Sprach-, Design- und Toneinstellungen werden lokal im Browser gespeichert. Ein Apps-&-Games-Konto ist nicht erforderlich."
                },
                it: {
                    webTitle: "Web App",
                    webOpen: "Apri / installa Web App",
                    webDescription: "Funziona direttamente nei browser moderni su Windows, macOS, Android, iPhone/iPad e altri dispositivi moderni. Nei browser e dispositivi supportati può anche essere installato come web app (PWA). Dopo il primo caricamento riuscito, il gioco può essere riaperto con le funzioni principali anche senza connessione Internet. I progressi di gioco e le preferenze di lingua, tema e audio vengono salvati localmente nel browser. Non è richiesto un account Apps & Games."
                },
                es: {
                    webTitle: "Web App",
                    webOpen: "Abrir / instalar Web App",
                    webDescription: "Funciona directamente en navegadores modernos de Windows, macOS, Android, iPhone/iPad y otros dispositivos modernos. En navegadores y dispositivos compatibles también puede instalarse como aplicación web (PWA). Después de la primera carga correcta, el juego puede volver a abrirse con sus funciones principales sin conexión a Internet. El progreso del juego y las preferencias de idioma, tema y sonido se guardan localmente en el navegador. No se requiere una cuenta de Apps & Games."
                },
                fr: {"webTitle":"Application Web","webOpen":"Ouvrir / installer l’application Web","webDescription":"Fonctionne directement dans les navigateurs modernes sous Windows, macOS, Android, sur iPhone/iPad et sur d’autres appareils modernes. Sur les navigateurs et appareils compatibles, le jeu peut aussi être installé comme application Web (PWA). Après le premier chargement réussi, le jeu peut être rouvert avec ses fonctionnalités principales sans connexion Internet. La progression du jeu et les préférences de langue, de thème et de son sont enregistrées localement dans votre navigateur. Aucun compte Apps & Games n’est requis."}
            }[language];

            const webPlatformTitle = document.getElementById("web-platform-title");
            const webAppOpen = document.getElementById("web-app-open");
            const webAppDescription = document.getElementById("web-app-description");

            if (webPlatformTitle) webPlatformTitle.textContent = downloads.webTitle;
            if (webAppOpen) webAppOpen.textContent = downloads.webOpen;
            if (webAppDescription) webAppDescription.textContent = downloads.webDescription;
        }

        if (slug === "date-lotto-generator") {
            const d = page[language] || page.en;
            document.getElementById("web-platform-title").textContent = d.webTitle;
            document.getElementById("web-app-open").textContent = d.webOpen;
            document.getElementById("web-app-description").textContent = d.webDescription;
            document.getElementById("android-platform-title").textContent = d.androidTitle;
            document.getElementById("android-download").textContent = d.androidDownload;
            document.getElementById("android-description").textContent = d.androidDescription;
            document.getElementById("android-checksum").textContent = d.androidChecksum;
            document.getElementById("windows-platform-title").textContent = d.windowsStoreTitle;
            document.getElementById("windows-store-download").textContent = d.windowsStoreDownload;
            document.getElementById("windows-store-description").textContent = d.windowsStoreDescription;
            document.getElementById("windows-portable-title").textContent = d.windowsPortableTitle;
            document.getElementById("windows-portable-download").textContent = d.windowsPortableDownload;
            document.getElementById("windows-portable-description").textContent = d.windowsPortableDescription;
            document.getElementById("windows-portable-checksum").textContent = d.windowsPortableChecksum;
        }

        if (slug === "digital-clock") {
            const downloads = {
                en: {
                    windowsDownload: "Download for Windows",
                    windowsHelp: "Installation instructions",
                    windowsDescription: "Windows 10/11 x64 · v0.3.8 · Digital Clock Windows Portable. Download the ZIP, extract all files and run the EXE.",
                    webOpen: "Open / Install Web App",
                    webDescription: "Runs directly in your browser and does not require a traditional installer. Works on Windows, Mac (macOS), iPhone, iPad and Android devices in supported browsers and can be installed as a web app (PWA). After the first load, core features can also work without an internet connection. An internet connection is required for updates. Some operating-system-specific features available in the Windows or Android versions may not be included. Digital Clock Web does not include the Windows Screen Saver.",
                    androidDownload: "Download for Android",
                    androidHelp: "Installation instructions",
                    androidDescription: "Android 7.0+ · Version 1.2 · Free APK. Night mode with OLED-friendly display behavior, full screen, alarms and timer. Manual update checks are available in Info."
                },
                hr: {
                    windowsDownload: "Preuzmi za Windows",
                    windowsHelp: "Upute za instalaciju",
                    windowsDescription: "Windows 10/11 x64 · v0.3.8 · Digital Clock Windows Portable. Raspakiraj ZIP i pokreni EXE.",
                    webOpen: "Otvori / instaliraj Web App",
                    webDescription: "Radi izravno u pregledniku i ne zahtijeva klasični instalacijski program. Radi na Windows i Mac (macOS) računalima te iPhone, iPad i Android uređajima u podržanim preglednicima i može se instalirati kao web aplikacija (PWA). Nakon prvog učitavanja osnovne funkcije mogu raditi i bez internetske veze. Za ažuriranja je potrebna internetska veza. Neke funkcije specifične za Windows ili Android verziju nisu dostupne. Digital Clock Web ne uključuje Windows Screen Saver.",
                    androidDownload: "Preuzmi za Android",
                    androidHelp: "Upute za instalaciju",
                    androidDescription: "Android 7.0+ · Verzija 1.2 · Besplatan APK. Noćni način s OLED-friendly ponašanjem zaslona, cijeli zaslon, alarmi i mjerač vremena. Ručna provjera nadogradnji dostupna je u Info."
                },
                de: {
                    windowsDownload: "Für Windows herunterladen",
                    windowsHelp: "Installationsanleitung",
                    windowsDescription: "Windows 10/11 x64 · v0.3.8 · Digital Clock Windows Portable. ZIP entpacken und EXE starten.",
                    webOpen: "Web-App öffnen / installieren",
                    webDescription: "Läuft direkt im Browser und benötigt kein klassisches Installationsprogramm. Funktioniert auf Windows- und Mac-Computern (macOS) sowie auf iPhone-, iPad- und Android-Geräten in unterstützten Browsern und kann als Web-App (PWA) installiert werden. Nach dem ersten Laden können die Grundfunktionen auch ohne Internetverbindung funktionieren. Für Updates ist eine Internetverbindung erforderlich. Einige betriebssystemspezifische Funktionen der Windows- oder Android-Version sind möglicherweise nicht verfügbar. Digital Clock Web enthält keinen Windows-Bildschirmschoner.",
                    androidDownload: "Für Android herunterladen",
                    androidHelp: "Installationsanleitung",
                    androidDescription: "Android 7.0+ · Version 1.2 · Kostenlose APK. Nachtmodus mit OLED-freundlichem Anzeigeverhalten, Vollbild, Wecker und Timer. Manuelle Update-Prüfung unter Info."
                },
                it: {
                    windowsDownload: "Scarica per Windows",
                    windowsHelp: "Istruzioni di installazione",
                    windowsDescription: "Windows 10/11 x64 · v0.3.8 · Digital Clock Windows Portable. Estrai lo ZIP e avvia l'EXE.",
                    webOpen: "Apri / installa Web App",
                    webDescription: "Funziona direttamente nel browser e non richiede un programma di installazione tradizionale. Funziona su computer Windows e Mac (macOS) e su dispositivi iPhone, iPad e Android nei browser supportati e può essere installata come app web (PWA). Dopo il primo caricamento, le funzioni principali possono funzionare anche senza connessione Internet. Per gli aggiornamenti è necessaria una connessione Internet. Alcune funzioni specifiche delle versioni Windows o Android potrebbero non essere disponibili. Digital Clock Web non include lo screensaver di Windows.",
                    androidDownload: "Scarica per Android",
                    androidHelp: "Istruzioni di installazione",
                    androidDescription: "Android 7.0+ · Versione 1.2 · APK gratuito. Modalità notte con comportamento OLED-friendly del display, schermo intero, sveglie e timer. Verifica manuale degli aggiornamenti in Info."
                },
                es: {
                    windowsDownload: "Descargar para Windows",
                    windowsHelp: "Instrucciones de instalación",
                    windowsDescription: "Windows 10/11 x64 · v0.3.8 · Digital Clock Windows Portable. Extrae el ZIP y ejecuta el EXE.",
                    webOpen: "Abrir / instalar Web App",
                    webDescription: "Se ejecuta directamente en el navegador y no requiere un instalador tradicional. Funciona en ordenadores Windows y Mac (macOS), así como en dispositivos iPhone, iPad y Android con navegadores compatibles, y se puede instalar como aplicación web (PWA). Después de la primera carga, las funciones principales también pueden funcionar sin conexión a Internet. Se requiere conexión a Internet para las actualizaciones. Es posible que algunas funciones específicas de las versiones de Windows o Android no estén disponibles. Digital Clock Web no incluye el protector de pantalla de Windows.",
                    androidDownload: "Descargar para Android",
                    androidHelp: "Instrucciones de instalación",
                    androidDescription: "Android 7.0+ · Versión 1.2 · APK gratuito. Modo nocturno con comportamiento OLED-friendly de la pantalla, pantalla completa, alarmas y temporizador. Búsqueda manual de actualizaciones en Info."
                },
                fr: {"windowsDownload":"Télécharger pour Windows","windowsHelp":"Instructions d’installation","windowsDescription":"Windows 10/11 x64 · v0.3.8 · Digital Clock Windows Portable. Téléchargez le ZIP, extrayez tous les fichiers et lancez le fichier EXE.","webOpen":"Ouvrir / installer l’application Web","webDescription":"Fonctionne directement dans votre navigateur et ne nécessite pas de programme d’installation traditionnel. Compatible avec Windows, Mac (macOS), iPhone, iPad et Android dans les navigateurs pris en charge, et installable comme application Web (PWA). Après le premier chargement, les fonctionnalités principales peuvent également fonctionner hors ligne. Une connexion Internet est nécessaire pour les mises à jour. Certaines fonctions propres aux éditions Windows ou Android peuvent être absentes. Digital Clock Web ne comprend pas l’économiseur d’écran Windows.","androidDownload":"Télécharger pour Android","androidHelp":"Instructions d’installation","androidDescription":"Android 7.0+ · Version 1.2 · APK gratuit. Mode nuit avec comportement d’affichage adapté aux OLED, plein écran, alarmes et minuteur. La recherche manuelle des mises à jour est disponible dans Infos."}
            }[language];

            const webAppOpen = document.getElementById("web-app-open");
            const webAppDescription = document.getElementById("web-app-description");
            const windowsDownload = document.getElementById("windows-download");
            const windowsHelp = document.getElementById("windows-help");
            const windowsDescription = document.getElementById("windows-description");
            const androidDownload = document.getElementById("android-download");
            const androidHelp = document.getElementById("android-help");
            const androidDescription = document.getElementById("android-description");

            if (webAppOpen) webAppOpen.textContent = downloads.webOpen;
            if (webAppDescription) webAppDescription.textContent = downloads.webDescription;

            if (windowsDownload) windowsDownload.textContent = downloads.windowsDownload;
            if (windowsHelp) {
                windowsHelp.textContent = downloads.windowsHelp;
                windowsHelp.href = "/downloads/digital-clock/Installation.html#" + language + (language === "fr" ? "-windows-portable" : "-windows");
            }
            if (windowsDescription) windowsDescription.textContent = downloads.windowsDescription;

            if (androidDownload) androidDownload.textContent = downloads.androidDownload;
            if (androidHelp) {
                androidHelp.textContent = downloads.androidHelp;
                androidHelp.href = "/downloads/digital-clock/Installation.html?platform=android#" + language + "-android";
            }
            if (androidDescription) androidDescription.textContent = downloads.androidDescription;
        }

        if (ogTitle) ogTitle.content = document.title;
        if (ogDescription) ogDescription.content = descriptionMeta?.content || "";
        if (twitterTitle) twitterTitle.content = document.title;
        if (twitterDescription) twitterDescription.content = descriptionMeta?.content || "";

        if (updateUrl) {
            const url = new URL(location.href);
            if (language === "en") url.searchParams.delete("lang");
            else url.searchParams.set("lang", language);
            history.replaceState({}, "", url);
        }
    }

    if (select) select.addEventListener("change", e => applyLanguage(e.target.value, true));

    function applyTheme(theme) {
        if (theme === "light") {
            document.documentElement.setAttribute("data-theme", "light");
            if (themeToggle) themeToggle.textContent = "🌙";
        } else {
            document.documentElement.removeAttribute("data-theme");
            if (themeToggle) themeToggle.textContent = "☀️";
        }
    }

    applyTheme(localStorage.getItem("theme") === "light" ? "light" : "dark");
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
            applyTheme(next);
            localStorage.setItem("theme", next);
        });
    }

    const year = document.getElementById("currentYear");
    if (year) year.textContent = new Date().getFullYear();

    applyLanguage(language, false);
})();
