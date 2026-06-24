/* ==========================================================================
   CeSMA — Bilingual content dictionary (IT / EN) + apply engine
   No build step, no fetch: works when opened directly from the filesystem.
   ========================================================================== */
(function () {
  "use strict";

  const STORE_KEY = "cesma_lang";

  /* ----------------------------------------------------------------------
     Translation dictionary
     Keys are shared across every page. Use:
       data-i18n="key"            -> textContent
       data-i18n-html="key"       -> innerHTML (allows <strong>, <br>, links)
       data-i18n-placeholder="k"  -> placeholder attribute
       data-i18n-aria="key"       -> aria-label attribute
       data-i18n-title="key"      -> document title (on <body>)
     ---------------------------------------------------------------------- */
  const I18N = {
    /* ===================== ITALIANO ===================== */
    it: {
      "brand.sub": "Università di Napoli Federico II",

      /* ---- Navigation ---- */
      "nav.home": "Home",
      "nav.about": "Chi Siamo",
      "nav.labs": "Laboratori",
      "nav.services": "Servizi & Accreditamento",
      "nav.academy": "Academy",
      "nav.projects": "Progetti & Ricerca",
      "nav.contact": "Contatti",
      "nav.cta": "Contattaci",

      /* ---- Common ---- */
      "common.discover": "Scopri di più",
      "common.readmore": "Approfondisci",
      "common.all_labs": "Tutti i laboratori",
      "common.home_crumb": "Home",
      "common.lang_it": "IT",
      "common.lang_en": "EN",

      /* ---- Footer ---- */
      "footer.about": "Centro Servizi Metrologici e Tecnologici Avanzati dell'Università degli Studi di Napoli Federico II: un ponte tra il mondo accademico e il sistema industriale, con oltre 30 laboratori per misure complesse e sperimentazione di tecnologie avanzate.",
      "footer.explore": "Naviga",
      "footer.activities": "Attività",
      "footer.contact_title": "Contatti",
      "footer.address": "Corso Nicolangelo Protopisani, 70 — 80146 Napoli (Complesso Universitario di San Giovanni a Teduccio)",
      "footer.rights": "© 2026 CeSMA — Università degli Studi di Napoli Federico II. Tutti i diritti riservati.",
      "footer.credits": "Centro Servizi Metrologici e Tecnologici Avanzati",
      "footer.privacy": "Privacy & Note legali",

      /* ===================== HOME ===================== */
      "home.title": "CeSMA — Centro Servizi Metrologici e Tecnologici Avanzati | Università di Napoli Federico II",
      "home.hero.badge": "Centro di eccellenza tecnologica · dal 2013",
      "home.hero.title_a": "Misure avanzate e tecnologie che connettono",
      "home.hero.title_hl": "ricerca e industria",
      "home.hero.text": "Il CeSMA è il nodo strategico che unisce le competenze scientifiche della Federico II al sistema produttivo, con oltre 30 laboratori per prove, misure complesse e sperimentazione di tecnologie avanzate.",
      "home.hero.cta1": "Esplora i laboratori",
      "home.hero.cta2": "Chi siamo",
      "home.hero.panel_title": "Aree tematiche",
      "home.hero.area1": "Misure per la qualità della vita e la salute",
      "home.hero.area2": "Misure e monitoraggio su reti e sistemi",
      "home.hero.area3": "Monitoraggio dell'ambiente e del territorio",
      "home.hero.area4": "Qualificazione di processi e prodotti industriali",

      "home.stats.labs": "Laboratori",
      "home.stats.labs_l": "specializzati e multidisciplinari",
      "home.stats.since": "Dal",
      "home.stats.since_l": "Centro di Ateneo della Federico II",
      "home.stats.iso": "ISO 9001",
      "home.stats.iso_l": "Sistema di Gestione per la Qualità",
      "home.stats.areas": "Aree",
      "home.stats.areas_l": "tematiche di intervento",

      "home.intro.eyebrow": "Chi siamo",
      "home.intro.title": "Un ponte tra l'Università e il mondo produttivo",
      "home.intro.p1": "Istituito il 25 marzo 2013, il CeSMA è il Centro Servizi Metrologici e Tecnologici Avanzati dell'Università degli Studi di Napoli Federico II. Nasce come nodo di collegamento tra l'Ateneo e il tessuto industriale e imprenditoriale che necessita di servizi avanzati di misura e, più in generale, di sviluppo e sperimentazione di nuove tecnologie.",
      "home.intro.p2": "Con identità multidisciplinare e oltre 30 laboratori, il Centro attinge al patrimonio di competenze dei Dipartimenti della Federico II, garantendo una costante osmosi di conoscenze e l'accesso a ricercatori qualificati in ogni settore.",
      "home.intro.li1": "Strumentazione tecnologicamente avanzata e competenze scientifiche di alto profilo",
      "home.intro.li2": "Sistema di Gestione per la Qualità certificato UNI EN ISO 9001:2015",
      "home.intro.li3": "Asset strategico della \"terza missione\" della Federico II",
      "home.intro.li4": "Sede nel Complesso Universitario di San Giovanni a Teduccio",
      "home.intro.media_big": "30+",
      "home.intro.media_small": "laboratori in rete",

      "home.what.eyebrow": "Cosa facciamo",
      "home.what.title": "Servizi e competenze al servizio dell'innovazione",
      "home.what.sub": "Il CeSMA promuove la diffusione di metodologie e tecnologie innovative e il trasferimento tecnologico nei settori STEM, contribuendo alla nascita di spin-off universitari.",
      "home.what.c1_t": "Misure e prove avanzate",
      "home.what.c1_d": "Capacità tecnica qualificata per affrontare problemi di misura complessi con approccio metodologico di alto profilo.",
      "home.what.c2_t": "Trasferimento tecnologico",
      "home.what.c2_d": "Diffusione di tecnologie innovative nei settori STEM e supporto alla creazione di spin-off e nuove imprese.",
      "home.what.c3_t": "Accreditamento e qualità",
      "home.what.c3_d": "Laboratori accreditati ISO/IEC 17025 e sistema qualità ISO 9001 a garanzia dell'affidabilità dei risultati.",
      "home.what.c4_t": "Alta formazione",
      "home.what.c4_d": "Academy di eccellenza con aziende internazionali su 5G, Quantum Computing, AI, memorie e altro ancora.",
      "home.what.c5_t": "Ricerca e progetti",
      "home.what.c5_d": "Partecipazione a progetti nazionali ed europei, partnership strategiche e sviluppo su scala internazionale.",
      "home.what.c6_t": "Supporto all'industria",
      "home.what.c6_d": "Risposte efficaci ai bisogni di misura e tecnologici espressi dai settori dell'Industria e dei Servizi.",

      "home.labs.eyebrow": "I nostri laboratori",
      "home.labs.title": "Una rete di laboratori specializzati",
      "home.labs.sub": "Oltre 30 laboratori per prove e misure complesse e per la sperimentazione di tecnologie avanzate, a supporto del sistema industriale locale, nazionale e internazionale.",

      "home.academy.eyebrow": "Alta formazione",
      "home.academy.title": "Le Academy della Federico II",
      "home.academy.sub": "Percorsi di alta formazione realizzati con aziende di rilievo internazionale, per formare professionisti altamente qualificati sulle tecnologie abilitanti.",

      "home.cta.title": "Hai un'esigenza di misura, prova o innovazione tecnologica?",
      "home.cta.text": "Il CeSMA mette a disposizione laboratori, strumentazione e competenze scientifiche per imprese, enti e centri di ricerca. Raccontaci la tua sfida.",
      "home.cta.btn1": "Contatta il Centro",
      "home.cta.btn2": "Scopri i servizi",

      /* ===================== CHI SIAMO ===================== */
      "about.title": "Chi Siamo — CeSMA | Università di Napoli Federico II",
      "about.hero.crumb": "Chi Siamo",
      "about.hero.title": "Chi Siamo",
      "about.hero.sub": "Il Centro Servizi Metrologici e Tecnologici Avanzati: identità, missione e organizzazione.",

      "about.intro.eyebrow": "La nostra identità",
      "about.intro.title": "Il Centro Servizi Metrologici e Tecnologici Avanzati",
      "about.intro.p1": "Il CeSMA è un Centro di Ateneo istituito il 25 marzo 2013 presso l'Università degli Studi di Napoli Federico II, con lo scopo principale di costituire un nodo di collegamento tra l'Ateneo e il settore industriale e imprenditoriale che necessita di servizi avanzati di misura e, più in generale, di sviluppo e sperimentazione di nuove tecnologie.",
      "about.intro.p2": "Il Centro opera come centro di spesa autonomo, con la struttura amministrativa e organizzativa tipica di un Centro di Servizi di Ateneo. È collocato nel nuovo Complesso Universitario di San Giovanni a Teduccio e rappresenta per la Federico II l'asset strategico attorno al quale finalizzare le iniziative di \"terza missione\".",
      "about.intro.p3": "Il CeSMA è inoltre la struttura attraverso cui l'Ateneo realizza uno dei Competence Center del Piano nazionale Industria 4.0 (MedITech — Campania e Puglia), promuovendo la diffusione di metodologie e tecnologie innovative e il trasferimento tecnologico nei settori STEM.",

      "about.mission.eyebrow": "Missione",
      "about.mission.title": "La nostra missione",
      "about.mission.p": "Il CeSMA dirige una rete di oltre 30 grandi laboratori per prove e misure complesse e per la sperimentazione di tecnologie avanzate, a supporto del sistema industriale locale, nazionale e internazionale.",
      "about.mission.c1_t": "Connettere",
      "about.mission.c1_d": "Fare da ponte tra il mondo accademico e il mondo industriale che richiede servizi metrologici e tecnologici avanzati.",
      "about.mission.c2_t": "Innovare",
      "about.mission.c2_d": "Promuovere la diffusione di metodologie e tecnologie innovative e il trasferimento tecnologico nei settori STEM.",
      "about.mission.c3_t": "Generare valore",
      "about.mission.c3_d": "Contribuire alla nascita di spin-off universitari e connettere il mondo accademico al sistema produttivo.",

      "about.multi.eyebrow": "Multidisciplinarità",
      "about.multi.title": "Un patrimonio di competenze multidisciplinare",
      "about.multi.p1": "Il CeSMA ha un'identità multidisciplinare e vanta oltre 30 laboratori, garantendo una costante osmosi di conoscenze attingendo al patrimonio di competenze dei Dipartimenti della Federico II.",
      "about.multi.p2": "Le numerose afferenze assicurano alla Struttura l'accesso a ricercatori scientificamente qualificati in ogni settore, fornendo risposte efficaci ai complessi bisogni di misura e tecnologici espressi dai settori dell'Industria e dei Servizi.",
      "about.multi.stat1": "Laboratori in rete",
      "about.multi.stat2": "Aree tematiche",
      "about.multi.stat3": "Anno di istituzione",

      "about.facts.f1_v": "25 marzo 2013",
      "about.facts.f1_l": "Istituzione del Centro",
      "about.facts.f2_v": "Prof. Leopoldo Angrisani",
      "about.facts.f2_l": "Direttore del CeSMA",
      "about.facts.f3_v": "San Giovanni a Teduccio, Napoli",
      "about.facts.f3_l": "Sede del Centro",

      "about.quality.eyebrow": "Qualità",
      "about.quality.title": "Sistema di Gestione per la Qualità",
      "about.quality.p": "Il Centro ha implementato un Sistema di Gestione per la Qualità conforme alla norma UNI EN ISO 9001:2015, in adesione al Sistema di Gestione per la Qualità dell'Ateneo Federico II. L'erogazione dei servizi è garantita da prestazioni certificate o accreditate.",
      "about.quality.li1": "Certificazione UNI EN ISO 9001:2015 del Sistema di Gestione per la Qualità",
      "about.quality.li2": "Laboratori accreditati ACCREDIA secondo la norma UNI CEI EN ISO/IEC 17025",
      "about.quality.li3": "Procedure documentate e tracciabilità dei risultati di misura",
      "about.quality.li4": "Approccio metodologico di alto profilo a garanzia di affidabilità",

      "about.gov.eyebrow": "Organizzazione",
      "about.gov.title": "Governance e struttura",
      "about.gov.director_role": "Direttore del CeSMA",
      "about.gov.director_name": "Prof. Leopoldo Angrisani",
      "about.gov.director_p": "Il CeSMA è diretto dal Prof. Leopoldo Angrisani, professore ordinario di Misure Elettriche ed Elettroniche presso l'Università degli Studi di Napoli Federico II. Sotto la sua direzione il Centro coordina una rete di oltre 30 grandi laboratori per prove e misure complesse e per la sperimentazione di tecnologie avanzate.",
      "about.gov.c1_t": "Direzione",
      "about.gov.c1_d": "Indirizzo scientifico e strategico del Centro e coordinamento della rete dei laboratori.",
      "about.gov.c2_t": "Direzione Tecnica",
      "about.gov.c2_d": "Coordinamento delle attività tecniche, dei laboratori e dei servizi di misura e prova.",
      "about.gov.c3_t": "Uffici Amministrativi",
      "about.gov.c3_d": "Gestione amministrativa, contabile e organizzativa come centro di spesa autonomo di Ateneo.",

      /* ===================== LABORATORI ===================== */
      "labs.title": "Laboratori — CeSMA | Università di Napoli Federico II",
      "labs.hero.crumb": "Laboratori",
      "labs.hero.title": "Laboratori",
      "labs.hero.sub": "Una rete di oltre 30 laboratori specializzati per prove, misure complesse e sperimentazione di tecnologie avanzate.",

      "labs.intro.eyebrow": "La rete dei laboratori",
      "labs.intro.title": "Competenze e strumentazione di eccellenza",
      "labs.intro.p": "Il CeSMA mette a disposizione una capacità tecnica qualificata, basata sull'uso di strumentazione tecnologicamente avanzata e sulle competenze scientifiche necessarie ad affrontare problemi di misura complessi con un approccio metodologico di alto profilo. Le attività si articolano in quattro grandi aree tematiche.",

      "labs.areas.title": "Aree tematiche di intervento",
      "labs.area1.t": "Misure per la qualità della vita e la salute",
      "labs.area1.d": "Misure e sperimentazioni a supporto della salute, del benessere e della qualità della vita delle persone.",
      "labs.area2.t": "Misure e monitoraggio su reti e sistemi",
      "labs.area2.d": "Monitoraggio e caratterizzazione di reti, sistemi e infrastrutture complesse, anche distribuite.",
      "labs.area3.t": "Monitoraggio dell'ambiente e del territorio",
      "labs.area3.d": "Controllo e monitoraggio ambientale, del territorio e delle matrici naturali.",
      "labs.area4.t": "Qualificazione di processi e prodotti industriali",
      "labs.area4.d": "Caratterizzazione e qualificazione di materiali, processi e prodotti per l'industria.",

      "labs.list.eyebrow": "I laboratori",
      "labs.list.title": "Alcuni dei nostri laboratori",
      "labs.list.sub": "Una selezione dei laboratori della rete CeSMA. La Struttura comprende complessivamente oltre 30 laboratori afferenti ai Dipartimenti della Federico II.",
      "labs.foot.dept": "Rete CeSMA · Federico II",

      "labs.ace.t": "ACE — Analytical Chemistry for the Environment",
      "labs.ace.tag": "Chimica & Ambiente",
      "labs.ace.d": "Servizio multidisciplinare centralizzato nelle aree di chimica, microbiologia, ecotossicologia, radiometria, geologia, ingegneria e gestione dei sistemi qualità. Laboratorio accreditato ACCREDIA secondo la norma ISO/IEC 17025 per prove chimiche e chimico-fisiche su acque, suoli, sedimenti, alimenti e materiali a contatto.",
      "labs.mitlab.t": "MiTLab — Misure Meccaniche e Termiche",
      "labs.mitlab.tag": "Misure meccaniche",
      "labs.mitlab.d": "Gruppo di ricerca che opera nel campo delle misure meccaniche e termiche, con attività di prova, caratterizzazione e sperimentazione a supporto dell'industria.",
      "labs.ldi.t": "LdI — Laboratorio di Igiene",
      "labs.ldi.tag": "Igiene & Microbiologia",
      "labs.ldi.d": "Servizi di controllo analitico nel settore igienico-microbiologico-ambientale, a supporto della tutela della salute e della qualità delle matrici ambientali e alimentari.",
      "labs.life.t": "LIFE-Lab",
      "labs.life.tag": "Aerospazio",
      "labs.life.d": "Laboratorio specializzato nello studio del comportamento dinamico e vibroacustico delle strutture, con particolare riferimento al settore aeronautico e aerospaziale.",
      "labs.labcamp.t": "LabCaMP2",
      "labs.labcamp.tag": "Materiali",
      "labs.labcamp.d": "Caratterizzazione sperimentale di materiali e prodotti: osservazioni microstrutturali tramite microscopia ottica ed elettronica a scansione, prove meccaniche tramite microdurezza e caratterizzazione chimica tramite microsonda EDX.",
      "labs.cpms.t": "CPMS-Lab — IoT & Sistemi di Misura Cyber-fisici",
      "labs.cpms.tag": "IoT & Cyber-fisici",
      "labs.cpms.d": "Ricerca e servizi nello sviluppo di sistemi di misura cyber-fisici e IoT: monitoraggio ambientale, infrastrutturale e di processo, progettazione di sistemi di misura distribuiti e reti di sensori.",
      "labs.ergos.t": "ERGOS Lab",
      "labs.ergos.tag": "Ergonomia & Sistemi",
      "labs.ergos.d": "Laboratorio dedicato allo studio dei sistemi, dei fattori umani e dell'interazione, a supporto della progettazione e della valutazione di prodotti e processi.",
      "labs.mea.t": "MEA — Microscopia Elettronica Avanzata",
      "labs.mea.tag": "Microscopia",
      "labs.mea.d": "Attività di misura basate sulla microscopia elettronica a scansione (SEM) per la qualificazione di processi e prodotti industriali e per la caratterizzazione microstrutturale dei materiali.",
      "labs.more.t": "…e molti altri",
      "labs.more.tag": "Oltre 30 laboratori",
      "labs.more.d": "La rete CeSMA comprende complessivamente oltre 30 laboratori afferenti ai Dipartimenti della Federico II, in continua evoluzione. Contatta il Centro per individuare il laboratorio più adatto alle tue esigenze.",

      "labs.cta.title": "Cerchi un laboratorio per la tua esigenza?",
      "labs.cta.text": "Il nostro team ti aiuta a individuare il laboratorio e i servizi più adatti al tuo problema di misura o sperimentazione.",

      /* ===================== SERVIZI & ACCREDITAMENTO ===================== */
      "services.title": "Servizi & Accreditamento — CeSMA | Università di Napoli Federico II",
      "services.hero.crumb": "Servizi & Accreditamento",
      "services.hero.title": "Servizi & Accreditamento",
      "services.hero.sub": "Prove, misure e servizi tecnologici certificati e accreditati, a garanzia di affidabilità e tracciabilità dei risultati.",

      "services.intro.eyebrow": "I servizi",
      "services.intro.title": "Servizi metrologici e tecnologici avanzati",
      "services.intro.p": "Il CeSMA fornisce una capacità tecnica qualificata basata sull'uso di strumentazione tecnologicamente avanzata e sulle competenze scientifiche necessarie ad affrontare problemi di misura complessi. I servizi sono erogati a imprese, enti e centri di ricerca con un approccio metodologico di alto profilo.",
      "services.s1_t": "Prove e misure di laboratorio",
      "services.s1_d": "Prove chimiche, fisiche, meccaniche, termiche e microbiologiche su un'ampia gamma di matrici e materiali.",
      "services.s2_t": "Caratterizzazione di materiali",
      "services.s2_d": "Analisi microstrutturale, prove meccaniche e caratterizzazione chimica di materiali e prodotti industriali.",
      "services.s3_t": "Monitoraggio ambientale",
      "services.s3_d": "Controllo e monitoraggio di acque, suoli, sedimenti, alimenti e matrici ambientali.",
      "services.s4_t": "Sistemi di misura e IoT",
      "services.s4_d": "Progettazione e realizzazione di sistemi di misura distribuiti, reti di sensori e soluzioni cyber-fisiche.",
      "services.s5_t": "Qualificazione di processi e prodotti",
      "services.s5_d": "Servizi di qualificazione industriale, anche tramite microscopia elettronica a scansione (SEM).",
      "services.s6_t": "Consulenza tecnico-scientifica",
      "services.s6_d": "Supporto specialistico per la soluzione di problemi di misura complessi e per l'innovazione tecnologica.",

      "services.accr.eyebrow": "Accreditamento & Certificazione",
      "services.accr.title": "Qualità garantita e riconosciuta",
      "services.accr.p": "L'erogazione dei servizi è garantita da prestazioni certificate secondo la norma UNI EN ISO 9001 (certificazione del Sistema di Gestione per la Qualità) o accreditate ACCREDIA (attestazione della competenza tecnica dei laboratori secondo la norma ISO/IEC 17025).",
      "services.accr.c1_t": "UNI EN ISO 9001:2015",
      "services.accr.c1_d": "Il CeSMA opera con un Sistema di Gestione per la Qualità certificato, in adesione al sistema qualità dell'Ateneo Federico II.",
      "services.accr.c2_t": "UNI CEI EN ISO/IEC 17025",
      "services.accr.c2_d": "Laboratori accreditati ACCREDIA che attestano la competenza tecnica nell'esecuzione di prove e tarature.",
      "services.accr.c3_t": "ACCREDIA",
      "services.accr.c3_d": "L'Ente Italiano di Accreditamento attesta la competenza, l'indipendenza e l'imparzialità dei laboratori.",

      "services.accr.box_t": "Esempio: accreditamento del laboratorio ACE",
      "services.accr.box_d": "Il laboratorio ACE — Analytical Chemistry for the Environment è accreditato ACCREDIA secondo la norma UNI CEI EN ISO/IEC 17025 per l'esecuzione di prove chimiche e chimico-fisiche su numerose matrici: acque potabili, acque naturali, acque di piscina, acque reflue, suoli, sedimenti, alimenti e materiali destinati al contatto con gli alimenti.",

      "services.how.eyebrow": "Come lavoriamo",
      "services.how.title": "Dalla richiesta al risultato",
      "services.how.s1_t": "Analisi dell'esigenza",
      "services.how.s1_d": "Raccogliamo e analizziamo il problema di misura o sperimentazione per individuare il laboratorio e l'approccio più adatti.",
      "services.how.s2_t": "Proposta tecnica",
      "services.how.s2_d": "Definiamo metodi, tempi e modalità di prova in coerenza con gli standard e con il sistema qualità.",
      "services.how.s3_t": "Esecuzione delle prove",
      "services.how.s3_d": "Eseguiamo prove e misure con strumentazione avanzata e personale scientificamente qualificato.",
      "services.how.s4_t": "Rapporto e risultati",
      "services.how.s4_d": "Forniamo risultati tracciabili e documentati, con report tecnici e supporto interpretativo.",

      "services.cta.title": "Richiedi un servizio o un preventivo",
      "services.cta.text": "Contatta il CeSMA per descrivere la tua esigenza: ti indirizzeremo verso il laboratorio e i servizi più adatti.",

      /* ===================== ACADEMY ===================== */
      "academy.title": "Academy — CeSMA | Università di Napoli Federico II",
      "academy.hero.crumb": "Academy",
      "academy.hero.title": "Academy & Alta Formazione",
      "academy.hero.sub": "Percorsi di alta formazione realizzati con aziende e istituzioni di rilievo internazionale sulle tecnologie abilitanti.",

      "academy.intro.eyebrow": "Formazione d'eccellenza",
      "academy.intro.title": "Formare i professionisti delle tecnologie del futuro",
      "academy.intro.p": "Attraverso il CeSMA, l'Università degli Studi di Napoli Federico II promuove numerose Academy: percorsi di alta formazione realizzati in collaborazione con aziende e istituzioni di rilievo internazionale, per formare professionisti altamente qualificati sulle tecnologie abilitanti e ridurre il divario di competenze nei settori più innovativi.",

      "academy.list.eyebrow": "Le Academy",
      "academy.list.title": "I percorsi di alta formazione",

      "academy.5g.t": "5G Academy",
      "academy.5g.p": "Percorso di alta formazione sulle reti di nuova generazione, con percorsi Postgraduate e Professional. L'edizione più recente è dedicata al tema \"AI-Native Networks\", l'ingegnerizzazione delle infrastrutture di rete native per l'intelligenza artificiale.",
      "academy.5g.partner": "con Nokia, TIM, PagoPA",
      "academy.quantum.t": "Quantum Computing Academy",
      "academy.quantum.p": "Percorso formativo innovativo nel campo del calcolo quantistico, rivolto a laureati con background scientifico-tecnologico, per acquisire competenze su una delle tecnologie più promettenti del futuro.",
      "academy.quantum.partner": "con QuantumNet",
      "academy.micron.t": "Micron International Academy",
      "academy.micron.p": "Programma di alta formazione per laureati triennali e magistrali in specifici corsi tecnico-scientifici, per formare professionisti altamente qualificati nello sviluppo e nella verifica di sistemi di memoria embedded.",
      "academy.micron.partner": "con Micron Italia",
      "academy.esri.t": "ESRI Academy — GIS, BIM & AI",
      "academy.esri.p": "Percorso su GIS, modellazione BIM e intelligenza artificiale per la pianificazione urbana intelligente, con approccio pratico e multidisciplinare basato sul Challenge-Based Learning, della durata di circa cinque mesi.",
      "academy.esri.partner": "con Esri Italia",
      "academy.ideneers.t": "Ideneers Academy",
      "academy.ideneers.p": "Programma di alta formazione per laureati magistrali nel campo del design e dell'ingegneria, dedicato all'innovazione di prodotto e di processo nel settore automotive e del design industriale.",
      "academy.ideneers.partner": "con Italdesign Giugiaro",
      "academy.awe.t": "Academy for Women Entrepreneurs — AWE",
      "academy.awe.p": "Programma internazionale, completamente gratuito, dedicato al sostegno dell'imprenditoria femminile per giovani donne, nato dalla collaborazione con il Dipartimento di Stato degli Stati Uniti (Bureau of Educational and Cultural Affairs).",
      "academy.awe.partner": "con U.S. Department of State",

      "academy.cta.title": "Vuoi partecipare a una delle nostre Academy?",
      "academy.cta.text": "Scopri i bandi aperti e le modalità di candidatura contattando il CeSMA.",

      /* ===================== PROGETTI ===================== */
      "projects.title": "Progetti & Ricerca — CeSMA | Università di Napoli Federico II",
      "projects.hero.crumb": "Progetti & Ricerca",
      "projects.hero.title": "Progetti & Ricerca",
      "projects.hero.sub": "Trasferimento tecnologico, progetti nazionali ed europei e partnership strategiche su scala internazionale.",

      "projects.intro.eyebrow": "Ricerca & Innovazione",
      "projects.intro.title": "La ricerca CeSMA su scala internazionale",
      "projects.intro.p": "Il CeSMA è un centro di eccellenza tecnologica che promuove la diffusione di metodologie e tecnologie innovative e il trasferimento tecnologico nei settori STEM, contribuendo alla nascita di spin-off universitari e connettendo il mondo accademico al sistema produttivo. La ricerca si sviluppa anche su scala internazionale attraverso progetti e partnership strategiche.",

      "projects.p1_t": "RenAIssance",
      "projects.p1_tag": "Erasmus+ · 4 M€",
      "projects.p1_d": "Progetto selezionato e finanziato con 4 milioni di euro nell'ambito del prestigioso bando europeo \"Alliances for Innovation — Lot 2: Alliances for Sectoral Cooperation on Skills (Blueprint)\" del programma Erasmus+, con l'obiettivo di colmare il divario di competenze sull'intelligenza artificiale nell'ecosistema delle Industrie Culturali e Creative.",
      "projects.p2_t": "MedITech — Competence Center Industria 4.0",
      "projects.p2_tag": "Industria 4.0",
      "projects.p2_d": "Attraverso il CeSMA, la Federico II realizza uno dei Competence Center del Piano nazionale Industria 4.0 (MedITech, Campania e Puglia), a supporto della trasformazione digitale delle imprese.",
      "projects.p3_t": "Partnership internazionali",
      "projects.p3_tag": "Internazionalizzazione",
      "projects.p3_d": "Accordi strategici, come quello con Iniziativa, per internazionalizzare la ricerca e sviluppare progetti innovativi su scala europea, rendendo le innovazioni più accessibili al mercato.",
      "projects.p4_t": "Presidio tecnico-scientifico Covid-19",
      "projects.p4_tag": "Emergenza & Salute",
      "projects.p4_d": "Durante l'emergenza sanitaria, il CeSMA ha messo a disposizione laboratori e competenze nell'ambito del Presidio tecnico-scientifico di Ateneo per l'emergenza Covid-19.",

      "projects.tt.eyebrow": "Terza missione",
      "projects.tt.title": "Trasferimento tecnologico e spin-off",
      "projects.tt.p": "Il CeSMA rappresenta per la Federico II l'asset strategico attorno al quale finalizzare le iniziative di \"terza missione\": la valorizzazione della ricerca, il trasferimento tecnologico verso il mercato e la creazione di nuova impresa.",
      "projects.tt.li1": "Valorizzazione e trasferimento dei risultati della ricerca verso il mercato",
      "projects.tt.li2": "Supporto alla nascita e alla crescita di spin-off universitari",
      "projects.tt.li3": "Collegamento tra centri di ricerca locali e partner internazionali",
      "projects.tt.li4": "Diffusione di metodologie e tecnologie innovative nei settori STEM",

      "projects.cta.title": "Collabora con il CeSMA",
      "projects.cta.text": "Imprese, enti e centri di ricerca: costruiamo insieme progetti di ricerca e innovazione. Contattaci per esplorare una collaborazione.",

      /* ===================== CONTATTI ===================== */
      "contact.title": "Contatti — CeSMA | Università di Napoli Federico II",
      "contact.hero.crumb": "Contatti",
      "contact.hero.title": "Contatti",
      "contact.hero.sub": "Scrivici o vieni a trovarci nel Complesso Universitario di San Giovanni a Teduccio.",

      "contact.info.eyebrow": "Dove siamo",
      "contact.info.title": "Come raggiungerci",
      "contact.info.addr_t": "Indirizzo",
      "contact.info.addr_d": "Corso Nicolangelo Protopisani, 70<br>80146 Napoli (NA)<br>Complesso Universitario di San Giovanni a Teduccio",
      "contact.info.email_t": "Email",
      "contact.info.phone_t": "Telefono",
      "contact.info.pec_t": "Istituzione",
      "contact.info.pec_d": "Università degli Studi di Napoli Federico II",
      "contact.info.hours_t": "Orari",
      "contact.info.hours_d": "Lun – Ven, 9:00 – 17:00",

      "contact.form.eyebrow": "Scrivici",
      "contact.form.title": "Inviaci un messaggio",
      "contact.form.name": "Nome e cognome",
      "contact.form.name_ph": "Il tuo nome",
      "contact.form.email": "Email",
      "contact.form.email_ph": "nome@azienda.it",
      "contact.form.org": "Azienda / Ente",
      "contact.form.org_ph": "La tua organizzazione",
      "contact.form.subject": "Oggetto",
      "contact.form.subject_ph": "Di cosa hai bisogno?",
      "contact.form.message": "Messaggio",
      "contact.form.message_ph": "Descrivi la tua esigenza di misura, prova, formazione o collaborazione…",
      "contact.form.send": "Invia messaggio",
      "contact.form.note": "Inviando il modulo verrà aperto il tuo client di posta con il messaggio precompilato verso cesma@unina.it.",
      "contact.map.title": "Mappa della sede CeSMA"
    },

    /* ===================== ENGLISH ===================== */
    en: {
      "brand.sub": "University of Naples Federico II",

      "nav.home": "Home",
      "nav.about": "About Us",
      "nav.labs": "Laboratories",
      "nav.services": "Services & Accreditation",
      "nav.academy": "Academy",
      "nav.projects": "Projects & Research",
      "nav.contact": "Contact",
      "nav.cta": "Get in touch",

      "common.discover": "Discover more",
      "common.readmore": "Learn more",
      "common.all_labs": "All laboratories",
      "common.home_crumb": "Home",
      "common.lang_it": "IT",
      "common.lang_en": "EN",

      "footer.about": "Centre for Advanced Metrological and Technological Services of the University of Naples Federico II: a bridge between academia and industry, with over 30 laboratories for complex measurements and the testing of advanced technologies.",
      "footer.explore": "Explore",
      "footer.activities": "Activities",
      "footer.contact_title": "Contact",
      "footer.address": "Corso Nicolangelo Protopisani, 70 — 80146 Naples, Italy (San Giovanni a Teduccio University Campus)",
      "footer.rights": "© 2026 CeSMA — University of Naples Federico II. All rights reserved.",
      "footer.credits": "Centre for Advanced Metrological and Technological Services",
      "footer.privacy": "Privacy & Legal notes",

      /* HOME */
      "home.title": "CeSMA — Centre for Advanced Metrological and Technological Services | University of Naples Federico II",
      "home.hero.badge": "Centre of technological excellence · since 2013",
      "home.hero.title_a": "Advanced measurements and technologies connecting",
      "home.hero.title_hl": "research and industry",
      "home.hero.text": "CeSMA is the strategic hub linking the scientific expertise of Federico II University with the industrial system, through more than 30 laboratories for testing, complex measurements and the experimentation of advanced technologies.",
      "home.hero.cta1": "Explore the laboratories",
      "home.hero.cta2": "About us",
      "home.hero.panel_title": "Thematic areas",
      "home.hero.area1": "Measurements for quality of life and health",
      "home.hero.area2": "Measurement and monitoring of networks and systems",
      "home.hero.area3": "Environmental and territorial monitoring",
      "home.hero.area4": "Qualification of industrial processes and products",

      "home.stats.labs": "Laboratories",
      "home.stats.labs_l": "specialised and multidisciplinary",
      "home.stats.since": "Since",
      "home.stats.since_l": "Federico II University Centre",
      "home.stats.iso": "ISO 9001",
      "home.stats.iso_l": "Quality Management System",
      "home.stats.areas": "Areas",
      "home.stats.areas_l": "thematic fields of action",

      "home.intro.eyebrow": "About us",
      "home.intro.title": "A bridge between the University and industry",
      "home.intro.p1": "Established on 25 March 2013, CeSMA is the Centre for Advanced Metrological and Technological Services of the University of Naples Federico II. It was created as a connecting hub between the University and the industrial and entrepreneurial sector requiring advanced measurement services and, more broadly, the development and testing of new technologies.",
      "home.intro.p2": "With a multidisciplinary identity and over 30 laboratories, the Centre draws on the wealth of expertise of the Departments of Federico II, ensuring a constant exchange of knowledge and access to qualified researchers in every field.",
      "home.intro.li1": "Technologically advanced instrumentation and high-level scientific expertise",
      "home.intro.li2": "Quality Management System certified to UNI EN ISO 9001:2015",
      "home.intro.li3": "Strategic asset of Federico II's \"third mission\"",
      "home.intro.li4": "Based at the San Giovanni a Teduccio University Campus",
      "home.intro.media_big": "30+",
      "home.intro.media_small": "networked laboratories",

      "home.what.eyebrow": "What we do",
      "home.what.title": "Services and expertise driving innovation",
      "home.what.sub": "CeSMA promotes the dissemination of innovative methodologies and technologies and technology transfer in STEM fields, contributing to the creation of university spin-offs.",
      "home.what.c1_t": "Advanced testing & measurement",
      "home.what.c1_d": "Qualified technical capacity to tackle complex measurement problems with a high-level methodological approach.",
      "home.what.c2_t": "Technology transfer",
      "home.what.c2_d": "Dissemination of innovative technologies in STEM fields and support for the creation of spin-offs and new enterprises.",
      "home.what.c3_t": "Accreditation & quality",
      "home.what.c3_d": "ISO/IEC 17025 accredited laboratories and an ISO 9001 quality system ensuring the reliability of results.",
      "home.what.c4_t": "Advanced training",
      "home.what.c4_d": "Excellence Academies with international companies on 5G, Quantum Computing, AI, memory systems and more.",
      "home.what.c5_t": "Research & projects",
      "home.what.c5_d": "Participation in national and European projects, strategic partnerships and development on an international scale.",
      "home.what.c6_t": "Industry support",
      "home.what.c6_d": "Effective answers to the measurement and technological needs expressed by the Industry and Services sectors.",

      "home.labs.eyebrow": "Our laboratories",
      "home.labs.title": "A network of specialised laboratories",
      "home.labs.sub": "More than 30 laboratories for complex testing and measurements and for the experimentation of advanced technologies, supporting the local, national and international industrial system.",

      "home.academy.eyebrow": "Advanced training",
      "home.academy.title": "The Federico II Academies",
      "home.academy.sub": "Advanced training programmes run with internationally renowned companies, to train highly qualified professionals in enabling technologies.",

      "home.cta.title": "Have a measurement, testing or technological innovation need?",
      "home.cta.text": "CeSMA provides laboratories, instrumentation and scientific expertise for companies, institutions and research centres. Tell us about your challenge.",
      "home.cta.btn1": "Contact the Centre",
      "home.cta.btn2": "Explore the services",

      /* ABOUT */
      "about.title": "About Us — CeSMA | University of Naples Federico II",
      "about.hero.crumb": "About Us",
      "about.hero.title": "About Us",
      "about.hero.sub": "The Centre for Advanced Metrological and Technological Services: identity, mission and organisation.",

      "about.intro.eyebrow": "Our identity",
      "about.intro.title": "The Centre for Advanced Metrological and Technological Services",
      "about.intro.p1": "CeSMA is a University Centre established on 25 March 2013 at the University of Naples Federico II, with the main purpose of acting as a connecting hub between the University and the industrial and entrepreneurial sector that requires advanced measurement services and, more broadly, the development and testing of new technologies.",
      "about.intro.p2": "The Centre operates as an autonomous spending centre, with the administrative and organisational structure typical of a University Service Centre. It is located in the new San Giovanni a Teduccio University Campus and represents, for Federico II, the strategic asset around which to develop its \"third mission\" initiatives.",
      "about.intro.p3": "CeSMA is also the structure through which the University delivers one of the Competence Centres of the national Industry 4.0 Plan (MedITech — Campania and Apulia), promoting the dissemination of innovative methodologies and technologies and technology transfer in STEM fields.",

      "about.mission.eyebrow": "Mission",
      "about.mission.title": "Our mission",
      "about.mission.p": "CeSMA directs a network of over 30 large laboratories for complex testing and measurements and for the experimentation of advanced technologies, supporting the local, national and international industrial system.",
      "about.mission.c1_t": "Connect",
      "about.mission.c1_d": "Act as a bridge between academia and the industrial world that requires advanced metrological and technological services.",
      "about.mission.c2_t": "Innovate",
      "about.mission.c2_d": "Promote the dissemination of innovative methodologies and technologies and technology transfer in STEM fields.",
      "about.mission.c3_t": "Generate value",
      "about.mission.c3_d": "Contribute to the creation of university spin-offs and connect academia with the productive system.",

      "about.multi.eyebrow": "Multidisciplinarity",
      "about.multi.title": "A multidisciplinary wealth of expertise",
      "about.multi.p1": "CeSMA has a multidisciplinary identity and boasts over 30 laboratories, ensuring a constant exchange of knowledge by drawing on the wealth of expertise of the Departments of Federico II.",
      "about.multi.p2": "Its many affiliations give the Structure access to scientifically qualified researchers in every field, providing effective answers to the complex measurement and technological needs expressed by the Industry and Services sectors.",
      "about.multi.stat1": "Networked laboratories",
      "about.multi.stat2": "Thematic areas",
      "about.multi.stat3": "Year established",

      "about.facts.f1_v": "25 March 2013",
      "about.facts.f1_l": "Centre established",
      "about.facts.f2_v": "Prof. Leopoldo Angrisani",
      "about.facts.f2_l": "Director of CeSMA",
      "about.facts.f3_v": "San Giovanni a Teduccio, Naples",
      "about.facts.f3_l": "Centre location",

      "about.quality.eyebrow": "Quality",
      "about.quality.title": "Quality Management System",
      "about.quality.p": "The Centre has implemented a Quality Management System compliant with the UNI EN ISO 9001:2015 standard, in line with the Quality Management System of Federico II University. Service delivery is guaranteed by certified or accredited performance.",
      "about.quality.li1": "UNI EN ISO 9001:2015 certification of the Quality Management System",
      "about.quality.li2": "ACCREDIA-accredited laboratories under the UNI CEI EN ISO/IEC 17025 standard",
      "about.quality.li3": "Documented procedures and traceability of measurement results",
      "about.quality.li4": "High-level methodological approach ensuring reliability",

      "about.gov.eyebrow": "Organisation",
      "about.gov.title": "Governance and structure",
      "about.gov.director_role": "Director of CeSMA",
      "about.gov.director_name": "Prof. Leopoldo Angrisani",
      "about.gov.director_p": "CeSMA is directed by Prof. Leopoldo Angrisani, full professor of Electrical and Electronic Measurements at the University of Naples Federico II. Under his direction, the Centre coordinates a network of over 30 large laboratories for complex testing and measurements and for the experimentation of advanced technologies.",
      "about.gov.c1_t": "Direction",
      "about.gov.c1_d": "Scientific and strategic guidance of the Centre and coordination of the laboratory network.",
      "about.gov.c2_t": "Technical Direction",
      "about.gov.c2_d": "Coordination of technical activities, laboratories and measurement and testing services.",
      "about.gov.c3_t": "Administrative Offices",
      "about.gov.c3_d": "Administrative, accounting and organisational management as an autonomous University spending centre.",

      /* LABS */
      "labs.title": "Laboratories — CeSMA | University of Naples Federico II",
      "labs.hero.crumb": "Laboratories",
      "labs.hero.title": "Laboratories",
      "labs.hero.sub": "A network of over 30 specialised laboratories for testing, complex measurements and the experimentation of advanced technologies.",

      "labs.intro.eyebrow": "The laboratory network",
      "labs.intro.title": "Excellence in expertise and instrumentation",
      "labs.intro.p": "CeSMA provides a qualified technical capacity, based on the use of technologically advanced instrumentation and on the scientific expertise needed to tackle complex measurement problems with a high-level methodological approach. Activities are organised into four major thematic areas.",

      "labs.areas.title": "Thematic areas of action",
      "labs.area1.t": "Measurements for quality of life and health",
      "labs.area1.d": "Measurements and experimentation supporting people's health, well-being and quality of life.",
      "labs.area2.t": "Measurement and monitoring of networks and systems",
      "labs.area2.d": "Monitoring and characterisation of complex networks, systems and infrastructures, including distributed ones.",
      "labs.area3.t": "Environmental and territorial monitoring",
      "labs.area3.d": "Control and monitoring of the environment, the territory and natural matrices.",
      "labs.area4.t": "Qualification of industrial processes and products",
      "labs.area4.d": "Characterisation and qualification of materials, processes and products for industry.",

      "labs.list.eyebrow": "The laboratories",
      "labs.list.title": "A selection of our laboratories",
      "labs.list.sub": "A selection of the laboratories in the CeSMA network. The Structure comprises a total of more than 30 laboratories affiliated with the Departments of Federico II.",
      "labs.foot.dept": "CeSMA Network · Federico II",

      "labs.ace.t": "ACE — Analytical Chemistry for the Environment",
      "labs.ace.tag": "Chemistry & Environment",
      "labs.ace.d": "Centralised multidisciplinary service in the fields of chemistry, microbiology, ecotoxicology, radiometry, geology, engineering and quality systems management. An ACCREDIA-accredited laboratory under ISO/IEC 17025 for chemical and physico-chemical testing on water, soils, sediments, food and food-contact materials.",
      "labs.mitlab.t": "MiTLab — Mechanical and Thermal Measurements",
      "labs.mitlab.tag": "Mechanical measurements",
      "labs.mitlab.d": "A research group operating in the field of mechanical and thermal measurements, with testing, characterisation and experimentation activities supporting industry.",
      "labs.ldi.t": "LdI — Hygiene Laboratory",
      "labs.ldi.tag": "Hygiene & Microbiology",
      "labs.ldi.d": "Analytical control services in the hygiene, microbiology and environmental sector, supporting health protection and the quality of environmental and food matrices.",
      "labs.life.t": "LIFE-Lab",
      "labs.life.tag": "Aerospace",
      "labs.life.d": "A laboratory specialised in the study of the dynamic and vibroacoustic behaviour of structures, with particular reference to the aeronautical and aerospace sector.",
      "labs.labcamp.t": "LabCaMP2",
      "labs.labcamp.tag": "Materials",
      "labs.labcamp.d": "Experimental characterisation of materials and products: microstructural observation through optical and scanning electron microscopy, mechanical testing through microhardness, and chemical characterisation through EDX microprobe analysis.",
      "labs.cpms.t": "CPMS-Lab — IoT & Cyber-physical Measurement Systems",
      "labs.cpms.tag": "IoT & Cyber-physical",
      "labs.cpms.d": "Research and services in the development of cyber-physical and IoT measurement systems: environmental, infrastructure and process monitoring, design of distributed measurement systems and sensor networks.",
      "labs.ergos.t": "ERGOS Lab",
      "labs.ergos.tag": "Ergonomics & Systems",
      "labs.ergos.d": "A laboratory dedicated to the study of systems, human factors and interaction, supporting the design and evaluation of products and processes.",
      "labs.mea.t": "MEA — Advanced Electron Microscopy",
      "labs.mea.tag": "Microscopy",
      "labs.mea.d": "Measurement activities based on scanning electron microscopy (SEM) for the qualification of industrial processes and products and for the microstructural characterisation of materials.",
      "labs.more.t": "…and many more",
      "labs.more.tag": "Over 30 laboratories",
      "labs.more.d": "The CeSMA network comprises a total of over 30 laboratories affiliated with the Departments of Federico II and is constantly evolving. Contact the Centre to identify the laboratory best suited to your needs.",

      "labs.cta.title": "Looking for a laboratory for your needs?",
      "labs.cta.text": "Our team will help you identify the laboratory and services best suited to your measurement or experimentation problem.",

      /* SERVICES */
      "services.title": "Services & Accreditation — CeSMA | University of Naples Federico II",
      "services.hero.crumb": "Services & Accreditation",
      "services.hero.title": "Services & Accreditation",
      "services.hero.sub": "Certified and accredited testing, measurement and technological services, guaranteeing the reliability and traceability of results.",

      "services.intro.eyebrow": "The services",
      "services.intro.title": "Advanced metrological and technological services",
      "services.intro.p": "CeSMA provides a qualified technical capacity based on the use of technologically advanced instrumentation and on the scientific expertise needed to tackle complex measurement problems. Services are delivered to companies, institutions and research centres with a high-level methodological approach.",
      "services.s1_t": "Laboratory testing & measurement",
      "services.s1_d": "Chemical, physical, mechanical, thermal and microbiological testing on a wide range of matrices and materials.",
      "services.s2_t": "Materials characterisation",
      "services.s2_d": "Microstructural analysis, mechanical testing and chemical characterisation of industrial materials and products.",
      "services.s3_t": "Environmental monitoring",
      "services.s3_d": "Control and monitoring of water, soils, sediments, food and environmental matrices.",
      "services.s4_t": "Measurement systems & IoT",
      "services.s4_d": "Design and implementation of distributed measurement systems, sensor networks and cyber-physical solutions.",
      "services.s5_t": "Qualification of processes & products",
      "services.s5_d": "Industrial qualification services, including through scanning electron microscopy (SEM).",
      "services.s6_t": "Technical-scientific consultancy",
      "services.s6_d": "Specialist support for solving complex measurement problems and for technological innovation.",

      "services.accr.eyebrow": "Accreditation & Certification",
      "services.accr.title": "Guaranteed and recognised quality",
      "services.accr.p": "Service delivery is guaranteed by performance certified to the UNI EN ISO 9001 standard (certification of the Quality Management System) or accredited by ACCREDIA (attestation of the technical competence of laboratories under the ISO/IEC 17025 standard).",
      "services.accr.c1_t": "UNI EN ISO 9001:2015",
      "services.accr.c1_d": "CeSMA operates with a certified Quality Management System, in line with the quality system of Federico II University.",
      "services.accr.c2_t": "UNI CEI EN ISO/IEC 17025",
      "services.accr.c2_d": "ACCREDIA-accredited laboratories attesting to technical competence in performing tests and calibrations.",
      "services.accr.c3_t": "ACCREDIA",
      "services.accr.c3_d": "The Italian Accreditation Body attests to the competence, independence and impartiality of the laboratories.",

      "services.accr.box_t": "Example: accreditation of the ACE laboratory",
      "services.accr.box_d": "The ACE — Analytical Chemistry for the Environment laboratory is ACCREDIA-accredited under the UNI CEI EN ISO/IEC 17025 standard for chemical and physico-chemical testing on numerous matrices: drinking water, natural water, swimming-pool water, wastewater, soils, sediments, food and materials intended for food contact.",

      "services.how.eyebrow": "How we work",
      "services.how.title": "From request to result",
      "services.how.s1_t": "Needs analysis",
      "services.how.s1_d": "We gather and analyse the measurement or experimentation problem to identify the most suitable laboratory and approach.",
      "services.how.s2_t": "Technical proposal",
      "services.how.s2_d": "We define methods, timeframes and testing procedures in line with standards and the quality system.",
      "services.how.s3_t": "Test execution",
      "services.how.s3_d": "We perform tests and measurements with advanced instrumentation and scientifically qualified staff.",
      "services.how.s4_t": "Report & results",
      "services.how.s4_d": "We provide traceable, documented results, with technical reports and interpretation support.",

      "services.cta.title": "Request a service or a quote",
      "services.cta.text": "Contact CeSMA to describe your needs: we will direct you to the most suitable laboratory and services.",

      /* ACADEMY */
      "academy.title": "Academy — CeSMA | University of Naples Federico II",
      "academy.hero.crumb": "Academy",
      "academy.hero.title": "Academy & Advanced Training",
      "academy.hero.sub": "Advanced training programmes run with internationally renowned companies and institutions on enabling technologies.",

      "academy.intro.eyebrow": "Excellence in training",
      "academy.intro.title": "Training the technology professionals of the future",
      "academy.intro.p": "Through CeSMA, the University of Naples Federico II promotes numerous Academies: advanced training programmes run in collaboration with internationally renowned companies and institutions, to train highly qualified professionals in enabling technologies and to close the skills gap in the most innovative sectors.",

      "academy.list.eyebrow": "The Academies",
      "academy.list.title": "Advanced training programmes",

      "academy.5g.t": "5G Academy",
      "academy.5g.p": "Advanced training programme on next-generation networks, with Postgraduate and Professional tracks. The latest edition focuses on \"AI-Native Networks\": engineering network infrastructures native to artificial intelligence.",
      "academy.5g.partner": "with Nokia, TIM, PagoPA",
      "academy.quantum.t": "Quantum Computing Academy",
      "academy.quantum.p": "An innovative training programme in the field of quantum computing, aimed at graduates with a scientific-technological background, to acquire expertise in one of the most promising technologies of the future.",
      "academy.quantum.partner": "with QuantumNet",
      "academy.micron.t": "Micron International Academy",
      "academy.micron.p": "An advanced training programme for bachelor's and master's graduates in specific technical-scientific courses, to train highly qualified professionals in the development and verification of embedded memory systems.",
      "academy.micron.partner": "with Micron Italy",
      "academy.esri.t": "ESRI Academy — GIS, BIM & AI",
      "academy.esri.p": "A programme on GIS, BIM modelling and artificial intelligence for smart urban planning, with a practical, multidisciplinary approach based on Challenge-Based Learning, lasting around five months.",
      "academy.esri.partner": "with Esri Italia",
      "academy.ideneers.t": "Ideneers Academy",
      "academy.ideneers.p": "An advanced training programme for master's graduates in the field of design and engineering, dedicated to product and process innovation in the automotive and industrial design sector.",
      "academy.ideneers.partner": "with Italdesign Giugiaro",
      "academy.awe.t": "Academy for Women Entrepreneurs — AWE",
      "academy.awe.p": "An international, completely free programme dedicated to supporting female entrepreneurship for young women, created in collaboration with the U.S. Department of State (Bureau of Educational and Cultural Affairs).",
      "academy.awe.partner": "with U.S. Department of State",

      "academy.cta.title": "Want to join one of our Academies?",
      "academy.cta.text": "Discover the open calls and how to apply by contacting CeSMA.",

      /* PROJECTS */
      "projects.title": "Projects & Research — CeSMA | University of Naples Federico II",
      "projects.hero.crumb": "Projects & Research",
      "projects.hero.title": "Projects & Research",
      "projects.hero.sub": "Technology transfer, national and European projects and strategic partnerships on an international scale.",

      "projects.intro.eyebrow": "Research & Innovation",
      "projects.intro.title": "CeSMA research on an international scale",
      "projects.intro.p": "CeSMA is a centre of technological excellence that promotes the dissemination of innovative methodologies and technologies and technology transfer in STEM fields, contributing to the creation of university spin-offs and connecting academia with the productive system. Its research also develops on an international scale through projects and strategic partnerships.",

      "projects.p1_t": "RenAIssance",
      "projects.p1_tag": "Erasmus+ · €4M",
      "projects.p1_d": "A project selected and funded with €4 million under the prestigious European call \"Alliances for Innovation — Lot 2: Alliances for Sectoral Cooperation on Skills (Blueprint)\" of the Erasmus+ programme, aiming to close the artificial intelligence skills gap in the ecosystem of the Cultural and Creative Industries.",
      "projects.p2_t": "MedITech — Industry 4.0 Competence Centre",
      "projects.p2_tag": "Industry 4.0",
      "projects.p2_d": "Through CeSMA, Federico II delivers one of the Competence Centres of the national Industry 4.0 Plan (MedITech, Campania and Apulia), supporting the digital transformation of companies.",
      "projects.p3_t": "International partnerships",
      "projects.p3_tag": "Internationalisation",
      "projects.p3_d": "Strategic agreements, such as the one with Iniziativa, to internationalise research and develop innovative projects on a European scale, making innovations more accessible to the market.",
      "projects.p4_t": "Covid-19 technical-scientific task force",
      "projects.p4_tag": "Emergency & Health",
      "projects.p4_d": "During the health emergency, CeSMA made its laboratories and expertise available within the University's technical-scientific task force for the Covid-19 emergency.",

      "projects.tt.eyebrow": "Third mission",
      "projects.tt.title": "Technology transfer and spin-offs",
      "projects.tt.p": "CeSMA represents, for Federico II, the strategic asset around which to develop its \"third mission\" initiatives: the valorisation of research, technology transfer to the market and the creation of new enterprises.",
      "projects.tt.li1": "Valorisation and transfer of research results to the market",
      "projects.tt.li2": "Support for the creation and growth of university spin-offs",
      "projects.tt.li3": "Connection between local research centres and international partners",
      "projects.tt.li4": "Dissemination of innovative methodologies and technologies in STEM fields",

      "projects.cta.title": "Collaborate with CeSMA",
      "projects.cta.text": "Companies, institutions and research centres: let's build research and innovation projects together. Contact us to explore a collaboration.",

      /* CONTACT */
      "contact.title": "Contact — CeSMA | University of Naples Federico II",
      "contact.hero.crumb": "Contact",
      "contact.hero.title": "Contact",
      "contact.hero.sub": "Write to us or come and visit us at the San Giovanni a Teduccio University Campus.",

      "contact.info.eyebrow": "Where we are",
      "contact.info.title": "How to reach us",
      "contact.info.addr_t": "Address",
      "contact.info.addr_d": "Corso Nicolangelo Protopisani, 70<br>80146 Naples (NA), Italy<br>San Giovanni a Teduccio University Campus",
      "contact.info.email_t": "Email",
      "contact.info.phone_t": "Phone",
      "contact.info.pec_t": "Institution",
      "contact.info.pec_d": "University of Naples Federico II",
      "contact.info.hours_t": "Opening hours",
      "contact.info.hours_d": "Mon – Fri, 9:00 am – 5:00 pm",

      "contact.form.eyebrow": "Write to us",
      "contact.form.title": "Send us a message",
      "contact.form.name": "Full name",
      "contact.form.name_ph": "Your name",
      "contact.form.email": "Email",
      "contact.form.email_ph": "name@company.com",
      "contact.form.org": "Company / Institution",
      "contact.form.org_ph": "Your organisation",
      "contact.form.subject": "Subject",
      "contact.form.subject_ph": "What do you need?",
      "contact.form.message": "Message",
      "contact.form.message_ph": "Describe your measurement, testing, training or collaboration need…",
      "contact.form.send": "Send message",
      "contact.form.note": "Submitting the form opens your email client with a message pre-filled to cesma@unina.it.",
      "contact.map.title": "Map of the CeSMA location"
    }
  };

  /* ----------------------------------------------------------------------
     Engine
     ---------------------------------------------------------------------- */
  function getLang() {
    let saved;
    try { saved = localStorage.getItem(STORE_KEY); } catch (e) { saved = null; }
    if (saved === "it" || saved === "en") return saved;
    const nav = (navigator.language || "it").toLowerCase();
    return nav.startsWith("en") ? "en" : "it";
  }

  function setLang(lang) {
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    apply(lang);
  }

  function t(key, lang) {
    const dict = I18N[lang] || I18N.it;
    return (key in dict) ? dict[key] : (I18N.it[key] !== undefined ? I18N.it[key] : null);
  }

  function apply(lang) {
    const root = document.documentElement;
    root.setAttribute("lang", lang);

    // Text content
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n"), lang);
      if (val !== null) el.textContent = val;
    });
    // HTML content
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-html"), lang);
      if (val !== null) el.innerHTML = val;
    });
    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-placeholder"), lang);
      if (val !== null) el.setAttribute("placeholder", val);
    });
    // Aria labels
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-aria"), lang);
      if (val !== null) el.setAttribute("aria-label", val);
    });
    // Document title
    const titleEl = document.querySelector("[data-i18n-title]");
    if (titleEl) {
      const val = t(titleEl.getAttribute("data-i18n-title"), lang);
      if (val !== null) document.title = val;
    }

    // Update language switch buttons
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang-btn") === lang);
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang-btn") === lang ? "true" : "false");
    });

    document.dispatchEvent(new CustomEvent("i18n:changed", { detail: { lang: lang } }));
  }

  // Public API
  window.CeSMAi18n = {
    apply: apply,
    set: setLang,
    get: getLang,
    t: function (key) { return t(key, getLang()); }
  };
})();
