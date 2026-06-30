# CeSMA — Sito web istituzionale / Institutional website

Sito web professionale **bilingue (Italiano / English)** per il **CeSMA — Centro Servizi
Metrologici e Tecnologici Avanzati** dell'Università degli Studi di Napoli Federico II.

> Professional **bilingual (Italian / English)** website for **CeSMA — Centre for Advanced
> Metrological and Technological Services**, University of Naples Federico II.

---

## 🇮🇹 Descrizione

Sito statico, responsive e accessibile, che riproduce e organizza le informazioni del
centro: identità e missione, rete di oltre 30 laboratori, servizi e accreditamenti,
Academy di alta formazione, progetti e ricerca, contatti.

Il sito è completamente **bilingue**: il contenuto IT/EN è gestito tramite un dizionario
JavaScript (`assets/js/i18n.js`) e un selettore di lingua nell'header. La preferenza viene
salvata nel browser (`localStorage`).

## 🇬🇧 Overview

A static, responsive and accessible website that reproduces and organises the centre's
information: identity and mission, the network of 30+ laboratories, services and
accreditations, advanced-training Academies, projects and research, contacts.

The site is fully **bilingual**: IT/EN content is handled through a JavaScript dictionary
(`assets/js/i18n.js`) and a language switcher in the header. The preference is stored in the
browser (`localStorage`).

---

## 📁 Struttura / Structure

```
.
├── index.html            # Home
├── chi-siamo.html        # Chi Siamo / About Us (identità, missione, qualità, direttore, governance)
├── laboratori.html       # Laboratori / Laboratories (19 laboratori in 4 aree tematiche)
├── servizi.html          # Servizi & Accreditamento / Services & Accreditation
├── academy.html          # Academy & Alta Formazione / Academy & Training (12 Academy)
├── progetti.html         # Progetti & Ricerca / Projects & Research
├── news.html             # News & Eventi / News & Events
├── contatti.html         # Contatti / Contact (2 sedi, recapiti completi)
└── assets/
    ├── css/styles.css     # Design system & stili
    └── js/
        ├── i18n.js        # Dizionario IT/EN (398 chiavi per lingua) + motore di traduzione
        └── main.js        # Header/footer condivisi, menu, animazioni, form
```

### Contenuti inclusi / Included content

- **19 laboratori** documentati (ACE, LdI, LabRAD, MEA, MiDA, LAPS, LAPIVA, MiTLab,
  CPMS-Lab, TLab, ERGOS, LIFE-Lab, LIFT, LabCaMP2, MECCHA, CarMa, RICREAMI, PFA,
  Quantum Lab "Antonio Barone") organizzati nelle 4 aree tematiche del Centro.
- **12 Academy** (5G, Quantum Computing, Micron, ESRI, Ideneers, AWE, 3D Experience,
  Cisco, Accenture Cyber HackAdemy, Smart Infrastructures, ESPERIA, Make).
- **Progetti e ricerca** (RenAIssance, MedITech, calcolo quantistico a 24 qubit, ESPERIA,
  partnership internazionali, bradisismo), terza missione e spin-off.
- **News** (nomina del Direttore, citazione della Commissione UE, ESPERIA, droni e altro).
- **Direttore**: Prof. Domenico Accardo; Centro fondato dal Prof. Leopoldo Angrisani.

## ▶️ Come visualizzarlo / How to run

Nessuna build necessaria. È sufficiente aprire `index.html` nel browser, oppure servire la
cartella con un server statico:

```bash
# Python
python3 -m http.server 8080
# poi apri / then open  http://localhost:8080
```

## 🌐 Lingua / Language

Usa il selettore **IT / EN** nell'header. La scelta è memorizzata e applicata a tutte le
pagine. Per aggiungere o modificare i testi, edita `assets/js/i18n.js` (chiavi condivise per
italiano e inglese).

## 🚀 Deploy

Essendo un sito statico, può essere pubblicato su **GitHub Pages**, Netlify, Vercel o
qualunque hosting statico, senza configurazioni particolari.

## ℹ️ Fonti dei contenuti / Content sources

I contenuti sono basati sulle informazioni pubbliche del CeSMA
([cesma.unina.it](https://www.cesma.unina.it/)) e dell'Università degli Studi di Napoli
Federico II ([unina.it](https://www.unina.it/)).

## 📬 Contatti / Contact

**CeSMA — Centro Servizi Metrologici e Tecnologici Avanzati**
Sedi: Complesso Universitario di San Giovanni a Teduccio (Corso Nicolangelo Protopisani, 80146 Napoli)
e Complesso di Monte Sant'Angelo (Strada Vicinale Cupa Cintia 21, 80126 Napoli)
Email: cesma@unina.it · PEC: cesma@pec.unina.it · Tel: +39 081 2530009
