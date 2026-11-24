/**
 * ==========================================================================
 * Young App Solutions (YAS) — Hauptskript (Vanilla JS, 100 % DSGVO-konform)
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. Dynamisches Jahr & Sticky Header
     ------------------------------------------------------------------------ */
  const currentYear = new Date().getFullYear();
  document.querySelectorAll(".dynamic-year").forEach((el) => {
    el.textContent = currentYear;
  });

  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Mobiles Menü (1:1 analog zu Young Net Solutions)
     ------------------------------------------------------------------------ */
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");

  if (menuBtn && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    };

    menuBtn.addEventListener("click", () => {
      const expanded = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navLinks.classList.contains("is-open")) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Sektion 2: Interaktive Live-Demo (Sprach- & Notiz-Strukturierung)
     ------------------------------------------------------------------------ */
  const EXAMPLES = {
    schreiner: {
      note:
        "War grad bei Familie Weber, zwei Innentüren klemmen, Bänder nachgestellt und ein Einsteckschloss getauscht für 45 Euro Material, war anderthalb Stunden da, bitte Rechnung raus und Angebot für neue Haustür vorbereiten.",
      mockResult: {
        titel: "Instandsetzung Innentüren & Angebot Haustür",
        kunde_oder_ort: "Familie Weber",
        arbeiten: [
          "Zwei klemmende Innentüren geprüft und Bänder fachgerecht nachgestellt",
          "Defektes Einsteckschloss ausgebaut und durch Neuteil ersetzt",
          "Schließfunktion beider Türen erfolgreich geprüft"
        ],
        arbeitszeit: "1,5 Stunden (90 Min.)",
        material_und_kosten: ["1× Einsteckschloss inkl. Montage-Kleinteile – 45,00 €"],
        offene_todos: [
          "Rechnung über 1,5 Std. Arbeitszeit und 45,00 € Material erstellen",
          "Unverbindliches Angebot für eine neue Haustür vorbereiten und zusenden"
        ],
        email_betreff: "Durchgeführte Tür-Instandsetzung & Ihr gewünschtes Haustür-Angebot",
        email_text:
          "Guten Tag Familie Weber,\n\nvielen Dank für den freundlichen Termin vor Ort. Wie besprochen habe ich heute die Bänder Ihrer beiden Innentüren neu eingestellt sowie das Einsteckschloss ausgetauscht (Arbeitszeit: 1,5 Stunden, Materialeinsatz: 45,00 €).\n\nDie Abrechnung für den heutigen Serviceeinsatz lasse ich Ihnen separat zukommen. Parallel arbeite ich bereits Ihr gewünschtes Angebot für die neue Haustür aus und melde mich in Kürze bei Ihnen.\n\nFreundliche Grüße"
      }
    },
    heizung: {
      note:
        "Wartung bei Firma Klein erledigt, Brenner gereinigt, Zündelektrode getauscht ca 65 Euro, 2 Stunden Arbeit. Ausdehnungsgefäß verliert leicht Druck, muss im Herbst neu. Kunde will Terminvorschlag per Mail.",
      mockResult: {
        titel: "Heizungswartung & Befund Ausdehnungsgefäß",
        kunde_oder_ort: "Firma Klein",
        arbeiten: [
          "Turnusmäßige Heizungswartung durchgeführt und Brenner gereinigt",
          "Verschlissene Zündelektrode ausgetauscht und Funktionslauf geprüft",
          "Druckverlust am Ausdehnungsgefäß festgestellt (Austausch für Herbst vorgemerkt)"
        ],
        arbeitszeit: "2,0 Stunden (120 Min.)",
        material_und_kosten: ["1× Zündelektrode inkl. Dichtungssatz – ca. 65,00 €"],
        offene_todos: [
          "Wartungsrechnung (2 Std. Arbeit + ca. 65,00 € Material) ausstellen",
          "Terminvorschlag und Kostenschätzung für Austausch des Ausdehnungsgefäßes im Herbst per E-Mail senden"
        ],
        email_betreff: "Abgeschlossene Heizungswartung & Terminvorschlag für Herbst (Ausdehnungsgefäß)",
        email_text:
          "Guten Tag liebes Team der Firma Klein,\n\ndie heutige Wartung Ihrer Heizungsanlage haben wir planmäßig abgeschlossen. Der Brenner wurde gereinigt und die Zündelektrode erneuert (Arbeitszeit: 2 Stunden, Material: ca. 65,00 €).\n\nBei der Prüfung fiel auf, dass das Ausdehnungsgefäß leicht Druck verliert und vor der kommenden Heizperiode im Herbst erneuert werden sollte. Gerne schlage ich Ihnen hierfür direkt zwei passende Wunschtermine vor.\n\nFreundliche Grüße"
      }
    },
    beratung: {
      note:
        "Erstgespräch mit Herrn Berger, braucht neue Ablage für 40 Kundenakten, aktuell alles in Excel. Aufwand geschätzt 1 Tag Einrichtung. Soll ihm bis Freitag ein Festpreis-Angebot und zwei Termine schicken.",
      mockResult: {
        titel: "Erstgespräch: Digitale Aktenablage statt Excel",
        kunde_oder_ort: "Herr Berger",
        arbeiten: [
          "Ist-Analyse durchgeführt: Aktuell Verwaltung von 40 Kundenakten in verteilten Excel-Tabellen",
          "Zielstruktur für eine zentrale, übersichtliche digitale Aktenablage abgestimmt",
          "Einrichtungs- und Migrationsaufwand auf ca. 1 Arbeitstag kalkuliert"
        ],
        arbeitszeit: "Geschätzter Projektumfang: 1 Tag Einrichtung",
        material_und_kosten: ["Festpreis-Kalkulation auf Basis von 1 Einrichtungstag (40 Kundenakten)"],
        offene_todos: [
          "Schriftliches Festpreis-Angebot für die Einrichtung bis spätestens Freitag erstellen",
          "Zwei konkrete Umsetzungstermine auswählen und per E-Mail an Herrn Berger senden"
        ],
        email_betreff: "Unser Erstgespräch: Festpreis-Angebot & Terminvorschläge für Ihre neue Kundenakten-Ablage",
        email_text:
          "Guten Tag Herr Berger,\n\nvielen Dank für das angenehme und konstruktive Erstgespräch. Gerne unterstützen wir Sie dabei, Ihre 40 Kundenakten aus den bisherigen Excel-Listen in eine strukturierte, zeitsparende Ablage zu überführen.\n\nDen Einrichtungsaufwand kalkulieren wir wie besprochen mit einem Tag zum transparenten Festpreis. Das detaillierte Angebot sowie zwei konkrete Terminvorschläge für die Umsetzung erhalten Sie wie vereinbart bis spätestens diesen Freitag.\n\nFreundliche Grüße"
      }
    }
  };

  const noteInput = document.getElementById("ai-note-input");
  const charCounter = document.getElementById("ai-char-counter");
  const convertBtn = document.getElementById("ai-convert-btn");
  const convertBtnText = document.getElementById("ai-convert-btn-text");
  const errorBox = document.getElementById("ai-error-msg");
  const outputCard = document.getElementById("ai-output-card");
  const modeBadge = document.getElementById("ai-mode-badge");
  const exampleChips = document.querySelectorAll(".example-chip");
  const micBtn = document.getElementById("ai-mic-btn");
  const micLabel = document.getElementById("ai-mic-label");

  // Aktuell angezeigtes strukturiertes Ergebnis (für PDF-Export & Copy)
  let currentResultData = { ...EXAMPLES.schreiner.mockResult };

  // Live-Zeichenzähler aktualisieren (hartes Limit: 500 Zeichen)
  function updateCharCount() {
    if (!noteInput || !charCounter) return;
    if (noteInput.value.length > 500) {
      noteInput.value = noteInput.value.slice(0, 500);
    }
    const len = noteInput.value.length;
    charCounter.textContent = `${len} / 500 Zeichen`;
    charCounter.classList.toggle("is-near-limit", len >= 420 && len < 500);
    charCounter.classList.toggle("is-at-limit", len >= 500);
  }

  if (noteInput) {
    updateCharCount();
    noteInput.addEventListener("input", () => {
      updateCharCount();
      if (errorBox) errorBox.classList.add("is-hidden");
    });
  }

  // Beispiel-Chips Klick-Handler
  exampleChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.getAttribute("data-example");
      if (!EXAMPLES[key] || !noteInput) return;

      exampleChips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");

      noteInput.value = EXAMPLES[key].note;
      updateCharCount();
      if (errorBox) errorBox.classList.add("is-hidden");
    });
  });

  // Native Browser Web Speech API (de-DE) — automatisch ausgeblendet, falls nicht unterstützt
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition && micBtn && noteInput) {
    micBtn.classList.remove("is-hidden");
    const recognition = new SpeechRecognition();
    recognition.lang = "de-DE";
    recognition.continuous = false;
    recognition.interimResults = false;

    let isRecording = false;

    const stopRecordingState = () => {
      isRecording = false;
      micBtn.classList.remove("is-recording");
      if (micLabel) micLabel.textContent = "Einsprechen (de-DE)";
    };

    micBtn.addEventListener("click", () => {
      if (isRecording) {
        recognition.stop();
        stopRecordingState();
        return;
      }

      try {
        recognition.start();
        isRecording = true;
        micBtn.classList.add("is-recording");
        if (micLabel) micLabel.textContent = "Hört zu … (Stopp)";
      } catch (err) {
        console.warn("Spracherkennung konnte nicht gestartet werden:", err);
        stopRecordingState();
      }
    });

    recognition.addEventListener("result", (event) => {
      const transcript = Array.from(event.results)
        .map((r) => r[0].transcript)
        .join(" ")
        .trim();

      if (transcript) {
        const current = noteInput.value.trim();
        const combined = current ? `${current} ${transcript}` : transcript;
        noteInput.value = combined.slice(0, 500);
        updateCharCount();
        exampleChips.forEach((c) => c.classList.remove("is-active"));
      }
    });

    recognition.addEventListener("end", stopRecordingState);
    recognition.addEventListener("error", stopRecordingState);
  }

  // Dynamischer lokaler Fallback-Parser für beliebige eigene Eingaben im Vorschau-Modus
  function buildLocalSimulatedResponse(rawText) {
    const clean = rawText.trim();
    const lower = clean.toLowerCase();

    // Prüfen, ob eines der 3 Standard-Beispiele vorliegt
    if (lower.includes("familie weber") || lower.includes("einsteckschloss")) {
      return EXAMPLES.schreiner.mockResult;
    }
    if (lower.includes("firma klein") || lower.includes("zündelektrode")) {
      return EXAMPLES.heizung.mockResult;
    }
    if (lower.includes("berger") || lower.includes("40 kundenakten")) {
      return EXAMPLES.beratung.mockResult;
    }

    // Intelligente Extraktion aus freiem Nutzertext für den lokalen Vorschau-Modus
    const customerMatch = clean.match(/(?:bei|mit)\s+([A-ZÄÖÜ][a-zäöüß]+(?:\s+[A-ZÄÖÜ][a-zäöüß]+)?)/);
    const kunde = customerMatch ? customerMatch[1] : "Kundentermin vor Ort";

    const timeMatch = clean.match(/(\d+(?:[.,]\d+)?\s*(?:Stunden?|Std\.?|Minuten?|Min\.?|Tage?|Tag)|anderthalb\s+Stunden)/i);
    const arbeitszeit = timeMatch ? timeMatch[1] : "Laut Einsatzprotokoll erfasst";

    const euroMatches = clean.match(/\d+(?:[.,]\d{1,2})?\s*(?:Euro|€)/gi);
    const materialList = euroMatches
      ? [`Erfasste Material-/Kostenposition laut Notiz: ${euroMatches.join(", ")}`]
      : ["Keine separaten Materialkosten in der Kurznotiz genannt"];

    const sentences = clean
      .split(/[.!;]+|\s*,\s*(?=[a-zA-ZäöüÄÖÜ]{4,})/)
      .map((s) => s.trim())
      .filter((s) => s.length > 4);

    const arbeiten = sentences.slice(0, 3).map((s) => s.charAt(0).toUpperCase() + s.slice(1));
    if (arbeiten.length === 0) {
      arbeiten.push(clean);
    }

    return {
      titel: `Einsatz- & Terminbericht (${kunde})`,
      kunde_oder_ort: kunde,
      arbeiten,
      arbeitszeit,
      material_und_kosten: materialList,
      offene_todos: [
        "Erfasste Leistungsdaten prüfen und in der Kundenakte ablegen",
        "Zusammenfassung bzw. Angebot/Rechnung an den Kunden versenden"
      ],
      email_betreff: `Zusammenfassung unseres heutigen Termins (${kunde})`,
      email_text: `Guten Tag ${kunde},\n\nvielen Dank für den heutigen Termin. Hiermit erhalten Sie eine kurze Zusammenfassung der erfassten Punkte:\n\n• ${arbeiten.join("\n• ")}\n• Erfasster Zeitumfang: ${arbeitszeit}\n\nAlle weiteren Unterlagen bereite ich wie besprochen für Sie vor und melde mich zeitnah.\n\nFreundliche Grüße`
    };
  }

  // Ergebnis im rechten Bereich rendern
  function renderAiResult(data, isPreviewMode = false) {
    currentResultData = data;

    const setElText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val || "—";
    };

    const renderList = (id, items, bulletChar) => {
      const ul = document.getElementById(id);
      if (!ul) return;
      ul.innerHTML = "";
      const safeItems = Array.isArray(items) && items.length ? items : ["Keine Angaben"];
      safeItems.forEach((item) => {
        const li = document.createElement("li");
        const bullet = document.createElement("span");
        bullet.className = "report-list__bullet";
        bullet.textContent = bulletChar;
        const text = document.createElement("span");
        text.textContent = item;
        li.appendChild(bullet);
        li.appendChild(text);
        ul.appendChild(li);
      });
    };

    setElText("res-titel", data.titel);
    setElText("res-kunde", data.kunde_oder_ort);
    setElText("res-zeit", data.arbeitszeit);
    renderList("res-arbeiten", data.arbeiten, "✓");
    renderList("res-material", data.material_und_kosten, "•");
    renderList("res-todos", data.offene_todos, "→");
    setElText("res-email-subject", data.email_betreff);
    setElText("res-email-body", data.email_text);

    if (modeBadge) {
      if (isPreviewMode) {
        modeBadge.className = "status-badge status-badge--preview";
        modeBadge.innerHTML = "⚡ Vorschau-Modus";
        modeBadge.title = "Lokale Vorschau-Simulation aktiv (Serverless-Endpoint lokal nicht verbunden)";
      } else {
        modeBadge.className = "status-badge status-badge--live";
        modeBadge.innerHTML = '<span class="status-dot status-dot--live" aria-hidden="true"></span> Live-KI (Gemini)';
        modeBadge.title = "Live generiert über Google Gemini 2.5 Flash";
      }
    }

    if (outputCard) {
      outputCard.classList.remove("is-animating");
      void outputCard.offsetWidth; // Reflow für saubere CSS-Animation
      outputCard.classList.add("is-animating");
    }
  }

  // Klick auf „Mit KI in 3 Sekunden strukturieren“
  if (convertBtn && noteInput) {
    convertBtn.addEventListener("click", async () => {
      const rawNote = noteInput.value.trim();
      if (errorBox) errorBox.classList.add("is-hidden");

      if (!rawNote) {
        if (errorBox) {
          errorBox.textContent = "Bitte gib zuerst eine kurze Notiz ein oder klicke auf eines der 3 Beispiele.";
          errorBox.classList.remove("is-hidden");
        }
        noteInput.focus();
        return;
      }

      // Ladezustand aktivieren
      convertBtn.disabled = true;
      convertBtn.classList.add("is-loading");
      if (convertBtnText) convertBtnText.textContent = "KI strukturiert deine Notiz …";

      const isLocalFile = window.location.protocol === "file:";

      try {
        if (isLocalFile) {
          // Lokaler Datei-Aufruf ohne Server -> realistische Simulation nach kurzer Pause
          await new Promise((r) => setTimeout(r, 650));
          const simulated = buildLocalSimulatedResponse(rawNote);
          renderAiResult(simulated, true);
        } else {
          const response = await fetch("/api/ai-demo", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ note: rawNote })
          });

          const contentType = response.headers.get("content-type") || "";
          if (!contentType.includes("application/json")) {
            throw new Error("LocalServerWithoutNetlifyFunctions");
          }

          const result = await response.json();

          if (response.status === 429) {
            if (errorBox) {
              errorBox.textContent = result.error || "Rate-Limit erreicht. Bitte kurz warten.";
              errorBox.classList.remove("is-hidden");
            }
            return;
          }

          if (!response.ok || !result.data) {
            if (result.fallback) {
              const simulated = buildLocalSimulatedResponse(rawNote);
              renderAiResult(simulated, true);
              return;
            }
            throw new Error(result.error || "API-Fehler");
          }

          renderAiResult(result.data, false);
        }
      } catch (err) {
        console.info("Nutze lokalen Vorschau-Modus für KI-Demo:", err.message || err);
        await new Promise((r) => setTimeout(r, 450));
        const simulated = buildLocalSimulatedResponse(rawNote);
        renderAiResult(simulated, true);
      } finally {
        convertBtn.disabled = false;
        convertBtn.classList.remove("is-loading");
        if (convertBtnText) convertBtnText.textContent = "Mit KI in 3 Sekunden strukturieren";
      }
    });
  }

  // Tabs im Ergebnisbereich (Tab 1: Einsatzbericht, Tab 2: Kunden-E-Mail)
  const aiTabBtns = document.querySelectorAll("[data-ai-tab]");
  const panelReport = document.getElementById("tab-panel-report");
  const panelEmail = document.getElementById("tab-panel-email");

  aiTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-ai-tab");
      aiTabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (panelReport && panelEmail) {
        panelReport.classList.toggle("is-active", target === "report");
        panelEmail.classList.toggle("is-active", target === "email");
      }
    });
  });

  // 1-Klick „Kopieren“-Button für Kunden-E-Mail
  const copyEmailBtn = document.getElementById("ai-copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const textToCopy = `Betreff: ${currentResultData.email_betreff}\n\n${currentResultData.email_text}`;
      try {
        await navigator.clipboard.writeText(textToCopy);
        const orig = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "In Zwischenablage kopiert.";
        setTimeout(() => {
          copyEmailBtn.textContent = orig;
        }, 2200);
      } catch {
        // Fallback für ältere Browser
        const ta = document.createElement("textarea");
        ta.value = textToCopy;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        copyEmailBtn.textContent = "Kopiert.";
      }
    });
  }

  // DIN-A4 PDF-Download mit lokal eingebundener jsPDF
  const pdfBtn = document.getElementById("ai-pdf-btn");
  if (pdfBtn) {
    pdfBtn.addEventListener("click", () => {
      const jspdfNs = window.jspdf;
      if (!jspdfNs || !jspdfNs.jsPDF) {
        alert("Die lokale PDF-Bibliothek konnte nicht initialisiert werden.");
        return;
      }

      const doc = new jspdfNs.jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      const pageW = 210;
      const marginX = 20;
      const contentW = pageW - marginX * 2;
      let y = 22;

      // Kopfbalken (Navy & Electric Indigo Akzent)
      doc.setFillColor(19, 58, 86); // #133A56
      doc.rect(0, 0, pageW, 12, "F");
      doc.setFillColor(79, 70, 229); // #4F46E5
      doc.rect(0, 12, pageW, 2, "F");

      // Header-Zeile
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(79, 70, 229);
      doc.text("STRUKTURIERTER EINSATZ- & TERMINBERICHT", marginX, y);

      const dateStr = new Date().toLocaleDateString("de-DE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
      });
      doc.setFont("helvetica", "normal");
      doc.setTextColor(120, 135, 148);
      doc.text(`Datum: ${dateStr}`, pageW - marginX, y, { align: "right" });

      y += 8;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.setTextColor(19, 58, 86);
      const titleLines = doc.splitTextToSize(currentResultData.titel || "Einsatzbericht", contentW);
      doc.text(titleLines, marginX, y);
      y += titleLines.length * 7 + 4;

      // Meta-Box (Kunde & Arbeitszeit)
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(228, 236, 242);
      doc.roundedRect(marginX, y, contentW, 20, 2, 2, "FD");

      doc.setFontSize(8.5);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(120, 135, 148);
      doc.text("KUNDE / PROJEKT", marginX + 5, y + 6.5);
      doc.text("ERFASSTE ARBEITSZEIT", marginX + contentW / 2 + 5, y + 6.5);

      doc.setFontSize(10.5);
      doc.setTextColor(19, 41, 57);
      doc.text(String(currentResultData.kunde_oder_ort || "—"), marginX + 5, y + 14);
      doc.text(String(currentResultData.arbeitszeit || "—"), marginX + contentW / 2 + 5, y + 14);

      y += 28;

      // Hilfsfunktion für Listen-Blöcke
      const addSectionList = (heading, items, bullet) => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10.5);
        doc.setTextColor(19, 58, 86);
        doc.text(heading, marginX, y);
        y += 2.5;
        doc.setDrawColor(228, 236, 242);
        doc.line(marginX, y, pageW - marginX, y);
        y += 6;

        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.setTextColor(30, 41, 59);

        const list = Array.isArray(items) && items.length ? items : ["—"];
        list.forEach((item) => {
          const lines = doc.splitTextToSize(`${bullet}  ${item}`, contentW - 4);
          doc.text(lines, marginX + 2, y);
          y += lines.length * 5.2 + 2;
        });
        y += 4;
      };

      addSectionList("1. Durchgeführte Arbeiten", currentResultData.arbeiten, "•");
      addSectionList("2. Material & Kosten", currentResultData.material_und_kosten, "•");
      addSectionList("3. Offene To-dos / Nächste Schritte", currentResultData.offene_todos, "->");

      // E-Mail-Entwurf auf dem PDF ergänzen
      if (y < 225) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10.5);
        doc.setTextColor(19, 58, 86);
        doc.text("4. Vorbereiteter Kunden-E-Mail-Entwurf", marginX, y);
        y += 2.5;
        doc.line(marginX, y, pageW - marginX, y);
        y += 6;

        doc.setFont("helvetica", "bold");
        doc.setFontSize(9.5);
        doc.setTextColor(79, 70, 229);
        const subjLines = doc.splitTextToSize(`Betreff: ${currentResultData.email_betreff || ""}`, contentW);
        doc.text(subjLines, marginX, y);
        y += subjLines.length * 5 + 3;

        doc.setFont("helvetica", "normal");
        doc.setFontSize(9.5);
        doc.setTextColor(51, 65, 85);
        const bodyLines = doc.splitTextToSize(currentResultData.email_text || "", contentW);
        doc.text(bodyLines, marginX, y);
      }

      // Pflicht-Footer laut Spezifikation
      doc.setDrawColor(228, 236, 242);
      doc.line(marginX, 280, pageW - marginX, 280);
      doc.setFont("helvetica", "italic");
      doc.setFontSize(8.5);
      doc.setTextColor(120, 135, 148);
      doc.text(
        "Demo-Dokument erstellt mit Young App Solutions (www.young-app-solutions.de)",
        pageW / 2,
        286,
        { align: "center" }
      );

      doc.save("Einsatzbericht-Young-App-Solutions.pdf");
    });
  }

  /* ------------------------------------------------------------------------
     4. Sektion 3: Dynamisches Rendering der Projekte (aus js/projects.js) & Interaktives Modal
     ------------------------------------------------------------------------ */
  const projectsGrid = document.getElementById("projects-grid");
  const projectsData = Array.isArray(window.YAS_PROJECTS) ? window.YAS_PROJECTS : [];
  const modal = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalContentHost = document.getElementById("modal-content-host");

  function renderCardVisual(projId) {
    if (projId === "doormeasure-pro") {
      return `
        <div class="card-stage card-stage--door">
          <div class="card-stage__topbar">
            <div class="mockup-dots"><span class="mockup-dot mockup-dot--red"></span><span class="mockup-dot mockup-dot--yellow"></span><span class="mockup-dot mockup-dot--green"></span></div>
            <span class="card-stage__win-title">DoorMeasure Pro · DIN 18101</span>
            <span class="card-stage__pill card-stage__pill--green"><span class="mockup-live-dot"></span> Offline</span>
          </div>
          <div class="card-stage__content card-stage__content--split">
            <div class="mini-door-blueprint">
              <svg viewBox="0 0 140 105" class="mini-door-svg" aria-hidden="true">
                <rect x="18" y="14" width="104" height="84" fill="none" stroke="#334155" stroke-width="2" stroke-dasharray="3,2"/>
                <rect x="28" y="20" width="84" height="78" fill="#1E3A8A" fill-opacity="0.45" stroke="#38BDF8" stroke-width="2" rx="2"/>
                <circle cx="40" cy="58" r="2.5" fill="#F8FAFC"/>
                <line x1="28" y1="10" x2="112" y2="10" stroke="#38BDF8" stroke-width="1.5"/>
                <rect x="47" y="3" width="46" height="13" rx="3" fill="#091522" stroke="#38BDF8" stroke-width="1"/>
                <text x="70" y="12" fill="#38BDF8" font-size="7.5" font-weight="800" text-anchor="middle">885 mm</text>
              </svg>
            </div>
            <div class="mini-door-stats">
              <div class="mini-ampel-row">
                <span class="mini-ampel-dot mini-ampel-dot--red"></span>
                <span class="mini-ampel-dot mini-ampel-dot--yellow"></span>
                <span class="mini-ampel-dot mini-ampel-dot--green is-on"></span>
                <span class="mini-ampel-label">Norm-Toleranz OK</span>
              </div>
              <div class="mini-stat-line"><span>Zargenfalz:</span><strong>841 × 1983</strong></div>
              <div class="mini-stat-line"><span>Wandstärke:</span><strong>145 mm</strong></div>
              <div class="mini-pdf-badge">✓ DIN-A4 PDF &amp; Abgleich bereit</div>
            </div>
          </div>
        </div>
      `;
    }

    if (projId === "taskpulse-ai") {
      return `
        <div class="card-stage card-stage--voice">
          <div class="card-stage__topbar">
            <div class="mockup-dots"><span class="mockup-dot mockup-dot--red"></span><span class="mockup-dot mockup-dot--yellow"></span><span class="mockup-dot mockup-dot--green"></span></div>
            <span class="card-stage__win-title">TaskPulse AI · Voice &amp; GPS</span>
            <span class="card-stage__pill card-stage__pill--blue">Live-Audio</span>
          </div>
          <div class="card-stage__content card-stage__content--voice">
            <div class="mini-voice-wave">
              <div class="mini-wave-bars" aria-hidden="true">
                <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
              </div>
              <div class="mini-voice-quote">„Zarge Raum 3 auf 165 mm ändern, bis Freitag“</div>
            </div>
            <div class="mini-voice-arrow" aria-hidden="true">↓ Automatisch strukturiert</div>
            <div class="mini-task-generated">
              <div class="mini-task-check">✓</div>
              <div class="mini-task-body">
                <strong>Zargentiefe Raum 3 (165 mm)</strong>
                <span>Frist: Freitag · GPS: Baustelle Süd aktiv</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (projId === "regiolead-radar") {
      return `
        <div class="card-stage card-stage--radar">
          <div class="card-stage__topbar">
            <div class="mockup-dots"><span class="mockup-dot mockup-dot--red"></span><span class="mockup-dot mockup-dot--yellow"></span><span class="mockup-dot mockup-dot--green"></span></div>
            <span class="card-stage__win-title">RegioLead Radar · 25 km Scan</span>
            <span class="card-stage__pill card-stage__pill--green">34 Treffer</span>
          </div>
          <div class="card-stage__content card-stage__content--split">
            <div class="mini-radar-disc" aria-hidden="true">
              <div class="mini-radar-ring mini-radar-ring--1"></div>
              <div class="mini-radar-ring mini-radar-ring--2"></div>
              <div class="mini-radar-beam"></div>
              <span class="mini-radar-dot" style="top:28%;left:64%;"></span>
              <span class="mini-radar-dot" style="top:65%;left:32%;"></span>
              <span class="mini-radar-dot" style="top:72%;left:68%;"></span>
            </div>
            <div class="mini-lead-list">
              <div class="mini-lead-item">
                <div>
                  <strong>Schreinerei Weber</strong>
                  <span>4,2 km · Mobil nicht optimiert</span>
                </div>
                <span class="mini-lead-score">94 %</span>
              </div>
              <div class="mini-lead-item">
                <div>
                  <strong>Holzbau Maier</strong>
                  <span>6,8 km · Ladezeit 4,8 s</span>
                </div>
                <span class="mini-lead-score">89 %</span>
              </div>
              <div class="mini-qr-strip">QR-Sync aufs Smartphone bereit</div>
            </div>
          </div>
        </div>
      `;
    }

    // Default / 4th Tool: WeDoIst (Das Beste aus 2 Welten)
    return `
      <div class="card-stage card-stage--wedoist">
        <div class="card-stage__topbar">
          <div class="mockup-dots"><span class="mockup-dot mockup-dot--red"></span><span class="mockup-dot mockup-dot--yellow"></span><span class="mockup-dot mockup-dot--green"></span></div>
          <span class="card-stage__win-title">WeDoIst · Bewährter Kern + Wunsch-Module</span>
          <span class="card-stage__pill card-stage__pill--indigo">2 Welten</span>
        </div>
        <div class="card-stage__content card-stage__content--wedoist">
          <div class="mini-worlds-grid">
            <div class="mini-world-box mini-world-box--core">
              <span class="mini-world-tag">Welt 1: Bewährter Kern</span>
              <div class="mini-quickadd-pill">
                <code>#Montage</code> <code>@VorOrt</code> <code>!p1</code>
              </div>
              <div class="mini-core-checks">
                <span>✓ Quick-Add Parser</span>
                <span>✓ Liste &amp; Kanban</span>
                <span>✓ 0 ms Offline-DB</span>
              </div>
            </div>
            <div class="mini-world-plus" aria-hidden="true">+</div>
            <div class="mini-world-box mini-world-box--custom">
              <span class="mini-world-tag mini-world-tag--accent">Welt 2: Frei anpassbar</span>
              <div class="mini-mod-switch"><span class="mini-toggle-on"></span> Privat- &amp; Team-Tresor</div>
              <div class="mini-mod-switch"><span class="mini-toggle-on"></span> KI-Prompt-Board</div>
              <div class="mini-mod-switch"><span class="mini-toggle-on"></span> GPS-Orts-Trigger</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (projectsGrid && projectsData.length) {
    projectsGrid.innerHTML = "";

    projectsData.forEach((proj) => {
      const article = document.createElement("article");
      article.id = `projekt-${proj.id}`;

      // 5. Tool (Minimalistische Originalgrafik-Karte mit drastisch reduziertem Text)
      if (proj.isMinimalOriginalCard) {
        article.className = "project-card project-card--minimal-original";
        article.innerHTML = `
          <div class="project-card__original-stage" data-open-project="${proj.id}" role="button" tabindex="0" aria-label="${proj.title} Pop-up-Demo öffnen">
            <img src="${proj.originalGraphic}" alt="${proj.originalGraphicAlt || proj.title}" class="project-card__original-img" width="164" height="164" loading="lazy" />
            <div class="project-card__stage-hover">
              <span>Interaktives Faltblatt öffnen →</span>
            </div>
          </div>
          <div class="project-card__body project-card__body--minimal">
            <div class="project-card__badge-row">
              <span class="project-category-tag project-category-tag--coral">${proj.category}</span>
              <span class="project-platform-tag">${proj.platformBadge || ""}</span>
            </div>
            <h3 class="project-card__title">${proj.title}</h3>
            <p class="project-card__tagline project-card__tagline--minimal">${proj.tagline}</p>
            <button type="button" class="btn btn--primary btn--sm btn--full project-card__cta" data-open-project="${proj.id}">
              Interaktives Faltblatt öffnen →
            </button>
          </div>
        `;
        projectsGrid.appendChild(article);
        return;
      }

      article.className = proj.isFeaturedConcept
        ? "project-card project-card--featured"
        : "project-card";

      const kpiStripHtml = (proj.metrics || [])
        .map(
          (m) => `
          <div class="project-card__kpi">
            <strong class="project-card__kpi-val">${m.value}</strong>
            <span class="project-card__kpi-label">${m.label}</span>
          </div>
        `
        )
        .join("");

      const bulletsHtml = (proj.cardBullets || [])
        .map(
          (b) => `
          <li class="project-card__bullet">
            <span class="project-card__bullet-icon" aria-hidden="true">✓</span>
            <span>${b}</span>
          </li>
        `
        )
        .join("");

      article.innerHTML = `
        <div class="project-card__stage" data-open-project="${proj.id}" role="button" tabindex="0" aria-label="${proj.title} Live-Cockpit öffnen">
          ${renderCardVisual(proj.id)}
          <div class="project-card__stage-hover">
            <span>Interaktives Live-Cockpit öffnen →</span>
          </div>
        </div>
        <div class="project-card__body">
          <div class="project-card__badge-row">
            <span class="project-category-tag ${proj.isFeaturedConcept ? "project-category-tag--featured" : ""}">
              <span>${proj.category}</span>
            </span>
            <span class="project-platform-tag">${proj.platformBadge || ""}</span>
          </div>
          <h3 class="project-card__title">${proj.title}</h3>
          <p class="project-card__tagline">${proj.tagline || proj.subtitle}</p>

          <div class="project-card__kpis">
            ${kpiStripHtml}
          </div>

          <ul class="project-card__bullets">
            ${bulletsHtml}
          </ul>

          <button type="button" class="btn ${proj.isFeaturedConcept ? "btn--primary" : "btn--navy"} btn--sm btn--full project-card__cta" data-open-project="${proj.id}">
            Live-Cockpit &amp; Funktionen testen →
          </button>
        </div>
      `;

      projectsGrid.appendChild(article);
    });
  }

  function renderDoorMeasureShowcase() {
    return `
      <div class="modal-showcase" id="door-showcase">
        <div class="mockup-header">
          <div class="mockup-dots">
            <span class="mockup-dot mockup-dot--red"></span>
            <span class="mockup-dot mockup-dot--yellow"></span>
            <span class="mockup-dot mockup-dot--green"></span>
          </div>
          <span class="mockup-title">DoorMeasure Pro · Live-Aufmaß &amp; DIN-Berechnung</span>
          <span class="mockup-live-pill"><span class="mockup-live-dot"></span> Live-Vorschau</span>
        </div>

        <div class="showcase-tabs" role="tablist">
          <button type="button" class="showcase-tab is-active" data-tab-target="dm-tab-aufmass">
            1. Vor-Ort-Aufmaß und Bemaßung
          </button>
          <button type="button" class="showcase-tab" data-tab-target="dm-tab-ampel">
            2. Live-Toleranzampel
          </button>
          <button type="button" class="showcase-tab" data-tab-target="dm-tab-pdf">
            3. PDF-Export und Angebotsprüfung
          </button>
        </div>

        <div class="showcase-body">
          <!-- TAB 1: AUFMASS & SCHEMATIK -->
          <div class="showcase-view is-active" id="dm-tab-aufmass">
            <div class="door-cockpit-grid">
              <div class="door-svg-container">
                <svg viewBox="0 0 360 250" class="door-svg" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="wallPat" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path d="M0 10 L10 0 M0 0 L10 10" stroke="#1E3E64" stroke-width="0.8"/>
                    </pattern>
                    <marker id="dmArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#38BDF8"/>
                    </marker>
                    <marker id="goldArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#FBBF24"/>
                    </marker>
                  </defs>

                  <!-- Maueröffnung -->
                  <rect x="25" y="28" width="45" height="185" fill="url(#wallPat)" stroke="#23486F" stroke-width="1.5" rx="3"/>
                  <rect x="290" y="28" width="45" height="185" fill="url(#wallPat)" stroke="#23486F" stroke-width="1.5" rx="3"/>
                  <rect x="25" y="14" width="310" height="20" fill="url(#wallPat)" stroke="#23486F" stroke-width="1.5" rx="3"/>

                  <!-- Zarge -->
                  <rect x="68" y="32" width="16" height="181" fill="#1E3A8A" stroke="#38BDF8" stroke-width="1.5"/>
                  <rect x="276" y="32" width="16" height="181" fill="#1E3A8A" stroke="#38BDF8" stroke-width="1.5"/>
                  <rect x="68" y="32" width="224" height="14" fill="#1E3A8A" stroke="#38BDF8" stroke-width="1.5"/>

                  <!-- Türblatt -->
                  <rect x="82" y="44" width="196" height="169" fill="#312E81" stroke="#818CF8" stroke-width="1.5" rx="2"/>
                  <circle cx="102" cy="130" r="4" fill="#F8FAFC"/>
                  <rect x="102" y="128" width="18" height="4" fill="#F8FAFC" rx="2"/>

                  <!-- Fertigfußboden (OKFF) -->
                  <line x1="15" y1="213" x2="345" y2="213" stroke="#34D399" stroke-width="2" stroke-dasharray="4,3"/>
                  <text x="20" y="232" fill="#34D399" font-size="10" font-weight="700">OKFF (Fertigfußboden ±0.00)</text>

                  <!-- Bemaßung Maueröffnung Breite -->
                  <line x1="72" y1="18" x2="288" y2="18" stroke="#38BDF8" stroke-width="1.2" marker-start="url(#dmArrow)" marker-end="url(#dmArrow)"/>
                  <rect x="140" y="8" width="80" height="18" fill="#0D1E30" rx="3" stroke="#1E3E64"/>
                  <text id="dm-svg-mo" x="180" y="21" fill="#38BDF8" font-size="11" font-weight="800" text-anchor="middle">885 mm</text>

                  <!-- Wandstärke Bemaßung -->
                  <line x1="25" y1="120" x2="70" y2="120" stroke="#FBBF24" stroke-width="1.2" marker-start="url(#goldArrow)" marker-end="url(#goldArrow)"/>
                  <rect x="30" y="110" width="36" height="15" fill="#0D1E30" rx="2"/>
                  <text id="dm-svg-ws" x="48" y="121" fill="#FBBF24" font-size="9" font-weight="800" text-anchor="middle">145 mm</text>
                </svg>
                <div style="font-size:0.75rem;color:#94A3B8;margin-top:0.4rem;display:flex;gap:1rem;justify-content:center;">
                  <span>Blau: Maueröffnung</span>
                  <span>Gelb: Wandstärke</span>
                  <span>Grün: OKFF Meterriss</span>
                </div>
              </div>

              <div class="door-controls-box">
                <div class="door-control-group">
                  <h5>Schnellauswahl gängiger Türnormen:</h5>
                  <div class="preset-chip-row">
                    <button type="button" class="preset-chip is-active" data-dm-preset="standard">
                      DIN Standard (875 × 2000)
                    </button>
                    <button type="button" class="preset-chip" data-dm-preset="altbau">
                      Altbau-Toleranz (890 × 2010)
                    </button>
                    <button type="button" class="preset-chip" data-dm-preset="sonder">
                      Sonderbreite (985 × 2125)
                    </button>
                  </div>
                </div>

                <div class="calc-summary-card">
                  <div class="calc-row">
                    <span class="calc-row__label">Baurichtmaß (DIN 18101):</span>
                    <span class="calc-row__val" id="dm-calc-br">875 × 2000 mm</span>
                  </div>
                  <div class="calc-row">
                    <span class="calc-row__label">Zargenfalzmaß:</span>
                    <span class="calc-row__val" id="dm-calc-zf">841 × 1983 mm</span>
                  </div>
                  <div class="calc-row">
                    <span class="calc-row__label">Türblattaußenmaß:</span>
                    <span class="calc-row__val" id="dm-calc-tb">860 × 1985 mm</span>
                  </div>
                  <div class="calc-row">
                    <span class="calc-row__label">Bandbezugslinie:</span>
                    <span class="calc-row__val" id="dm-calc-bb">241 mm / 1161 mm</span>
                  </div>
                  <div class="calc-row" style="margin-top:0.35rem;padding-top:0.45rem;border-top:1px solid #1E3E64;">
                    <span class="calc-row__label">Toleranzprüfung:</span>
                    <span class="calc-row__val" id="dm-calc-status" style="color:#34D399;">✓ Optimal (+10 mm)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 2: LIVE TOLERANZ-AMPEL -->
          <div class="showcase-view" id="dm-tab-ampel">
            <div class="ampel-showcase-box">
              <div class="ampel-housing">
                <div class="ampel-light ampel-light--red" id="dm-ampel-red"></div>
                <div class="ampel-light ampel-light--yellow" id="dm-ampel-yellow"></div>
                <div class="ampel-light ampel-light--green is-on" id="dm-ampel-green"></div>
              </div>

              <div class="ampel-info-panel">
                <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                  <button type="button" class="preset-chip is-active" data-ampel-test="green">Standard (+10 mm)</button>
                  <button type="button" class="preset-chip" data-ampel-test="yellow">Grenzbereich (+22 mm)</button>
                  <button type="button" class="preset-chip" data-ampel-test="red">Unzulässig (+45 mm)</button>
                </div>

                <div id="dm-ampel-badge" class="ampel-status-badge ampel-status-badge--green">
                  <span>●</span> <span>DIN 18101 KONFORM · FREIGABE ERTEILT</span>
                </div>

                <p id="dm-ampel-text" style="font-size:0.86rem;color:#CBD5E1;line-height:1.5;margin:0;">
                  Die gemessene Maueröffnung (885 mm) liegt optimal im zulässigen Toleranzfenster nach DIN 18101 (+0 bis +15 mm). Die Standard-Umfassungszarge kann ohne Stemmarbeiten montiert werden.
                </p>

                <ul class="ampel-check-list">
                  <li class="ampel-check-item">
                    <span class="ampel-check-icon">✓</span>
                    <span>Wandstärke 145 mm durch Standard-Zargenverstellbereich (140–160 mm) voll abgedeckt.</span>
                  </li>
                  <li class="ampel-check-item">
                    <span class="ampel-check-icon">✓</span>
                    <span>Meterriss &amp; Fußbodenaufbau (+15 mm Fliese/Estrich) automatisch kompensiert.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- TAB 3: PDF EXPORT & ABGLEICH -->
          <div class="showcase-view" id="dm-tab-pdf">
            <div class="pdf-showcase-box">
              <div class="pdf-preview-sheet">
                <div class="pdf-sheet-header">
                  <div>
                    <div class="pdf-sheet-title">AUFMASS-PROTOKOLL &amp; BESTELLUNG</div>
                    <div style="font-size:0.68rem;color:#64748B;">Projekt: Sanierung Büroetage · Datum: Heute</div>
                  </div>
                  <div class="pdf-stamp">✓ DIN 18101 GEPRÜFT</div>
                </div>

                <table class="pdf-table">
                  <thead>
                    <tr>
                      <th>Raum</th>
                      <th>Baurichtmaß</th>
                      <th>Wandstärke</th>
                      <th>DIN</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>EG Büro 01</td>
                      <td>875 × 2000 mm</td>
                      <td>145 mm</td>
                      <td>L</td>
                    </tr>
                    <tr>
                      <td>OG Konferenz</td>
                      <td>985 × 2125 mm</td>
                      <td>205 mm</td>
                      <td>R</td>
                    </tr>
                    <tr>
                      <td>Teeküche</td>
                      <td>875 × 2000 mm</td>
                      <td>125 mm</td>
                      <td>L</td>
                    </tr>
                  </tbody>
                </table>
                <div style="margin-top:0.75rem;padding-top:0.4rem;border-top:1px dashed #CBD5E1;display:flex;justify-content:space-between;font-size:0.68rem;color:#64748B;">
                  <span>Erfasst mit DoorMeasure Pro</span>
                  <span>Unterschrift Kunde vor Ort: ✓ Digital signiert</span>
                </div>
              </div>

              <div class="pdf-ai-check-panel">
                <div class="ai-match-card">
                  <h5>Automatischer PDF-Lieferantenabgleich</h5>
                  <p style="font-size:0.78rem;color:#CBD5E1;line-height:1.45;margin:0 0 0.5rem 0;">
                    Eingehendes Lieferantenangebot der Holzwerk GmbH als PDF eingelesen und mit dem Baustellenaufmaß verglichen:
                  </p>
                  <div style="background:#091522;padding:0.6rem 0.75rem;border-radius:4px;font-size:0.78rem;">
                    <div style="color:#4ADE80;font-weight:700;">✓ 12 Zargen &amp; Türblätter abgeglichen</div>
                    <div style="color:#94A3B8;margin-top:0.15rem;">0 Maßabweichungen · Alle DIN-Richtungen korrekt</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderTaskPulseShowcase() {
    return `
      <div class="modal-showcase" id="taskpulse-showcase">
        <div class="mockup-header">
          <div class="mockup-dots">
            <span class="mockup-dot mockup-dot--red"></span>
            <span class="mockup-dot mockup-dot--yellow"></span>
            <span class="mockup-dot mockup-dot--green"></span>
          </div>
          <span class="mockup-title">TaskPulse AI · Aufgabenübersicht, Sprache &amp; Vorlagen</span>
          <span class="mockup-live-pill"><span class="mockup-live-dot"></span> Live-Vorschau</span>
        </div>

        <div class="showcase-tabs" role="tablist">
          <button type="button" class="showcase-tab is-active" data-tab-target="tp-tab-kanban">
            1. Aufgabenübersicht
          </button>
          <button type="button" class="showcase-tab" data-tab-target="tp-tab-voice">
            2. Sprachtranskription &amp; Standort
          </button>
          <button type="button" class="showcase-tab" data-tab-target="tp-tab-prompt">
            3. Vorlagen-Studio
          </button>
        </div>

        <div class="showcase-body">
          <!-- TAB 1: KANBAN -->
          <div class="showcase-view is-active" id="tp-tab-kanban">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;flex-wrap:wrap;gap:0.5rem;">
              <span style="font-size:0.8rem;color:#94A3B8;">Workspace: Projektentwicklung &amp; Montage</span>
              <button type="button" class="preset-chip" id="tp-add-task-btn" style="background:#4F46E5;border-color:#6366F1;color:#fff;">
                + Schnellaufgabe simulieren
              </button>
            </div>
            <div class="kanban-mockup-grid">
              <div class="kanban-col">
                <div class="kanban-col__head">
                  <span>Eingang / Backlog</span>
                  <span id="tp-col-backlog-count">2</span>
                </div>
                <div id="tp-kanban-backlog-list">
                  <div class="kanban-card">
                    <div>Materialauszug Trockenbau prüfen</div>
                    <span class="kanban-tag kanban-tag--blue">#Material</span>
                  </div>
                  <div class="kanban-card">
                    <div>Kunden-Freigabe Zargentiefe einholen</div>
                    <span class="kanban-tag kanban-tag--amber">#Dringend</span>
                  </div>
                </div>
              </div>

              <div class="kanban-col">
                <div class="kanban-col__head">
                  <span>In Arbeit</span>
                  <span>1</span>
                </div>
                <div class="kanban-card">
                  <div>Aufmaß Raum 102 nach DIN prüfen</div>
                  <span class="kanban-tag kanban-tag--blue">#Baustelle</span>
                </div>
              </div>

              <div class="kanban-col">
                <div class="kanban-col__head">
                  <span>Erledigt</span>
                  <span>3</span>
                </div>
                <div class="kanban-card">
                  <div>Lieferanten-Angebot PDF abgeglichen</div>
                  <span class="kanban-tag kanban-tag--green">✓ Bestellt</span>
                </div>
                <div class="kanban-card">
                  <div>Tagesbericht versendet</div>
                  <span class="kanban-tag kanban-tag--green">✓ Versendet</span>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 2: VOICE & GPS -->
          <div class="showcase-view" id="tp-tab-voice">
            <div class="soundwave-box">
              <div style="display:flex;align-items:center;justify-content:center;gap:0.6rem;color:#38BDF8;font-weight:700;font-size:0.88rem;">
                Sprachtranskription
              </div>

              <div class="soundwave-visualizer">
                <div class="soundwave-bar"></div>
                <div class="soundwave-bar"></div>
                <div class="soundwave-bar"></div>
                <div class="soundwave-bar"></div>
                <div class="soundwave-bar"></div>
                <div class="soundwave-bar"></div>
                <div class="soundwave-bar"></div>
                <div class="soundwave-bar"></div>
                <div class="soundwave-bar"></div>
              </div>

              <div style="background:#14283F;border:1px solid #23486F;border-radius:6px;padding:0.9rem;text-align:left;max-width:540px;margin:0 auto;">
                <div style="font-size:0.75rem;color:#94A3B8;margin-bottom:0.3rem;">Aufgenommene Sprachmemo (0:12 min):</div>
                <p style="font-size:0.85rem;color:#F8FAFC;margin:0;font-style:italic;">
                  „Kunde Müller hat angerufen: Zargentiefe in Raum 3 bitte auf 165 mm anpassen, Bodenbelag kommt erst nächste Woche.“
                </p>
                <div style="margin-top:0.6rem;padding-top:0.5rem;border-top:1px dashed #23486F;font-size:0.78rem;color:#4ADE80;display:flex;align-items:center;gap:0.4rem;">
                  <span>Aufgabe mit Fälligkeit nächste Woche automatisch erstellt und markiert.</span>
                </div>
              </div>

              <div style="margin-top:1rem;display:inline-flex;align-items:center;gap:0.5rem;background:rgba(2, 132, 199, 0.15);border:1px solid rgba(2, 132, 199, 0.4);padding:0.4rem 0.8rem;border-radius:9999px;font-size:0.78rem;color:#38BDF8;">
                <span>Standort erkannt: Einsatzort Tübingen Süd erreicht. Checkliste automatisch geöffnet.</span>
              </div>
            </div>
          </div>

          <!-- TAB 3: PROMPT STUDIO -->
          <div class="showcase-view" id="tp-tab-prompt">
            <div style="background:#0D1E30;border:1px solid #1E3E64;border-radius:var(--radius-md);padding:1.4rem;">
              <div style="margin-bottom:0.75rem;font-size:0.82rem;font-weight:700;color:#94A3B8;">
                Wähle eine hinterlegte Vorlage:
              </div>
              <div class="preset-chip-row" style="margin-bottom:1rem;">
                <button type="button" class="preset-chip is-active" data-tp-prompt="tagesbericht">
                  Bautagesbericht formulieren
                </button>
                <button type="button" class="preset-chip" data-tp-prompt="kundenupdate">
                  Kunden-Update senden
                </button>
                <button type="button" class="preset-chip" data-tp-prompt="material">
                  Material-Bestellanfrage
                </button>
              </div>

              <div style="background:#050D15;border:1px solid #1A324E;border-radius:6px;padding:1rem;">
                <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:#64748B;margin-bottom:0.5rem;">
                  <span>Generierter Output (inkl. Kontext aus Aufgaben)</span>
                  <span style="color:#4ADE80;">✓ Versandbereit</span>
                </div>
                <div id="tp-prompt-output" style="font-size:0.82rem;color:#CBD5E1;line-height:1.5;white-space:pre-wrap;font-family:monospace;">Sehr geehrte Damen und Herren,

hiermit übermitteln wir den Bautagesbericht für das Vorhaben Tübingen Süd:
• Trockenbau-Aufmaß fertiggestellt
• 12 Zargen nach DIN 18101 geprüft
• Sondermaße für Raum 3 freigegeben

Mit freundlichen Grüßen,
Projektleitung</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderRegioLeadShowcase() {
    return `
      <div class="modal-showcase" id="regiolead-showcase">
        <div class="mockup-header">
          <div class="mockup-dots">
            <span class="mockup-dot mockup-dot--red"></span>
            <span class="mockup-dot mockup-dot--yellow"></span>
            <span class="mockup-dot mockup-dot--green"></span>
          </div>
          <span class="mockup-title">RegioLead Radar · B2B Akquise &amp; Umkreissuche</span>
          <span class="mockup-live-pill"><span class="mockup-live-dot"></span> Radar aktiv</span>
        </div>

        <div class="showcase-tabs" role="tablist">
          <button type="button" class="showcase-tab is-active" data-tab-target="rl-tab-radar">
            1. B2B Radar &amp; Umkreis-Scan
          </button>
          <button type="button" class="showcase-tab" data-tab-target="rl-tab-score">
            2. Bewertung (94%)
          </button>
          <button type="button" class="showcase-tab" data-tab-target="rl-tab-sync">
            3. QR-Smartphone-Sync
          </button>
        </div>

        <div class="showcase-body">
          <!-- TAB 1: RADAR -->
          <div class="showcase-view is-active" id="rl-tab-radar">
            <div class="radar-cockpit-grid">
              <div class="radar-scope">
                <div class="radar-circle radar-circle--1"></div>
                <div class="radar-circle radar-circle--2"></div>
                <div class="radar-circle radar-circle--3"></div>
                <div class="radar-sweep-beam"></div>

                <div class="radar-blip" style="top:32%;left:65%;animation-delay:0.3s;"></div>
                <div class="radar-blip" style="top:58%;left:28%;animation-delay:0.8s;"></div>
                <div class="radar-blip" style="top:74%;left:68%;animation-delay:1.2s;"></div>
              </div>

              <div>
                <div style="font-size:0.78rem;font-weight:700;color:#94A3B8;margin-bottom:0.5rem;">
                  Gefilterte Zielbetriebe im Umkreis (25 km um Tübingen):
                </div>
                <div style="display:flex;flex-direction:column;gap:0.5rem;">
                  <div class="kanban-card" style="margin:0;display:flex;justify-content:space-between;align-items:center;">
                    <div>
                      <strong style="color:#F8FAFC;">Schreinerei Weber &amp; Sohn</strong>
                      <div style="font-size:0.72rem;color:#94A3B8;">Reutlingen · 4.2 km · 14 Mitarbeiter</div>
                    </div>
                    <span style="background:rgba(56, 189, 248, 0.2);color:#38BDF8;font-weight:800;padding:0.2rem 0.5rem;border-radius:4px;font-size:0.75rem;">
                      Score: 94%
                    </span>
                  </div>

                  <div class="kanban-card" style="margin:0;display:flex;justify-content:space-between;align-items:center;">
                    <div>
                      <strong style="color:#F8FAFC;">Holzbau &amp; Montage Maier</strong>
                      <div style="font-size:0.72rem;color:#94A3B8;">Tübingen · 6.8 km · 8 Mitarbeiter</div>
                    </div>
                    <span style="background:rgba(56, 189, 248, 0.2);color:#38BDF8;font-weight:800;padding:0.2rem 0.5rem;border-radius:4px;font-size:0.75rem;">
                      Score: 89%
                    </span>
                  </div>

                  <div class="kanban-card" style="margin:0;display:flex;justify-content:space-between;align-items:center;">
                    <div>
                      <strong style="color:#F8FAFC;">Innenausbau Schmid GmbH</strong>
                      <div style="font-size:0.72rem;color:#94A3B8;">Rottenburg · 12.1 km · 22 Mitarbeiter</div>
                    </div>
                    <span style="background:rgba(56, 189, 248, 0.2);color:#38BDF8;font-weight:800;padding:0.2rem 0.5rem;border-radius:4px;font-size:0.75rem;">
                      Score: 92%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 2: SCORE -->
          <div class="showcase-view" id="rl-tab-score">
            <div style="background:#0D1E30;border:1px solid #1E3E64;border-radius:var(--radius-md);padding:1.4rem;display:grid;grid-template-columns:1fr 1.35fr;gap:1.5rem;align-items:center;">
              <div style="text-align:center;">
                <div style="font-size:2.8rem;font-weight:800;color:#38BDF8;line-height:1;">94 %</div>
                <div style="font-size:0.82rem;font-weight:700;color:#94A3B8;text-transform:uppercase;margin-top:0.25rem;">Akquise-Potenzial</div>
                <div style="font-size:0.75rem;color:#4ADE80;margin-top:0.4rem;">Ansprache empfohlen</div>
              </div>

              <div style="display:flex;flex-direction:column;gap:0.6rem;font-size:0.8rem;">
                <div class="calc-row">
                  <span class="calc-row__label">Mobile Darstellung:</span>
                  <span style="color:#EF4444;font-weight:700;">Nicht optimiert</span>
                </div>
                <div class="calc-row">
                  <span class="calc-row__label">Ladezeit:</span>
                  <span style="color:#F59E0B;font-weight:700;">4.8 s (Langsam)</span>
                </div>
                <div class="calc-row">
                  <span class="calc-row__label">SSL-Zertifikat und Impressum:</span>
                  <span style="color:#10B981;font-weight:700;">Gültig und Vollständig</span>
                </div>
                <div class="calc-row">
                  <span class="calc-row__label">Ansprechpartner ermittelt:</span>
                  <span style="color:#38BDF8;font-weight:700;">Geschäftsführer ermittelt</span>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 3: QR SYNC -->
          <div class="showcase-view" id="rl-tab-sync">
            <div style="background:#0D1E30;border:1px solid #1E3E64;border-radius:var(--radius-md);padding:1.5rem;text-align:center;display:flex;flex-direction:column;align-items:center;">
              <div style="background:#fff;padding:12px;border-radius:8px;display:inline-block;box-shadow:0 0 20px rgba(56, 189, 248, 0.4);position:relative;overflow:hidden;">
                <svg width="120" height="120" viewBox="0 0 100 100" fill="#0F172A">
                  <rect x="0" y="0" width="30" height="30" rx="3"/>
                  <rect x="5" y="5" width="20" height="20" fill="#fff"/>
                  <rect x="10" y="10" width="10" height="10"/>

                  <rect x="70" y="0" width="30" height="30" rx="3"/>
                  <rect x="75" y="5" width="20" height="20" fill="#fff"/>
                  <rect x="80" y="10" width="10" height="10"/>

                  <rect x="0" y="70" width="30" height="30" rx="3"/>
                  <rect x="5" y="75" width="20" height="20" fill="#fff"/>
                  <rect x="10" y="80" width="10" height="10"/>

                  <rect x="40" y="10" width="10" height="10"/>
                  <rect x="55" y="20" width="10" height="20"/>
                  <rect x="40" y="45" width="20" height="10"/>
                  <rect x="70" y="45" width="20" height="20"/>
                  <rect x="40" y="70" width="15" height="15"/>
                  <rect x="65" y="75" width="10" height="20"/>
                  <rect x="85" y="80" width="10" height="10"/>
                </svg>
              </div>

              <div style="margin-top:1rem;font-size:0.88rem;font-weight:700;color:#F8FAFC;">
                Smartphone-Sync für den Außendienst
              </div>
              <p style="font-size:0.78rem;color:#94A3B8;max-width:440px;margin:0.3rem auto 0;">
                Kamera am Smartphone öffnen, QR-Code scannen: Alle 34 gefilterten Adressen werden direkt in die mobile Adress- und Routing-Liste übertragen, ohne Cloud-Abonnement.
              </p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderWeDoIstShowcase() {
    return `
      <div class="modal-showcase" id="wedoist-showcase">
        <div class="mockup-header">
          <div class="mockup-dots">
            <span class="mockup-dot mockup-dot--red"></span>
            <span class="mockup-dot mockup-dot--yellow"></span>
            <span class="mockup-dot mockup-dot--green"></span>
          </div>
          <span class="mockup-title">WeDoIst · Das Beste aus 2 Welten (Bewährter Kern + Freie Module)</span>
          <span class="mockup-live-pill"><span class="mockup-live-dot"></span> Interaktiv</span>
        </div>

        <div class="showcase-tabs" role="tablist">
          <button type="button" class="showcase-tab is-active" data-tab-target="wd-tab-builder">
            1. Das 2-Welten-Prinzip (Live-Konfigurator)
          </button>
          <button type="button" class="showcase-tab" data-tab-target="wd-tab-parser">
            2. Smart Quick-Add (Sprach-Parser)
          </button>
          <button type="button" class="showcase-tab" data-tab-target="wd-tab-views">
            3. Liste vs. Kanban &amp; Offline-Sync
          </button>
        </div>

        <div class="showcase-body">
          <!-- TAB 1: 2-WELTEN-KONFIGURATOR -->
          <div class="showcase-view is-active" id="wd-tab-builder">
            <div class="wd-builder-grid">
              <!-- Links: Welt 1 + Welt 2 Schalter -->
              <div class="wd-controls-col">
                <div class="wd-world-card wd-world-card--core">
                  <div class="wd-world-header">
                    <span class="wd-world-badge wd-world-badge--core">Welt 1 · Bewährtes Fundament</span>
                    <span class="wd-world-lock">Immer aktiv</span>
                  </div>
                  <p class="wd-world-desc">
                    Vertraute Profi-Elemente, die sich über Jahre bewährt haben und keine Einarbeitung brauchen:
                  </p>
                  <div class="wd-core-pills">
                    <span>✓ Quick-Add (#Projekt !p1)</span>
                    <span>✓ Liste &amp; Kanban</span>
                    <span>✓ 0 ms Offline-DB</span>
                    <span>✓ Serienaufgaben</span>
                  </div>
                </div>

                <div class="wd-world-card wd-world-card--custom">
                  <div class="wd-world-header">
                    <span class="wd-world-badge wd-world-badge--custom">Welt 2 · Frei konfigurierbare Module</span>
                    <span class="wd-world-hint">Klicken zum Zu-/Abschalten</span>
                  </div>
                  <div class="wd-toggle-list">
                    <button type="button" class="wd-mod-btn is-on" data-wd-mod="privacy" aria-pressed="true">
                      <span class="wd-mod-switch"></span>
                      <div class="wd-mod-info">
                        <strong>Privat-Tresor &amp; Team-Trennung</strong>
                        <span>Geteilte Ordner + strikt abgeschirmte Privat-Projekte</span>
                      </div>
                    </button>

                    <button type="button" class="wd-mod-btn is-on" data-wd-mod="ai" aria-pressed="true">
                      <span class="wd-mod-switch"></span>
                      <div class="wd-mod-info">
                        <strong>KI-Command-Center</strong>
                        <span>Sprach-Aufgaben mit 1 Klick als Arbeitsauftrag kopieren</span>
                      </div>
                    </button>

                    <button type="button" class="wd-mod-btn is-on" data-wd-mod="gps" aria-pressed="true">
                      <span class="wd-mod-switch"></span>
                      <div class="wd-mod-info">
                        <strong>GPS-Orts-Erinnerung (Geofencing)</strong>
                        <span>Aufgaben ploppen bei Ankunft am Einsatzort oder Markt auf</span>
                      </div>
                    </button>

                    <button type="button" class="wd-mod-btn is-on" data-wd-mod="photo" aria-pressed="true">
                      <span class="wd-mod-switch"></span>
                      <div class="wd-mod-info">
                        <strong>Wählbare Foto-Komprimierung</strong>
                        <span>Beim Bildupload frei wählen: ~200 KB Spartarif oder Original</span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Rechts: Reagierende Live-App-Oberfläche -->
              <div class="wd-preview-col">
                <div class="wd-app-frame">
                  <div class="wd-app-topbar">
                    <div>
                      <strong style="color:#F8FAFC;font-size:0.86rem;">WeDoIst Workspace</strong>
                      <span style="display:block;font-size:0.72rem;color:#94A3B8;">Oberfläche passt sich live deiner Modulwahl an</span>
                    </div>
                    <span id="wd-active-mod-count" class="wd-active-pill">Kern + 4 Wunsch-Module</span>
                  </div>

                  <!-- Fester Kern -->
                  <div class="wd-live-block wd-live-block--core">
                    <div class="wd-live-block__head">
                      <span>BEWÄHRTER KERN · SCHNELLEINGABE &amp; ANSICHT</span>
                      <span style="color:#38BDF8;">Standard</span>
                    </div>
                    <div class="wd-live-quickbar">
                      <span>+ Morgen 14 Uhr Angebot prüfen</span>
                      <span class="wd-token wd-token--blue">#Montage</span>
                      <span class="wd-token wd-token--red">!p1</span>
                    </div>
                  </div>

                  <!-- Dynamisches Modul 1: Privat vs. Geteilt -->
                  <div class="wd-live-block" id="wd-panel-privacy">
                    <div class="wd-live-block__head">
                      <span>MODUL · SICHTBARKEIT &amp; PRIVAT-TRESOR</span>
                      <span style="color:#4ADE80;">Aktiv</span>
                    </div>
                    <div class="wd-folder-row">
                      <span class="wd-folder-chip wd-folder-chip--shared">Team: Baustelle &amp; Einkauf (Geteilt)</span>
                      <span class="wd-folder-chip wd-folder-chip--private">Privat: Steuer &amp; Ideen (Gesperrt)</span>
                    </div>
                  </div>

                  <!-- Dynamisches Modul 2: KI-Command-Center -->
                  <div class="wd-live-block" id="wd-panel-ai">
                    <div class="wd-live-block__head">
                      <span>MODUL · KI-COMMAND-CENTER</span>
                      <span style="color:#A5B4FC;">1-Klick Export</span>
                    </div>
                    <div class="wd-ai-row">
                      <span>Aufgabe: „Login-Maske &amp; PDF-Export anpassen“</span>
                      <span class="wd-ai-copy-badge">Prompt kopierbereit</span>
                    </div>
                  </div>

                  <!-- Dynamisches Modul 3: GPS-Geofencing -->
                  <div class="wd-live-block" id="wd-panel-gps">
                    <div class="wd-live-block__head">
                      <span>MODUL · GPS-GEOFENCING (150m RADIUS)</span>
                      <span style="color:#38BDF8;">Standort aktiv</span>
                    </div>
                    <div class="wd-gps-row">
                      <span>Bei Ankunft „Baustelle Süd“ oder „Baumarkt“ ➔ Push-Liste öffnen</span>
                    </div>
                  </div>

                  <!-- Dynamisches Modul 4: Foto-Komprimierung -->
                  <div class="wd-live-block" id="wd-panel-photo">
                    <div class="wd-live-block__head">
                      <span>MODUL · FOTO-ANHANG MIT SPAR-SCHALTER</span>
                      <span style="color:#FBBF24;">~200 KB statt 8 MB</span>
                    </div>
                    <div class="wd-photo-row">
                      <span>[✓] Bild beim Upload komprimieren (spart 95 % Speicherplatz)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 2: SMART QUICK-ADD PARSER -->
          <div class="showcase-view" id="wd-tab-parser">
            <div class="wd-parser-box">
              <div class="wd-parser-intro">
                <div>
                  <h5 style="color:#F8FAFC;font-size:0.95rem;margin-bottom:0.2rem;">Bewährte Schnelleingabe: Ein Satz statt fünf Klicks</h5>
                  <p style="color:#94A3B8;font-size:0.8rem;margin:0;">
                    Wähle ein Beispiel oder tippe eigenen Text mit <code>#Projekt</code>, <code>@Ort</code>, <code>!p1</code>, <code>+Name</code> oder <code>~ready</code>:
                  </p>
                </div>
              </div>

              <div class="preset-chip-row" style="margin:0.85rem 0;">
                <button type="button" class="preset-chip is-active" data-wd-sample="montage">
                  Beispiel 1: Baustelle &amp; Team
                </button>
                <button type="button" class="preset-chip" data-wd-sample="privat">
                  Beispiel 2: Privater Tresor-Ordner
                </button>
                <button type="button" class="preset-chip" data-wd-sample="ki">
                  Beispiel 3: KI-Arbeitsauftrag
                </button>
              </div>

              <div class="wd-input-bar">
                <input
                  type="text"
                  id="wd-quickadd-input"
                  class="wd-quickadd-field"
                  value="Morgen 14 Uhr Aufmaß prüfen #Montage @Baustelle !p1 +Manuel"
                  aria-label="Quick-Add Eingabe testen"
                />
              </div>

              <div class="wd-parsed-grid">
                <div class="wd-parsed-card">
                  <span class="wd-parsed-label">Erkannte Aufgabe</span>
                  <strong id="wd-out-title" class="wd-parsed-val">Aufmaß prüfen</strong>
                </div>
                <div class="wd-parsed-card">
                  <span class="wd-parsed-label">Datum &amp; Uhrzeit</span>
                  <strong id="wd-out-date" class="wd-parsed-val" style="color:#38BDF8;">Morgen, 14:00 Uhr</strong>
                </div>
                <div class="wd-parsed-card">
                  <span class="wd-parsed-label">Projekt (#)</span>
                  <strong id="wd-out-proj" class="wd-parsed-val" style="color:#A5B4FC;">#Montage (Geteilt)</strong>
                </div>
                <div class="wd-parsed-card">
                  <span class="wd-parsed-label">Kontext / Ort (@)</span>
                  <strong id="wd-out-label" class="wd-parsed-val" style="color:#4ADE80;">@Baustelle (GPS)</strong>
                </div>
                <div class="wd-parsed-card">
                  <span class="wd-parsed-label">Priorität (!)</span>
                  <strong id="wd-out-prio" class="wd-parsed-val" style="color:#F87171;">P1 · Hoch (Rot)</strong>
                </div>
                <div class="wd-parsed-card">
                  <span class="wd-parsed-label">Zuweisung / Status</span>
                  <strong id="wd-out-assign" class="wd-parsed-val" style="color:#FBBF24;">+Manuel</strong>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 3: LISTE VS. KANBAN & OFFLINE-SYNC -->
          <div class="showcase-view" id="wd-tab-views">
            <div class="wd-views-box">
              <div class="wd-views-toolbar">
                <div>
                  <strong style="color:#F8FAFC;font-size:0.88rem;">Projekt: Kundenaufträge &amp; Montage</strong>
                  <span style="display:block;font-size:0.75rem;color:#94A3B8;">Jedes Projekt lässt sich per Klick zwischen Liste und Kanban-Board umschalten</span>
                </div>
                <div class="wd-view-switcher">
                  <button type="button" class="preset-chip is-active" data-wd-view="list">Listenansicht</button>
                  <button type="button" class="preset-chip" data-wd-view="board">Kanban-Board</button>
                </div>
              </div>

              <div id="wd-view-stage" class="wd-view-stage">
                <div class="wd-list-mockup">
                  <div class="wd-list-row">
                    <span class="wd-prio-circle wd-prio-circle--p1">✓</span>
                    <div class="wd-list-main">
                      <strong>Zargenmaße Raum 102 vor Ort abnehmen</strong>
                      <span>Fällig: Heute 14:00 · #Montage · @Baustelle Süd</span>
                    </div>
                    <span class="kanban-tag kanban-tag--amber">P1 Hoch</span>
                  </div>
                  <div class="wd-list-row">
                    <span class="wd-prio-circle wd-prio-circle--p2">✓</span>
                    <div class="wd-list-main">
                      <strong>Lieferanten-PDF mit Aufmaß abgleichen</strong>
                      <span>Fällig: Morgen · #Büro · 1 Anhang (komprimiert 185 KB)</span>
                    </div>
                    <span class="kanban-tag kanban-tag--blue">P2 Mittel</span>
                  </div>
                  <div class="wd-list-row">
                    <span class="wd-prio-circle wd-prio-circle--p3">✓</span>
                    <div class="wd-list-main">
                      <strong>Steuerbelege Q4 ablegen</strong>
                      <span>Fällig: Freitag · #Privat (Nur für dich sichtbar)</span>
                    </div>
                    <span class="kanban-tag kanban-tag--green">Privat-Tresor</span>
                  </div>
                </div>
              </div>

              <div class="wd-sync-footer">
                <span>✓ Lokale Offline-Datenbank (0 ms Wartezeit)</span>
                <span>✓ Echtzeit-Synchronisation zwischen PC &amp; Smartphone</span>
                <span>✓ Keine monatlichen Lizenzkosten pro Mitarbeiter</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function bindShowcaseEvents(host, projectId) {
    // 1. Tab-Wechsel im Mockup
    const showcase = host.querySelector(".modal-showcase");
    if (showcase) {
      const tabBtns = showcase.querySelectorAll(".showcase-tab");
      const views = showcase.querySelectorAll(".showcase-view");
      tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetId = btn.getAttribute("data-tab-target");
          tabBtns.forEach((b) => b.classList.remove("is-active"));
          views.forEach((v) => v.classList.remove("is-active"));
          btn.classList.add("is-active");
          const targetView = document.getElementById(targetId);
          if (targetView) targetView.classList.add("is-active");
        });
      });
    }

    // 2. DoorMeasure Spezifische Interaktionen
    if (projectId === "doormeasure-pro") {
      const presets = host.querySelectorAll("[data-dm-preset]");
      const svgMo = host.querySelector("#dm-svg-mo");
      const svgWs = host.querySelector("#dm-svg-ws");
      const calcBr = host.querySelector("#dm-calc-br");
      const calcZf = host.querySelector("#dm-calc-zf");
      const calcTb = host.querySelector("#dm-calc-tb");
      const calcBb = host.querySelector("#dm-calc-bb");
      const calcStatus = host.querySelector("#dm-calc-status");

      presets.forEach((btn) => {
        btn.addEventListener("click", () => {
          presets.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          const type = btn.getAttribute("data-dm-preset");

          if (type === "standard") {
            if (svgMo) svgMo.textContent = "885 mm";
            if (svgWs) svgWs.textContent = "145 mm";
            if (calcBr) calcBr.textContent = "875 × 2000 mm";
            if (calcZf) calcZf.textContent = "841 × 1983 mm";
            if (calcTb) calcTb.textContent = "860 × 1985 mm";
            if (calcBb) calcBb.textContent = "241 mm / 1161 mm";
            if (calcStatus) {
              calcStatus.textContent = "✓ Optimal (+10 mm)";
              calcStatus.style.color = "#34D399";
            }
          } else if (type === "altbau") {
            if (svgMo) svgMo.textContent = "890 mm";
            if (svgWs) svgWs.textContent = "165 mm";
            if (calcBr) calcBr.textContent = "875 × 2000 mm (Grenzmaß)";
            if (calcZf) calcZf.textContent = "841 × 1983 mm";
            if (calcTb) calcTb.textContent = "860 × 1985 mm";
            if (calcBb) calcBb.textContent = "241 mm / 1161 mm";
            if (calcStatus) {
              calcStatus.textContent = "✓ Altbau-Toleranz eingehalten (+15 mm)";
              calcStatus.style.color = "#34D399";
            }
          } else if (type === "sonder") {
            if (svgMo) svgMo.textContent = "1005 mm";
            if (svgWs) svgWs.textContent = "205 mm";
            if (calcBr) calcBr.textContent = "985 × 2125 mm";
            if (calcZf) calcZf.textContent = "951 × 2108 mm";
            if (calcTb) calcTb.textContent = "970 × 2110 mm";
            if (calcBb) calcBb.textContent = "241 mm / 1286 mm";
            if (calcStatus) {
              calcStatus.textContent = "✓ Sonderbreite konsistent abgeleitet";
              calcStatus.style.color = "#34D399";
            }
          }
        });
      });

      // Ampel Interaktion
      const ampelButtons = host.querySelectorAll("[data-ampel-test]");
      const redLight = host.querySelector("#dm-ampel-red");
      const yellowLight = host.querySelector("#dm-ampel-yellow");
      const greenLight = host.querySelector("#dm-ampel-green");
      const ampelBadge = host.querySelector("#dm-ampel-badge");
      const ampelText = host.querySelector("#dm-ampel-text");

      ampelButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          ampelButtons.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          const mode = btn.getAttribute("data-ampel-test");

          if (redLight) redLight.classList.remove("is-on");
          if (yellowLight) yellowLight.classList.remove("is-on");
          if (greenLight) greenLight.classList.remove("is-on");

          if (mode === "green") {
            if (greenLight) greenLight.classList.add("is-on");
            if (ampelBadge) {
              ampelBadge.className = "ampel-status-badge ampel-status-badge--green";
              ampelBadge.innerHTML = "<span>●</span> <span>DIN 18101 KONFORM · FREIGABE ERTEILT</span>";
            }
            if (ampelText) {
              ampelText.textContent =
                "Die gemessene Maueröffnung (885 mm) liegt optimal im zulässigen Toleranzfenster nach DIN 18101 (+0 bis +15 mm). Die Standard-Umfassungszarge kann ohne Stemmarbeiten montiert werden.";
            }
          } else if (mode === "yellow") {
            if (yellowLight) yellowLight.classList.add("is-on");
            if (ampelBadge) {
              ampelBadge.className = "ampel-status-badge ampel-status-badge--yellow";
              ampelBadge.innerHTML = "<span>▲</span> <span>GRENZBEREICH · ERHÖHTER FUGENABSTAND</span>";
            }
            if (ampelText) {
              ampelText.textContent =
                "Maueröffnung 897 mm liegt am oberen Grenzwert (+22 mm). Zarge kann noch montiert werden, benötigt jedoch vergrößertes Dichtungsband zur Schall- und Wärmedämmung.";
            }
          } else if (mode === "red") {
            if (redLight) redLight.classList.add("is-on");
            if (ampelBadge) {
              ampelBadge.className = "ampel-status-badge ampel-status-badge--red";
              ampelBadge.innerHTML = "<span>✕</span> <span>UNZULÄSSIGE ABWEICHUNG · SONDERMASS NÖTIG</span>";
            }
            if (ampelText) {
              ampelText.textContent =
                "Achtung: Maueröffnung 920 mm überschreitet Standard DIN 18101 um +45 mm! Standardzarge deckt die Wandöffnung nicht ab – Mauerwerk beiputzen oder Sonderzarge bestellen.";
            }
          }
        });
      });
    }

    // 3. TaskPulse Interaktionen
    if (projectId === "taskpulse-ai") {
      const addTaskBtn = host.querySelector("#tp-add-task-btn");
      const backlogList = host.querySelector("#tp-kanban-backlog-list");
      const countEl = host.querySelector("#tp-col-backlog-count");

      if (addTaskBtn && backlogList) {
        addTaskBtn.addEventListener("click", () => {
          const newCard = document.createElement("div");
          newCard.className = "kanban-card";
          newCard.style.animation = "fadeInView 0.3s ease";
          newCard.innerHTML = `
            <div>Montage Beschläge Raum 4</div>
            <span class="kanban-tag kanban-tag--blue">Demo</span>
          `;
          backlogList.prepend(newCard);
          if (countEl) countEl.textContent = (parseInt(countEl.textContent || "2", 10) + 1).toString();
          addTaskBtn.textContent = "Aufgabe hinzugefügt.";
          setTimeout(() => {
            addTaskBtn.textContent = "+ Schnellaufgabe simulieren";
          }, 2000);
        });
      }

      // Prompt Selector
      const promptChips = host.querySelectorAll("[data-tp-prompt]");
      const promptOut = host.querySelector("#tp-prompt-output");
      promptChips.forEach((btn) => {
        btn.addEventListener("click", () => {
          promptChips.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          const p = btn.getAttribute("data-tp-prompt");

          if (!promptOut) return;
          if (p === "tagesbericht") {
            promptOut.textContent =
              "Sehr geehrte Damen und Herren,\n\nhiermit übermitteln wir den Bautagesbericht für das Vorhaben Tübingen Süd:\n• Trockenbau-Aufmaß fertiggestellt\n• 12 Zargen nach DIN 18101 geprüft\n• Sondermaße für Raum 3 freigegeben\n\nMit freundlichen Grüßen,\nProjektleitung";
          } else if (p === "kundenupdate") {
            promptOut.textContent =
              "Hallo Herr Müller,\n\nkurze Rückmeldung von der Baustelle: Die Zargenmaße sind abgenommen und passen perfekt nach DIN 18101. Die Bestellung beim Holzwerk ist ausgelöst – Lieferung erfolgt wie vereinbart Donnerstagvormittag.\n\nBeste Grüße,\nIhr Montage-Team";
          } else if (p === "material") {
            promptOut.textContent =
              "Bestellanfrage Kommission #2026-0412:\n- 8× Umfassungszarge 875 × 2000 mm, WS 145 mm, DIN L\n- 4× Umfassungszarge 985 × 2125 mm, WS 205 mm, DIN R\nBitte um Bestätigung der Lieferwoche KW 48.";
          }
        });
      });
    }

    // 3b. WeDoIst Spezifische Interaktionen (2-Welten-Konfigurator, Quick-Add Parser, Liste/Kanban)
    if (projectId === "wedoist") {
      // Tab 1: Live-Modul-Konfigurator
      const modBtns = host.querySelectorAll("[data-wd-mod]");
      const countBadge = host.querySelector("#wd-active-mod-count");
      const panelMap = {
        privacy: host.querySelector("#wd-panel-privacy"),
        ai: host.querySelector("#wd-panel-ai"),
        gps: host.querySelector("#wd-panel-gps"),
        photo: host.querySelector("#wd-panel-photo")
      };

      const updateModCount = () => {
        const activeCount = Array.from(modBtns).filter((b) => b.classList.contains("is-on")).length;
        if (countBadge) {
          countBadge.textContent =
            activeCount === 0
              ? "Reiner Kern (0 Zusatzmodule)"
              : `Kern + ${activeCount} Wunsch-Modul${activeCount === 1 ? "" : "e"}`;
        }
      };

      modBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const modKey = btn.getAttribute("data-wd-mod");
          const isNowOn = !btn.classList.contains("is-on");
          btn.classList.toggle("is-on", isNowOn);
          btn.setAttribute("aria-pressed", isNowOn ? "true" : "false");

          const panel = panelMap[modKey];
          if (panel) {
            panel.classList.toggle("is-disabled-mod", !isNowOn);
          }
          updateModCount();
        });
      });

      // Tab 2: Live Quick-Add Sprach-Parser
      const quickInput = host.querySelector("#wd-quickadd-input");
      const sampleBtns = host.querySelectorAll("[data-wd-sample]");
      const outTitle = host.querySelector("#wd-out-title");
      const outDate = host.querySelector("#wd-out-date");
      const outProj = host.querySelector("#wd-out-proj");
      const outLabel = host.querySelector("#wd-out-label");
      const outPrio = host.querySelector("#wd-out-prio");
      const outAssign = host.querySelector("#wd-out-assign");

      const samples = {
        montage: "Morgen 14 Uhr Aufmaß prüfen #Montage @Baustelle !p1 +Manuel",
        privat: "Freitag 9 Uhr Steuerbelege scannen #Privat @Büro !p2",
        ki: "Login-Maske und PDF-Bericht erweitern #KundenApp ~ready !p1"
      };

      const parseQuickAddLine = (raw) => {
        let rest = raw || "";

        const projMatch = rest.match(/#([A-Za-zÄÖÜäöüß0-9_-]+)/);
        const proj = projMatch ? `#${projMatch[1]}` : "#Eingang";
        const isPriv = proj.toLowerCase().includes("privat");
        rest = rest.replace(/#[A-Za-zÄÖÜäöüß0-9_-]+/g, "");

        const labelMatch = rest.match(/@([A-Za-zÄÖÜäöüß0-9_-]+)/);
        const label = labelMatch ? `@${labelMatch[1]}` : "Kein Ort/Label";
        rest = rest.replace(/@[A-Za-zÄÖÜäöüß0-9_-]+/g, "");

        const prioMatch = rest.match(/!p([1-4])/i);
        const prioNum = prioMatch ? prioMatch[1] : "4";
        const prioLabels = {
          "1": "P1 · Hoch (Rot)",
          "2": "P2 · Wichtig (Gelb)",
          "3": "P3 · Normal (Blau)",
          "4": "P4 · Standard"
        };
        rest = rest.replace(/!p[1-4]/gi, "");

        const assignMatch = rest.match(/\+([A-Za-zÄÖÜäöüß0-9_-]+)/);
        const aiMatch = rest.match(/~([A-Za-z0-9_-]+)/);
        let assignText = "Eigenes To-Do";
        if (assignMatch) assignText = `+${assignMatch[1]} (Zugewiesen)`;
        else if (aiMatch) assignText = `~${aiMatch[1]} (KI-Prompt bereit)`;
        rest = rest.replace(/\+[A-Za-zÄÖÜäöüß0-9_-]+/g, "").replace(/~[A-Za-z0-9_-]+/g, "");

        const dateRegex = /\b(morgen|heute|freitag|montag|dienstag|mittwoch|donnerstag|samstag|sonntag)(?:\s+\d{1,2}(?::\d{2})?\s*uhr)?/i;
        const dateMatch = rest.match(dateRegex);
        const dateStr = dateMatch ? dateMatch[0].replace(/^\w/, (c) => c.toUpperCase()) : "Ohne feste Frist";
        rest = rest.replace(dateRegex, "");

        const cleanTitle = rest.replace(/\s+/g, " ").trim() || "Neue Aufgabe";

        if (outTitle) outTitle.textContent = cleanTitle;
        if (outDate) outDate.textContent = dateStr;
        if (outProj) outProj.textContent = isPriv ? `${proj} (Privat-Tresor)` : `${proj} (Geteilt)`;
        if (outLabel) outLabel.textContent = label;
        if (outPrio) outPrio.textContent = prioLabels[prioNum] || "P4 · Standard";
        if (outAssign) outAssign.textContent = assignText;
      };

      if (quickInput) {
        quickInput.addEventListener("input", () => {
          parseQuickAddLine(quickInput.value);
        });
      }

      sampleBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          sampleBtns.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          const key = btn.getAttribute("data-wd-sample");
          if (quickInput && samples[key]) {
            quickInput.value = samples[key];
            parseQuickAddLine(samples[key]);
          }
        });
      });

      // Tab 3: Liste vs. Kanban Umschalter
      const viewBtns = host.querySelectorAll("[data-wd-view]");
      const viewStage = host.querySelector("#wd-view-stage");
      viewBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          viewBtns.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          const mode = btn.getAttribute("data-wd-view");
          if (!viewStage) return;

          if (mode === "board") {
            viewStage.innerHTML = `
              <div class="kanban-mockup-grid">
                <div class="kanban-col">
                  <div class="kanban-col__head"><span>Zu erledigen</span><span>2</span></div>
                  <div class="kanban-card">
                    <div>Zargenmaße Raum 102 vor Ort abnehmen</div>
                    <span class="kanban-tag kanban-tag--amber">P1 · #Montage</span>
                  </div>
                  <div class="kanban-card">
                    <div>Steuerbelege Q4 ablegen</div>
                    <span class="kanban-tag kanban-tag--green">Privat-Tresor</span>
                  </div>
                </div>
                <div class="kanban-col">
                  <div class="kanban-col__head"><span>In Arbeit</span><span>1</span></div>
                  <div class="kanban-card">
                    <div>Lieferanten-PDF mit Aufmaß abgleichen</div>
                    <span class="kanban-tag kanban-tag--blue">185 KB Foto-Anhang</span>
                  </div>
                </div>
                <div class="kanban-col">
                  <div class="kanban-col__head"><span>Erledigt</span><span>2</span></div>
                  <div class="kanban-card">
                    <div>Kunden-Angebot Weber versendet</div>
                    <span class="kanban-tag kanban-tag--green">✓ Synchronisiert</span>
                  </div>
                </div>
              </div>
            `;
          } else {
            viewStage.innerHTML = `
              <div class="wd-list-mockup">
                <div class="wd-list-row">
                  <span class="wd-prio-circle wd-prio-circle--p1">✓</span>
                  <div class="wd-list-main">
                    <strong>Zargenmaße Raum 102 vor Ort abnehmen</strong>
                    <span>Fällig: Heute 14:00 · #Montage · @Baustelle Süd</span>
                  </div>
                  <span class="kanban-tag kanban-tag--amber">P1 Hoch</span>
                </div>
                <div class="wd-list-row">
                  <span class="wd-prio-circle wd-prio-circle--p2">✓</span>
                  <div class="wd-list-main">
                    <strong>Lieferanten-PDF mit Aufmaß abgleichen</strong>
                    <span>Fällig: Morgen · #Büro · 1 Anhang (komprimiert 185 KB)</span>
                  </div>
                  <span class="kanban-tag kanban-tag--blue">P2 Mittel</span>
                </div>
                <div class="wd-list-row">
                  <span class="wd-prio-circle wd-prio-circle--p3">✓</span>
                  <div class="wd-list-main">
                    <strong>Steuerbelege Q4 ablegen</strong>
                    <span>Fällig: Freitag · #Privat (Nur für dich sichtbar)</span>
                  </div>
                  <span class="kanban-tag kanban-tag--green">Privat-Tresor</span>
                </div>
              </div>
            `;
          }
        });
      });
    }

    // 4. CTA Button (Verlinkung zum Kontaktformular)
    const inquireBtn = host.querySelector(".js-modal-inquire-trigger");
    if (inquireBtn) {
      inquireBtn.addEventListener("click", () => {
        const title = inquireBtn.getAttribute("data-project-title") || "";
        closeProjectModal();

        const contactSec = document.getElementById("kontakt");
        if (!contactSec) {
          const targetUrl = title
            ? `index.html?projekt=${encodeURIComponent(title)}#kontakt`
            : "index.html#kontakt";
          window.location.href = targetUrl;
          return;
        }

        const modelSelect = document.getElementById("model-select");
        if (modelSelect) {
          modelSelect.value = "Beratung";
        }

        const msgInput = document.getElementById("yas-msg");
        if (msgInput && (!msgInput.value || msgInput.value.trim().length === 0)) {
          msgInput.value = `Hallo Herr Dr. Jung, ich interessiere mich für eine Software-Lösung ähnlich wie "${title}".`;
        }

        contactSec.scrollIntoView({ behavior: "smooth" });
        const nameInput = document.getElementById("yas-name");
        if (nameInput) setTimeout(() => nameInput.focus(), 600);
      });
    }
  }

  function openProjectModal(projectId) {
    const proj = projectsData.find((p) => p.id === projectId);
    if (!proj || !modal || !modalContentHost) return;

    // 5. Tool (WeDoIst Pop-up-Faltblatt): Minimaler Header oben, sofort voller Fokus auf die interaktive Demo, Details erst unten
    if (proj.id === "wedoist-popup") {
      const beforePoints = (proj.beforeAfter?.before?.points || [])
        .map(
          (pt) => `
          <li class="compare-item">
            <span class="compare-item-icon" aria-hidden="true">✕</span>
            <span>${pt}</span>
          </li>
        `
        )
        .join("");

      const afterPoints = (proj.beforeAfter?.after?.points || [])
        .map(
          (pt) => `
          <li class="compare-item">
            <span class="compare-item-icon" aria-hidden="true">✓</span>
            <span>${pt}</span>
          </li>
        `
        )
        .join("");

      modalContentHost.innerHTML = `
        <div class="modal-header-compact">
          <img src="${proj.originalGraphic}" alt="${proj.originalGraphicAlt || proj.title}" class="modal-compact-icon" width="42" height="42" />
          <div class="modal-compact-titles">
            <h3 id="modal-project-title" class="modal-project-title modal-project-title--compact">${proj.title}</h3>
            <p class="modal-project-subtitle modal-project-subtitle--compact">${proj.subtitle}</p>
          </div>
        </div>

        <div class="modal-popup-iframe-wrap">
          <iframe
            src="${proj.demoUrl}"
            title="WeDoIst Interaktives Pop-up-Faltblatt"
            class="modal-popup-iframe"
            loading="eager"
          ></iframe>
        </div>

        <div class="modal-compare-grid modal-compare-grid--below">
          <div class="compare-card compare-card--before">
            <div class="compare-head">
              <span class="compare-title">${proj.beforeAfter?.before?.title || ""}</span>
              <span class="compare-badge compare-badge--before">${proj.beforeAfter?.before?.badge || ""}</span>
            </div>
            <ul class="compare-list">${beforePoints}</ul>
          </div>
          <div class="compare-card compare-card--after">
            <div class="compare-head">
              <span class="compare-title">${proj.beforeAfter?.after?.title || ""}</span>
              <span class="compare-badge compare-badge--after">${proj.beforeAfter?.after?.badge || ""}</span>
            </div>
            <ul class="compare-list">${afterPoints}</ul>
          </div>
        </div>

        <div class="modal-footer-cta">
          <div class="modal-footer-text">
            <h4>Ähnliche Anwendung für deinen Betrieb?</h4>
            <p>Bewährte Abläufe kombiniert mit genau deinen eigenen Modulen.</p>
          </div>
          <button type="button" class="btn btn--primary btn--sm js-modal-inquire-trigger" data-project-title="${proj.title}">
            Ähnliches Projekt anfragen →
          </button>
        </div>
      `;

      bindShowcaseEvents(modalContentHost, proj.id);

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      if (modalCloseBtn) modalCloseBtn.focus();
      return;
    }

    // Dynamischer Aufbau des gesamten Modalinhalts
    let showcaseHtml = "";
    if (proj.id === "doormeasure-pro") {
      showcaseHtml = renderDoorMeasureShowcase();
    } else if (proj.id === "taskpulse-ai") {
      showcaseHtml = renderTaskPulseShowcase();
    } else if (proj.id === "regiolead-radar") {
      showcaseHtml = renderRegioLeadShowcase();
    } else if (proj.id === "wedoist") {
      showcaseHtml = renderWeDoIstShowcase();
    }

    const metricsHtml = (proj.metrics || [])
      .map(
        (m) => `
        <div class="modal-metric-card">
          <div class="modal-metric-top">
            <span class="modal-metric-icon" aria-hidden="true">${m.iconSvg || m.icon || ""}</span>
            <span class="modal-metric-value">${m.value}</span>
          </div>
          <div class="modal-metric-label">${m.label}</div>
          <div class="modal-metric-desc">${m.desc}</div>
        </div>
      `
      )
      .join("");

    const beforePoints = (proj.beforeAfter?.before?.points || [])
      .map(
        (pt) => `
        <li class="compare-item">
          <span class="compare-item-icon" aria-hidden="true">✕</span>
          <span>${pt}</span>
        </li>
      `
      )
      .join("");

    const afterPoints = (proj.beforeAfter?.after?.points || [])
      .map(
        (pt) => `
        <li class="compare-item">
          <span class="compare-item-icon" aria-hidden="true">✓</span>
          <span>${pt}</span>
        </li>
      `
      )
      .join("");

    const featuresHtml = (proj.featureCards || [])
      .map(
        (f) => `
        <div class="modal-feature-card">
          <div class="modal-feature-icon" aria-hidden="true">${f.iconSvg || f.icon || ""}</div>
          <div class="modal-feature-body">
            <h5>${f.title}</h5>
            <p>${f.desc}</p>
          </div>
        </div>
      `
      )
      .join("");

    modalContentHost.innerHTML = `
      <!-- Header -->
      <div class="modal-header-block">
        <div class="modal-badge-row">
          <span class="project-category-tag">
            <span>${proj.category}</span>
          </span>
          <span class="status-badge status-badge--live">
            <span class="status-dot status-dot--live" aria-hidden="true"></span> Praxisprojekt
          </span>
          <span class="project-platform-tag">${proj.platformBadge || ""}</span>
        </div>
        <h3 id="modal-project-title" class="modal-project-title">${proj.title}</h3>
        <p class="modal-project-subtitle">${proj.subtitle}</p>
      </div>

      <!-- Impact-Kennzahlen (Sofort ins Auge springend) -->
      <div class="modal-metrics-grid">
        ${metricsHtml}
      </div>

      <!-- Interaktives Software-Showcase (Mit Animationen & Live-Mockup) -->
      ${showcaseHtml}

      <!-- Vorher vs. Nachher (Visueller Kontrast statt Textwand) -->
      <div class="modal-compare-grid">
        <div class="compare-card compare-card--before">
          <div class="compare-head">
            <span class="compare-title">${proj.beforeAfter?.before?.title || "Bisheriger Alltag"}</span>
            <span class="compare-badge compare-badge--before">${proj.beforeAfter?.before?.badge || "Ohne App"}</span>
          </div>
          <ul class="compare-list">
            ${beforePoints}
          </ul>
        </div>

        <div class="compare-card compare-card--after">
          <div class="compare-head">
            <span class="compare-title">${proj.beforeAfter?.after?.title || "Mit passender Software"}</span>
            <span class="compare-badge compare-badge--after">${proj.beforeAfter?.after?.badge || "Direkt erfasst"}</span>
          </div>
          <ul class="compare-list">
            ${afterPoints}
          </ul>
        </div>
      </div>

      <!-- Kernfunktionen & Highlights -->
      <div class="modal-features-section">
        <h4 class="modal-section-title">
          Wichtige Funktionen im Überblick
        </h4>
        <div class="modal-features-grid">
          ${featuresHtml}
        </div>
      </div>

      <!-- Footer CTA -->
      <div class="modal-footer-cta">
        <div class="modal-footer-text">
          <h4>Ähnliches Werkzeug für deinen Betrieb gewünscht?</h4>
          <p>Auf deine betrieblichen Abläufe abgestimmt, lokal lauffähig, ohne laufende Lizenzgebühren.</p>
        </div>
        <button type="button" class="btn btn--primary btn--sm js-modal-inquire-trigger" data-project-title="${proj.title}">
          Ähnliches Projekt anfragen →
        </button>
      </div>
    `;

    bindShowcaseEvents(modalContentHost, proj.id);

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-project]");
    if (trigger) {
      openProjectModal(trigger.getAttribute("data-open-project"));
      return;
    }

    if (modal && e.target === modal) {
      closeProjectModal();
    }
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
      closeProjectModal();
    }
  });

  /* ------------------------------------------------------------------------
     5. Vorauswahl im Kontaktformular & Netlify Forms Absendung
     ------------------------------------------------------------------------ */
  const modelSelect = document.getElementById("model-select");
  const msgTextarea = document.getElementById("yas-msg");

  const urlParams = new URLSearchParams(window.location.search);
  const projektParam = urlParams.get("projekt");
  const modellParam = urlParams.get("modell");

  if (modellParam && modelSelect) {
    const hasMatch = Array.from(modelSelect.options).some((opt) => opt.value === modellParam);
    if (hasMatch) {
      modelSelect.value = modellParam;
    }
  }

  if (projektParam && msgTextarea && (!msgTextarea.value || msgTextarea.value.trim().length === 0)) {
    msgTextarea.value = `Hallo Herr Dr. Jung, ich interessiere mich für eine Software-Lösung ähnlich wie "${projektParam}".`;
  }

  document.querySelectorAll("[data-select-model]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-select-model");
      if (modelSelect && val) {
        modelSelect.value = val;
      }
    });
  });

  const TARGET_EMAIL = "manuel.jung@young-solutions.de";
  const forms = document.querySelectorAll(".js-inquiry-form");

  forms.forEach((form) => {
    form.dataset.renderedAt = Date.now().toString();

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const feedback = form.querySelector(".form-feedback");
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : "";

      // 1. Cookie-freier Honeypot-Check
      const honeyVal = (form.querySelector('[name="bot-field"]')?.value || "").trim();
      if (honeyVal) {
        if (feedback) {
          feedback.textContent = "Vielen Dank für deine Nachricht.";
          feedback.classList.add("is-visible");
        }
        form.reset();
        return;
      }

      // 2. Cookie-freier Zeit-Check (< 1,2 Sek.)
      const renderedAt = parseInt(form.dataset.renderedAt || "0", 10);
      if (renderedAt && Date.now() - renderedAt < 1200) {
        if (feedback) {
          feedback.textContent = "Vielen Dank für deine Nachricht.";
          feedback.classList.add("is-visible");
        }
        form.reset();
        return;
      }

      const nameVal = (form.querySelector('[name="name"]')?.value || "").trim();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Wird gesendet …";
      }

      try {
        const formData = new FormData(form);
        if (!formData.get("form-name")) {
          formData.append("form-name", form.getAttribute("name") || "yas-kontakt");
        }

        const response = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(formData).toString()
        });

        if (response.ok) {
          if (feedback) {
            feedback.innerHTML = `Vielen Dank, <strong>${nameVal || "dir"}</strong>. Deine Anfrage ist eingegangen. Ich melde mich persönlich bei dir.`;
            feedback.classList.add("is-visible");
          }
          form.reset();
          form.dataset.renderedAt = Date.now().toString();
        } else {
          throw new Error("Status " + response.status);
        }
      } catch {
        if (feedback) {
          feedback.innerHTML = `Vielen Dank, <strong>${nameVal || "dir"}</strong>. Deine Anfrage wurde vorgemerkt. Bei Rückfragen erreichst du mich direkt unter <strong>${TARGET_EMAIL}</strong>.`;
          feedback.classList.add("is-visible");
        }
        form.reset();
        form.dataset.renderedAt = Date.now().toString();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  });
});
