/* Apps & Games — Mobile Network Coverage. Local UI only; nPerf controls its map. */
(() => {
  'use strict';
  const STORE_LANG = 'appsGamesLanguage';
  const SUPPORTED = ['en','hr','de','it','es','fr'];
  const COUNTRY_CODES = ['CH','HR','DE','IT','AT','FR','ES','GB','US'];
  const FLAGS = {CH:'🇨🇭',HR:'🇭🇷',DE:'🇩🇪',IT:'🇮🇹',AT:'🇦🇹',FR:'🇫🇷',ES:'🇪🇸',GB:'🇬🇧',US:'🇺🇸'};
  const LANG = {
    en:{apps:'Apps',games:'Games',info:'Info',eyebrow:'APPS & GAMES · POWERED BY nPerf',title:'Mobile Network Coverage',intro:'Explore mobile coverage and real-world connection speeds on interactive nPerf maps. Compare available national operators and technology where data is available.',speedMaps:'Speed maps',nineCountries:'9 countries',mapHeading:'Explore the nPerf map',mapIntro:'Choose an available country, operator or map layer using the controls inside the map.',mapNote:'Map data and controls are provided by nPerf and update automatically. Map availability varies by country and operator.',coverageTitle:'Network coverage',coverageBody:'View reported mobile network coverage, including 4G and 5G layers wherever nPerf offers them.',speedsTitle:'Measured speeds',speedsBody:'Explore maps of real-world mobile internet measurements. They provide an indication, not a guaranteed speed at every address.',countriesHeading:'Licensed countries',countriesIntro:'The initial free nPerf license covers these nine requested countries.',aboutTitle:'About these maps',aboutBody:'This page embeds nPerf’s official consultation maps. nPerf reports that these maps update every four hours and do not collect visitor data. The coverage and speed shown are informational and may not reflect your exact location indoors or at a given time.',nperfLink:'Learn more about nPerf',privacy:'Privacy Policy',home:'Home',theme:'Toggle light or dark theme',language:'Select language'},
    hr:{apps:'Aplikacije',games:'Igre',info:'Info',eyebrow:'APPS & GAMES · KARTE nPerf',title:'Pokrivenost mobilnih mreža',intro:'Istraži pokrivenost mobilnim mrežama i izmjerene brzine na interaktivnim kartama nPerfa. Usporedi dostupne operatere i tehnologije tamo gdje postoje podaci.',speedMaps:'Karte brzina',nineCountries:'9 država',mapHeading:'Istraži nPerf kartu',mapIntro:'Odaberi državu, operatera ili sloj putem kontrola unutar karte.',mapNote:'Podatke i kontrole karte pruža nPerf, a karte se automatski ažuriraju. Dostupnost ovisi o državi i operateru.',coverageTitle:'Pokrivenost mrežom',coverageBody:'Pogledaj prikazanu pokrivenost mobilnom mrežom, uključujući 4G i 5G tamo gdje nPerf ima podatke.',speedsTitle:'Izmjerene brzine',speedsBody:'Istraži karte stvarnih mjerenja brzine mobilnog interneta. Rezultati nisu jamstvo brzine na svakoj adresi.',countriesHeading:'Države obuhvaćene licencom',countriesIntro:'Početna besplatna nPerf licenca obuhvaća ovih devet zatraženih država.',aboutTitle:'O ovim kartama',aboutBody:'Stranica prikazuje službene nPerf karte. Prema nPerfu, ažuriraju se svaka četiri sata i ne prikupljaju podatke posjetitelja. Pokrivenost i brzine informativne su i ne moraju odgovarati stanju u zatvorenom prostoru ili u određenom trenutku.',nperfLink:'Više o nPerfu',privacy:'Pravila privatnosti',home:'Početna',theme:'Promijeni svijetlu ili tamnu temu',language:'Odaberi jezik'},
    de:{apps:'Apps',games:'Spiele',info:'Info',eyebrow:'APPS & GAMES · nPerf-KARTEN',title:'Mobilfunk-Netzabdeckung',intro:'Entdecke Netzabdeckung und gemessene mobile Internetgeschwindigkeiten auf interaktiven nPerf-Karten. Vergleiche nationale Anbieter und Technologien, wo Daten verfügbar sind.',speedMaps:'Geschwindigkeitskarten',nineCountries:'9 Länder',mapHeading:'nPerf-Karte erkunden',mapIntro:'Wähle Land, Betreiber oder Kartenebene direkt in der Karte.',mapNote:'Die Kartendaten und Bedienelemente stammen von nPerf und werden automatisch aktualisiert. Verfügbarkeit je nach Land und Anbieter.',coverageTitle:'Netzabdeckung',coverageBody:'Sieh dir die gemeldete Mobilfunkabdeckung einschließlich 4G und 5G an, wo Daten verfügbar sind.',speedsTitle:'Gemessene Geschwindigkeiten',speedsBody:'Erkunde Karten tatsächlicher mobiler Geschwindigkeitsmessungen – keine Garantie für jede Adresse.',countriesHeading:'Lizenzierte Länder',countriesIntro:'Die kostenlose nPerf-Lizenz umfasst zunächst diese neun Länder.',aboutTitle:'Über diese Karten',aboutBody:'Diese Website bindet offizielle nPerf-Karten ein. Laut nPerf werden sie alle vier Stunden aktualisiert und erfassen keine Besucherdaten. Die Werte sind informativ und können vor Ort abweichen.',nperfLink:'Mehr über nPerf',privacy:'Datenschutzerklärung',home:'Startseite',theme:'Helles oder dunkles Design wechseln',language:'Sprache wählen'},
    it:{apps:'App',games:'Giochi',info:'Info',eyebrow:'APPS & GAMES · MAPPE nPerf',title:'Copertura delle reti mobili',intro:'Esplora copertura mobile e velocità misurate sulle mappe interattive nPerf. Confronta operatori e tecnologie dove sono disponibili dati.',speedMaps:'Mappe delle velocità',nineCountries:'9 paesi',mapHeading:'Esplora la mappa nPerf',mapIntro:'Scegli paese, operatore o livello tramite i controlli nella mappa.',mapNote:'Mappe e controlli sono forniti da nPerf e aggiornati automaticamente. La disponibilità varia per paese e operatore.',coverageTitle:'Copertura di rete',coverageBody:'Visualizza la copertura mobile segnalata, comprese le reti 4G e 5G, dove disponibile.',speedsTitle:'Velocità misurate',speedsBody:'Esplora le mappe delle velocità reali; non garantiscono una velocità specifica per ogni indirizzo.',countriesHeading:'Paesi con licenza',countriesIntro:'La licenza gratuita nPerf iniziale copre questi nove paesi.',aboutTitle:'Informazioni sulle mappe',aboutBody:'Questa pagina incorpora le mappe ufficiali nPerf. Secondo nPerf vengono aggiornate ogni quattro ore e non raccolgono dati dei visitatori. I valori sono indicativi e possono variare sul posto.',nperfLink:'Scopri nPerf',privacy:'Informativa sulla privacy',home:'Home',theme:'Cambia tema chiaro o scuro',language:'Scegli la lingua'},
    es:{apps:'Apps',games:'Juegos',info:'Info',eyebrow:'APPS & GAMES · MAPAS nPerf',title:'Cobertura de redes móviles',intro:'Explora la cobertura móvil y las velocidades medidas en mapas interactivos de nPerf. Compara operadores y tecnologías donde haya datos.',speedMaps:'Mapas de velocidad',nineCountries:'9 países',mapHeading:'Explorar mapa nPerf',mapIntro:'Selecciona país, operador o capa con los controles del mapa.',mapNote:'nPerf proporciona y actualiza automáticamente los datos y controles. La disponibilidad varía según el país y operador.',coverageTitle:'Cobertura de red',coverageBody:'Consulta la cobertura móvil indicada, incluidas las capas 4G y 5G donde estén disponibles.',speedsTitle:'Velocidades medidas',speedsBody:'Explora mapas de mediciones reales; no garantizan una velocidad determinada en cada dirección.',countriesHeading:'Países incluidos',countriesIntro:'La licencia gratuita inicial de nPerf incluye estos nueve países.',aboutTitle:'Acerca de estos mapas',aboutBody:'Esta página incorpora los mapas oficiales de nPerf. Según nPerf, se actualizan cada cuatro horas y no recogen datos de los visitantes. Los resultados son orientativos y pueden variar en cada ubicación.',nperfLink:'Más sobre nPerf',privacy:'Política de privacidad',home:'Inicio',theme:'Cambiar tema claro u oscuro',language:'Seleccionar idioma'},
    fr:{"apps":"Applications","games":"Jeux","info":"Infos","eyebrow":"APPS & GAMES · CARTES nPerf","title":"Couverture des réseaux mobiles","intro":"Explorez la couverture mobile et les débits mesurés sur les cartes interactives nPerf. Comparez les opérateurs nationaux et les technologies disponibles là où des données existent.","speedMaps":"Cartes de débits","nineCountries":"9 pays","mapHeading":"Explorer la carte nPerf","mapIntro":"Choisissez un pays, un opérateur ou une couche à l’aide des commandes de la carte.","mapNote":"Les données et les commandes de la carte sont fournies par nPerf et mises à jour automatiquement. La disponibilité varie selon le pays et l’opérateur.","coverageTitle":"Couverture réseau","coverageBody":"Consultez la couverture mobile indiquée, y compris les couches 4G et 5G lorsque nPerf les propose.","speedsTitle":"Débits mesurés","speedsBody":"Explorez les cartes de mesures réelles de débits mobiles. Elles donnent une indication, sans garantir un débit à chaque adresse.","countriesHeading":"Pays couverts par la licence","countriesIntro":"La licence gratuite initiale de nPerf couvre ces neuf pays demandés.","aboutTitle":"À propos de ces cartes","aboutBody":"Cette page intègre les cartes de consultation officielles de nPerf. Selon nPerf, elles sont mises à jour toutes les quatre heures et ne collectent pas de données sur les visiteurs. La couverture et les débits sont indicatifs et peuvent différer à votre emplacement exact, à l’intérieur ou à un moment donné.","nperfLink":"En savoir plus sur nPerf","privacy":"Politique de confidentialité","home":"Accueil","theme":"Basculer entre le thème clair et sombre","language":"Choisir la langue"}
  };
  const LABELS = {"en":["Mobile Network Coverage & Speed Maps","Apps & Games Home","Main navigation","Neon 4G and 5G mobile coverage map illustration","Advertisement","Interactive nPerf coverage and speed map"],"hr":["Pokrivenost mobilnih mreža i karte brzina","Apps & Games — početna","Glavna navigacija","Neonska ilustracija karte pokrivenosti 4G i 5G mreža","Oglas","Interaktivna nPerf karta pokrivenosti i brzina"],"de":["Mobilfunk-Netzabdeckung und Geschwindigkeitskarten","Apps & Games – Startseite","Hauptnavigation","Neonillustration der 4G- und 5G-Netzabdeckung","Werbung","Interaktive nPerf-Karte für Netzabdeckung und Geschwindigkeit"],"it":["Copertura delle reti mobili e mappe delle velocità","Apps & Games – Home","Navigazione principale","Illustrazione al neon della copertura mobile 4G e 5G","Pubblicità","Mappa interattiva nPerf di copertura e velocità"],"es":["Cobertura de redes móviles y mapas de velocidad","Apps & Games – Inicio","Navegación principal","Ilustración de neón de la cobertura móvil 4G y 5G","Publicidad","Mapa interactivo nPerf de cobertura y velocidad"],"fr":["Couverture des réseaux mobiles et cartes de débits","Apps & Games – Accueil","Navigation principale","Illustration néon de la couverture mobile 4G et 5G","Publicité","Carte interactive nPerf de couverture et de débits"]};
  const picker = document.getElementById('languageSelect');
  const theme = document.getElementById('themeToggle');
  const preferred = (() => {try {return localStorage.getItem(STORE_LANG)} catch (_) {return null}})();
  const browser = (navigator.language || 'en').slice(0,2).toLowerCase();
  let language = SUPPORTED.includes(preferred) ? preferred : (SUPPORTED.includes(browser) ? browser : 'en');
  function setLanguage(next) {
    language = SUPPORTED.includes(next) ? next : 'en';
    const t = LANG[language];
    const donateLabels={"en":["Donate","Support Apps & Games"],"hr":["Doniraj","Podrži Apps & Games"],"de":["Spenden","Apps & Games unterstützen"],"it":["Dona","Sostieni Apps & Games"],"es":["Donar","Apoya Apps & Games"],"fr":["Faire un don","Soutenir Apps & Games"]};
    const donate=document.getElementById("centralDonateLink");
    donate.href="https://appsandgames.org/?lang="+language+"#donate";
    donate.textContent=donateLabels[language][0];
    document.getElementById("centralDonateText").textContent=donateLabels[language][1];
    document.documentElement.lang = language;
    picker.value = language;
    picker.setAttribute('aria-label',t.language);
    document.querySelector('label[for="languageSelect"]').textContent = t.language;
    const [pageTitle,homeLabel,navLabel,heroAlt,adLabel,mapLabel] = LABELS[language];
    document.title = pageTitle + ' | Apps & Games';
    document.querySelector('.logo').setAttribute('aria-label',homeLabel);
    document.querySelector('.main-nav').setAttribute('aria-label',navLabel);
    document.querySelector('.hero-illustration').alt = heroAlt;
    document.getElementById('ad-area').setAttribute('aria-label',adLabel);
    document.getElementById('nperf-map').setAttribute('aria-label',mapLabel);
    document.querySelectorAll('a[data-i18n="privacy"]').forEach(link => {
      link.href = 'https://appsandgames.org/' + (language === 'fr' ? 'privacy-policy-fr' : 'privacy-policy.html');
    });
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) el.textContent = t[key];
    });
    let names;
    try {names = new Intl.DisplayNames([language],{type:'region'})} catch (_) {names = new Intl.DisplayNames(['en'],{type:'region'})}
    const countryList = document.getElementById('countryList');
    countryList.replaceChildren();
    for (const code of COUNTRY_CODES) {
      const li = document.createElement('li');
      const flag = document.createElement('span');
      flag.className = 'flag'; flag.textContent = FLAGS[code]; flag.setAttribute('aria-hidden','true');
      li.append(flag,document.createTextNode(names.of(code) || code));
      countryList.appendChild(li);
    }
    theme.title=t.theme;theme.setAttribute('aria-label',t.theme);
    try { localStorage.setItem(STORE_LANG,language) } catch (_) {}
  }
  function setTheme(choice) {
    const light=choice==='light';
    if(light) document.documentElement.setAttribute('data-theme','light');
    else document.documentElement.removeAttribute('data-theme');
    theme.textContent=light?'🌙':'☀️';
  }
  picker.addEventListener('change',()=>setLanguage(picker.value));
  theme.addEventListener('click',()=>{
    const next=document.documentElement.getAttribute('data-theme')==='light'?'dark':'light';
    setTheme(next);try{localStorage.setItem('theme',next)}catch(_){}
  });
  setTheme(document.documentElement.getAttribute('data-theme')==='light'?'light':'dark');
  setLanguage(language);

  // nPerf renders an intrinsically narrow map (~560px) even on wide screens.
  // The third-party tag/iframe is untouched; scale its *whole* canvas (controls
  // included) to our responsive viewport instead of stretching an empty frame.
  function initResponsiveNPerfMap() {
    const stage = document.getElementById('nperf-map');
    const canvas = document.getElementById('nperf-embed');
    if (!stage || !canvas) return;
    let pending = false;
    let lastGeometry = '';
    const resize = () => {
      pending = false;
      const frame = canvas.querySelector('iframe');
      const mapRoot = frame || [...canvas.children].find(el => el.tagName !== 'SCRIPT');
      if (!mapRoot) return;
      const frameWidth = Number.parseInt(frame?.getAttribute('width'),10) || frame?.offsetWidth || 0;
      const frameHeight = Number.parseInt(frame?.getAttribute('height'),10) || frame?.offsetHeight || 0;
      const naturalWidth = Math.max(540, frameWidth, mapRoot.offsetWidth || 0);
      const naturalHeight = Math.max(360, frameHeight, mapRoot.offsetHeight || 0);
      const computed = getComputedStyle(stage);
      const available = stage.clientWidth - Number.parseFloat(computed.paddingLeft) - Number.parseFloat(computed.paddingRight);
      if (available <= 0) return;
      const scale = Math.max(0.1,Math.min(2.15,available/naturalWidth,780/naturalHeight));
      const height = Math.ceil(naturalHeight * scale + Number.parseFloat(computed.paddingTop) + Number.parseFloat(computed.paddingBottom));
      const geometry = [naturalWidth,naturalHeight,scale.toFixed(4),height].join(':');
      if (geometry === lastGeometry) return;
      lastGeometry = geometry;
      canvas.style.width = naturalWidth + 'px';
      canvas.style.height = naturalHeight + 'px';
      canvas.style.transform = 'scale(' + scale + ')';
      stage.style.height = height + 'px';
      stage.dataset.mapScale = scale.toFixed(3);
    };
    const schedule = () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(resize);
    };
    const observer = new MutationObserver(schedule);
    observer.observe(canvas,{childList:true,subtree:true});
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(schedule);
      ro.observe(stage.parentElement);
    } else {
      window.addEventListener('resize',schedule);
    }
    window.addEventListener('resize',schedule);
    window.addEventListener('load',schedule,{once:true});
    schedule();
  }
  initResponsiveNPerfMap();
  document.getElementById('year').textContent=String(new Date().getFullYear());
})();
