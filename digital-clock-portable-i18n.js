(() => {
    "use strict";
    const translations = {
  "en": {
    "installerTitle": "Digital Clock Windows Installer",
    "installerHelp": "Installer instructions",
    "installerStatus": "Rust Windows Installer v3.0.1 is available.",
    "installerDownload": "Download Windows Installer",
    "installerDesc": "Windows 10/11 x64 · Separate standard installation with optional Windows .scr Screen Saver integration. Unlike Portable, this edition can register the Screen Saver for your Windows account. Screen Saver activation is optional and off by default.",
    "btn": "Download Windows Portable ZIP",
    "help": "Portable instructions",
    "desc": "Windows 10/11 x64 · v0.3.8. No installation or WebView2 needed. Extract all files and run digital-clock-rust-portable.exe. Keep the DLL and NOTICES folder. Settings and backups are in Data. The in-app screensaver is not a Windows .scr screensaver.",
    "store": "Separate Microsoft Store edition (version 2.0.6). Installation and automatic updates are handled by Microsoft Store. This is not the Windows Portable download."
  },
  "hr": {
    "installerTitle": "Digital Clock Windows Installer",
    "installerHelp": "Upute za Installer",
    "installerStatus": "Rust Windows Installer v3.0.1 dostupan je za preuzimanje.",
    "installerDownload": "Preuzmi Windows Installer",
    "installerDesc": "Windows 10/11 x64 · Zasebna standardna instalacija s opcionalnom integracijom Windows .scr čuvara zaslona. Za razliku od Portable verzije, čuvar se može registrirati za Windows korisnika. Aktivacija je opcionalna i početno isključena.",
    "btn": "Preuzmi Windows Portable ZIP",
    "help": "Upute za Portable verziju",
    "desc": "Windows 10/11 x64 · v0.3.8. Bez instalacije i WebView2. Raspakiraj sve datoteke i pokreni digital-clock-rust-portable.exe. Zadrži DLL i mapu NOTICES. Postavke i sigurnosne kopije su u mapi Data. Ugrađeni čuvar zaslona nije Windows .scr čuvar zaslona.",
    "store": "Zasebno izdanje u Microsoft Storeu (verzija 2.0.6). Instalaciju i automatska ažuriranja obavlja Microsoft Store. To nije Windows Portable preuzimanje."
  },
  "de": {
    "installerTitle": "Digital Clock Windows-Installer",
    "installerHelp": "Installer-Anleitung",
    "installerStatus": "Rust Windows Installer v3.0.1 steht zum Download bereit.",
    "installerDownload": "Windows-Installer herunterladen",
    "installerDesc": "Windows 10/11 x64 · Separate Standardinstallation mit optionaler Windows-.scr-Bildschirmschoner-Integration. Anders als Portable kann diese Edition den Bildschirmschoner für das Windows-Benutzerkonto registrieren. Die Aktivierung ist standardmäßig ausgeschaltet.",
    "btn": "Windows Portable ZIP herunterladen",
    "help": "Portable-Anleitung",
    "desc": "Windows 10/11 x64 · v0.3.8. Keine Installation und kein WebView2. Alle Dateien entpacken und digital-clock-rust-portable.exe starten. DLL und NOTICES-Ordner behalten. Einstellungen und Backups liegen in Data. Der integrierte Bildschirmschoner ist kein Windows-.scr-Bildschirmschoner.",
    "store": "Separate Microsoft-Store-Version (2.0.6). Installation und automatische Updates erfolgen über Microsoft Store. Dies ist nicht der Windows-Portable-Download."
  },
  "it": {
    "installerTitle": "Digital Clock Installer Windows",
    "installerHelp": "Istruzioni Installer",
    "installerStatus": "Rust Windows Installer v3.0.1 è disponibile per il download.",
    "installerDownload": "Scarica Windows Installer",
    "installerDesc": "Windows 10/11 x64 · Installazione standard separata con integrazione facoltativa dello screensaver Windows .scr. A differenza della versione Portable, può registrare lo screensaver per l'utente Windows. L'attivazione è disattivata per impostazione predefinita.",
    "btn": "Scarica Windows Portable ZIP",
    "help": "Istruzioni Portable",
    "desc": "Windows 10/11 x64 · v0.3.8. Nessuna installazione o WebView2. Estrai tutti i file e avvia digital-clock-rust-portable.exe. Conserva DLL e cartella NOTICES. Impostazioni e backup sono in Data. Lo screensaver integrato non è uno screensaver Windows .scr.",
    "store": "Versione separata di Microsoft Store (2.0.6). Installazione e aggiornamenti automatici sono gestiti da Microsoft Store. Non è il download Windows Portable."
  },
  "es": {
    "installerTitle": "Digital Clock Instalador Windows",
    "installerHelp": "Instrucciones del instalador",
    "installerStatus": "Rust Windows Installer v3.0.1 ya está disponible.",
    "installerDownload": "Descargar instalador de Windows",
    "installerDesc": "Windows 10/11 x64 · Instalación estándar independiente con integración opcional del protector Windows .scr. A diferencia de Portable, puede registrar el protector para el usuario de Windows. Su activación está desmarcada de forma predeterminada.",
    "btn": "Descargar Windows Portable ZIP",
    "help": "Instrucciones Portable",
    "desc": "Windows 10/11 x64 · v0.3.8. No necesita instalación ni WebView2. Extrae todos los archivos y ejecuta digital-clock-rust-portable.exe. Conserva la DLL y la carpeta NOTICES. La configuración y las copias están en Data. El protector integrado no es un protector Windows .scr.",
    "store": "Edición independiente de Microsoft Store (versión 2.0.6). La instalación y las actualizaciones automáticas se gestionan en Microsoft Store. No es la descarga Windows Portable."
  },
  "fr": {
    "installerTitle": "Digital Clock — Programme d’installation Windows",
    "installerHelp": "Instructions d’installation",
    "installerStatus": "Rust Windows Installer v3.0.1 est disponible.",
    "installerDownload": "Télécharger le programme d’installation Windows",
    "installerDesc": "Windows 10/11 x64 · Installation standard distincte avec intégration facultative de l’économiseur d’écran Windows .scr. Contrairement à Portable, cette édition peut enregistrer l’économiseur d’écran pour votre compte Windows. Son activation est facultative et désactivée par défaut.",
    "btn": "Télécharger le ZIP Windows Portable",
    "help": "Instructions pour la version Portable",
    "desc": "Windows 10/11 x64 · v0.3.8. Aucune installation ni WebView2 nécessaire. Extrayez tous les fichiers et lancez digital-clock-rust-portable.exe. Conservez la DLL et le dossier NOTICES. Les paramètres et sauvegardes se trouvent dans Data. L’économiseur intégré à l’application n’est pas un économiseur Windows .scr.",
    "store": "Édition Microsoft Store distincte (version 2.0.6). L’installation et les mises à jour automatiques sont gérées par le Microsoft Store. Il ne s’agit pas du téléchargement Windows Portable."
  }
};

    function currentLanguage() {
        const language = (document.documentElement.lang || "en").toLowerCase().split("-")[0];
        return translations[language] ? language : "en";
    }

    function ensureGridStyle() {
        if (document.getElementById("digital-clock-platform-grid-layout")) return;
        const style = document.createElement("style");
        style.id = "digital-clock-platform-grid-layout";
        style.textContent = ".platform-download-grid{grid-template-columns:repeat(2,minmax(0,1fr))}@media(max-width:760px){.platform-download-grid{grid-template-columns:1fr}}";
        document.head.appendChild(style);
    }

    function applyWindowsPortableTranslations() {
        const language = currentLanguage();
        const copy = translations[language];
        const title = document.getElementById("windows-portable-title");
        const download = document.getElementById("windows-portable-download");
        const help = document.getElementById("windows-portable-help");
        const description = document.getElementById("windows-portable-description");
        const storeDescription = document.getElementById("windows-store-description");
        const installerTitle = document.getElementById("windows-installer-title");
        const installerDownload = document.getElementById("windows-installer-download");
        const installerHelp = document.getElementById("windows-installer-help");
        const installerStatus = document.getElementById("windows-installer-status");
        const installerDescription = document.getElementById("windows-installer-description");

        if (installerTitle) installerTitle.textContent = copy.installerTitle;
        if (installerDownload) installerDownload.textContent = copy.installerDownload;
        if (installerHelp) {
            installerHelp.textContent = copy.installerHelp;
            installerHelp.href = "/downloads/digital-clock/Installation.html?platform=windows#" + language + "-windows-installer";
        }
        if (installerStatus) installerStatus.textContent = copy.installerStatus;
        if (installerDescription) installerDescription.textContent = copy.installerDesc;
        if (title) title.textContent = "Digital Clock Windows Portable";
        if (download) download.textContent = copy.btn;
        if (help) {
            help.textContent = copy.help;
            help.href = "/downloads/digital-clock/Installation.html?platform=windows#" + language + "-windows-portable";
        }
        if (description) description.textContent = copy.desc;
        if (storeDescription) storeDescription.textContent = copy.store;
    }

    ensureGridStyle();
    const languageSelect = document.getElementById("languageSelect");
    if (languageSelect) languageSelect.addEventListener("change", applyWindowsPortableTranslations);
    applyWindowsPortableTranslations();
})();
