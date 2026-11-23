/**
 * ==========================================================================
 * Young App Solutions (YAS) - Referenzprojekte-Konfiguration (js/projects.js)
 * ==========================================================================
 *
 * Strukturierte Konfiguration aller Referenzprojekte.
 * Die Startseiten-Karten sowie das interaktive Detail-Modal mit Live-Mockups,
 * Vorher/Nachher-Vergleich, Kennzahlen und interaktiven Schritten
 * rendern sich aus diesen Daten.
 */

window.YAS_PROJECTS = [
  {
    id: "doormeasure-pro",
    category: "Handwerk und Montage",
    platformBadge: "Android und Web-App (Offline-Betrieb)",
    icon: "",
    title: "DoorMeasure Pro: Türaufmaß- und Norm-App",
    subtitle: "Mobile Vor-Ort-Erfassung, automatische Norm-Berechnung und PDF-Angebotsabgleich",
    shortText:
      "Erfassung von Türmaßen, Wandstärken und Anschlagrichtungen direkt vor Ort auf Smartphone oder Tablet statt auf Notizzetteln. Fertige Datengrundlage für Angebot und Bestellung.",
    image: "assets/design-detail.webp",
    imageAlt: "DoorMeasure Pro: Digitale Türaufmaß-App für Handwerk und Montage",

    metrics: [
      {
        icon: "",
        value: "-85 %",
        label: "Büroaufwand",
        desc: "Kein Abtippen handschriftlicher Zettel nach Feierabend"
      },
      {
        icon: "",
        value: "0 %",
        label: "Bestellfehler",
        desc: "Automatische Toleranzprüfung nach DIN 18101 und DIN 4172"
      },
      {
        icon: "",
        value: "100 %",
        label: "Offline nutzbar",
        desc: "Funktioniert auf der Baustelle auch ohne Mobilfunknetz"
      }
    ],

    beforeAfter: {
      before: {
        title: "Bisheriger Baustellen-Alltag",
        badge: "Ohne App",
        points: [
          "Unleserliche Handnotizen, fehlende Wandstärken oder vergessene Anschlagrichtungen auf Baustellenblättern.",
          "Mühsames Abtippen und manuelles Nachrechnen von Normmaßen und Fußbodenaufbau im Büro.",
          "Falsch abgeleitete Zargenmaße führen zu Bauverzögerungen und Reklamationskosten."
        ]
      },
      after: {
        title: "Mit der App",
        badge: "Direkt erfasst",
        points: [
          "Die App leitet Schritt für Schritt durch jedes Maß, damit kein Pflichtwert vergessen wird.",
          "Sofortige Ampelprüfung nach DIN 18101, ÖNORM B 5330 und SIA 343.",
          "Fertiges Aufmaßblatt als PDF und automatischer Abgleich eingehender Lieferantenangebote."
        ]
      }
    },

    featureCards: [
      {
        icon: "",
        title: "Norm-Berechnung",
        desc: "Berechnet alle 7 Maßarten nach DIN 18101, DIN 4172, ÖNORM B 5330 und SIA 343 samt Baurichtmaß und Zargenfalz direkt vor Ort."
      },
      {
        icon: "",
        title: "Toleranz-Ampel",
        desc: "Bewertung von Maueröffnungen, Zargentiefen und Schieflagen. Meldet unzulässige Abweichungen sofort."
      },
      {
        icon: "",
        title: "PDF-Aufmaßprotokoll",
        desc: "Erstellt saubere DIN-A4-Aufmaßblätter mit Grundriss-Skizze, Raumzuordnung und digitaler Unterschrift vor Ort."
      },
      {
        icon: "",
        title: "Lieferanten-Abgleich",
        desc: "Liest Angebote von Holz- und Zargenlieferanten per PDF aus und gleicht Maße sowie Positionen mit dem Aufmaß ab."
      }
    ],

    previewSpecs: [
      { label: "Offline-Nutzung", value: "100 % lokal (PWA und APK)" },
      { label: "Normprofile", value: "DIN 18101, ÖNORM, SIA" },
      { label: "Zeitersparnis", value: "Kein Abtippen im Büro" }
    ],

    problem:
      "Auf der Baustelle wurden Türmaße, Wandstärken und Sonderwünsche bisher auf losen Zetteln notiert. Im Büro kostete das Abtippen, Nachrechnen von Normmaßen und Prüfen von Lieferantenangeboten Zeit und barg Risiken für Bestellfehler.",
    solution:
      "Eine offline nutzbare Mobile- und Web-App führt Schritt für Schritt durch das Aufmaß vor Ort. Sie berechnet live alle 7 Maßarten samt Toleranz-Ampel, berücksichtigt den Fußbodenaufbau und erstellt per Klick fertige Anfrage-PDFs.",
    highlights: [
      "Offline auf der Baustelle nutzbar mit lokaler Gerätedatenbank",
      "Automatische Norm-Logik für DIN 18101, DIN 4172, ÖNORM B 5330 und SIA 343",
      "Toleranz-Ampel in Grün, Gelb und Rot für Maueröffnungen und Zargentiefen",
      "Export fertiger DIN-A4-Aufmaßprotokolle mit Kundenunterschrift",
      "PDF-Angebotsabgleich gegen Rechen- und Maßfehler"
    ]
  },
  {
    id: "taskpulse-ai",
    category: "Produktivität und Aufgaben",
    platformBadge: "Web und Smartphone-App",
    icon: "",
    title: "TaskPulse AI: Aufgaben- und Workflow-App",
    subtitle: "Plattformübergreifendes Aufgaben-, Sprach- und Vorlagensystem mit GPS-Erinnerung",
    shortText:
      "Aufgaben- und Projekt-App für Web und Smartphone mit Team- und Privatbereichen, Aufgabenübersicht, automatischer Sprachtranskription und standortbezogenen Notizen.",
    image: "assets/ai-development.webp",
    imageAlt: "TaskPulse AI: Aufgaben- und Workflow-App für Smartphone und Desktop",

    metrics: [
      {
        icon: "",
        value: "1 Klick",
        label: "Sprachnotiz",
        desc: "Sprachaufnahme wird per KI in strukturierte Aufgaben zerlegt"
      },
      {
        icon: "",
        value: "100 %",
        label: "Standortbezogen",
        desc: "Aufgaben erscheinen automatisch bei Ankunft am Einsatzort"
      },
      {
        icon: "",
        value: "Schnell",
        label: "Vorlagen",
        desc: "Wiederkehrende Texte und Berichte direkt ausführen"
      }
    ],

    beforeAfter: {
      before: {
        title: "Bisheriger Projekt-Alltag",
        badge: "Ohne App",
        points: [
          "Programme mit etlichen Optionen, die unterwegs niemand versteht oder braucht und die sich nicht ausblenden lassen.",
          "Wichtige Kundenabsprachen von unterwegs versickern ungehört in Chat-Verläufen.",
          "Gleiche Notizen müssen jedes Mal neu formuliert und zusammengestellt werden."
        ]
      },
      after: {
        title: "Mit der App",
        badge: "Strukturiert",
        points: [
          "Team-Bereiche und persönliche Aufgaben in einer übersichtlichen Oberfläche.",
          "Gesprochene Notizen werden in Aufgaben mit Fälligkeit und Priorität verwandelt.",
          "Vordefinierte Vorlagen für Kundenberichte oder Materialanfragen mit einem Klick ausführen."
        ]
      }
    },

    featureCards: [
      {
        icon: "",
        title: "Aufgabenübersichten",
        desc: "Klare Übersicht über alle Projektphasen ohne verschachtelte Menüs oder lange Ladezeiten."
      },
      {
        icon: "",
        title: "Sprache zu Text",
        desc: "Unterwegs Notizen einsprechen und strukturierte Checklisten mit Prioritäten erhalten."
      },
      {
        icon: "",
        title: "Standorterkennung",
        desc: "Erinnert an kundenspezifische Aufgaben, sobald das Smartphone den Einsatzort erreicht."
      },
      {
        icon: "",
        title: "Vorlagen-Zentrale",
        desc: "Eigene Vorlagen für Kundenberichte, Materialanfragen und Protokolle direkt per Klick ausführen."
      }
    ],

    previewSpecs: [
      { label: "Plattformen", value: "Web-App und Smartphone" },
      { label: "Funktionen", value: "Sprachtranskription und Standort" },
      { label: "Vorlagen", value: "Feste Textbausteine" }
    ],

    problem:
      "Standard-Aufgaben-Apps sind oft überfrachtet oder verlangen teure Abonnements. Gleichzeitig landen Sprachnotizen von unterwegs unstrukturiert im Chat und wiederkehrende Texte müssen mühsam zusammenkopiert werden.",
    solution:
      "Eine funktionale Anwendung für Web und Smartphone: Geteilte Team-Bereiche treffen auf Aufgabenübersichten, automatische Sprachtranskription und standortbezogene Notizen.",
    highlights: [
      "Geteilte Team-Bereiche und private Listen mit kompakter Aufgabenansicht",
      "Direkte Sprachaufnahme mit automatischer Umwandlung in strukturierte Aufgaben",
      "Standortbezogene Erinnerungen bei Ankunft am Einsatzort",
      "Integrierte Vorlagen per Knopfdruck ausführen",
      "Nutzbar im Desktop-Browser und als Smartphone-App"
    ]
  },
  {
    id: "regiolead-radar",
    category: "Vertrieb und Recherche",
    platformBadge: "Desktop, Web und Mobile-Sync",
    icon: "",
    title: "RegioLead Radar: Regionales Akquise- und Recherche-Tool",
    subtitle: "Automatisierte B2B-Unternehmensrecherche, technische Auswertung und Adress-Sync",
    shortText:
      "Recherche- und Analyse-Programm, das regionale Firmendaten strukturiert erfasst, filtert und auswertet, um passende Geschäftskunden ohne stundenlange Handarbeit zu finden.",
    image: "assets/laptop-dashboard.webp",
    imageAlt: "RegioLead Radar: Regionales Recherche- und Analyse-Tool",

    metrics: [
      {
        icon: "",
        value: "4x",
        label: "Recherche-Geschwindigkeit",
        desc: "Relevante Firmen im Zielumkreis in Minuten statt Tagen finden"
      },
      {
        icon: "",
        value: "12 Punkte",
        label: "Vorab-Prüfung",
        desc: "Prüft Mobiloptimierung, Ladezeit, Impressum und SSL vorab"
      },
      {
        icon: "",
        value: "Lokal",
        label: "Datenschutz",
        desc: "Lokaler QR-Sync auf das Smartphone ohne Bindung an Cloud-Anbieter"
      }
    ],

    beforeAfter: {
      before: {
        title: "Bisheriger Akquise-Alltag",
        badge: "Manuell",
        points: [
          "Manuelles Durchforsten von Branchenverzeichnissen und Karten nach Neukunden.",
          "Manuelle Prüfung einzelner Webseiten auf Alter, Technik und Ansprechpartner.",
          "Mehrfache Ansprachen und veraltete Kontaktlisten belasten den Vertrieb."
        ]
      },
      after: {
        title: "Mit der Software",
        badge: "Automatisiert",
        points: [
          "Findet strukturierte Unternehmensdaten passgenau nach Branche und Radius.",
          "Zeigt, wo technischer Nachholbedarf besteht, zum Beispiel bei fehlender Mobiloptimierung.",
          "Gefilterte Adressen per QR-Code direkt auf das Smartphone des Außendiensts übertragen."
        ]
      }
    },

    featureCards: [
      {
        icon: "",
        title: "Umkreis-Filter",
        desc: "Sucht gezielt nach Postleitzahl, Branche und Umkreis im gewünschten Radius, zum Beispiel 25 km um Tübingen."
      },
      {
        icon: "",
        title: "Webseiten-Bewertung",
        desc: "Bewertet Websites automatisch auf Ladezeit, Responsivität und technische Basis für eine fundierte Ansprache."
      },
      {
        icon: "",
        title: "Kontaktdaten",
        desc: "Erfasst Inhaber, Geschäftsführer, Mailadressen und Telefonnummern ohne zeitraubende Klickarbeit."
      },
      {
        icon: "",
        title: "Smartphone-Sync",
        desc: "Synchronisiert Adresslisten per QR-Code direkt auf das Smartphone für den Außendienst."
      }
    ],

    previewSpecs: [
      { label: "Recherche", value: "Automatisch nach Branche und Radius" },
      { label: "Datenqualität", value: "Strukturiert und dublettenfrei" },
      { label: "Außendienst", value: "Direkter Smartphone-Sync" }
    ],

    problem:
      "Passende regionale Geschäftskunden manuell im Netz zu suchen, bestehende Webauftritte zu prüfen und Kontaktdaten in Excel-Listen zu pflegen, dauert Tage und führt schnell zu Dubletten.",
    solution:
      "Ein spezialisiertes Recherche- und Analyse-System erfasst regionale Unternehmensdaten automatisiert, prüft technische Kennzahlen im Hintergrund, filtert nach Zielkriterien und stellt alle Adressen am PC sowie per QR-Sync auf dem Smartphone bereit.",
    highlights: [
      "Automatisierte Erfassung und Strukturierung regionaler Unternehmensdaten",
      "Technische Vorab-Analyse und Bewertung nach individuellen Kriterien",
      "Übersichtliches Dashboard mit Status-Workflow und Dublettenprüfung",
      "Kurze Notizen direkt am Kundendatensatz",
      "Smartphone-Sync per QR-Code im lokalen Netzwerk"
    ]
  }
];
