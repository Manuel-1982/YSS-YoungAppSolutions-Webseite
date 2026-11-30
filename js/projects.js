/**
 * ==========================================================================
 * Young App Solutions (YAS) - Referenzprojekte-Konfiguration (js/projects.js)
 * ==========================================================================
 *
 * Strukturierte Konfiguration aller 4 Referenzprojekte:
 * 1. DoorMeasure Pro (Handwerk & Montage)
 * 2. TaskPulse AI (Sprache & Mobiler Workflow)
 * 3. RegioLead Radar (Vertrieb & Recherche)
 * 4. WeDoIst (Das Beste aus zwei Welten: Bewährter Kern + Freie Module)
 */

window.YAS_PROJECTS = [
  {
    id: "doormeasure-pro",
    category: "Handwerk & Montage",
    platformBadge: "Android & Web-App · 100 % Offline",
    title: "DoorMeasure Pro",
    tagline: "Türaufmaß, DIN-Toleranzampel & PDF-Angebotsabgleich direkt auf der Baustelle",
    subtitle: "Schluss mit Zettelwirtschaft: Vor Ort messen, Normmaße live berechnen und Lieferantenangebote automatisch abgleichen.",
    shortText:
      "Führt auf der Baustelle Schritt für Schritt durch jedes Türmaß, prüft Toleranzen live nach DIN 18101 und erstellt fertige Aufmaß-PDFs ohne Abtippen im Büro.",
    cardBullets: [
      "Live-Berechnung aller 7 Maßarten nach DIN 18101, ÖNORM & SIA",
      "Sofortige Toleranz-Ampel (Grün / Gelb / Rot) direkt beim Messen",
      "Fertiges Aufmaß-PDF & automatischer Abgleich von Lieferantenangeboten"
    ],
    image: "assets/design-detail.webp",
    imageAlt: "DoorMeasure Pro: Digitale Türaufmaß-App für Handwerk und Montage",

    metrics: [
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
        value: "-85 %",
        label: "Büroaufwand",
        desc: "Kein Abtippen handschriftlicher Zettel nach Feierabend"
      },
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
        value: "0 %",
        label: "Bestellfehler",
        desc: "Automatische Toleranzprüfung nach DIN 18101 & 4172"
      },
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
        value: "100 %",
        label: "Offline-Betrieb",
        desc: "Läuft im Rohbau & Keller komplett ohne Mobilfunknetz"
      }
    ],

    beforeAfter: {
      before: {
        title: "Vorher: Lose Baustellenzettel",
        badge: "Ohne App",
        points: [
          "Unleserliche Handnotizen oder vergessene Wandstärken vor Ort.",
          "Stundenlanges Abtippen und manuelles Nachrechnen im Büro.",
          "Teure Fehlbestellungen durch falsch abgeleitete Zargenmaße."
        ]
      },
      after: {
        title: "Nachher: Direkt fertig auf der Baustelle",
        badge: "Mit DoorMeasure Pro",
        points: [
          "Geführte Maske stellt sicher, dass kein Pflichtmaß fehlt.",
          "Ampel zeigt sofort, ob Standardzarge passt oder Sondermaß nötig ist.",
          "1-Klick-PDF für Kunden & automatischer Check der Lieferanten-PDF."
        ]
      }
    },

    featureCards: [
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>`,
        title: "Automatische Norm-Logik",
        desc: "Berechnet alle 7 Maßarten nach DIN 18101, DIN 4172, ÖNORM B 5330 und SIA 343 samt Fußbodenaufbau live."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="3"/><circle cx="12" cy="7" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="17" r="1.5"/></svg>`,
        title: "Visuelle Toleranz-Ampel",
        desc: "Prüft Maueröffnungen, Zargentiefen und Schieflagen in Echtzeit und warnt sofort bei Abweichungen."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
        title: "Fertiges DIN-A4-Protokoll",
        desc: "Erstellt vor Ort saubere Aufmaßblätter mit Raumzuordnung und digitaler Unterschrift als PDF."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
        title: "PDF-Lieferanten-Abgleich",
        desc: "Liest Angebote von Zargen- und Türlieferanten ein und deckt Maß- oder Mengenfehler automatisch auf."
      }
    ]
  },
  {
    id: "taskpulse-ai",
    category: "Mobiler Workflow & Sprache",
    platformBadge: "Web & Smartphone-App",
    title: "TaskPulse AI",
    tagline: "Sprachnotizen, GPS-Einsatzorte & feste Berichtsvorlagen für unterwegs",
    subtitle: "Unterwegs einsprechen statt abends tippen: Verwandelt Sprachmemos in Aufgaben und öffnet Checklisten automatisch am Einsatzort.",
    shortText:
      "Nimmt Sprachnotizen im Auto oder auf der Baustelle auf, zerlegt sie in klare Aufgaben und blendet passende Checklisten per GPS direkt bei Ankunft beim Kunden ein.",
    cardBullets: [
      "Sprachaufnahme wird automatisch in Aufgaben mit Frist zerlegt",
      "GPS-Erinnerung öffnet die richtige Kundenliste bei Ankunft vor Ort",
      "1-Klick-Textbausteine für Tagesberichte, Kunden-Updates & Material"
    ],
    image: "assets/ai-development.webp",
    imageAlt: "TaskPulse AI: Sprach- und Workflow-App für Einsatzteams",

    metrics: [
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>`,
        value: "1 Klick",
        label: "Voice-to-Task",
        desc: "Sprachaufnahme wird direkt zur strukturierten Aufgabe"
      },
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
        value: "GPS",
        label: "Orts-Automatik",
        desc: "Checkliste erscheint automatisch bei Ankunft am Zielort"
      },
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
        value: "3 Sek.",
        label: "Bericht fertig",
        desc: "Wiederkehrende Kundenmails & Protokolle per Vorlage"
      }
    ],

    beforeAfter: {
      before: {
        title: "Vorher: Verlorene Infos im Chat",
        badge: "Ohne App",
        points: [
          "Sprachnachrichten von unterwegs gehen im Messenger unter.",
          "Vor Ort beim Kunden fehlt der Zettel mit den offenen Restpunkten.",
          "Tagesberichte und Materialanfragen werden jedes Mal neu getippt."
        ]
      },
      after: {
        title: "Nachher: Sofort erfasst & griffbereit",
        badge: "Mit TaskPulse AI",
        points: [
          "Gesprochene Sätze landen als fertige Aufgabe im richtigen Projekt.",
          "Smartphone zeigt beim Aussteigen automatisch die offene Kundenliste.",
          "Fertige Berichte und E-Mails entstehen per Klick aus den Aufgaben."
        ]
      }
    },

    featureCards: [
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/></svg>`,
        title: "Übersichtliches Status-Board",
        desc: "Alle Einsätze in drei klaren Spalten (Eingang, In Arbeit, Erledigt) ohne verschachtelte Untermenüs."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/></svg>`,
        title: "Live-Sprachtranskription",
        desc: "Kurz ins Mikrofon sprechen: Die App erkennt Kunde, Aufgabe und Frist automatisch aus deiner Stimme."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
        title: "GPS-Standorterkennung",
        desc: "Verknüpft Aufgaben mit Einsatzorten und erinnert dich automatisch, sobald du vor Ort eintriffst."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>`,
        title: "1-Klick-Vorlagenstudio",
        desc: "Erzeugt aus erledigten Punkten sofort versandfertige Bautagesberichte, Kunden-Updates oder Bestellungen."
      }
    ]
  },
  {
    id: "regiolead-radar",
    category: "Vertrieb & B2B-Akquise",
    platformBadge: "Desktop, Web & QR-Handy-Sync",
    title: "RegioLead Radar",
    tagline: "Automatische Umkreis-Recherche, Technik-Audit & Außendienst-Sync",
    subtitle: "Findet passende Geschäftskunden im Zielradius, prüft deren Website-Zustand vorab und überträgt Touren per QR-Code aufs Handy.",
    shortText:
      "Durchsucht deinen Wunsch-Umkreis automatisch nach Zielbranchen, bewertet bestehenden digitalen Nachholbedarf und übergibt fertige Kontaktlisten ans Smartphone.",
    cardBullets: [
      "Gezielter Umkreis-Scan nach Branche, Ort & Radius (z. B. 25 km)",
      "Automatischer 12-Punkte-Vorabcheck (Mobilansicht, Ladezeit, Kontakt)",
      "Direkter QR-Code-Sync aufs Smartphone für den Außendienst ohne Cloud"
    ],
    image: "assets/laptop-dashboard.webp",
    imageAlt: "RegioLead Radar: Regionales B2B-Recherche- und Analyse-Tool",

    metrics: [
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
        value: "4×",
        label: "Schnellere Suche",
        desc: "Zielbetriebe im Umkreis in Minuten statt Tagen erfassen"
      },
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
        value: "12 Checks",
        label: "Technik-Audit",
        desc: "Prüft Mobiloptimierung, Ladezeit, SSL & Ansprechpartner"
      },
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
        value: "QR-Sync",
        label: "Direkt aufs Handy",
        desc: "Lokale Übertragung ohne teures CRM-Cloud-Abo"
      }
    ],

    beforeAfter: {
      before: {
        title: "Vorher: Stundenlange Einzelsuche",
        badge: "Manuell",
        points: [
          "Mühsames Zusammensuchen von Firmen über Karten und Verzeichnisse.",
          "Jede Website muss einzeln geöffnet und auf Schwachstellen geprüft werden.",
          "Veraltete Excel-Listen mit doppelten Einträgen im Außendienst."
        ]
      },
      after: {
        title: "Nachher: Gefilterte Top-Kontakte",
        badge: "Mit RegioLead Radar",
        points: [
          "Komplette Branchenliste im Wunsch-Radius auf Knopfdruck strukturiert.",
          "Sortiert nach konkretem Gesprächsanlass (z. B. fehlende Mobilansicht).",
          "Per QR-Scan sofort als Anruf- und Routenliste auf dem Smartphone."
        ]
      }
    },

    featureCards: [
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
        title: "Regionaler Umkreis-Filter",
        desc: "Erfüllt Suchaufträge exakt nach Postleitzahl, Gewerk und Kilometer-Radius rund um deinen Standort."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
        title: "Automatische Potenzial-Bewertung",
        desc: "Analysiert Webauftritte im Hintergrund auf Technik, Alter und mobile Darstellung für gezielte Gespräche."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
        title: "Dublettenfreie Entscheider-Daten",
        desc: "Bündelt Inhaber, Durchwahl und E-Mail übersichtlich an einem Ort und verhindert doppelte Ansprachen."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
        title: "Lokaler QR-Smartphone-Sync",
        desc: "Überträgt ausgewählte Kontakte direkt per Kamera-Scan aufs Handy für Telefonate und Navigation unterwegs."
      }
    ]
  },
  {
    id: "wedoist",
    category: "Das Beste aus 2 Welten",
    platformBadge: "Web, PWA & Android-App",
    isFeaturedConcept: true,
    title: "WeDoIst",
    tagline: "Haushalt & Team + KI-Command-Center – Offline-First ohne Abo-Zwang",
    subtitle: "Das Beste aus zwei Welten: Vertraute Aufgaben-Power (NLP Quick-Add, Liste & Kanban) plus Einfach-Modus, KI-Board, Geofencing und Cloud-Backups.",
    shortText:
      "Verbindet blitzschnelle deutsche Spracheingabe, Listen-/Kanban-Ansichten und wiederkehrende Aufgaben mit eigenem KI-Command-Center, Orts-Erinnerungen und Offline-Sync.",
    cardBullets: [
      "NLP Quick-Add & Sprache: „morgen 14:30“, #Projekt @Label p1–p4 !ai:bereit",
      "Geteilte & private Projekte, Einfach-Modus sowie KI-Prompt-Export (Markdown)",
      "Offline-First-Sync, Geofencing, Foto-Komprimierung, Todoist-Import & Backups"
    ],
    image: "assets/project-overview.webp",
    imageAlt: "WeDoIst: Bewährte Aufgaben-Organisation mit KI-Command-Center & Offline-Sync",

    metrics: [
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
        value: "NLP + Q",
        label: "Smart Quick-Add",
        desc: "Deutsche Daten, Wiederholungen, Spracheingabe & Shortcuts (Q /)"
      },
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
        value: "AI + GPS",
        label: "KI-Center & Orte",
        desc: "Markdown-Prompt-Export, Ankunft/Verlassen-Trigger & Einfach-Modus"
      },
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
        value: "0 ms",
        label: "Offline & Backups",
        desc: "IndexedDB-Speed, Realtime-Sync, Todoist-Import & Snapshots"
      }
    ],

    beforeAfter: {
      before: {
        title: "Grenzen klassischer To-Do-Apps",
        badge: "Starr & Teuer",
        points: [
          "Entweder überladene Profi-Menüs oder fehlende Sonderfunktionen.",
          "Kein KI-Workflow, keine Orts-Trigger und kaum lokale Datenhoheit.",
          "Monatliche Pro-Abos pro Nutzer für Team-Ordner und Filter."
        ]
      },
      after: {
        title: "WeDoIst (+AI & Offline-First)",
        badge: "Bewährt + Frei",
        points: [
          "Smart Quick-Add („alle 2 Wochen“), Diktat, Liste/Kanban & Undo-Toast.",
          "Pro Nutzer wählbarer Einfach-Modus, KI-Center & Geofencing (arrive/leave).",
          "Offline-First mit Echtzeit-Sync, Todoist-Import & Online-/Offline-Snapshots."
        ]
      }
    },

    featureCards: [
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
        title: "Smart Quick-Add, NLP & Sprache",
        desc: "Erkennt „morgen 14:30“ oder „am 15.12.“ live (pfirsichfarben markiert, per Backspace verwerfbar), inkl. #Projekt, @Label, p1–p4, +Person, !ai:..., Diktat & Shortcuts (Q, /, Esc)."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/></svg>`,
        title: "Ansichten, Kanban & Serienregeln",
        desc: "Eingang, Heute, Demnächst, Mir zugewiesen & KI-Board; je Projekt Liste ↔ Kanban per Drag & Drop, Abschnitte, Unteraufgaben, Wiederholungen („alle 2 Wochen“) & Undo-Toast."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
        title: "Multi-User, Privat & Einfach-Modus",
        desc: "Geteilte Haushalts-/Teamprojekte vs. streng private Ordner plus individueller Einfach-Modus pro Nutzer (reduziert auf ein Fokus-Projekt ohne Ballast)."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/></svg>`,
        title: "KI-Command-Center & Prompt-Export",
        desc: "Getrennte KI-Boards mit 4-Stufen-Pipeline (Entwurf → Bereit → In Arbeit → Erledigt), Mehrfachauswahl und 1-Klick-Markdown-Export für Coding-Agenten."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
        title: "Geofencing, Details & Foto-Sparer",
        desc: "Gespeicherte Orte mit Ankunft-/Verlassen-Trigger (inkl. Cooldown & nativ auf Android), Detail-Drawer mit Kommentaren, Aktivitätslog & Bildkomprimierung im privaten Cloud-Bucket."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
        title: "Offline-First, Todoist-Import & Backups",
        desc: "IndexedDB + Supabase Realtime-Sync (auch komplett lokal), Web/PWA & Android-App, Todoist-API-Import, Auto-Snapshots mit Geräte-Tag, .json-Restore & geschützter Reset."
      }
    ]
  },
  {
    id: "wedoist-popup",
    category: "V2 · +AI & Offline-First",
    platformBadge: "Web, PWA & Android",
    isMinimalOriginalCard: true,
    title: "WeDoIst",
    tagline: "Smart Quick-Add, Einfach-Modus, KI-Center & Offline-Sync.",
    subtitle: "Gemeinsam erledigt (+AI) · Web, PWA & native Android-App",
    originalGraphic: "assets/wedoist-icon.png",
    originalGraphicAlt: "WeDoIst Original-App-Icon",
    demoUrl: "demos/wedoist-popup/dist/index.html",

    metrics: [
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
        value: "NLP + Q",
        label: "Smart Quick-Add",
        desc: "Deutsche Daten & Serienregeln, #Projekt @Label p1–p4, Diktat & Shortcuts"
      },
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
        value: "AI + GPS",
        label: "KI-Center & Orte",
        desc: "Markdown-Prompt-Export, Einfach-Modus & Ankunft/Verlassen-Trigger"
      },
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
        value: "0 ms",
        label: "Offline & Snapshots",
        desc: "IndexedDB + Realtime-Sync, Todoist-Import & .json-1-Klick-Restore"
      }
    ],

    beforeAfter: {
      before: {
        title: "Klassische To-Do-Apps",
        badge: "Ohne Extras",
        points: [
          "Entweder überladene Profi-Menüs oder fehlende Sonderfunktionen.",
          "Kein KI-Command-Center, kein Geofencing, kostenpflichtige Team-Abos.",
          "Cloud-Zwang ohne eigene Auto-Snapshots und portablen Export."
        ]
      },
      after: {
        title: "WeDoIst (+AI & Offline-First)",
        badge: "Bewährt + Frei",
        points: [
          "Deutsches NLP Quick-Add („morgen 14:30“), Diktat, Liste/Kanban & Undo-Toast.",
          "Geteilt vs. Privat, Einfach-Modus, KI-Prompt-Export & Geofencing.",
          "Offline-First-Sync (auch lokal), Foto-Sparer, Todoist-Import & Snapshots."
        ]
      }
    },

    featureCards: [
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
        title: "Smart Quick-Add, NLP & Sprache",
        desc: "Erkennt „morgen 14:30“ oder „am 15.12.“ live im Text (per Backspace verwerfbar), plus #Projekt, @Label, p1–p4, +Person, !ai:..., Diktierfunktion & Q / Esc Shortcuts."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/></svg>`,
        title: "Ansichten, Kanban & Serienregeln",
        desc: "Eingang, Heute, Demnächst, Mir zugewiesen & KI-Board; Liste ↔ Kanban per Drag & Drop, Abschnitte, Unteraufgaben, Wiederholungen („alle 2 Wochen“) & Undo-Toast."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
        title: "Multi-User, Privat & Einfach-Modus",
        desc: "Geteilte vs. streng private Projekte plus ablenkungsfreier Einfach-Modus pro Nutzer – reduziert die Oberfläche auf ein einziges Fokus-Projekt."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/></svg>`,
        title: "KI-Command-Center & Prompt-Export",
        desc: "Eigene KI-Boards mit 4-Stufen-Pipeline (Entwurf → Bereit → In Arbeit → Erledigt), Mehrfachauswahl und 1-Klick-Markdown-Prompt für Coding-Agenten."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
        title: "Geofencing, Details & Foto-Sparer",
        desc: "Ankunft-/Verlassen-Trigger für gespeicherte Orte (inkl. Cooldown & Android), Detail-Drawer mit Kommentaren, Aktivitätsprotokoll & Bildkomprimierung im privaten Cloud-Storage."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
        title: "Offline-First, Todoist-Import & Backups",
        desc: "IndexedDB + Supabase Realtime-Sync (oder rein lokal), Web/PWA & Android-App, Todoist-API-Import, Auto-Snapshots mit Geräte-Tag, .json-Restore & geschützter Reset."
      }
    ]
  },
  {
    id: "papercraft",
    category: "Büro & Automatisierung",
    platformBadge: "Windows Desktop & PWA · Lokal",
    logo: "assets/papercraft-logo.svg",
    title: "PaperCraft",
    tagline: "Schluss mit dem Sonntagabend am Scan-Stapel: Belege in Minuten sauber benannt & im richtigen Windows-Ordner.",
    subtitle: "Ordnung für jede Datei · Volle Transparenz vor jedem Klick, direkt auf deinem PC",
    shortText:
      "Spart jede Woche nervige Ablage-Arbeit: Liest ganze Scan-Stapel in Sekunden, zeigt jeden Vorschlag vorab transparent in der Vorschau und sortiert direkt in dein bestehendes Windows-Archiv.",
    cardBullets: [
      "Kein Abtippen & Durchklicken mehr: ganzer Monatsstapel in Minuten vom Tisch",
      "Volle Kontrolle statt Blackbox: erst Vorschau prüfen, dann ablegen – jederzeit rückgängig",
      "Nutzt deine bestehenden Windows-Ordner, lernt per Klick dazu & schwärzt Bankdaten lokal"
    ],
    ctaTitle: "Ähnliches Automatisierungs-Tool für dein Büro gewünscht?",
    ctaSubtitle: "Passgenau für deine Ordnerstruktur und Belege, lokal lauffähig, ohne laufende Cloud-Gebühren.",

    metrics: [
      {
        iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
        value: "Minuten",
        label: "statt Feierabend",
        desc: "ganze Scan-Stapel auf einmal erledigt"
      },
      {
        iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
        value: "6.200+",
        label: "eigene Ordner",
        desc: "dein Windows-/OneDrive-Archiv"
      },
      {
        iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
        value: "Lokal",
        label: "& ohne Abo",
        desc: "kein Überschreiben, 1-Klick-Rückgängig"
      }
    ],

    beforeAfter: {
      before: {
        title: "Vorher: Der monatliche Zeitfresser",
        badge: "Ohne App",
        points: [
          "30 PDFs im Eingangsordner: jedes einzeln öffnen, lesen, abtippen und durch Unterordner klicken.",
          "Im Steuer- oder Garantiefall fehlt der Beleg, weil er damals schnell anders benannt oder verlegt wurde.",
          "Monat für Monat geht wertvolle Freizeit für stumpfe Sortierarbeit drauf."
        ]
      },
      after: {
        title: "Nachher: In Minuten erledigt",
        badge: "Mit PaperCraft",
        points: [
          "Ganzer Stapel in einem Rutsch einheitlich benannt („Datum_Absender_Betrag“) und sofort wiederfindbar.",
          "Glasklare Vorschau vor dem Verschieben: Du siehst jeden Schritt vorab und hast das letzte Wort.",
          "Funktioniert mit deinen vorhandenen Windows-Ordnern – lokal, diskret und ohne Cloud-Zwang."
        ]
      }
    },

    featureCards: [
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
        title: "Dein Monatsstapel in Minuten statt am Sonntagabend",
        desc: "Kein einzelnes Öffnen, Abtippen und Wegklicken mehr: PaperCraft liest jeden Beleg – auch reine Handy-Fotos – und macht sofort fertige Vorschläge für Dateiname und Ordner."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
        title: "Volle Kontrolle statt „KI-Blackbox“",
        desc: "Bevor eine einzige Datei bewegt wird, siehst du jeden Vorschlag mit Ampel-Sicherheit und PDF-Vorschau daneben. Ziele änderst du per Klick – und ein Klick holt den ganzen Lauf zurück."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
        title: "Passt sich deinem Archiv an – nicht umgekehrt",
        desc: "Deine gewachsene Windows-Ordnerstruktur bleibt exakt wie sie ist. Neue Belege merkst du dir mit 1 Klick für die Zukunft – und Steuer- oder Versicherungsbelege landen auf Wunsch automatisch doppelt im Archiv."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12h6"/></svg>`,
        title: "Nachvollziehbar & diskret bei deinen Daten",
        desc: "Wiederkehrende Belege erkennt PaperCraft 100 % offline über feste Regeln. Hilft bei unbekannten Schreiben die KI, werden IBAN, Kartennummern und PINs vorher automatisch lokal geschwärzt."
      }
    ]
  }
];
