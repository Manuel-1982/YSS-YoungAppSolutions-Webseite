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
    platformBadge: "PC Web-App & Native Android-App",
    isFeaturedConcept: true,
    title: "WeDoIst",
    tagline: "Bewährte Profi-Programmelemente kombiniert mit 100 % freier Konfigurierbarkeit",
    subtitle: "Das Beste aus zwei Welten: Über Jahre gereifte Bedienkonzepte bekannter Aufgaben-Klassiker, erweitert um genau deine eigenen Wunsch-Module.",
    shortText:
      "Verbindet die vertraute Schnelligkeit etablierter Aufgabenplaner (Quick-Add, Liste & Kanban, Offline-Datenbank) mit vollkommen frei anpassbaren Zusatzmodulen ohne Abo-Grenzen.",
    cardBullets: [
      "Welt 1 (Bewährt): Blitzschnelle Spracheingabe (#Projekt !p1), Liste & Kanban",
      "Welt 2 (Frei anpassbar): Eigene Module wie Privat-Tresor, KI-Board & GPS-Trigger",
      "Volle Datenhoheit: Offline-First auf PC & Smartphone ohne Lizenzkosten pro Kopf"
    ],
    image: "assets/project-overview.webp",
    imageAlt: "WeDoIst: Bewährte Programmelemente frei konfigurierbar kombiniert",

    metrics: [
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
        value: "2 Welten",
        label: "Kern + Wunschmodule",
        desc: "Erprobte Standard-Bedienung trifft auf freien Modul-Baukasten"
      },
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
        value: "100 %",
        label: "Frei konfigurierbar",
        desc: "Jeder Schalter, Filter und Workflow exakt nach deinem Bedarf"
      },
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
        value: "0 ms",
        label: "Offline-First & Privat",
        desc: "Lokale Highspeed-Datenbank mit Echtzeit-Sync & Privat-Ordnern"
      }
    ],

    beforeAfter: {
      before: {
        title: "Das Dilemma bei Standard-Apps",
        badge: "Starr & Teuer",
        points: [
          "Bekannte To-Do-Apps bedienen sich gut, lassen sich aber nicht an eigene Abläufe anpassen.",
          "Hunderte ungenutzte Menüpunkte lassen sich nicht abschalten, während das eine wichtige Spezial-Feature fehlt.",
          "Teure Pro-Abos pro Nutzer, sobald man Team-Ordner, Filter oder eigene Ansichten braucht."
        ]
      },
      after: {
        title: "Das WeDoIst-Prinzip (2 Welten)",
        badge: "Bewährt + Frei",
        points: [
          "Sofort vertraut: Bewährte Elemente wie Quick-Add (#Projekt @Ort !p1) und Liste/Kanban sitzen vom ersten Klick an.",
          "Beliebig erweiterbar: Eigene Module wie strikt private Tresor-Ordner, KI-Prompt-Übergabe oder GPS-Erinnerung frei zuschaltbar.",
          "Kein Ballast: Nur die Schalter und Funktionen sind sichtbar, die du im Alltag wirklich nutzt."
        ]
      }
    },

    featureCards: [
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
        title: "Bewährter Quick-Add-Sprachparser",
        desc: "Tippe 'Morgen 14 Uhr Angebot prüfen #Montage @VorOrt !p1 +Team': Datum, Ordner, Priorität und Person werden sofort erkannt."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
        title: "Geteilte & strikt private Bereiche",
        desc: "Gemeinsame Team- oder Familienprojekte und komplett abgeschirmte Privat-Ordner sauber getrennt in einer einzigen Anwendung."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/></svg>`,
        title: "Frei zuschaltbare Spezial-Module",
        desc: "Ob KI-Command-Center für Sprach-Prompts, GPS-Orts-Benachrichtigung oder wählbare Foto-Komprimierung (200 KB vs. Original)."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
        title: "Liste, Kanban & Offline-Sync",
        desc: "Jedes Projekt frei zwischen Liste und Drag-and-Drop-Board umschaltbar. Offline-First-Speicher synchronisiert live im Hintergrund."
      }
    ]
  },
  {
    id: "wedoist-popup",
    category: "V2 · 2 Welten",
    platformBadge: "Web & Android",
    isMinimalOriginalCard: true,
    title: "WeDoIst",
    tagline: "Bewährter Kern + frei zuschaltbare Module.",
    subtitle: "Bewährter Kern + frei zuschaltbare Wunsch-Module",
    originalGraphic: "assets/wedoist-icon.png",
    originalGraphicAlt: "WeDoIst Original-App-Icon",
    demoUrl: "demos/wedoist-popup/dist/index.html",

    beforeAfter: {
      before: {
        title: "Starrheit bei Standard-Apps",
        badge: "Entweder / Oder",
        points: [
          "Etablierte Tools bedienen sich gut, lassen aber keine eigenen Spezial-Module zu.",
          "Ungenutzte Menüs bleiben dauerhaft im Weg oder kosten teure Team-Abos."
        ]
      },
      after: {
        title: "WeDoIst (Das Beste aus 2 Welten)",
        badge: "Bewährt + Frei",
        points: [
          "Vertrauter Kern (Quick-Add, Liste, Offline-Tempo) ohne Einarbeitungszeit.",
          "Wunsch-Module wie Privat-Tresor, KI-Center, GPS-Trigger und Foto-Sparer frei kombinierbar."
        ]
      }
    }
  },
  {
    id: "papercraft",
    category: "Büro & Automatisierung",
    platformBadge: "Windows Desktop & Web-UI · Lokal",
    title: "PaperCraft",
    tagline: "Ordnung für jede Datei: Vom Scan-Chaos über lokale Regeln & KI-Datenschutz-Maske sicher ins richtige Archiv.",
    subtitle: "Ordnung für jede Datei: Vom Scan-Chaos über lokale Regeln & KI-Datenschutz-Maske sicher ins richtige Archiv.",
    shortText:
      "Sortiert unsortierte Scanner-Stapel zuerst blitzschnell über lokale Regeln, schützt sensible Daten per IBAN-/PIN-Maskierung vor jedem KI-Aufruf und garantiert volle Sicherheit durch Dry-Run und 1-Klick-Undo.",
    cardBullets: [
      "Erst blitzschnelle lokale Regeln, KI nur als Fallback – inkl. automatischer IBAN-/PIN-Maskierung",
      "Garantiert sicher durch Dry-Run-Vorschau, Windows-/OneDrive-Prüfung und 1-Klick-Undo",
      "Mehrfach-Ablage in mehrere Ordner, Dual-Monitor PDF-Vorschau & kontrollierte Ordner-Neuanlage"
    ],
    ctaTitle: "Ähnliches Automatisierungs-Tool für dein Büro gewünscht?",
    ctaSubtitle: "Passgenau für deine Ordnerstruktur und Belege, lokal lauffähig, ohne laufende Cloud-Gebühren.",

    metrics: [
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
        value: "< 1 Sek.",
        label: "Regel-Sortierung",
        desc: "Wiederkehrende Belege sofort lokal ohne KI-Wartezeit abgelegt"
      },
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
        value: "6.200+",
        label: "Ordner im Index",
        desc: "Komplettes Windows- & OneDrive-Archiv in 0,4 Sek. adressierbar"
      },
      {
        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>`,
        value: "100 %",
        label: "Dry-Run & Undo",
        desc: "Jeder Lauf vorab prüfbar & per 1-Klick komplett rückgängig"
      }
    ],

    beforeAfter: {
      before: {
        title: "Vorher: Scanner-Chaos (img20261015_0001.pdf)",
        badge: "Ohne App",
        points: [
          "Jedes PDF einzeln öffnen, Datum, Absender und Betrag manuell abtippen.",
          "Mühsames Suchen im tiefen Ordnerbaum mit tausenden Unterverzeichnissen.",
          "Hohes Risiko für Tippfehler, vergessene Doppel-Ablagen oder versehentliches Überschreiben."
        ]
      },
      after: {
        title: "Nachher: Mit PaperCraft",
        badge: "Mit PaperCraft",
        points: [
          "Ganzer Stapel in Sekunden lokal über Regeln vorsortiert – KI nur als Fallback.",
          "Sensible Daten (IBAN, Karte, CVV, PIN) werden vor der KI lokal geschwärzt.",
          "Doppel-Ablage in mehrere Ordner & vollständiges 1-Klick-Undo mit Protokoll-Manifest."
        ]
      }
    },

    featureCards: [
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
        title: "Lokale Regel-Engine & Lernfunktion",
        desc: "Wiederkehrende Belege in Millisekunden kostenlos offline sortieren; jeder KI-Treffer per 1 Klick als neue Regel in rules.yaml speicherbar."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12h6"/></svg>`,
        title: "Datenschutz-Maske & Vision-KI",
        desc: "Schwärzt IBAN, Kartennummern, CVV & PIN lokal vor jedem KI-Aufruf; erkennt selbst reine Bild-Scans automatisch per Seiten-Vorschau."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>`,
        title: "Dry-Run, Validierung & 1-Klick-Undo",
        desc: "Prüft Windows-/OneDrive-Pfadlängen (< 255 Zeichen), Sonderzeichen und Kollisionen vorab; jede Ausführung wird protokolliert und ist vollständig rückgängig machbar."
      },
      {
        iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
        title: "Doppel-Ablage & Dual-Monitor-Vorschau",
        desc: "Legt Dokumente auf Wunsch gleichzeitig in mehrere Ordner ab (z. B. Steuer + Versicherung) und steuert die PDF-Vollansicht live auf einem zweiten Bildschirm."
      }
    ]
  }
];
