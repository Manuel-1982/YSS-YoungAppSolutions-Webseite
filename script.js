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
     3. Sektion 2: Interaktives 3D-Querschnitt-Haus („Chaos → Autopilot“)
     ------------------------------------------------------------------------ */
  const ahStage = document.getElementById("ah-stage");
  if (ahStage) {
    const ahViewport = document.getElementById("ah-viewport");
    const ahRig = document.getElementById("ah-rig");
    const ahShell = document.getElementById("ah-shell");
    const ahSheen = document.getElementById("ah-sheen");
    const ahFxCanvas = document.getElementById("ah-fx-canvas");
    const ahWaveHandle = document.getElementById("ah-wave-handle");
    const ahSlider = document.getElementById("ah-wave-slider");
    const ahToggleBtn = document.getElementById("ah-toggle-btn");
    const ahToggleLabel = document.getElementById("ah-toggle-label");
    const ahLiveBar = document.getElementById("ah-live-bar");
    const ahLiveHeadline = document.getElementById("ah-live-headline");
    const ahDetailTag = document.getElementById("ah-detail-tag");
    const ahDetailText = document.getElementById("ah-detail-text");
    const ahRooms = Array.from(ahStage.querySelectorAll(".ah-room"));
    const ahMobileChips = Array.from(ahStage.querySelectorAll(".ah-mchip"));

    const ROOM_INFO = {
      living: {
        tag: "Wohnzimmer · Energie & Klima",
        text: "Smarte Fenster- und Heizungs-Automationen regeln die Temperatur sofort herunter, sobald gelüftet wird – ganz ohne App-Gefummel.",
        hours: 1.0
      },
      family: {
        tag: "Flur / Familie · Termine & Chats",
        text: "Ein kleiner KI-Assistent zieht Termine aus Gruppen-Chats und Fotos automatisch zusammen und trägt sie sauber in den gemeinsamen Kalender ein.",
        hours: 1.2
      },
      workshop: {
        tag: "Werkstatt · Firmen-Wissen",
        text: "Ein eigenes Firmen-Wissen-Tool beantwortet Rückfragen direkt aus deinen PDF-Handbüchern – sekundenschnell auf dem Smartphone.",
        hours: 1.6
      },
      office: {
        tag: "Büro · Angebots-Prüfung",
        text: "Automatischer Beleg- und Angebotsabgleich vergleicht Lieferscheine, Preise und Mengen in Sekunden und markiert jede Abweichung sofort.",
        hours: 1.7
      },
      garage: {
        tag: "Garage · Fristen & Wartung",
        text: "Ein Fristen-Radar überwacht TÜV, UVV und Wartungsintervalle für alle Fahrzeuge und erinnert rechtzeitig mit fertiger Termin-Vorlage.",
        hours: 1.0
      }
    };

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer =
      window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

    // Exakte linke/rechte Hausfassade im 1376x768 3D-Diorama (0 % -> 13.5 %, 100 % -> 86.5 %)
    const HOUSE_X_MIN = 13.5;
    const HOUSE_X_MAX = 86.5;

    const ahToggleIcon = ahToggleBtn?.querySelector(".ah-toggle-icon");

    let wavePct = 100;
    let waveXFrac = HOUSE_X_MAX / 100;
    let loopRunning = !prefersReducedMotion;
    let loopRaf = 0;
    let loopVisible = true;
    let loopDirection = -1; // startet im Autopilot (100 %) und fährt sanft nach 0 % und wieder zurück
    let loopPauseUntil = 0;
    let loopLastTs = 0;

    // Ruhige Geschwindigkeit: ca. 4,6 Sek. pro kompletter Durchfahrt + kurze Atempause an den Enden
    const LOOP_SPEED_PCT_PER_SEC = 22;
    const END_HOLD_AUTO_MS = 1350;
    const END_HOLD_CHAOS_MS = 950;

    const updateToggleUI = () => {
      if (ahToggleLabel) {
        ahToggleLabel.textContent = loopRunning ? "Autopilot pausieren" : "Autopilot starten";
      }
      if (ahToggleIcon) {
        ahToggleIcon.textContent = loopRunning ? "❚❚" : "▶";
      }
    };

    const stopAutoLoop = () => {
      loopRunning = false;
      if (loopRaf) {
        cancelAnimationFrame(loopRaf);
        loopRaf = 0;
      }
      updateToggleUI();
    };

    const tickAutoLoop = (now) => {
      if (!loopRunning || !loopVisible) {
        loopRaf = 0;
        return;
      }
      if (!loopLastTs) loopLastTs = now;
      const dt = Math.min(0.05, (now - loopLastTs) / 1000);
      loopLastTs = now;

      if (now >= loopPauseUntil) {
        // Sanfte Abbremsung an beiden Rändern für butterweiches Hin- und Herfahren
        const edgeFactor = 0.42 + 0.58 * Math.sin((wavePct / 100) * Math.PI);
        const step = LOOP_SPEED_PCT_PER_SEC * edgeFactor * dt * loopDirection;
        let next = wavePct + step;

        if (next <= 0) {
          next = 0;
          loopDirection = 1;
          loopPauseUntil = now + END_HOLD_CHAOS_MS;
        } else if (next >= 100) {
          next = 100;
          loopDirection = -1;
          loopPauseUntil = now + END_HOLD_AUTO_MS;
        }
        setWavePct(next);
      }

      loopRaf = requestAnimationFrame(tickAutoLoop);
    };

    const startAutoLoop = (initialHoldMs = 0) => {
      if (prefersReducedMotion) return;
      loopRunning = true;
      loopLastTs = 0;
      loopPauseUntil = initialHoldMs > 0 ? performance.now() + initialHoldMs : 0;
      if (wavePct <= 1) loopDirection = 1;
      else if (wavePct >= 99) loopDirection = -1;
      updateToggleUI();
      if (loopVisible && !loopRaf) {
        loopRaf = requestAnimationFrame(tickAutoLoop);
      }
    };

    const selectRoomByKey = (key) => {
      const info = ROOM_INFO[key];
      if (!info) return;

      ahRooms.forEach((r) => {
        const active = r.getAttribute("data-room") === key;
        r.classList.toggle("is-selected", active);
        r.setAttribute("aria-pressed", active ? "true" : "false");
      });
      ahMobileChips.forEach((chip) => {
        chip.classList.toggle("is-selected", chip.getAttribute("data-room-chip") === key);
      });

      if (ahDetailTag) ahDetailTag.textContent = info.tag;
      if (ahDetailText) ahDetailText.textContent = info.text;
    };

    const setWavePct = (rawPct) => {
      const pct = Math.max(0, Math.min(100, Number(rawPct) || 0));
      wavePct = pct;
      const mappedX = HOUSE_X_MIN + (pct / 100) * (HOUSE_X_MAX - HOUSE_X_MIN);
      waveXFrac = mappedX / 100;

      ahStage.style.setProperty("--wave-pct", `${pct.toFixed(2)}%`);
      ahStage.style.setProperty("--wave-x", `${mappedX.toFixed(2)}%`);

      if (ahSlider && Math.abs(parseFloat(ahSlider.value) - pct) > 0.25) {
        ahSlider.value = pct.toFixed(1);
      }

      let automatedCount = 0;

      ahRooms.forEach((room) => {
        const threshold = Number(room.getAttribute("data-threshold")) || 50;
        const isAuto = pct >= threshold;
        const key = room.getAttribute("data-room");
        room.classList.toggle("is-auto", isAuto);

        const dotIcon = room.querySelector(".ah-room-dot-icon");
        if (dotIcon) dotIcon.textContent = isAuto ? "✓" : "!";

        const chip = ahMobileChips.find((c) => c.getAttribute("data-room-chip") === key);
        if (chip) chip.classList.toggle("is-auto", isAuto);

        if (isAuto) {
          automatedCount += 1;
        }
      });

      if (ahLiveBar && ahLiveHeadline) {
        if (automatedCount === 0) {
          ahLiveBar.setAttribute("data-state", "chaos");
          ahLiveHeadline.textContent = "0 von 5 nervigen und aufhaltenden Arbeiten schneller erledigt";
        } else if (automatedCount < ahRooms.length) {
          ahLiveBar.setAttribute("data-state", "mid");
          ahLiveHeadline.textContent = `${automatedCount} von 5 nervigen und aufhaltenden Arbeiten schneller erledigt`;
        } else {
          ahLiveBar.setAttribute("data-state", "auto");
          ahLiveHeadline.textContent = "5 von 5 nervigen und aufhaltenden Arbeiten schneller erledigt ✓";
        }
      }
    };

    // 1. Direkter Slider unter dem Haus (pausiert Auto-Fahrt für manuelle Kontrolle)
    if (ahSlider) {
      ahSlider.addEventListener("input", () => {
        stopAutoLoop();
        setWavePct(parseFloat(ahSlider.value));
      });
    }

    // 2. Toggle-Button („Autopilot pausieren“ / „Autopilot starten“)
    if (ahToggleBtn) {
      ahToggleBtn.addEventListener("click", () => {
        if (loopRunning) {
          stopAutoLoop();
        } else {
          startAutoLoop(0);
        }
      });
    }

    // 3. Direktes Ziehen am leuchtenden Wellen-Griff im 3D-Haus (Maus & Touch)
    if (ahWaveHandle && ahShell) {
      let draggingWave = false;
      let wavePointerId = null;

      const updateFromClientX = (clientX) => {
        const rect = ahShell.getBoundingClientRect();
        if (rect.width <= 0) return;
        const relPct = ((clientX - rect.left) / rect.width) * 100;
        const mappedPct = ((relPct - HOUSE_X_MIN) / (HOUSE_X_MAX - HOUSE_X_MIN)) * 100;
        setWavePct(mappedPct);
      };

      ahWaveHandle.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        stopAutoLoop();
        draggingWave = true;
        wavePointerId = e.pointerId;
        ahStage.classList.add("is-dragging");
        try {
          ahWaveHandle.setPointerCapture(e.pointerId);
        } catch {}
        updateFromClientX(e.clientX);
      });

      ahWaveHandle.addEventListener("pointermove", (e) => {
        if (!draggingWave || e.pointerId !== wavePointerId) return;
        updateFromClientX(e.clientX);
      });

      const endWaveDrag = (e) => {
        if (!draggingWave || (wavePointerId !== null && e.pointerId !== wavePointerId)) return;
        draggingWave = false;
        wavePointerId = null;
        ahStage.classList.remove("is-dragging");
        try {
          ahWaveHandle.releasePointerCapture(e.pointerId);
        } catch {}
      };

      ahWaveHandle.addEventListener("pointerup", endWaveDrag);
      ahWaveHandle.addEventListener("pointercancel", endWaveDrag);
    }

    // 4. Raum-Klick (im 3D-Haus & auf mobilen Chips): Hervorhebung + 1-Satz-Lösungszeile
    ahRooms.forEach((room) => {
      room.addEventListener("click", () => {
        selectRoomByKey(room.getAttribute("data-room"));
      });
    });
    ahMobileChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        selectRoomByKey(chip.getAttribute("data-room-chip"));
      });
    });

    // 5. Subtile 3D-Maus-Parallax-Kippung + Studio-Lichtglanz (nur Desktop)
    if (ahViewport && ahRig && !prefersReducedMotion && !isCoarsePointer) {
      let targetTiltX = 0;
      let targetTiltY = 0;
      let smoothTiltX = 0;
      let smoothTiltY = 0;
      let tiltRaf = 0;

      const tickTilt = () => {
        smoothTiltX += (targetTiltX - smoothTiltX) * 0.1;
        smoothTiltY += (targetTiltY - smoothTiltY) * 0.1;
        ahRig.style.setProperty("--tilt-x", `${smoothTiltX.toFixed(2)}deg`);
        ahRig.style.setProperty("--tilt-y", `${smoothTiltY.toFixed(2)}deg`);
        if (
          Math.abs(targetTiltX - smoothTiltX) > 0.03 ||
          Math.abs(targetTiltY - smoothTiltY) > 0.03
        ) {
          tiltRaf = requestAnimationFrame(tickTilt);
        } else {
          tiltRaf = 0;
        }
      };

      const startTiltLoop = () => {
        if (!tiltRaf) tiltRaf = requestAnimationFrame(tickTilt);
      };

      ahViewport.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const rect = ahViewport.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const rx = (e.clientX - rect.left) / rect.width;
        const ry = (e.clientY - rect.top) / rect.height;
        targetTiltY = (rx - 0.5) * 11; // max ±5.5°
        targetTiltX = -(ry - 0.5) * 7; // max ±3.5°
        if (ahSheen) {
          ahSheen.style.setProperty("--sheen-x", `${(rx * 100).toFixed(1)}%`);
          ahSheen.style.setProperty("--sheen-y", `${(ry * 100).toFixed(1)}%`);
        }
        startTiltLoop();
      });

      ahViewport.addEventListener("pointerleave", () => {
        targetTiltX = 0;
        targetTiltY = 0;
        startTiltLoop();
      });
    }

    // 6. Echtzeit-60-FPS-Canvas für lebendiges 3D-Licht, Scanstrahl, Zugluft & Wellen-Funken
    if (ahFxCanvas && !prefersReducedMotion) {
      const ctx = ahFxCanvas.getContext("2d");
      if (ctx) {
        let fxVisible = false;
        let fxRaf = 0;

        // Eis-Zugluft-Partikel (Wohnzimmer Chaos)
        const frostParticles = Array.from({ length: 18 }, (_, i) => ({
          x: 0.17 + (i / 18) * 0.25,
          y: 0.31 + ((i * 37) % 100) / 100 * 0.14,
          vx: 0.00055 + ((i % 5) * 0.00014),
          r: 1.4 + (i % 3) * 0.7,
          phase: i * 0.8
        }));

        // Warme goldene & smaragdgrüne Licht-Funken entlang der Autopilot-Welle
        const waveSparks = Array.from({ length: 24 }, (_, i) => ({
          y: 0.18 + (i / 24) * 0.72,
          offsetX: ((i * 19) % 100) / 100,
          vy: -0.00045 - ((i % 4) * 0.00018),
          r: 1.1 + (i % 3) * 0.75,
          hue: i % 2 === 0 ? "56, 189, 248" : "52, 211, 153",
          phase: i * 0.65
        }));

        const resizeCanvas = () => {
          const rect = ahFxCanvas.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const targetW = Math.round(rect.width * dpr);
          const targetH = Math.round(rect.height * dpr);
          if (ahFxCanvas.width !== targetW || ahFxCanvas.height !== targetH) {
            ahFxCanvas.width = targetW;
            ahFxCanvas.height = targetH;
          }
        };

        const drawRadialGlow = (x, y, radius, rgbaInner) => {
          const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
          grad.addColorStop(0, rgbaInner);
          grad.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        };

        const renderFx = (now) => {
          if (!fxVisible) {
            fxRaf = 0;
            return;
          }
          resizeCanvas();
          const w = ahFxCanvas.width;
          const h = ahFxCanvas.height;
          if (w > 0 && h > 0) {
            ctx.clearRect(0, 0, w, h);
            const t = now * 0.001;
            const wavePx = waveXFrac * w;

            ctx.save();
            ctx.globalCompositeOperation = "screen";

            // Sanft atmendes warmes Laternenlicht links & rechts außen
            const lampPulse = 0.22 + 0.06 * Math.sin(t * 2.1);
            drawRadialGlow(w * 0.061, h * 0.642, w * 0.055, `rgba(255, 210, 125, ${lampPulse})`);
            drawRadialGlow(w * 0.946, h * 0.642, w * 0.055, `rgba(255, 210, 125, ${lampPulse})`);

            // CHAOS-SEITE (rechts der Welle): lebende Alarm- & Zugluft-Effekte
            ctx.save();
            ctx.beginPath();
            ctx.rect(wavePx, 0, Math.max(0, w - wavePx), h);
            ctx.clip();

            // 1. Wohnzimmer Chaos: Zugluft-Partikel + pulsierender Heizkörper-Glanz
            const radPulse = 0.26 + 0.14 * Math.sin(t * 4.2);
            drawRadialGlow(w * 0.263, h * 0.452, w * 0.068, `rgba(255, 82, 46, ${radPulse})`);
            frostParticles.forEach((p) => {
              p.x += p.vx;
              if (p.x > 0.44) p.x = 0.175;
              const py = p.y + Math.sin(t * 3 + p.phase) * 0.008;
              const alpha = Math.sin(((p.x - 0.175) / 0.265) * Math.PI) * 0.65;
              ctx.fillStyle = `rgba(186, 230, 253, ${Math.max(0, alpha).toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(p.x * w, py * h, p.r * (w / 900), 0, Math.PI * 2);
              ctx.fill();
            });

            // 2. Werkstatt Chaos: pulsierendes rotes Kessel-Alarmlicht
            const alarmPulse = 0.22 + 0.22 * (0.5 + 0.5 * Math.sin(t * 6.2));
            drawRadialGlow(w * 0.224, h * 0.72, w * 0.08, `rgba(239, 68, 68, ${alarmPulse})`);

            // 3. Büro Chaos: nervös pulsierender Warn-Orb
            const orbPulse = 0.24 + 0.18 * (0.5 + 0.5 * Math.sin(t * 5.2));
            drawRadialGlow(w * 0.498, h * 0.688, w * 0.055, `rgba(248, 113, 113, ${orbPulse})`);

            // 4. Garage Chaos: pulsierendes Warnlicht über dem Transporter
            const garPulse = 0.2 + 0.18 * (0.5 + 0.5 * Math.sin(t * 4.8 + 1.1));
            drawRadialGlow(w * 0.735, h * 0.615, w * 0.075, `rgba(239, 68, 68, ${garPulse})`);

            ctx.restore();

            // AUTOPILOT-SEITE (links der Welle): ruhiges warmes Licht, Scan-Strahl & Radar-Puls
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, Math.max(0, wavePx), h);
            ctx.clip();

            // 1. Wohnzimmer Autopilot: warmes Stehlampen-Atmen
            const warmPulse = 0.16 + 0.05 * Math.sin(t * 1.7);
            drawRadialGlow(w * 0.468, h * 0.36, w * 0.085, `rgba(253, 224, 145, ${warmPulse})`);

            // 2. Büro Autopilot: laufender smaragdgrüner Präzisions-Scan-Strahl
            const scanY = h * (0.64 + 0.11 * (0.5 + 0.5 * Math.sin(t * 2.4)));
            const scanGrad = ctx.createLinearGradient(w * 0.42, scanY, w * 0.57, scanY);
            scanGrad.addColorStop(0, "rgba(16, 185, 129, 0)");
            scanGrad.addColorStop(0.5, "rgba(52, 211, 153, 0.85)");
            scanGrad.addColorStop(1, "rgba(16, 185, 129, 0)");
            ctx.strokeStyle = scanGrad;
            ctx.lineWidth = Math.max(1.5, w * 0.0022);
            ctx.beginPath();
            ctx.moveTo(w * 0.425, scanY);
            ctx.lineTo(w * 0.568, scanY);
            ctx.stroke();
            drawRadialGlow(w * 0.496, scanY, w * 0.04, "rgba(52, 211, 153, 0.16)");

            // 3. Garage Autopilot: sanft pulsierender smaragdgrüner Boden-Radar-Glanz
            const radarPulse = 0.14 + 0.09 * (0.5 + 0.5 * Math.sin(t * 2.2));
            drawRadialGlow(w * 0.735, h * 0.84, w * 0.09, `rgba(52, 211, 153, ${radarPulse})`);

            ctx.restore();

            // LEUCHTENDE PARTIKEL-FUNKEN AN DER AUTOPILOT-WELLE
            waveSparks.forEach((s) => {
              s.y += s.vy;
              if (s.y < 0.16) s.y = 0.88;
              const drift = Math.sin(t * 2.5 + s.phase) * w * 0.012 - s.offsetX * w * 0.028;
              const sx = wavePx + drift;
              const sy = s.y * h;
              const alpha = (0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 4 + s.phase))) * (1 - s.offsetX * 0.6);
              ctx.fillStyle = `rgba(${s.hue}, ${alpha.toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(sx, sy, s.r * (w / 950), 0, Math.PI * 2);
              ctx.fill();
            });

            ctx.restore();
          }

          fxRaf = requestAnimationFrame(renderFx);
        };

        if ("IntersectionObserver" in window) {
          const fxObserver = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                fxVisible = entry.isIntersecting;
                if (fxVisible && !fxRaf) {
                  fxRaf = requestAnimationFrame(renderFx);
                }
              });
            },
            { threshold: 0.05 }
          );
          fxObserver.observe(ahStage);
        } else {
          fxVisible = true;
          fxRaf = requestAnimationFrame(renderFx);
        }
      }
    }

    // 7. Autopilot ist von Anfang an aktiv und fährt ruhig hin und her (pausiert nur außerhalb des Sichtfelds)
    setWavePct(100);
    updateToggleUI();

    if (!prefersReducedMotion) {
      if ("IntersectionObserver" in window) {
        const loopObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              loopVisible = entry.isIntersecting;
              if (loopVisible && loopRunning && !loopRaf) {
                loopLastTs = 0;
                loopRaf = requestAnimationFrame(tickAutoLoop);
              }
            });
          },
          { threshold: 0.05 }
        );
        loopObserver.observe(ahStage);
      }
      startAutoLoop(700);
    }
  }

  /* ------------------------------------------------------------------------
     4. Sektion 3: Dynamisches Rendering der Projekte (aus js/projects.js) & Interaktives Modal
     ------------------------------------------------------------------------ */
  const projectsGrid = document.getElementById("projects-grid");
  const projectsData = Array.isArray(window.YAS_PROJECTS) ? window.YAS_PROJECTS : [];
  const modal = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalContentHost = document.getElementById("modal-content-host");

  let activeModalCleanup = null;

  function renderCardVisual(projId) {
    if (projId === "doormeasure-pro") {
      return `
        <div class="card-stage card-stage--door card-stage--door3d">
          <div class="card-stage__topbar">
            <div class="mockup-dots"><span class="mockup-dot mockup-dot--red"></span><span class="mockup-dot mockup-dot--yellow"></span><span class="mockup-dot mockup-dot--green"></span></div>
            <span class="card-stage__win-title">DoorMeasure Pro · 3D-CAD</span>
            <span class="card-stage__pill card-stage__pill--green"><span class="mockup-live-dot"></span> DIN 18101</span>
          </div>
          <div class="card-stage__content card-stage__content--door3d">
            <div class="mini-door3d-scene" aria-hidden="true">
              <div class="mini-door3d-floor"></div>
              <div class="mini-door3d-rig">
                <!-- Ebene 1: Rohbau-Mauerwerk -->
                <svg class="mini-door3d-layer mini-door3d-layer--wall" viewBox="0 0 140 116">
                  <defs>
                    <pattern id="miniWallPat" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <line x1="0" y1="0" x2="0" y2="6" stroke="#38BDF8" stroke-opacity="0.32" stroke-width="1"/>
                    </pattern>
                  </defs>
                  <polygon points="10,12 130,12 130,24 10,24" fill="url(#miniWallPat)" stroke="#2A5885" stroke-width="1.2"/>
                  <polygon points="10,24 34,24 34,102 10,102" fill="url(#miniWallPat)" stroke="#2A5885" stroke-width="1.2"/>
                  <polygon points="106,24 130,24 130,102 106,102" fill="url(#miniWallPat)" stroke="#2A5885" stroke-width="1.2"/>
                  <line x1="34" y1="24" x2="34" y2="102" stroke="#38BDF8" stroke-opacity="0.55" stroke-width="1"/>
                  <line x1="106" y1="24" x2="106" y2="102" stroke="#38BDF8" stroke-opacity="0.55" stroke-width="1"/>
                </svg>

                <!-- Ebene 2: Umfassungszarge -->
                <svg class="mini-door3d-layer mini-door3d-layer--frame" viewBox="0 0 140 116">
                  <path d="M34,24 H106 V102 H97 V33 H43 V102 H34 Z" fill="rgba(22, 58, 102, 0.82)" stroke="#38BDF8" stroke-width="1.5"/>
                  <line x1="34" y1="24" x2="43" y2="33" stroke="#7DD3FC" stroke-width="1"/>
                  <line x1="106" y1="24" x2="97" y2="33" stroke="#7DD3FC" stroke-width="1"/>
                  <line x1="18" y1="62" x2="34" y2="62" stroke="#FBBF24" stroke-width="1.3"/>
                  <circle cx="34" cy="62" r="2" fill="#FBBF24"/>
                </svg>

                <!-- Ebene 3: Halbtransparentes Türblatt -->
                <svg class="mini-door3d-layer mini-door3d-layer--leaf" viewBox="0 0 140 116">
                  <rect x="42" y="32" width="56" height="69" rx="1.5" fill="rgba(79, 70, 229, 0.34)" stroke="#A5B4FC" stroke-width="1.4"/>
                  <rect x="48" y="39" width="44" height="55" rx="1" fill="none" stroke="#C7D2FE" stroke-opacity="0.32" stroke-width="0.9"/>
                  <circle cx="89" cy="67" r="2.2" fill="#F8FAFC"/>
                  <line x1="89" y1="67" x2="82" y2="67" stroke="#F8FAFC" stroke-width="1.8" stroke-linecap="round"/>
                  <line x1="40" y1="44" x2="46" y2="44" stroke="#38BDF8" stroke-width="1.6"/>
                  <line x1="40" y1="86" x2="46" y2="86" stroke="#38BDF8" stroke-width="1.6"/>
                </svg>

                <!-- Ebene 4: Grüne OKFF-Laserlinie & Messpunkte -->
                <svg class="mini-door3d-layer mini-door3d-layer--laser" viewBox="0 0 140 116">
                  <line x1="4" y1="102" x2="136" y2="102" stroke="#34D399" stroke-width="2" stroke-linecap="round" class="mini-door3d-okff"/>
                  <line x1="34" y1="28" x2="106" y2="28" stroke="#34D399" stroke-width="1.1" stroke-dasharray="3,2"/>
                  <circle cx="106" cy="28" r="2.8" fill="#34D399"/>
                  <rect x="50" y="13" width="40" height="11" rx="2.5" fill="#06121F" stroke="#34D399" stroke-width="0.9"/>
                  <text x="70" y="21" fill="#34D399" font-size="6.8" font-weight="800" text-anchor="middle">885 mm</text>
                </svg>
              </div>
            </div>

            <div class="mini-door3d-hud">
              <div class="mini-door3d-ampel" aria-label="Toleranz-Ampel Grün">
                <div class="mini-door3d-leds">
                  <span class="mini-ampel-dot mini-ampel-dot--red"></span>
                  <span class="mini-ampel-dot mini-ampel-dot--yellow"></span>
                  <span class="mini-ampel-dot mini-ampel-dot--green is-on"></span>
                </div>
                <span class="mini-door3d-status">✓ OPTIMAL</span>
              </div>
              <div class="mini-stat-line"><span>Zargenfalz</span><strong>841 × 1983</strong></div>
              <div class="mini-stat-line"><span>Wandstärke</span><strong>145 mm</strong></div>
              <div class="mini-pdf-badge">3D-Laser &amp; PDF bereit</div>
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

    if (projId === "papercraft") {
      return `
        <div class="card-stage card-stage--papercraft">
          <div class="card-stage__topbar card-stage__topbar--win11">
            <img src="assets/papercraft-logo.svg" alt="PaperCraft Logo" class="pc-win-logo" width="22" height="22" loading="lazy" />
            <span class="card-stage__win-title">PaperCraft · Ordnung für jede Datei</span>
            <span class="card-stage__pill card-stage__pill--pc-light"><span class="mockup-live-dot"></span> Lokal</span>
          </div>
          <div class="card-stage__content card-stage__content--papercraft">
            <div class="mini-pc-scene" aria-hidden="true">
              <div class="mini-pc-desk-shadow"></div>
              <div class="mini-pc-rig">
                <!-- Links: 3 weiße A4-Mini-PDFs mit rotem PDF-Badge & Eselsohr -->
                <div class="mini-pc-stack">
                  <div class="mini-pc-pdf mini-pc-pdf--1">
                    <span class="mini-pc-pdf-tag">PDF</span>
                    <span class="mini-pc-pdf-lines"><i></i><i></i></span>
                    <span class="mini-pc-pdf-name">img_0001.pdf</span>
                  </div>
                  <div class="mini-pc-pdf mini-pc-pdf--2">
                    <span class="mini-pc-pdf-tag">PDF</span>
                    <span class="mini-pc-pdf-lines"><i></i><i class="is-iban"></i></span>
                    <span class="mini-pc-pdf-name">scan_0003.pdf</span>
                  </div>
                  <div class="mini-pc-pdf mini-pc-pdf--3">
                    <span class="mini-pc-pdf-tag">PDF</span>
                    <span class="mini-pc-pdf-lines"><i></i><i></i></span>
                    <span class="mini-pc-pdf-name">foto_0005.pdf</span>
                  </div>
                </div>

                <!-- Mitte: Eine schlichte helle Glas-Prüfscheibe -->
                <div class="mini-pc-gate">
                  <span class="mini-pc-gate-shield" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
                  </span>
                  <span class="mini-pc-gate-scan"></span>
                  <span class="mini-pc-gate-label">Analyse &amp; Schutz</span>
                </div>

                <!-- Rechts: Gelbe Windows-11-3D-Ordner -->
                <div class="mini-pc-archive">
                  <div class="mini-pc-winfolders">
                    <div class="mini-pc-wfolder">
                      <span class="mini-pc-wfolder-tab"></span>
                      <span class="mini-pc-wfolder-paper"></span>
                      <span class="mini-pc-wfolder-front">Alltag</span>
                    </div>
                    <div class="mini-pc-wfolder">
                      <span class="mini-pc-wfolder-tab"></span>
                      <span class="mini-pc-wfolder-paper"></span>
                      <span class="mini-pc-wfolder-front">Rechnungen</span>
                    </div>
                    <div class="mini-pc-wfolder mini-pc-wfolder--new">
                      <span class="mini-pc-wfolder-tab"></span>
                      <span class="mini-pc-wfolder-front">+ Neu</span>
                    </div>
                  </div>
                  <div class="mini-pc-badge">6.200+ ORDNER · 1-KLICK-UNDO</div>
                </div>
              </div>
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
              <span class="mini-world-tag">Kern: Quick-Add &amp; Organisation</span>
              <div class="mini-quickadd-pill">
                <code>#Montage</code> <code>@VorOrt</code> <code>p1</code> <code>!ai:bereit</code>
              </div>
              <div class="mini-core-checks">
                <span>✓ NLP Quick-Add &amp; Diktat</span>
                <span>✓ Liste, Kanban &amp; Einfach-Modus</span>
                <span>✓ 0 ms Offline-First &amp; Sync</span>
              </div>
            </div>
            <div class="mini-world-plus" aria-hidden="true">+</div>
            <div class="mini-world-box mini-world-box--custom">
              <span class="mini-world-tag mini-world-tag--accent">Smart + Sicher</span>
              <div class="mini-mod-switch"><span class="mini-toggle-on"></span> KI-Command-Center</div>
              <div class="mini-mod-switch"><span class="mini-toggle-on"></span> Geofencing &amp; Foto-Sparer</div>
              <div class="mini-mod-switch"><span class="mini-toggle-on"></span> Todoist-Import &amp; Snapshots</div>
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
        : proj.id === "doormeasure-pro"
          ? "project-card project-card--door3d"
          : proj.id === "papercraft"
            ? "project-card project-card--papercraft"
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
      <div class="modal-showcase modal-showcase--door3d" id="door-showcase">
        <div class="mockup-header">
          <div class="mockup-dots">
            <span class="mockup-dot mockup-dot--red"></span>
            <span class="mockup-dot mockup-dot--yellow"></span>
            <span class="mockup-dot mockup-dot--green"></span>
          </div>
          <span class="mockup-title">DoorMeasure Pro · 3D-CAD &amp; Praxis-Workflow</span>
          <span class="mockup-live-pill"><span class="mockup-live-dot"></span> 3D-Live</span>
        </div>

        <!-- DOMINANTE 3-SCHRITTE-WORKFLOW-BÜHNE MIT HANDWERKER-STRICHMÄNNCHEN -->
        <div class="dm-workflow-header" id="dm-workflow-header" data-step="1" data-tone="green">
          <div class="dm-story-stage" id="dm-story-stage" aria-hidden="true">
            <svg viewBox="0 0 820 124" class="dm-story-svg" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="dmStoryRoad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.22"/>
                  <stop offset="50%" stop-color="#818CF8" stop-opacity="0.45"/>
                  <stop offset="100%" stop-color="#34D399" stop-opacity="0.28"/>
                </linearGradient>
                <linearGradient id="dmHeadlight" x1="0" y1="0.5" x2="1" y2="0.5">
                  <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.55"/>
                  <stop offset="100%" stop-color="#FDE68A" stop-opacity="0"/>
                </linearGradient>
                <filter id="dmStoryGlow" filterUnits="userSpaceOnUse" x="0" y="0" width="820" height="124">
                  <feGaussianBlur stdDeviation="2.2" result="blur"/>
                  <feMerge>
                    <feMergeNode in="blur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              <!-- Feines Blueprint-Grundraster & Fortschritts-Straße -->
              <line x1="20" y1="104" x2="800" y2="104" stroke="url(#dmStoryRoad)" stroke-width="2"/>
              <line x1="170" y1="108" x2="555" y2="108" stroke="#38BDF8" stroke-opacity="0.32" stroke-width="1.2" stroke-dasharray="10,8"/>

              <!-- Zonen-Labels im Hintergrund -->
              <text x="108" y="16" fill="#64748B" font-size="8.5" font-weight="800" letter-spacing="0.12em" text-anchor="middle">BAUSTELLE · KUNDE</text>
              <text x="366" y="16" fill="#475569" font-size="8" font-weight="700" letter-spacing="0.1em" text-anchor="middle">ANFAHRT / SYNC</text>
              <text x="668" y="16" fill="#64748B" font-size="8.5" font-weight="800" letter-spacing="0.12em" text-anchor="middle">BÜRO · SCHREIBTISCH</text>

              <!-- STATION 1: Kunden-Türöffnung links -->
              <g class="dm-story-site-door">
                <rect x="44" y="26" width="54" height="78" fill="rgba(14, 38, 66, 0.72)" stroke="#27507A" stroke-width="1.3"/>
                <rect x="52" y="34" width="38" height="70" fill="#061220" stroke="#38BDF8" stroke-width="1.4"/>
                <line x1="40" y1="104" x2="106" y2="104" stroke="#34D399" stroke-width="2" filter="url(#dmStoryGlow)"/>
                <!-- Blinkende Laser-Messpunkte an der Tür -->
                <circle cx="52" cy="40" r="2.6" class="dm-story-meas-dot dm-story-meas-dot--1"/>
                <circle cx="90" cy="40" r="2.6" class="dm-story-meas-dot dm-story-meas-dot--2"/>
                <circle cx="90" cy="100" r="2.6" class="dm-story-meas-dot dm-story-meas-dot--3"/>
              </g>

              <!-- HANDWERKER-STRICHMÄNNCHEN AUF DER BAUSTELLE (aktiv in Schritt 1) -->
              <g class="dm-story-worker-site" id="dm-story-worker-site">
                <!-- Animierter Laserstrahl vom Handy zur Tür -->
                <line x1="126" y1="59" x2="53" y2="40" class="dm-story-laser-ray dm-story-laser-ray--1" filter="url(#dmStoryGlow)"/>
                <line x1="126" y1="59" x2="90" y2="40" class="dm-story-laser-ray dm-story-laser-ray--2"/>
                <line x1="126" y1="59" x2="90" y2="99" class="dm-story-laser-ray dm-story-laser-ray--3"/>
                <!-- Kopf + Handwerker-Mütze -->
                <circle cx="152" cy="44" r="6.5" fill="#071525" stroke="#E2E8F0" stroke-width="2"/>
                <path d="M144,41 Q152,35 160,41 Z" fill="#38BDF8"/>
                <line x1="141" y1="41" x2="152" y2="41" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/>
                <!-- Körper + Werkzeuggürtel -->
                <line x1="152" y1="50.5" x2="152" y2="78" stroke="#E2E8F0" stroke-width="2.2" stroke-linecap="round"/>
                <line x1="147" y1="70" x2="157" y2="70" stroke="#FBBF24" stroke-width="2.5" stroke-linecap="round"/>
                <!-- Arme + Smartphone/Laser -->
                <polyline points="152,58 139,62 129,59" fill="none" stroke="#E2E8F0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <polyline points="152,58 161,68 157,74" fill="none" stroke="#E2E8F0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="124" y="54" width="6" height="10" rx="1.2" fill="#1E3A8A" stroke="#38BDF8" stroke-width="1.2"/>
                <!-- Beine -->
                <polyline points="152,78 145,91 143,103" fill="none" stroke="#E2E8F0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                <polyline points="152,78 159,91 161,103" fill="none" stroke="#E2E8F0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              </g>

              <!-- ANIMIERTER HANDWERKER-TRANSPORTER (fährt zwischen Baustelle & Büro) -->
              <g class="dm-story-van" id="dm-story-van">
                <!-- Lichtkegel -->
                <polygon points="88,82 142,72 142,102 88,94" fill="url(#dmHeadlight)" class="dm-van-beam"/>
                <!-- Tempo-Linien -->
                <line x1="-22" y1="74" x2="-4" y2="74" stroke="#38BDF8" stroke-opacity="0.65" stroke-width="1.4" stroke-linecap="round"/>
                <line x1="-28" y1="84" x2="-8" y2="84" stroke="#818CF8" stroke-opacity="0.55" stroke-width="1.2" stroke-linecap="round"/>
                <!-- Dachgepäckträger / Leiter -->
                <line x1="6" y1="58" x2="54" y2="58" stroke="#FBBF24" stroke-width="1.8" stroke-linecap="round"/>
                <line x1="14" y1="58" x2="14" y2="62" stroke="#94A3B8" stroke-width="1.3"/>
                <line x1="46" y1="58" x2="46" y2="62" stroke="#94A3B8" stroke-width="1.3"/>
                <!-- Transporter-Karosserie -->
                <path d="M4,63 H60 L74,74 H88 Q92,74 92,79 V94 H4 Z" fill="#0E243B" stroke="#38BDF8" stroke-width="1.7" stroke-linejoin="round"/>
                <!-- Seitenstreifen -->
                <line x1="10" y1="84" x2="56" y2="84" stroke="#4F46E5" stroke-width="2.2" stroke-linecap="round"/>
                <!-- Fahrerhaus-Fenster + Strichmännchen am Steuer -->
                <path d="M61,67 H71 L79,75 H61 Z" fill="#061220" stroke="#7DD3FC" stroke-width="1.1"/>
                <circle cx="67" cy="71.5" r="2.6" fill="#E2E8F0"/>
                <!-- Scheinwerfer -->
                <rect x="88" y="81" width="4" height="5" rx="1" fill="#FDE68A"/>
                <!-- Drehende Räder -->
                <g class="dm-van-wheel" transform="translate(22, 95)">
                  <circle r="8.5" fill="#06101B" stroke="#E2E8F0" stroke-width="2"/>
                  <g class="dm-van-wheel-spokes">
                    <line x1="-5" y1="0" x2="5" y2="0" stroke="#38BDF8" stroke-width="1.4"/>
                    <line x1="0" y1="-5" x2="0" y2="5" stroke="#38BDF8" stroke-width="1.4"/>
                  </g>
                </g>
                <g class="dm-van-wheel" transform="translate(72, 95)">
                  <circle r="8.5" fill="#06101B" stroke="#E2E8F0" stroke-width="2"/>
                  <g class="dm-van-wheel-spokes">
                    <line x1="-5" y1="0" x2="5" y2="0" stroke="#38BDF8" stroke-width="1.4"/>
                    <line x1="0" y1="-5" x2="0" y2="5" stroke="#38BDF8" stroke-width="1.4"/>
                  </g>
                </g>
              </g>

              <!-- STATION 2 & 3: Büro & Schreibtisch rechts -->
              <g class="dm-story-office">
                <!-- Dezenter Büro-Rahmen -->
                <rect x="580" y="26" width="184" height="78" rx="4" fill="rgba(12, 30, 52, 0.55)" stroke="#1E3E64" stroke-width="1.2"/>
                <!-- Schreibtisch -->
                <line x1="628" y1="74" x2="736" y2="74" stroke="#38BDF8" stroke-width="2.2" stroke-linecap="round"/>
                <line x1="636" y1="74" x2="636" y2="104" stroke="#2A5885" stroke-width="2"/>
                <line x1="726" y1="74" x2="726" y2="104" stroke="#2A5885" stroke-width="2"/>
                <!-- Monitor auf dem Schreibtisch -->
                <rect x="646" y="46" width="38" height="23" rx="2.5" fill="#071525" stroke="#38BDF8" stroke-width="1.4"/>
                <line x1="665" y1="69" x2="665" y2="74" stroke="#38BDF8" stroke-width="2"/>
                <line x1="658" y1="74" x2="672" y2="74" stroke="#38BDF8" stroke-width="2"/>
                <!-- Mini-CAD-Linien im Monitor -->
                <rect x="652" y="51" width="10" height="13" fill="none" stroke="#818CF8" stroke-width="1"/>
                <line x1="666" y1="53" x2="679" y2="53" stroke="#34D399" stroke-width="1.2"/>
                <line x1="666" y1="57" x2="676" y2="57" stroke="#38BDF8" stroke-width="1"/>
                <line x1="666" y1="61" x2="678" y2="61" stroke="#38BDF8" stroke-width="1"/>
                <!-- Bürostuhl -->
                <path d="M598,58 V82 H618" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
                <line x1="608" y1="82" x2="608" y2="103" stroke="#475569" stroke-width="2"/>
                <line x1="600" y1="103" x2="616" y2="103" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
              </g>

              <!-- HANDWERKER-STRICHMÄNNCHEN AM SCHREIBTISCH (aktiv in Schritt 2 & 3) -->
              <g class="dm-story-worker-desk" id="dm-story-worker-desk">
                <!-- Kopf + Mütze -->
                <circle cx="614" cy="46" r="6" fill="#071525" stroke="#E2E8F0" stroke-width="2"/>
                <path d="M607,43 Q614,37.5 621,43 Z" fill="#38BDF8"/>
                <!-- Oberkörper sitzend -->
                <line x1="614" y1="52" x2="611" y2="76" stroke="#E2E8F0" stroke-width="2.2" stroke-linecap="round"/>
                <!-- Arm zur Tastatur -->
                <polyline points="613,59 626,66 640,71" fill="none" stroke="#E2E8F0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="dm-story-desk-arm"/>
                <!-- Beine sitzend -->
                <polyline points="611,76 626,80 629,102" fill="none" stroke="#E2E8F0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              </g>

              <!-- SCHRITT 2 OVERLAY: Ampel & Häkchen über dem Monitor -->
              <g class="dm-story-office-check" id="dm-story-office-check">
                <rect x="650" y="21" width="32" height="18" rx="9" fill="#051B18" stroke="#34D399" stroke-width="1.3" filter="url(#dmStoryGlow)"/>
                <circle cx="658" cy="30" r="2.4" fill="#34D399"/>
                <polyline points="665,30 669,33.5 676,26.5" fill="none" stroke="#34D399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </g>

              <!-- SCHRITT 3 OVERLAY: Brief/Angebot fliegt auf den Schreibtisch -> Scan -> Geprüft-Stempel -->
              <g class="dm-story-mail" id="dm-story-mail">
                <!-- Einfliegender Briefumschlag -->
                <g class="dm-story-envelope">
                  <rect x="692" y="54" width="30" height="19" rx="2.5" fill="#0F2744" stroke="#60A5FA" stroke-width="1.5"/>
                  <polyline points="693,55 707,65 721,55" fill="none" stroke="#93C5FD" stroke-width="1.4" stroke-linejoin="round"/>
                </g>
                <!-- Geöffnetes Angebots-Dokument + Laser-Scan -->
                <g class="dm-story-doc">
                  <rect x="694" y="34" width="28" height="36" rx="2.5" fill="#081A2E" stroke="#38BDF8" stroke-width="1.3"/>
                  <line x1="699" y1="43" x2="717" y2="43" stroke="#94A3B8" stroke-width="1.3"/>
                  <line x1="699" y1="49" x2="715" y2="49" stroke="#94A3B8" stroke-width="1.3"/>
                  <line x1="699" y1="55" x2="717" y2="55" stroke="#94A3B8" stroke-width="1.3"/>
                  <line x1="699" y1="61" x2="711" y2="61" stroke="#94A3B8" stroke-width="1.3"/>
                  <line x1="692" y1="36" x2="724" y2="36" stroke="#34D399" stroke-width="2" class="dm-story-doc-scan" filter="url(#dmStoryGlow)"/>
                </g>
                <!-- Grüner Geprüft-Stempel -->
                <g class="dm-story-stamp">
                  <rect x="690" y="19" width="54" height="17" rx="4" fill="#052119" stroke="#34D399" stroke-width="1.4" filter="url(#dmStoryGlow)"/>
                  <text x="717" y="30.5" fill="#34D399" font-size="7.8" font-weight="900" text-anchor="middle" letter-spacing="0.04em">GEPRÜFT ✓</text>
                </g>
              </g>
            </svg>
          </div>

          <!-- Prominente 3-Schritte-Steuerleiste mit Fortschrittspfad -->
          <div class="dm-stepper" role="tablist" aria-label="DoorMeasure Pro 3-Schritte-Ablauf">
            <div class="dm-stepper-track" aria-hidden="true">
              <div class="dm-stepper-progress" id="dm-stepper-progress"></div>
            </div>

            <button type="button" class="dm-step-btn is-active" role="tab" aria-selected="true" data-dm-step="1" data-tab-target="dm-tab-aufmass">
              <span class="dm-step-num">01</span>
              <span class="dm-step-copy">
                <strong>Baustelle · 3D-Aufmaß</strong>
                <small>Vor Ort messen &amp; drehen</small>
              </span>
            </button>

            <button type="button" class="dm-step-btn" role="tab" aria-selected="false" data-dm-step="2" data-tab-target="dm-tab-ampel">
              <span class="dm-step-num">02</span>
              <span class="dm-step-copy">
                <strong>Büro · Norm- &amp; Toleranzcheck</strong>
                <small>DIN-Ampel &amp; Sondermaß</small>
              </span>
            </button>

            <button type="button" class="dm-step-btn" role="tab" aria-selected="false" data-dm-step="3" data-tab-target="dm-tab-pdf">
              <span class="dm-step-num">03</span>
              <span class="dm-step-copy">
                <strong>Schreibtisch · PDF &amp; Angebots-Post</strong>
                <small>Protokoll &amp; Lieferanten-Scan</small>
              </span>
            </button>
          </div>
        </div>

        <div class="showcase-body showcase-body--door3d">
          <!-- SCHRITT 1: PROPORTIONALE 3D-CAD-BÜHNE MIT ECHTEN 3D-KÖRPERN & 360°-ORBIT -->
          <div class="showcase-view is-active" id="dm-tab-aufmass">
            <div class="dm3d-cockpit">
              <div class="dm3d-stage" id="dm3d-stage" data-tone="green">
                <div class="dm3d-ambient-glow" aria-hidden="true"></div>
                <div class="dm3d-blueprint-bg" aria-hidden="true"></div>

                <!-- Schwebende 3D-HUD-Zeile oben -->
                <div class="dm3d-hud-top">
                  <div class="dm3d-hud-tl">
                    <span class="dm3d-hud-dot" aria-hidden="true"></span>
                    <span id="dm3d-mode-badge">AUTO · DIN 18101</span>
                  </div>

                  <div class="dm3d-hud-tr" id="dm3d-hud-ampel" role="status" aria-live="polite">
                    <div class="dm3d-ampel-leds" aria-hidden="true">
                      <span class="dm3d-led dm3d-led--red" id="dm3d-led-red"></span>
                      <span class="dm3d-led dm3d-led--amber" id="dm3d-led-amber"></span>
                      <span class="dm3d-led dm3d-led--green is-on" id="dm3d-led-green"></span>
                      <span class="dm3d-led dm3d-led--blue" id="dm3d-led-blue"></span>
                    </div>
                    <div class="dm3d-ampel-copy">
                      <strong class="dm3d-ampel-title" id="dm3d-ampel-title">✓ AUTO · DIN 18101 OPTIMAL</strong>
                      <span class="dm3d-ampel-sub" id="dm3d-ampel-sub">DIN 18101 · +10 mm Luft</span>
                      <button type="button" class="dm3d-autofix-btn is-hidden" id="dm3d-autofix-btn">
                        ✦ Passende Tür automatisch wählen
                      </button>
                    </div>
                  </div>
                </div>

                <!-- 3D-ORBIT-BÜHNE (frei um 360° drehbar mit linker Maustaste / Touch) -->
                <div class="dm3d-viewport" id="dm3d-viewport">
                  <div class="dm3d-rig" id="dm3d-rig">
                    <!-- Perspektivisches CAD-Bodenraster im 3D-Raum (dreht mit der Baugruppe mit!) -->
                    <div class="dm3d-floor-plane" id="dm3d-floor-plane" aria-hidden="true"></div>

                    <!-- EBENE 1: Echter 3D-Rohbau (Mauerwerk mit voller Wandtiefe & dynamischer Schieflage) -->
                    <div class="dm3d-layer dm3d-layer--wall" id="dm3d-layer-wall">
                      <span class="dm3d-layer-tag">01 ROHBAU</span>

                      <!-- Sturz (3D-Quader oben) -->
                      <div class="dm3d-solid dm3d-solid--lintel" id="dm3d-solid-lintel">
                        <div class="dm3d-face dm3d-face--front dm3d-wall-tex"></div>
                        <div class="dm3d-face dm3d-face--back dm3d-wall-tex"></div>
                        <div class="dm3d-face dm3d-face--top dm3d-wall-side"></div>
                        <div class="dm3d-face dm3d-face--bottom dm3d-wall-reveal"></div>
                        <div class="dm3d-face dm3d-face--left dm3d-wall-side"></div>
                        <div class="dm3d-face dm3d-face--right dm3d-wall-side"></div>
                      </div>

                      <!-- Linke Mauer (3D-Quader lotrecht) -->
                      <div class="dm3d-solid dm3d-solid--wall-left" id="dm3d-solid-wall-left">
                        <div class="dm3d-face dm3d-face--front dm3d-wall-tex"></div>
                        <div class="dm3d-face dm3d-face--back dm3d-wall-tex"></div>
                        <div class="dm3d-face dm3d-face--left dm3d-wall-side"></div>
                        <div class="dm3d-face dm3d-face--right dm3d-wall-reveal"></div>
                        <div class="dm3d-face dm3d-face--bottom dm3d-wall-side"></div>
                      </div>

                      <!-- Rechte Mauer (3D-Volumen mit dynamischer Schieflage vorne, hinten & an der Innenlaibung!) -->
                      <div class="dm3d-solid dm3d-solid--wall-right" id="dm3d-solid-wall-right">
                        <div class="dm3d-face dm3d-face--front dm3d-face--svg-wrap">
                          <svg class="dm3d-poly-svg" id="dm3d-rwall-front-svg" preserveAspectRatio="none" aria-hidden="true">
                            <defs>
                              <pattern id="dm3dHatchF" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                                <line x1="0" y1="0" x2="0" y2="8" stroke="#38BDF8" stroke-opacity="0.24" stroke-width="1"/>
                              </pattern>
                            </defs>
                            <polygon id="dm3d-rwall-wedge-f" class="dm3d-tilt-wedge" points="0,0 0,0 0,100"/>
                            <polygon id="dm3d-rwall-poly-f" fill="#0B1F35" stroke="#2B5B8A" stroke-width="1.2"/>
                            <polygon id="dm3d-rwall-hatch-f" fill="url(#dm3dHatchF)"/>
                            <line id="dm3d-rwall-lot-f" stroke="#38BDF8" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="4,3"/>
                            <line id="dm3d-rwall-edge-f" class="dm3d-jamb-edge"/>
                          </svg>
                        </div>
                        <div class="dm3d-face dm3d-face--back dm3d-face--svg-wrap">
                          <svg class="dm3d-poly-svg" id="dm3d-rwall-back-svg" preserveAspectRatio="none" aria-hidden="true">
                            <polygon id="dm3d-rwall-wedge-b" class="dm3d-tilt-wedge" points="0,0 0,0 0,100"/>
                            <polygon id="dm3d-rwall-poly-b" fill="#0B1F35" stroke="#2B5B8A" stroke-width="1.2"/>
                            <polygon id="dm3d-rwall-hatch-b" fill="url(#dm3dHatchF)"/>
                            <line id="dm3d-rwall-lot-b" stroke="#38BDF8" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="4,3"/>
                            <line id="dm3d-rwall-edge-b" class="dm3d-jamb-edge"/>
                          </svg>
                        </div>
                        <div class="dm3d-face dm3d-face--right dm3d-wall-side"></div>
                        <div class="dm3d-face dm3d-face--bottom dm3d-wall-side"></div>
                        <!-- Dynamisch geneigte 3D-Innenlaibung (bleibt bei 360°-Drehung exakt bündig!) -->
                        <div class="dm3d-face dm3d-face--slanted-reveal" id="dm3d-rwall-slanted-reveal"></div>
                      </div>
                    </div>

                    <!-- EBENE 2: Echte 3D-Umfassungszarge (Futterbrett-Tiefe = reale Wandstärke + Zierbekleidung) -->
                    <div class="dm3d-layer dm3d-layer--frame" id="dm3d-layer-frame">
                      <span class="dm3d-layer-tag">02 ZARGE</span>

                      <!-- Zargen-Schenkel links -->
                      <div class="dm3d-solid dm3d-solid--frame-left" id="dm3d-solid-frame-left">
                        <div class="dm3d-face dm3d-face--front dm3d-frame-face"></div>
                        <div class="dm3d-face dm3d-face--back dm3d-frame-face"></div>
                        <div class="dm3d-face dm3d-face--left dm3d-frame-side"></div>
                        <div class="dm3d-face dm3d-face--right dm3d-frame-inner"></div>
                        <div class="dm3d-face dm3d-face--bottom dm3d-frame-side"></div>
                      </div>

                      <!-- Zargen-Schenkel rechts -->
                      <div class="dm3d-solid dm3d-solid--frame-right" id="dm3d-solid-frame-right">
                        <div class="dm3d-face dm3d-face--front dm3d-frame-face"></div>
                        <div class="dm3d-face dm3d-face--back dm3d-frame-face"></div>
                        <div class="dm3d-face dm3d-face--left dm3d-frame-inner"></div>
                        <div class="dm3d-face dm3d-face--right dm3d-frame-side"></div>
                        <div class="dm3d-face dm3d-face--bottom dm3d-frame-side"></div>
                      </div>

                      <!-- Zargen-Kopfstück oben -->
                      <div class="dm3d-solid dm3d-solid--frame-top" id="dm3d-solid-frame-top">
                        <div class="dm3d-face dm3d-face--front dm3d-frame-face"></div>
                        <div class="dm3d-face dm3d-face--back dm3d-frame-face"></div>
                        <div class="dm3d-face dm3d-face--top dm3d-frame-side"></div>
                        <div class="dm3d-face dm3d-face--bottom dm3d-frame-inner"></div>
                        <div class="dm3d-face dm3d-face--left dm3d-frame-side"></div>
                        <div class="dm3d-face dm3d-face--right dm3d-frame-side"></div>
                      </div>

                      <!-- 3D-Tiefenmaß-Pfeil für Wandstärke auf der linken Außenseite -->
                      <div class="dm3d-depth-callout" id="dm3d-depth-callout">
                        <span class="dm3d-depth-line"></span>
                        <span class="dm3d-depth-pill" id="dm3d-depth-pill">145 mm</span>
                      </div>
                    </div>

                    <!-- EBENE 3: Echtes 3D-Türblatt (mit Stärke, Vorder- & Rückseite, Bändern & Drücker) -->
                    <div class="dm3d-layer dm3d-layer--leaf" id="dm3d-layer-leaf">
                      <span class="dm3d-layer-tag">03 TÜRBLATT</span>
                      <div class="dm3d-leaf-pivot" id="dm3d-leaf-pivot">
                        <div class="dm3d-solid dm3d-solid--leaf" id="dm3d-solid-leaf">
                          <div class="dm3d-face dm3d-face--front dm3d-leaf-face">
                            <span class="dm3d-leaf-recess"></span>
                            <span class="dm3d-leaf-bbl"></span>
                            <span class="dm3d-leaf-hinge dm3d-leaf-hinge--top"></span>
                            <span class="dm3d-leaf-hinge dm3d-leaf-hinge--bot"></span>
                            <span class="dm3d-leaf-handle"><span class="dm3d-handle-bar"></span></span>
                          </div>
                          <div class="dm3d-face dm3d-face--back dm3d-leaf-face dm3d-leaf-face--back">
                            <span class="dm3d-leaf-recess"></span>
                            <span class="dm3d-leaf-handle dm3d-leaf-handle--back"><span class="dm3d-handle-bar"></span></span>
                          </div>
                          <div class="dm3d-face dm3d-face--left dm3d-leaf-edge"></div>
                          <div class="dm3d-face dm3d-face--right dm3d-leaf-edge"></div>
                          <div class="dm3d-face dm3d-face--top dm3d-leaf-edge"></div>
                          <div class="dm3d-face dm3d-face--bottom dm3d-leaf-edge"></div>
                        </div>
                      </div>
                    </div>

                    <!-- EBENE 4: Laser-Messgitter, Engstellen-Fadenkreuz & OKFF-Linie -->
                    <div class="dm3d-layer dm3d-layer--laser" id="dm3d-layer-laser">
                      <span class="dm3d-layer-tag">04 LASER</span>
                      <svg class="dm3d-laser-svg" id="dm3d-laser-svg" viewBox="0 0 320 340" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <defs>
                          <filter id="dm3dGreenGlow" filterUnits="userSpaceOnUse" x="0" y="0" width="320" height="340">
                            <feGaussianBlur stdDeviation="2.5" result="blur"/>
                            <feMerge>
                              <feMergeNode in="blur"/>
                              <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                          </filter>
                          <filter id="dm3dToneGlow" filterUnits="userSpaceOnUse" x="0" y="0" width="320" height="340">
                            <feGaussianBlur stdDeviation="2.1" result="blur"/>
                            <feMerge>
                              <feMergeNode in="blur"/>
                              <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                          </filter>
                        </defs>

                        <!-- Animierter Scan-Strahl -->
                        <line id="dm3d-scan-beam" x1="100" y1="50" x2="220" y2="50" class="dm3d-scan-beam"/>

                        <!-- Vertikale Höhen-Laserlinie -->
                        <line id="dm3d-laser-height" x1="160" y1="45" x2="160" y2="295" class="dm3d-laser-axis" stroke-dasharray="4,3"/>

                        <!-- Horizontale Breiten-Laserlinie an der oberen Engstelle -->
                        <line id="dm3d-laser-width" x1="100" y1="54" x2="220" y2="54" class="dm3d-laser-width" filter="url(#dm3dToneGlow)"/>
                        <circle id="dm3d-laser-left-dot" cx="100" cy="54" r="3" class="dm3d-laser-dot"/>

                        <!-- Dynamisches Fadenkreuz an der Engstelle -->
                        <g id="dm3d-pinch-target" transform="translate(220, 54)" class="dm3d-pinch-target">
                          <circle r="10" class="dm3d-pinch-ring dm3d-pinch-ring--outer"/>
                          <circle r="5" class="dm3d-pinch-ring"/>
                          <line x1="-13" y1="0" x2="-6" y2="0" class="dm3d-pinch-cross"/>
                          <line x1="6" y1="0" x2="13" y2="0" class="dm3d-pinch-cross"/>
                          <line x1="0" y1="-13" x2="0" y2="-6" class="dm3d-pinch-cross"/>
                          <line x1="0" y1="6" x2="0" y2="13" class="dm3d-pinch-cross"/>
                          <circle r="2.2" class="dm3d-pinch-core"/>
                        </g>

                        <!-- Schwebender Breiten-Callout -->
                        <g id="dm3d-width-pill-group" transform="translate(160, 22)">
                          <rect x="-42" y="-11" width="84" height="21" rx="5" class="dm3d-callout-box"/>
                          <text id="dm3d-svg-mo" x="0" y="3" class="dm3d-callout-text" text-anchor="middle">885 mm</text>
                        </g>

                        <!-- Schwebender Schieflage-Callout -->
                        <g id="dm3d-tilt-badge-group" transform="translate(268, 54)" opacity="0">
                          <rect x="-25" y="-10" width="50" height="19" rx="4" class="dm3d-tilt-pill-box"/>
                          <text id="dm3d-svg-tilt" x="0" y="3" class="dm3d-tilt-pill-text" text-anchor="middle">∠ 0 mm</text>
                        </g>

                        <!-- Schwebender Höhen-Callout -->
                        <g id="dm3d-height-pill-group" transform="translate(268, 170)">
                          <rect x="-28" y="-10" width="56" height="19" rx="4" fill="#061321" fill-opacity="0.92" stroke="#38BDF8" stroke-opacity="0.58" stroke-width="0.9"/>
                          <text id="dm3d-svg-height" x="0" y="3" fill="#BAE6FD" font-size="8.6" font-weight="800" text-anchor="middle">2005 mm</text>
                        </g>

                        <!-- Schwebender Wandstärken-Callout -->
                        <g id="dm3d-ws-pill-group" transform="translate(52, 170)">
                          <rect x="-26" y="-10" width="52" height="19" rx="4" fill="#071525" fill-opacity="0.94" stroke="#FBBF24" stroke-width="0.95"/>
                          <text id="dm3d-svg-ws" x="0" y="3" fill="#FBBF24" font-size="8.6" font-weight="800" text-anchor="middle">145 mm</text>
                        </g>

                        <!-- Konstant glühende grüne OKFF-Bodenlaserlinie (±0.00) -->
                        <line id="dm3d-okff-line" x1="16" y1="296" x2="304" y2="296" stroke="#34D399" stroke-width="2.2" stroke-linecap="round" filter="url(#dm3dGreenGlow)"/>
                        <circle id="dm3d-okff-dot-l" cx="18" cy="296" r="2.8" fill="#6EE7B7"/>
                        <circle id="dm3d-okff-dot-r" cx="302" cy="296" r="2.8" fill="#6EE7B7"/>
                        <g id="dm3d-okff-pill-group" transform="translate(64, 314)">
                          <rect x="-44" y="-9" width="88" height="17" rx="4" fill="#061918" fill-opacity="0.92" stroke="#34D399" stroke-opacity="0.65" stroke-width="0.9"/>
                          <text x="0" y="2.5" fill="#34D399" font-size="8.2" font-weight="800" text-anchor="middle" letter-spacing="0.04em">OKFF ±0.00</text>
                        </g>
                      </svg>
                    </div>
                  </div>

                  <!-- Subtiler Orbit-Hinweis & Reset-Buttons -->
                  <div class="dm3d-orbit-bar">
                    <span class="dm3d-orbit-hint" id="dm3d-orbit-hint">⟲ Mit linker Maustaste frei drehen</span>
                    <div class="dm3d-orbit-actions">
                      <button type="button" class="dm3d-reset-view-btn" id="dm3d-reset-values-btn" title="Alle Eingaben auf DIN-Standard zurücksetzen">
                        ⟲ Werte zurücksetzen
                      </button>
                      <button type="button" class="dm3d-reset-view-btn" id="dm3d-reset-view-btn" title="3D-Kamera und Schichten zurücksetzen">
                        ↺ Ansicht zurücksetzen
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Kompaktes Live-Daten-HUD unten (Auto vs. Manuell klar gekennzeichnet) -->
                <div class="dm3d-telemetry" aria-label="Live Norm- und Sondermaßwerte">
                  <div class="dm3d-tel-cell">
                    <span class="dm3d-tel-label" id="dm3d-lbl-br">Baurichtmaß (Auto)</span>
                    <strong class="dm3d-tel-val" id="dm3d-val-br">875 × 2000 mm</strong>
                  </div>
                  <div class="dm3d-tel-cell">
                    <span class="dm3d-tel-label" id="dm3d-lbl-zf">Zargenfalz (Auto)</span>
                    <strong class="dm3d-tel-val" id="dm3d-val-zf">841 × 1983 mm</strong>
                  </div>
                  <div class="dm3d-tel-cell">
                    <span class="dm3d-tel-label" id="dm3d-lbl-tb">Türblatt (Auto)</span>
                    <strong class="dm3d-tel-val" id="dm3d-val-tb">860 × 1985 mm</strong>
                  </div>
                  <div class="dm3d-tel-cell">
                    <span class="dm3d-tel-label" id="dm3d-lbl-ws">Wandstärke (Auto)</span>
                    <strong class="dm3d-tel-val dm3d-tel-val--amber" id="dm3d-val-ws">145 mm (-5/+15)</strong>
                  </div>
                  <div class="dm3d-tel-cell dm3d-tel-cell--accent">
                    <span class="dm3d-tel-label" id="dm3d-lbl-dev">Status / Schieflage</span>
                    <strong class="dm3d-tel-val dm3d-tel-val--tone" id="dm3d-val-dev">0 mm · Lotrecht</strong>
                  </div>
                </div>
              </div>

              <!-- Interaktive Steuerung: Presets + 2-Wege-Modus + Wandmaße + Manuelle Türwahl + Schieflage -->
              <div class="dm3d-controls">
                <div class="dm3d-presets" role="group" aria-label="Szenario-Voreinstellungen">
                  <button type="button" class="dm3d-preset-btn is-active" data-dm-preset="standard">
                    <span class="dm3d-preset-dot dm3d-preset-dot--green" aria-hidden="true"></span>
                    <span>Neubau · DIN Standard (885 × 2005)</span>
                  </button>
                  <button type="button" class="dm3d-preset-btn" data-dm-preset="sondermass">
                    <span class="dm3d-preset-dot dm3d-preset-dot--blue" aria-hidden="true"></span>
                    <span>Altbau · Sondermaß (945 × 2060)</span>
                  </button>
                  <button type="button" class="dm3d-preset-btn" data-dm-preset="alarm">
                    <span class="dm3d-preset-dot dm3d-preset-dot--red" aria-hidden="true"></span>
                    <span>Altbau extrem schief · Alarm (18 mm)</span>
                  </button>
                </div>

                <!-- 2-Wege-Modus-Umschalter: Auto-Berechnung vs. Türmaß manuell -->
                <div class="dm3d-mode-bar">
                  <div class="dm3d-mode-switch" role="tablist" aria-label="Berechnungsmodus">
                    <button type="button" class="dm3d-mode-opt is-active" role="tab" aria-selected="true" data-dm-mode="auto">
                      <span>✦ Auto-Berechnung</span>
                      <small>Empfohlene Tür (DIN / Sonder)</small>
                    </button>
                    <button type="button" class="dm3d-mode-opt" role="tab" aria-selected="false" data-dm-mode="manual">
                      <span>⊞ Türmaß manuell</span>
                      <small>Eigene Türgröße testen</small>
                    </button>
                  </div>
                </div>

                <!-- Manuelle Türwahl (nur im Modus „Türmaß manuell“ sichtbar) -->
                <div class="dm3d-manual-panel is-hidden" id="dm3d-manual-panel" aria-label="Gewünschte Türgröße manuell wählen">
                  <div class="dm3d-manual-head">
                    <span class="dm3d-manual-title">Gewünschte Türgröße (DIN-Schnellwahl oder frei)</span>
                    <div class="dm3d-manual-chips" role="group" aria-label="DIN 18101 Türblatt-Schnellwahl">
                      <button type="button" class="dm3d-din-chip" data-man-tbw="610">610</button>
                      <button type="button" class="dm3d-din-chip" data-man-tbw="735">735</button>
                      <button type="button" class="dm3d-din-chip is-active" data-man-tbw="860">860</button>
                      <button type="button" class="dm3d-din-chip" data-man-tbw="985">985</button>
                      <button type="button" class="dm3d-din-chip" data-man-tbw="1110">1110</button>
                      <button type="button" class="dm3d-din-chip" data-man-tbw="1235">1235</button>
                      <span class="dm3d-din-sep" aria-hidden="true">×</span>
                      <button type="button" class="dm3d-din-chip is-active" data-man-tbh="1985">1985</button>
                      <button type="button" class="dm3d-din-chip" data-man-tbh="2110">2110</button>
                      <button type="button" class="dm3d-din-chip" data-man-tbh="2235">2235</button>
                    </div>
                  </div>
                  <div class="dm3d-dims-grid dm3d-dims-grid--manual">
                    <div class="dm3d-dim-field dm3d-dim-field--manual">
                      <label for="dm3d-man-tbw" class="dm3d-dim-label">Türblatt Breite</label>
                      <div class="dm3d-num-control">
                        <button type="button" class="dm3d-step-nudger" data-dm-man-nudge="manTbW" data-delta="-5" aria-label="Türblatt Breite minus 5 mm">−</button>
                        <input type="number" id="dm3d-man-tbw" class="dm3d-num-input" min="550" max="1300" step="5" value="860"/>
                        <span class="dm3d-num-unit">mm</span>
                        <button type="button" class="dm3d-step-nudger" data-dm-man-nudge="manTbW" data-delta="5" aria-label="Türblatt Breite plus 5 mm">+</button>
                      </div>
                    </div>
                    <div class="dm3d-dim-field dm3d-dim-field--manual">
                      <label for="dm3d-man-tbh" class="dm3d-dim-label">Türblatt Höhe</label>
                      <div class="dm3d-num-control">
                        <button type="button" class="dm3d-step-nudger" data-dm-man-nudge="manTbH" data-delta="-5" aria-label="Türblatt Höhe minus 5 mm">−</button>
                        <input type="number" id="dm3d-man-tbh" class="dm3d-num-input" min="1750" max="2300" step="5" value="1985"/>
                        <span class="dm3d-num-unit">mm</span>
                        <button type="button" class="dm3d-step-nudger" data-dm-man-nudge="manTbH" data-delta="5" aria-label="Türblatt Höhe plus 5 mm">+</button>
                      </div>
                    </div>
                    <div class="dm3d-dim-field dm3d-dim-field--manual">
                      <label for="dm3d-man-ws" class="dm3d-dim-label">Zargen-Wandstärke</label>
                      <div class="dm3d-num-control">
                        <button type="button" class="dm3d-step-nudger" data-dm-man-nudge="manWs" data-delta="-10" aria-label="Zargen-Wandstärke minus 10 mm">−</button>
                        <input type="number" id="dm3d-man-ws" class="dm3d-num-input" min="80" max="360" step="5" value="145"/>
                        <span class="dm3d-num-unit">mm</span>
                        <button type="button" class="dm3d-step-nudger" data-dm-man-nudge="manWs" data-delta="10" aria-label="Zargen-Wandstärke plus 10 mm">+</button>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Freie Eingabe der realen Rohbau-Wandmaße (live verknüpft) -->
                <div class="dm3d-dims-grid" role="group" aria-label="Freie Eingabe der Rohbau-Wandmaße">
                  <div class="dm3d-dim-field">
                    <label for="dm3d-input-width" class="dm3d-dim-label">Maueröffnung Breite</label>
                    <div class="dm3d-num-control">
                      <button type="button" class="dm3d-step-nudger" data-dm-nudge="width" data-delta="-5" aria-label="Breite minus 5 mm">−</button>
                      <input type="number" id="dm3d-input-width" class="dm3d-num-input" min="600" max="1300" step="5" value="885"/>
                      <span class="dm3d-num-unit">mm</span>
                      <button type="button" class="dm3d-step-nudger" data-dm-nudge="width" data-delta="5" aria-label="Breite plus 5 mm">+</button>
                    </div>
                  </div>

                  <div class="dm3d-dim-field">
                    <label for="dm3d-input-height" class="dm3d-dim-label">Maueröffnung Höhe</label>
                    <div class="dm3d-num-control">
                      <button type="button" class="dm3d-step-nudger" data-dm-nudge="height" data-delta="-5" aria-label="Höhe minus 5 mm">−</button>
                      <input type="number" id="dm3d-input-height" class="dm3d-num-input" min="1800" max="2300" step="5" value="2005"/>
                      <span class="dm3d-num-unit">mm</span>
                      <button type="button" class="dm3d-step-nudger" data-dm-nudge="height" data-delta="5" aria-label="Höhe plus 5 mm">+</button>
                    </div>
                  </div>

                  <div class="dm3d-dim-field">
                    <label for="dm3d-input-wall" class="dm3d-dim-label">Wandstärke</label>
                    <div class="dm3d-num-control">
                      <button type="button" class="dm3d-step-nudger" data-dm-nudge="wall" data-delta="-10" aria-label="Wandstärke minus 10 mm">−</button>
                      <input type="number" id="dm3d-input-wall" class="dm3d-num-input" min="80" max="360" step="5" value="145"/>
                      <span class="dm3d-num-unit">mm</span>
                      <button type="button" class="dm3d-step-nudger" data-dm-nudge="wall" data-delta="10" aria-label="Wandstärke plus 10 mm">+</button>
                    </div>
                  </div>
                </div>

                <div class="dm3d-interactive-row">
                  <div class="dm3d-slider-panel">
                    <div class="dm3d-slider-head">
                      <label for="dm3d-tilt-slider" class="dm3d-slider-label">Schieflage der Rohbauwand</label>
                      <output for="dm3d-tilt-slider" id="dm3d-tilt-readout" class="dm3d-slider-output">0 mm</output>
                    </div>
                    <input
                      type="range"
                      id="dm3d-tilt-slider"
                      class="dm3d-slider"
                      min="0"
                      max="24"
                      step="1"
                      value="0"
                    />
                    <div class="dm3d-slider-scale" aria-hidden="true">
                      <span>0 mm · Lot</span>
                      <span>8 mm · Knapp</span>
                      <span>15 mm · Alarm</span>
                      <span>24 mm</span>
                    </div>
                  </div>

                  <button type="button" id="dm3d-explode-btn" class="dm3d-explode-btn" aria-pressed="false">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polygon points="12 2 2 7 12 12 22 7 12 2"/>
                      <polyline points="2 12 12 17 22 12"/>
                      <polyline points="2 17 12 22 22 17"/>
                    </svg>
                    <span id="dm3d-explode-label">3D-Schichten aufklappen</span>
                  </button>
                </div>

                <div class="dm-step-footer">
                  <button type="button" class="dm-next-step-btn" data-dm-goto="2">
                    <span>Weiter zu Schritt 2: Ins Büro fahren &amp; Norm prüfen</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- SCHRITT 2: BÜRO · NORM- & TOLERANZCHECK -->
          <div class="showcase-view" id="dm-tab-ampel">
            <div class="ampel-showcase-box">
              <div class="ampel-housing" id="dm-ampel-housing">
                <div class="ampel-light ampel-light--red" id="dm-ampel-red"></div>
                <div class="ampel-light ampel-light--yellow" id="dm-ampel-yellow"></div>
                <div class="ampel-light ampel-light--green is-on" id="dm-ampel-green"></div>
              </div>

              <div class="ampel-info-panel">
                <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                  <button type="button" class="preset-chip is-active" data-ampel-test="live">Aktuelles Aufmaß übernehmen</button>
                  <button type="button" class="preset-chip" data-ampel-test="green">DIN Optimal (885 × 2005)</button>
                  <button type="button" class="preset-chip" data-ampel-test="blue">Sondermaß (945 × 2060)</button>
                  <button type="button" class="preset-chip" data-ampel-test="yellow">Toleranz knapp (8 mm)</button>
                  <button type="button" class="preset-chip" data-ampel-test="red">Wand zu schief (18 mm)</button>
                </div>

                <div id="dm-ampel-badge" class="ampel-status-badge ampel-status-badge--green">
                  <span>●</span> <span>DIN 18101 KONFORM · FREIGABE ERTEILT</span>
                </div>

                <p id="dm-ampel-text" style="font-size:0.86rem;color:#CBD5E1;line-height:1.5;margin:0;">
                  Die gemessene Maueröffnung (885 × 2005 mm) liegt optimal im zulässigen Toleranzfenster nach DIN 18101. Die Standard-Umfassungszarge kann ohne Stemmarbeiten montiert werden.
                </p>

                <ul class="ampel-check-list" id="dm-ampel-checklist">
                  <li class="ampel-check-item">
                    <span class="ampel-check-icon">✓</span>
                    <span id="dm-ampel-li-1">Zargen-Wandstärke 145 mm (-5/+15) voll abgedeckt.</span>
                  </li>
                  <li class="ampel-check-item">
                    <span class="ampel-check-icon">✓</span>
                    <span id="dm-ampel-li-2">Baurichtmaß 875 × 2000 mm · Zargenfalz 841 × 1983 mm · Türblatt 860 × 1985 mm.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="dm-step-footer dm-step-footer--split">
              <button type="button" class="dm-prev-step-btn" data-dm-goto="1">← Zurück zur Baustelle</button>
              <button type="button" class="dm-next-step-btn" data-dm-goto="3">
                <span>Weiter zu Schritt 3: PDF &amp; Angebots-Post prüfen</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <!-- SCHRITT 3: SCHREIBTISCH · PDF-EXPORT & ANGEBOTS-POST -->
          <div class="showcase-view" id="dm-tab-pdf">
            <div class="pdf-showcase-box">
              <div class="pdf-preview-sheet">
                <div class="pdf-sheet-header">
                  <div>
                    <div class="pdf-sheet-title">AUFMASS-PROTOKOLL &amp; BESTELLUNG</div>
                    <div style="font-size:0.68rem;color:#64748B;">Projekt: Sanierung Büroetage · Datum: Heute</div>
                  </div>
                  <div class="pdf-stamp" id="dm-pdf-stamp">✓ DIN 18101 GEPRÜFT</div>
                </div>

                <table class="pdf-table">
                  <thead>
                    <tr>
                      <th>Raum</th>
                      <th>Bestellmaß</th>
                      <th>Wandstärke</th>
                      <th>Typ</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Aktuelles Aufmaß</strong></td>
                      <td id="dm-pdf-live-br">875 × 2000 mm</td>
                      <td id="dm-pdf-live-ws">145 mm</td>
                      <td id="dm-pdf-live-type">DIN</td>
                    </tr>
                    <tr>
                      <td>OG Konferenz</td>
                      <td>1000 × 2125 mm</td>
                      <td>205 mm</td>
                      <td>DIN</td>
                    </tr>
                    <tr>
                      <td>Teeküche</td>
                      <td>875 × 2000 mm</td>
                      <td>125 mm</td>
                      <td>DIN</td>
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
                    Eingehendes Lieferantenangebot der Holzwerk GmbH eingelesen und automatisch mit dem Baustellenaufmaß verglichen:
                  </p>
                  <div style="background:#091522;padding:0.6rem 0.75rem;border-radius:4px;font-size:0.78rem;">
                    <div style="color:#4ADE80;font-weight:700;" id="dm-pdf-match-head">✓ 12 Zargen &amp; Türblätter abgeglichen</div>
                    <div style="color:#94A3B8;margin-top:0.15rem;" id="dm-pdf-match-sub">0 Maßabweichungen · Alle DIN-Richtungen &amp; Wandstärken korrekt</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="dm-step-footer dm-step-footer--split">
              <button type="button" class="dm-prev-step-btn" data-dm-goto="2">← Zurück zu Schritt 2</button>
              <button type="button" class="dm-next-step-btn" data-dm-goto="1">
                <span>Zurück zu Schritt 1: Neues Maß auf der Baustelle</span>
                <span aria-hidden="true">↺</span>
              </button>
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
                    <span>✓ NLP Quick-Add (#Projekt p1–p4)</span>
                    <span>✓ Liste &amp; Kanban (Drag &amp; Drop)</span>
                    <span>✓ Einfach-Modus pro Nutzer</span>
                    <span>✓ Offline-Sync &amp; Snapshots</span>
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
                        <strong>Team, Privat &amp; Einfach-Modus</strong>
                        <span>Geteilte vs. private Projekte &amp; Fokus-Ansicht pro Nutzer</span>
                      </div>
                    </button>

                    <button type="button" class="wd-mod-btn is-on" data-wd-mod="ai" aria-pressed="true">
                      <span class="wd-mod-switch"></span>
                      <div class="wd-mod-info">
                        <strong>KI-Command-Center</strong>
                        <span>Status-Pipeline (!ai:bereit) &amp; 1-Klick Markdown-Prompt</span>
                      </div>
                    </button>

                    <button type="button" class="wd-mod-btn is-on" data-wd-mod="gps" aria-pressed="true">
                      <span class="wd-mod-switch"></span>
                      <div class="wd-mod-info">
                        <strong>Orts-Erinnerungen (Geofencing)</strong>
                        <span>Ankunft- &amp; Verlassen-Trigger für gespeicherte Orte</span>
                      </div>
                    </button>

                    <button type="button" class="wd-mod-btn is-on" data-wd-mod="photo" aria-pressed="true">
                      <span class="wd-mod-switch"></span>
                      <div class="wd-mod-info">
                        <strong>Foto-Komprimierung &amp; Backups</strong>
                        <span>Schlanke Anhänge im Speicher + Todoist-Import &amp; Snapshots</span>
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
                      <span>+ Morgen 14:30 Angebot prüfen</span>
                      <span class="wd-token wd-token--blue">#Montage</span>
                      <span class="wd-token wd-token--red">p1</span>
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
                      <span style="color:#A5B4FC;">Markdown-Export</span>
                    </div>
                    <div class="wd-ai-row">
                      <span>!ai:bereit · „Login-Maske &amp; PDF-Export anpassen“</span>
                      <span class="wd-ai-copy-badge">Prompt kopierbereit</span>
                    </div>
                  </div>

                  <!-- Dynamisches Modul 3: GPS-Geofencing -->
                  <div class="wd-live-block" id="wd-panel-gps">
                    <div class="wd-live-block__head">
                      <span>MODUL · GEOFENCING (ANKUNFT / VERLASSEN)</span>
                      <span style="color:#38BDF8;">Arrive / Leave</span>
                    </div>
                    <div class="wd-gps-row">
                      <span>Bei Ankunft „Supermarkt“ oder Verlassen „Büro“ ➔ Push-Erinnerung</span>
                    </div>
                  </div>

                  <!-- Dynamisches Modul 4: Foto-Komprimierung & Backups -->
                  <div class="wd-live-block" id="wd-panel-photo">
                    <div class="wd-live-block__head">
                      <span>MODUL · MEDIEN-KOMPRIMIERUNG &amp; SNAPSHOTS</span>
                      <span style="color:#FBBF24;">Offline + Cloud</span>
                    </div>
                    <div class="wd-photo-row">
                      <span>[✓] Bild vor Upload komprimieren · Snapshots &amp; .json-Restore bereit</span>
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
                    Wähle ein Beispiel oder tippe eigenen Text mit <code>#Projekt</code>, <code>@Label</code>, <code>p1–p4</code>, <code>+Person</code> oder <code>!ai:bereit</code>:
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
                  value="Morgen 14:30 Aufmaß prüfen #Montage @Baustelle p1 +Manuel"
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

  function renderPaperCraftShowcase() {
    // Dezente gelbe Windows-Ordner-Reihen im Hintergrund für echte 6.200+-Archivtiefe
    const buildBgFolders = (count) =>
      Array.from({ length: count }, () => `<span class="pc3d-bg-wfolder"></span>`).join("");

    return `
      <div class="modal-showcase modal-showcase--papercraft" id="papercraft-showcase">
        <div class="pc3d-cockpit" id="pc3d-cockpit">
          <!-- STUDIO-KAMERA-BÜHNE: Schwenkt bei Schritt 1 zurück, sodass der 3D-Scanner neben dem Monitor erscheint -->
          <div class="pc-studio-viewport" id="pc-studio-viewport">
            <div class="pc-desk-camera" id="pc-desk-camera">
              <!-- REALISTISCHER 3D-DOKUMENTEN-SCANNER LINKS NEBEN DEM BILDSCHIRM (sichtbar bei „1. Einscannen“) -->
              <div class="pc-scanner-unit" id="pc-scanner-unit" aria-hidden="true">
                <div class="pc-scanner-callout">Stapel einscannen</div>
                <div class="pc-scanner-body">
                  <!-- Hochwertiger 3D-Einzugsscanner (ScanSnap-Stil, drei-viertel Perspektive) -->
                  <svg class="pc-scanner-svg" viewBox="0 0 210 198" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <defs>
                      <linearGradient id="pcScLid" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#475569"/>
                        <stop offset="100%" stop-color="#1E293B"/>
                      </linearGradient>
                      <linearGradient id="pcScTop" x1="0" y1="0" x2="1" y2="0.8">
                        <stop offset="0%" stop-color="#FFFFFF"/>
                        <stop offset="100%" stop-color="#E2E8F0"/>
                      </linearGradient>
                      <linearGradient id="pcScFront" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#F8FAFC"/>
                        <stop offset="65%" stop-color="#E2E8F0"/>
                        <stop offset="100%" stop-color="#CBD5E1"/>
                      </linearGradient>
                      <linearGradient id="pcScSide" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#CBD5E1"/>
                        <stop offset="100%" stop-color="#94A3B8"/>
                      </linearGradient>
                      <linearGradient id="pcScTray" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#334155"/>
                        <stop offset="100%" stop-color="#0F172A"/>
                      </linearGradient>
                      <linearGradient id="pcScBeam" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stop-color="#38BDF8" stop-opacity="0"/>
                        <stop offset="50%" stop-color="#38BDF8" stop-opacity="1"/>
                        <stop offset="100%" stop-color="#34D399" stop-opacity="0"/>
                      </linearGradient>
                      <radialGradient id="pcScShadow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stop-color="#0F172A" stop-opacity="0.26"/>
                        <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
                      </radialGradient>
                    </defs>

                    <!-- Weicher Kontaktschatten auf dem Schreibtisch -->
                    <ellipse cx="104" cy="182" rx="86" ry="12" fill="url(#pcScShadow)"/>

                    <!-- Schräg aufgeklappte Papier-Einzugsklappe hinten -->
                    <path d="M 48 16 L 142 12 C 148 12 152 16 153 22 L 160 88 L 40 90 L 42 22 C 42 18 45 16 48 16 Z" fill="url(#pcScLid)" stroke="#334155" stroke-width="1.5"/>
                    <path d="M 54 22 L 136 18 L 142 84 L 48 86 Z" fill="#0F172A" opacity="0.55"/>

                    <!-- Papier-Stapel im oberen Einzug (hintere Blätter) -->
                    <g class="pc-sc-paper-stack">
                      <polygon points="62,24 128,21 134,84 58,86" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="1"/>
                      <polygon points="65,29 131,26 137,84 61,86" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
                    </g>

                    <!-- Animiertes vorderes Blatt, das beim Scannen eingezogen wird -->
                    <g class="pc-sc-feed-sheet">
                      <polygon points="68,34 134,31 139,86 64,88" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
                      <rect x="76" y="42" width="22" height="5" rx="1.5" fill="#EF4444"/>
                      <line x1="76" y1="54" x2="124" y2="52" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>
                      <line x1="76" y1="62" x2="118" y2="60" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>
                      <line x1="76" y1="70" x2="110" y2="68" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>
                    </g>

                    <!-- 3D-Gehäuse: Rechte Seitenfläche (Tiefe) -->
                    <path d="M 160 86 L 184 99 C 188 102 190 107 190 113 L 188 158 C 188 164 184 169 178 171 L 154 176 Z" fill="url(#pcScSide)" stroke="#94A3B8" stroke-width="1.2"/>

                    <!-- 3D-Gehäuse: Abgeschrägte Oberseite -->
                    <path d="M 38 86 L 160 84 L 184 99 C 186 101 186 104 182 105 L 22 108 C 18 108 17 104 20 101 Z" fill="url(#pcScTop)" stroke="#CBD5E1" stroke-width="1.2"/>
                    <!-- Einzugsschlitz auf der Oberseite -->
                    <path d="M 52 91 L 148 89 L 152 95 L 48 97 Z" fill="#0F172A"/>
                    <rect class="pc-sc-opt-beam" x="54" y="91" width="92" height="4" rx="2" fill="url(#pcScBeam)"/>

                    <!-- 3D-Gehäuse: Moderne Vorderfront -->
                    <path d="M 20 106 L 178 104 C 183 104 186 108 186 113 L 182 162 C 181 168 176 173 169 173 L 26 175 C 20 175 16 170 16 164 L 16 112 C 16 108 18 106 20 106 Z" fill="url(#pcScFront)" stroke="#CBD5E1" stroke-width="1.3"/>

                    <!-- Dunkles Bedienfeld-Band oben rechts -->
                    <rect x="26" y="114" width="146" height="22" rx="6" fill="#1E293B"/>
                    <!-- Status-LED links auf dem Bedienfeld -->
                    <circle class="pc-sc-led-dot" cx="38" cy="125" r="3.5" fill="#10B981"/>
                    <text x="48" y="128" fill="#94A3B8" font-size="7.5" font-weight="800" letter-spacing="0.08em" font-family="system-ui, sans-serif">DOCUMENT SCANNER</text>

                    <!-- Schräge vordere Papier-Ausgabe -->
                    <path d="M 34 147 L 162 145 L 170 166 L 26 168 Z" fill="url(#pcScTray)"/>
                    <rect x="44" y="151" width="108" height="4" rx="2" fill="#020617"/>
                    <!-- Leicht herausschauendes Ausgabeblatt beim Scannen -->
                    <polygon class="pc-sc-out-sheet" points="56,154 140,153 145,172 51,173" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
                  </svg>

                  <!-- Echter Hardware-SCAN-Knopf sauber platziert unter dem Scanner -->
                  <button type="button" class="pc-scanner-btn" id="pc-scanner-btn" title="Beleg einscannen (beliebig oft klickbar)">
                    <span class="pc-scanner-btn-dot" aria-hidden="true"></span>
                    <span>SCAN drücken</span>
                  </button>
                </div>

                <!-- Geschwungenes Datenkabel zum PC-Monitor -->
                <svg class="pc-scanner-cable" viewBox="0 0 64 56" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M 4 38 C 24 44, 36 16, 62 22" fill="none" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
                  <path class="pc-cable-pulse" d="M 4 38 C 24 44, 36 16, 62 22" fill="none" stroke="#6366F1" stroke-width="3" stroke-linecap="round" stroke-dasharray="10 46"/>
                </svg>
              </div>

              <!-- REALISTISCHER DESKTOP-MONITOR-RAHMEN MIT WINDOWS-11-APP -->
              <div class="pc-monitor">
                <div class="pc-monitor-bezel">
                  <span class="pc-monitor-cam" aria-hidden="true"></span>

                  <div class="pc-monitor-screen">
                    <!-- Schlichter Windows-11-App-Header mit echtem PaperCraft-Logo -->
                    <div class="pc-win-header">
                      <div class="pc-win-brand">
                        <img src="assets/papercraft-logo.svg" alt="PaperCraft Logo" class="pc-win-logo pc-win-logo--lg" width="24" height="24" />
                        <span class="pc-win-title">PaperCraft · Dokumenten-Sortierung</span>
                      </div>
                      <div class="pc-win-meta">
                        <span class="pc-win-live-pill"><span class="mockup-live-dot"></span> Lokal · Offline</span>
                        <button type="button" class="pc3d-reset-btn" id="pc3d-reset-demo-btn" title="Demo &amp; angepasste Pfade zurücksetzen">
                          ⟲ Demo zurücksetzen
                        </button>
                        <div class="pc-win-controls" aria-hidden="true">
                          <span>─</span>
                          <span>□</span>
                          <span>×</span>
                        </div>
                      </div>
                    </div>

                    <!-- HELLER, MODERNER STUDIO-SCHREIBTISCH IM MONITOR -->
                    <div class="pc3d-stage" id="pc3d-stage" data-phase="chaos">
                      <div class="pc3d-daylight-sheen" aria-hidden="true"></div>

                      <!-- Kompakte Status-HUDs oben -->
                      <div class="pc3d-hud-top">
                        <div class="pc3d-hud-status" id="pc3d-hud-status" role="status" aria-live="polite">
                          <span class="pc3d-status-dot" aria-hidden="true"></span>
                          <span id="pc3d-status-text">EINGANG · UNBENANNTE PDFS</span>
                        </div>

                        <div class="pc3d-hud-counter" id="pc3d-hud-counter">
                          <strong id="pc3d-counter-main">0 Dateien verändert</strong>
                          <span id="pc3d-counter-sub">Noch keine Dateinamen · Bereit für die Vorschau</span>
                        </div>
                      </div>

                      <!-- Fester 3D-Viewport -->
                      <div class="pc3d-viewport" id="pc3d-viewport">
                        <div class="pc3d-rig" id="pc3d-rig">
                          <!-- Helle Schreibtisch-Oberfläche mit weichem Tageslicht-Schatten -->
                          <div class="pc3d-desk-plane" aria-hidden="true"></div>

                          <!-- ZONE 1 (Links): Heller Scan-Eingang -->
                          <div class="pc3d-zone pc3d-zone--inbox">
                            <div class="pc3d-inbox-mat" id="pc3d-inbox-tray">
                              <span class="pc3d-zone-title">SCAN-EINGANG</span>
                              <strong class="pc3d-inbox-count" id="pc3d-inbox-count">Ohne Namen</strong>
                            </div>
                          </div>

                          <!-- Dynamische gestrichelte Dry-Run-Ziellinien (verschwinden einzeln sofort mit dem File!) -->
                          <svg class="pc3d-paths-svg" id="pc3d-paths-svg" viewBox="0 0 680 280" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <path id="pc3d-path-aldi" class="pc3d-beam pc3d-beam--blue" d=""/>
                            <path id="pc3d-path-stadtwerke" class="pc3d-beam pc3d-beam--blue" d=""/>
                            <path id="pc3d-path-handwerker" class="pc3d-beam pc3d-beam--emerald" d=""/>
                            <path id="pc3d-path-kfz-a" class="pc3d-beam pc3d-beam--indigo" d=""/>
                            <path id="pc3d-path-kfz-b" class="pc3d-beam pc3d-beam--indigo" d=""/>
                            <path id="pc3d-path-handbuch" class="pc3d-beam pc3d-beam--amber" d=""/>
                          </svg>

                          <!-- ZONE 2 (Mitte): Eine einzige elegante Glas-Prüfscheibe (Analyse & Datenschutz) -->
                          <div class="pc3d-glass-gate" id="pc3d-glass-gate">
                            <div class="pc3d-glass-shadow" aria-hidden="true"></div>
                            <div class="pc3d-glass-pane">
                              <div class="pc3d-glass-edge" aria-hidden="true"></div>
                              <div class="pc3d-glass-scanline" id="pc3d-glass-scanline" aria-hidden="true"></div>
                              <div class="pc3d-glass-header">
                                <img src="assets/papercraft-logo.svg" alt="" class="pc3d-glass-logo" width="30" height="30" aria-hidden="true" />
                                <strong>PaperCraft</strong>
                                <span>Analyse &amp; Datenschutz</span>
                              </div>
                              <div class="pc3d-glass-ticks" aria-hidden="true">
                                <span>Umbenennen</span>
                                <span>IBAN-Schutz</span>
                              </div>
                            </div>
                          </div>

                          <!-- ZONE 3 (Rechts): Echte gelbe 3D-Windows-11-Ordner (im Dry-Run als Ziel anklickbar!) -->
                          <div class="pc3d-archive" id="pc3d-archive">
                            <div class="pc3d-archive-badge">6.200+ Windows-Ordner</div>

                            <!-- Gestaffelte blasse Hintergrund-Reihen kleiner gelber Windows-Ordner -->
                            <div class="pc3d-bg-rows pc3d-bg-rows--far" aria-hidden="true">${buildBgFolders(12)}</div>
                            <div class="pc3d-bg-rows pc3d-bg-rows--mid" aria-hidden="true">${buildBgFolders(8)}</div>

                            <!-- Die 4 plastischen 3D-Windows-11-Zielordner -->
                            <div class="pc3d-winfolders-grid">
                              <div class="pc3d-winfolder" id="pc3d-folder-alltag" data-folder="alltag" role="button" tabindex="0" aria-label="Zielordner Alltag / Kassenbons wählen">
                                <div class="pc3d-wf-3d">
                                  <span class="pc3d-wf-shadow"></span>
                                  <span class="pc3d-wf-back"><i class="pc3d-wf-tab"></i></span>
                                  <span class="pc3d-wf-papers">
                                    <i class="pc3d-wf-sheet pc3d-wf-sheet--1"><em>PDF</em></i>
                                    <i class="pc3d-wf-sheet pc3d-wf-sheet--2"><em>PDF</em></i>
                                    <i class="pc3d-wf-sheet pc3d-wf-sheet--3"><em>PDF</em></i>
                                  </span>
                                  <span class="pc3d-wf-front">
                                    <span class="pc3d-wf-sheen"></span>
                                    <span class="pc3d-wf-drop-hint">Hierhin</span>
                                    <span class="pc3d-wf-count" id="pc3d-cnt-alltag"></span>
                                  </span>
                                </div>
                                <span class="pc3d-wf-label">Alltag / Kassenbons</span>
                              </div>

                              <div class="pc3d-winfolder" id="pc3d-folder-rechnungen" data-folder="rechnungen" role="button" tabindex="0" aria-label="Zielordner Rechnungen / 2026 wählen">
                                <div class="pc3d-wf-3d">
                                  <span class="pc3d-wf-shadow"></span>
                                  <span class="pc3d-wf-back"><i class="pc3d-wf-tab"></i></span>
                                  <span class="pc3d-wf-papers">
                                    <i class="pc3d-wf-sheet pc3d-wf-sheet--1"><em>PDF</em></i>
                                    <i class="pc3d-wf-sheet pc3d-wf-sheet--2"><em>PDF</em></i>
                                    <i class="pc3d-wf-sheet pc3d-wf-sheet--3"><em>PDF</em></i>
                                  </span>
                                  <span class="pc3d-wf-front">
                                    <span class="pc3d-wf-sheen"></span>
                                    <span class="pc3d-wf-drop-hint">Hierhin</span>
                                    <span class="pc3d-wf-count" id="pc3d-cnt-rechnungen"></span>
                                  </span>
                                </div>
                                <span class="pc3d-wf-label">Rechnungen / 2026</span>
                              </div>

                              <div class="pc3d-winfolder" id="pc3d-folder-versicherungen" data-folder="versicherungen" role="button" tabindex="0" aria-label="Zielordner Versicherungen wählen">
                                <div class="pc3d-wf-3d">
                                  <span class="pc3d-wf-shadow"></span>
                                  <span class="pc3d-wf-back"><i class="pc3d-wf-tab"></i></span>
                                  <span class="pc3d-wf-papers">
                                    <i class="pc3d-wf-sheet pc3d-wf-sheet--1"><em>PDF</em></i>
                                    <i class="pc3d-wf-sheet pc3d-wf-sheet--2"><em>PDF</em></i>
                                    <i class="pc3d-wf-sheet pc3d-wf-sheet--3"><em>PDF</em></i>
                                  </span>
                                  <span class="pc3d-wf-front">
                                    <span class="pc3d-wf-sheen"></span>
                                    <span class="pc3d-wf-drop-hint">Hierhin</span>
                                    <span class="pc3d-wf-count" id="pc3d-cnt-versicherungen"></span>
                                  </span>
                                </div>
                                <span class="pc3d-wf-label">Versicherungen</span>
                              </div>

                              <div class="pc3d-winfolder pc3d-winfolder--new is-ghost" id="pc3d-folder-neu" data-folder="neu" role="button" tabindex="0" aria-label="Zielordner Anleitungen / Neugerät wählen">
                                <div class="pc3d-wf-3d">
                                  <span class="pc3d-wf-shadow"></span>
                                  <span class="pc3d-wf-back"><i class="pc3d-wf-tab"></i></span>
                                  <span class="pc3d-wf-papers">
                                    <i class="pc3d-wf-sheet pc3d-wf-sheet--1"><em>PDF</em></i>
                                    <i class="pc3d-wf-sheet pc3d-wf-sheet--2"><em>PDF</em></i>
                                    <i class="pc3d-wf-sheet pc3d-wf-sheet--3"><em>PDF</em></i>
                                  </span>
                                  <span class="pc3d-wf-front">
                                    <span class="pc3d-wf-sheen"></span>
                                    <span class="pc3d-wf-plus" id="pc3d-wf-plus">+</span>
                                    <span class="pc3d-wf-drop-hint">Hierhin</span>
                                    <span class="pc3d-wf-count" id="pc3d-cnt-neu"></span>
                                  </span>
                                </div>
                                <span class="pc3d-wf-label" id="pc3d-lbl-neu">+ Neuer Ordner</span>
                              </div>
                            </div>
                          </div>

                          <!-- DIE 5 ECHTEN WEISSEN A4-3D-PDF-BLÄTTER (+ Doppel-Ablage-Blatt + Unter-Stapel-Scan-Layer) -->
                          <div class="pc3d-docs-layer" id="pc3d-docs-layer">
                            <!-- Temporäre Einflug-Blätter legen sich beim Nachscannen sauber UNTER den 5er-Stapel -->
                            <div class="pc3d-extra-scans" id="pc3d-extra-scans" aria-hidden="true"></div>

                            <!-- Dok 1: ALDI Kassenbon (vor Dry-Run ohne Namen!) -->
                            <div class="pc3d-pdf is-unnamed" id="pc3d-doc-aldi" data-pc-doc="aldi" tabindex="0" role="button" aria-label="ALDI Kassenbon auswählen">
                              <span class="pc3d-pdf-ear" aria-hidden="true"></span>
                              <div class="pc3d-pdf-top">
                                <span class="pc3d-pdf-badge">PDF</span>
                                <span class="pc3d-pdf-amt">34,80 €</span>
                              </div>
                              <div class="pc3d-pdf-body" aria-hidden="true">
                                <span class="pc3d-pdf-head">ALDI SÜD</span>
                                <i class="pc3d-pdf-line w-85"></i>
                                <i class="pc3d-pdf-line w-65"></i>
                                <i class="pc3d-pdf-line w-75"></i>
                              </div>
                              <div class="pc3d-pdf-fname" data-role="name"></div>
                            </div>

                            <!-- Dok 2: Stadtwerke Rechnung -->
                            <div class="pc3d-pdf is-unnamed" id="pc3d-doc-stadtwerke" data-pc-doc="stadtwerke" tabindex="0" role="button" aria-label="Stadtwerke Rechnung auswählen">
                              <span class="pc3d-pdf-ear" aria-hidden="true"></span>
                              <div class="pc3d-pdf-top">
                                <span class="pc3d-pdf-badge">PDF</span>
                                <span class="pc3d-pdf-amt">142,50 €</span>
                              </div>
                              <div class="pc3d-pdf-body" aria-hidden="true">
                                <span class="pc3d-pdf-head">Stadtwerke</span>
                                <i class="pc3d-pdf-line w-90"></i>
                                <i class="pc3d-pdf-line w-70"></i>
                                <i class="pc3d-pdf-line w-80"></i>
                              </div>
                              <div class="pc3d-pdf-fname" data-role="name"></div>
                            </div>

                            <!-- Dok 3: Handwerker-Rechnung mit sichtbarer IBAN-Zeile + Live-Schwärzung -->
                            <div class="pc3d-pdf pc3d-pdf--iban is-unnamed" id="pc3d-doc-handwerker" data-pc-doc="handwerker" tabindex="0" role="button" aria-label="Handwerker-Rechnung mit IBAN-Schutz auswählen">
                              <span class="pc3d-pdf-ear" aria-hidden="true"></span>
                              <div class="pc3d-pdf-top">
                                <span class="pc3d-pdf-badge">PDF</span>
                                <span class="pc3d-pdf-amt">485,00 €</span>
                              </div>
                              <div class="pc3d-pdf-body" aria-hidden="true">
                                <span class="pc3d-pdf-head">Handwerk Müller</span>
                                <i class="pc3d-pdf-line w-85"></i>
                                <div class="pc3d-pdf-sensitive">
                                  <span class="pc3d-pdf-iban-txt">IBAN DE89 3704…</span>
                                  <span class="pc3d-pdf-censor"></span>
                                </div>
                                <div class="pc3d-pdf-sensitive">
                                  <span class="pc3d-pdf-iban-txt">KARTE 4532 88…</span>
                                  <span class="pc3d-pdf-censor pc3d-pdf-censor--d2"></span>
                                </div>
                              </div>
                              <span class="pc3d-iban-shield" id="pc3d-iban-shield">
                                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                                IBAN geschwärzt
                              </span>
                              <div class="pc3d-pdf-fname" data-role="name"></div>
                            </div>

                            <!-- Dok 4: Kfz-Versicherung (teilt sich nach der Glas-Scheibe in 2 PDF-Blätter!) -->
                            <div class="pc3d-pdf pc3d-pdf--dual is-unnamed" id="pc3d-doc-kfz" data-pc-doc="kfz" tabindex="0" role="button" aria-label="Kfz-Versicherung Doppel-Ablage auswählen">
                              <span class="pc3d-pdf-ear" aria-hidden="true"></span>
                              <div class="pc3d-pdf-top">
                                <span class="pc3d-pdf-badge">PDF</span>
                                <span class="pc3d-pdf-dual-pill">2×</span>
                              </div>
                              <div class="pc3d-pdf-body" aria-hidden="true">
                                <span class="pc3d-pdf-head">Kfz-Beitrag</span>
                                <i class="pc3d-pdf-line w-90"></i>
                                <i class="pc3d-pdf-line w-60"></i>
                                <span class="pc3d-pdf-amt-inline">612,00 €</span>
                              </div>
                              <div class="pc3d-pdf-fname" data-role="name"></div>
                            </div>

                            <!-- Zweites weißes PDF-Blatt (Kopie von Dok 4) -->
                            <div class="pc3d-pdf pc3d-pdf--clone is-hidden-clone" id="pc3d-doc-kfz-clone" aria-hidden="true">
                              <span class="pc3d-pdf-ear"></span>
                              <div class="pc3d-pdf-top">
                                <span class="pc3d-pdf-badge">PDF</span>
                                <span class="pc3d-pdf-dual-pill">KOPIE</span>
                              </div>
                              <div class="pc3d-pdf-body">
                                <span class="pc3d-pdf-head">Kfz-Beitrag</span>
                                <i class="pc3d-pdf-line w-90"></i>
                                <i class="pc3d-pdf-line w-60"></i>
                                <span class="pc3d-pdf-amt-inline">612,00 €</span>
                              </div>
                              <div class="pc3d-pdf-fname">2026-11-04_HUK-Kfz.pdf</div>
                            </div>

                            <!-- Dok 5: Reiner Bild-Scan mit kleinem Foto-/Kamera-Symbol -->
                            <div class="pc3d-pdf pc3d-pdf--photo is-unnamed" id="pc3d-doc-handbuch" data-pc-doc="handbuch" tabindex="0" role="button" aria-label="Bild-Scan Handbuch auswählen">
                              <span class="pc3d-pdf-ear" aria-hidden="true"></span>
                              <div class="pc3d-pdf-top">
                                <span class="pc3d-pdf-badge">PDF</span>
                                <span class="pc3d-pdf-photo-tag">FOTO</span>
                              </div>
                              <div class="pc3d-pdf-body" aria-hidden="true">
                                <div class="pc3d-pdf-cambox">
                                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                                </div>
                                <i class="pc3d-pdf-line w-70"></i>
                              </div>
                              <div class="pc3d-pdf-fname" data-role="name"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Windows-11-Taskleiste am unteren Monitor-Rand -->
                    <div class="pc-win-taskbar" aria-hidden="true">
                      <div class="pc-tb-spacer"></div>
                      <div class="pc-tb-icons">
                        <span class="pc-tb-win-start"><i></i><i></i><i></i><i></i></span>
                        <span class="pc-tb-app is-active">
                          <img src="assets/papercraft-logo.svg" alt="" width="16" height="16" />
                        </span>
                        <span class="pc-tb-explorer"></span>
                      </div>
                      <div class="pc-tb-tray">
                        <span>DEU</span>
                        <span>14:20</span>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Moderner schlanker Monitor-Standfuß -->
                <div class="pc-monitor-stand" aria-hidden="true">
                  <div class="pc-monitor-neck"></div>
                  <div class="pc-monitor-base"></div>
                  <div class="pc-monitor-shadow"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- 4 FARBIG ABGESTIMMTE HAUPT-SCHRITT-BUTTONS MIT KLEINER ANLEITUNGS-UNTERSCHRIFT -->
          <div class="pc3d-controls">
            <div class="pc3d-action-bar" role="group" aria-label="PaperCraft 4-Schritte-Steuerung">
              <div class="pc3d-step-item">
                <button type="button" class="pc3d-action-btn pc3d-action-btn--scan" id="pc3d-btn-scan">
                  <span class="pc3d-step-badge">1</span>
                  <span>Einscannen</span>
                </button>
                <span class="pc3d-step-hint">Stapel vom Scanner holen</span>
              </div>
              <div class="pc3d-step-item">
                <button type="button" class="pc3d-action-btn pc3d-action-btn--dryrun" id="pc3d-btn-dryrun">
                  <span class="pc3d-step-badge">2</span>
                  <span>Vorschau prüfen</span>
                </button>
                <span class="pc3d-step-hint">Vorschläge sehen &amp; Ziele anklicken</span>
              </div>
              <div class="pc3d-step-item">
                <button type="button" class="pc3d-action-btn pc3d-action-btn--sort" id="pc3d-btn-sort">
                  <span class="pc3d-step-badge">3</span>
                  <span>Jetzt sortieren</span>
                </button>
                <span class="pc3d-step-hint">Geprüften Stapel ablegen</span>
              </div>
              <div class="pc3d-step-item">
                <button type="button" class="pc3d-action-btn pc3d-action-btn--undo" id="pc3d-btn-undo" disabled>
                  <span class="pc3d-step-badge">4</span>
                  <span>Rückgängig</span>
                </button>
                <span class="pc3d-step-hint">Alles 1:1 zurückholen</span>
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

    // 2. DoorMeasure Pro: Proportionale 3D-Körper, DIN/Sondermaß-Automatik, 360°-Orbit & 3-Schritte-Story
    if (projectId === "doormeasure-pro") {
      const workflowHeader = host.querySelector("#dm-workflow-header");
      const stepperProgress = host.querySelector("#dm-stepper-progress");
      const stepBtns = host.querySelectorAll("[data-dm-step]");
      const gotoBtns = host.querySelectorAll("[data-dm-goto]");
      const dmViews = host.querySelectorAll("#door-showcase .showcase-view");

      const stage = host.querySelector("#dm3d-stage");
      const viewport = host.querySelector("#dm3d-viewport");
      const rig = host.querySelector("#dm3d-rig");
      const floorPlane = host.querySelector("#dm3d-floor-plane");
      const orbitHint = host.querySelector("#dm3d-orbit-hint");
      const resetValuesBtn = host.querySelector("#dm3d-reset-values-btn");
      const resetViewBtn = host.querySelector("#dm3d-reset-view-btn");
      const autofixBtn = host.querySelector("#dm3d-autofix-btn");

      const presets = host.querySelectorAll("[data-dm-preset]");
      const modeBtns = host.querySelectorAll("[data-dm-mode]");
      const manualPanel = host.querySelector("#dm3d-manual-panel");
      const dinWChips = host.querySelectorAll("[data-man-tbw]");
      const dinHChips = host.querySelectorAll("[data-man-tbh]");
      const inputManTbW = host.querySelector("#dm3d-man-tbw");
      const inputManTbH = host.querySelector("#dm3d-man-tbh");
      const inputManWs = host.querySelector("#dm3d-man-ws");
      const manNudgers = host.querySelectorAll("[data-dm-man-nudge]");

      const inputWidth = host.querySelector("#dm3d-input-width");
      const inputHeight = host.querySelector("#dm3d-input-height");
      const inputWall = host.querySelector("#dm3d-input-wall");
      const nudgers = host.querySelectorAll("[data-dm-nudge]");
      const tiltSlider = host.querySelector("#dm3d-tilt-slider");
      const tiltReadout = host.querySelector("#dm3d-tilt-readout");
      const explodeBtn = host.querySelector("#dm3d-explode-btn");
      const explodeLabel = host.querySelector("#dm3d-explode-label");

      // 3D-Volumenkörper-Knoten
      const layerFrame = host.querySelector("#dm3d-layer-frame");
      const solidLintel = host.querySelector("#dm3d-solid-lintel");
      const solidWallLeft = host.querySelector("#dm3d-solid-wall-left");
      const solidWallRight = host.querySelector("#dm3d-solid-wall-right");
      const rwallFrontSvg = host.querySelector("#dm3d-rwall-front-svg");
      const rwallBackSvg = host.querySelector("#dm3d-rwall-back-svg");
      const rwallPolyF = host.querySelector("#dm3d-rwall-poly-f");
      const rwallHatchF = host.querySelector("#dm3d-rwall-hatch-f");
      const rwallWedgeF = host.querySelector("#dm3d-rwall-wedge-f");
      const rwallLotF = host.querySelector("#dm3d-rwall-lot-f");
      const rwallEdgeF = host.querySelector("#dm3d-rwall-edge-f");
      const rwallPolyB = host.querySelector("#dm3d-rwall-poly-b");
      const rwallHatchB = host.querySelector("#dm3d-rwall-hatch-b");
      const rwallWedgeB = host.querySelector("#dm3d-rwall-wedge-b");
      const rwallLotB = host.querySelector("#dm3d-rwall-lot-b");
      const rwallEdgeB = host.querySelector("#dm3d-rwall-edge-b");
      const rwallSlantedReveal = host.querySelector("#dm3d-rwall-slanted-reveal");

      const solidFrameLeft = host.querySelector("#dm3d-solid-frame-left");
      const solidFrameRight = host.querySelector("#dm3d-solid-frame-right");
      const solidFrameTop = host.querySelector("#dm3d-solid-frame-top");
      const depthCallout = host.querySelector("#dm3d-depth-callout");
      const depthPill = host.querySelector("#dm3d-depth-pill");

      const leafPivot = host.querySelector("#dm3d-leaf-pivot");
      const solidLeaf = host.querySelector("#dm3d-solid-leaf");

      // Laser-SVG-Knoten
      const laserSvg = host.querySelector("#dm3d-laser-svg");
      const scanBeam = host.querySelector("#dm3d-scan-beam");
      const laserHeight = host.querySelector("#dm3d-laser-height");
      const laserWidth = host.querySelector("#dm3d-laser-width");
      const laserLeftDot = host.querySelector("#dm3d-laser-left-dot");
      const pinchTarget = host.querySelector("#dm3d-pinch-target");
      const widthPillGroup = host.querySelector("#dm3d-width-pill-group");
      const tiltBadgeGroup = host.querySelector("#dm3d-tilt-badge-group");
      const heightPillGroup = host.querySelector("#dm3d-height-pill-group");
      const wsPillGroup = host.querySelector("#dm3d-ws-pill-group");
      const okffLine = host.querySelector("#dm3d-okff-line");
      const okffDotL = host.querySelector("#dm3d-okff-dot-l");
      const okffDotR = host.querySelector("#dm3d-okff-dot-r");
      const okffPillGroup = host.querySelector("#dm3d-okff-pill-group");
      const svgMo = host.querySelector("#dm3d-svg-mo");
      const svgWs = host.querySelector("#dm3d-svg-ws");
      const svgHeight = host.querySelector("#dm3d-svg-height");
      const svgTilt = host.querySelector("#dm3d-svg-tilt");

      // Floating 3D-Ampel & Telemetrie-HUD
      const modeBadge = host.querySelector("#dm3d-mode-badge");
      const ledRed = host.querySelector("#dm3d-led-red");
      const ledAmber = host.querySelector("#dm3d-led-amber");
      const ledGreen = host.querySelector("#dm3d-led-green");
      const ledBlue = host.querySelector("#dm3d-led-blue");
      const ampelTitle = host.querySelector("#dm3d-ampel-title");
      const ampelSub = host.querySelector("#dm3d-ampel-sub");
      const lblBr = host.querySelector("#dm3d-lbl-br");
      const lblZf = host.querySelector("#dm3d-lbl-zf");
      const lblTb = host.querySelector("#dm3d-lbl-tb");
      const lblWs = host.querySelector("#dm3d-lbl-ws");
      const valBr = host.querySelector("#dm3d-val-br");
      const valZf = host.querySelector("#dm3d-val-zf");
      const valTb = host.querySelector("#dm3d-val-tb");
      const valWs = host.querySelector("#dm3d-val-ws");
      const valDev = host.querySelector("#dm3d-val-dev");

      // Tab 2 & Tab 3 Live-Sync-Knoten
      const ampelHousing = host.querySelector("#dm-ampel-housing");
      const ampelButtons = host.querySelectorAll("[data-ampel-test]");
      const redLight = host.querySelector("#dm-ampel-red");
      const yellowLight = host.querySelector("#dm-ampel-yellow");
      const greenLight = host.querySelector("#dm-ampel-green");
      const ampelBadge = host.querySelector("#dm-ampel-badge");
      const ampelText = host.querySelector("#dm-ampel-text");
      const ampelLi1 = host.querySelector("#dm-ampel-li-1");
      const ampelLi2 = host.querySelector("#dm-ampel-li-2");
      const pdfStamp = host.querySelector("#dm-pdf-stamp");
      const pdfLiveBr = host.querySelector("#dm-pdf-live-br");
      const pdfLiveWs = host.querySelector("#dm-pdf-live-ws");
      const pdfLiveType = host.querySelector("#dm-pdf-live-type");
      const pdfMatchHead = host.querySelector("#dm-pdf-match-head");
      const pdfMatchSub = host.querySelector("#dm-pdf-match-sub");

      // Neue 3 Quick-Presets passend zur 4-Farben-Semantik (Grün / Blau-Cyan / Rot)
      const DM_PRESETS = {
        standard: { mode: "auto", width: 885, height: 2005, wall: 145, tilt: 0 },
        sondermass: { mode: "auto", width: 945, height: 2060, wall: 165, tilt: 0 },
        alarm: { mode: "auto", width: 885, height: 2005, wall: 205, tilt: 18 }
      };

      // Exakte DIN-18101-Basistabelle (1-flügelige gefälzte Innentüren, Holzzarge, 60 mm Bekleidung)
      const DIN_BRM_W = [625, 750, 875, 1000, 1125, 1250];
      const DIN_BRM_H = [2000, 2125, 2250];
      const DIN_WS_STEPS = [80, 100, 125, 145, 165, 185, 205, 225, 245, 270, 290, 310, 330];

      // Fester, linearer Pixel-pro-Millimeter-Maßstab für echte 1:2,26 Tür-Proportionen
      const SCALE_XY = 0.124; // 885x2005 mm -> 110x249 px
      const SCALE_Z = 0.185;  // 145 mm -> 26.8 px, 300 mm -> 55.5 px

      let state = {
        mode: "auto",
        width: 885,
        height: 2005,
        wall: 145,
        tilt: 0,
        manTbW: 860,
        manTbH: 1985,
        manWs: 145
      };
      let lastCalc = null;
      let isExploded = false;

      const clampVal = (v, min, max) => Math.max(min, Math.min(max, Math.round(v)));

      const setSolidBox = (el, w, h, d, cx, cy, cz = 0) => {
        if (!el) return;
        el.style.setProperty("--w", `${w.toFixed(1)}px`);
        el.style.setProperty("--h", `${h.toFixed(1)}px`);
        el.style.setProperty("--d", `${d.toFixed(1)}px`);
        el.style.setProperty("--cx", `${cx.toFixed(1)}px`);
        el.style.setProperty("--cy", `${cy.toFixed(1)}px`);
        el.style.setProperty("--cz", `${cz.toFixed(1)}px`);
      };

      // Hilfsfunktionen für exakte DIN-18101-Prüfbereiche
      const evalWidthFit = (effB, brmB) => {
        const diff = effB - brmB;
        if (diff >= 5 && diff <= 25) return { kind: "optimal", diff };
        if (diff >= 0 && diff <= 4) return { kind: "tight", diff };
        if (diff >= 26 && diff <= 35) return { kind: "wide", diff };
        if (diff < 0) return { kind: "collision", diff };
        return { kind: "gap", diff };
      };

      const evalHeightFit = (mauerH, brmH) => {
        const diff = mauerH - brmH;
        if (diff >= 5 && diff <= 20) return { kind: "optimal", diff };
        if (diff >= 0 && diff <= 4) return { kind: "tight", diff };
        if (diff >= 21 && diff <= 30) return { kind: "wide", diff };
        if (diff < 0) return { kind: "collision", diff };
        return { kind: "gap", diff };
      };

      const matchDinWs = (wall) => {
        if (wall < 75 || wall > 345) {
          return { wsNorm: wall, isCustomWs: true, wsLabel: `${wall} mm (Sonder)` };
        }
        let best = null;
        for (const step of DIN_WS_STEPS) {
          if (wall >= step - 5 && wall <= step + 15) {
            if (best === null || Math.abs(wall - step) < Math.abs(wall - best)) {
              best = step;
            }
          }
        }
        if (best === null) {
          return { wsNorm: wall, isCustomWs: true, wsLabel: `${wall} mm (Sonder)` };
        }
        return { wsNorm: best, isCustomWs: false, wsLabel: `${best} mm (-5/+15)` };
      };

      // Deterministische DIN-18101- & 2-Modi-Rechenlogik mit 4-Farben-Semantik
      const computeDoorNorms = (st) => {
        const effB = Math.max(400, st.width - st.tilt);
        const mauerH = st.height;
        const tilt = st.tilt;

        // ==================== MODUS A: AUTO-BERECHNUNG ====================
        if (st.mode === "auto") {
          // Beste DIN-Breite im zulässigen Bereich [0..35 mm] finden (Optimal [5..25] bevorzugt)
          let matchedW = null;
          let fitW = null;
          for (const brmB of DIN_BRM_W) {
            const f = evalWidthFit(effB, brmB);
            if (f.kind === "optimal" || f.kind === "tight" || f.kind === "wide") {
              const score = (f.kind === "optimal" ? 0 : 100) + Math.abs(f.diff - 10);
              const prevScore = fitW ? (fitW.kind === "optimal" ? 0 : 100) + Math.abs(fitW.diff - 10) : Infinity;
              if (score < prevScore) {
                matchedW = brmB;
                fitW = f;
              }
            }
          }

          // Beste DIN-Höhe im zulässigen Bereich [0..30 mm] finden (Optimal [5..20] bevorzugt)
          let matchedH = null;
          let fitH = null;
          for (const brmH of DIN_BRM_H) {
            const f = evalHeightFit(mauerH, brmH);
            if (f.kind === "optimal" || f.kind === "tight" || f.kind === "wide") {
              const score = (f.kind === "optimal" ? 0 : 100) + Math.abs(f.diff - 5);
              const prevScore = fitH ? (fitH.kind === "optimal" ? 0 : 100) + Math.abs(fitH.diff - 5) : Infinity;
              if (score < prevScore) {
                matchedH = brmH;
                fitH = f;
              }
            }
          }

          const isCustomW = matchedW === null;
          const isCustomH = matchedH === null;
          const brW = isCustomW ? Math.floor((effB - 10) / 5) * 5 : matchedW;
          const brH = isCustomH ? Math.floor((mauerH - 5) / 5) * 5 : matchedH;
          const tbW = brW - 15;
          const tbH = brH - 15;
          const zfW = brW - 34;
          const zfH = brH - 17;

          const wsMatch = matchDinWs(st.wall);
          const isCustomAny = isCustomW || isCustomH || wsMatch.isCustomWs;
          const customParts = [];
          if (isCustomW) customParts.push("Breite");
          if (isCustomH) customParts.push("Höhe");
          if (wsMatch.isCustomWs) customParts.push("Wandstärke");

          // Fall 1 (ROT): Schieflage > 14 mm (echter bauseitiger Alarm!)
          if (tilt > 14) {
            return {
              mode: "auto",
              tone: "red",
              fitError: "tilt",
              isCustom: isCustomAny,
              showAutoFix: false,
              effB,
              brW,
              brH,
              zfW,
              zfH,
              tbW,
              tbH,
              doorWs: wsMatch.wsNorm,
              wsLabel: wsMatch.wsLabel,
              badgeText: isCustomAny ? "AUTO · SONDERMASS" : "AUTO · DIN 18101",
              ampelTitle: "✕ WAND ZU SCHIEF",
              ampelSub: `Schieflage ${tilt} mm – bauseits ausgleichen`,
              devLabel: `${tilt} mm · Nacharbeit nötig`,
              detailText: `Die Schieflage (${tilt} mm) überschreitet 14 mm: Selbst mit Sondermaß entsteht ein zu großer Keilspalt für 60-mm-Bekleidungen. Wandlaibung vor Montage bauseits beiputzen.`
            };
          }

          // Fall 2 (BLAU / CYAN): Sondermaß im Auto-Modus (KEIN Fehler!)
          if (isCustomAny) {
            const partsStr = customParts.join(" & ");
            const tiltHint = tilt >= 6 ? ` · ${tilt} mm lotrecht ausrichten` : "";
            return {
              mode: "auto",
              tone: "blue",
              fitError: "none",
              isCustom: true,
              showAutoFix: false,
              effB,
              brW,
              brH,
              zfW,
              zfH,
              tbW,
              tbH,
              doorWs: wsMatch.wsNorm,
              wsLabel: wsMatch.wsLabel,
              badgeText: "AUTO · SONDERMASS",
              ampelTitle: "✓ SONDERMASS (AUTO)",
              ampelSub: `Kein Problem – exakt berechnet (${partsStr})${tiltHint}`,
              devLabel: tilt >= 6 ? `${tilt} mm · Lotrecht richten` : `Sondermaß (${partsStr})`,
              detailText: `Die Rohbauöffnung (${st.width} × ${mauerH} mm, Wand ${st.wall} mm) liegt abseits der Standard-DIN (${partsStr}). Kein Problem: DoorMeasure Pro berechnet automatisch das exakte Sondermaß ${brW} × ${brH} mm.`
            };
          }

          // Fall 3 (GELB / AMBER): DIN passt, aber knapp oder Schieflage 6..14 mm
          const isTightW = fitW.kind === "tight";
          const isWideW = fitW.kind === "wide";
          const isTightH = fitH.kind === "tight";
          const isWideH = fitH.kind === "wide";
          if (tilt >= 6 || isTightW || isWideW || isTightH || isWideH) {
            let reason = `Schieflage ${tilt} mm – lotrecht ausrichten`;
            if (tilt < 6) {
              if (isTightW) reason = `Wenig Luft (+${fitW.diff} mm) – Bandtaschen prüfen`;
              else if (isWideW) reason = `Große Fuge (+${fitW.diff} mm) – Überdeckung prüfen`;
              else if (isTightH) reason = `Höhe eng (+${fitH.diff} mm) – OKFF prüfen`;
              else reason = `Hohe Kopffuge (+${fitH.diff} mm) – Überdeckung prüfen`;
            }
            return {
              mode: "auto",
              tone: "amber",
              fitError: "none",
              isCustom: false,
              showAutoFix: false,
              effB,
              brW,
              brH,
              zfW,
              zfH,
              tbW,
              tbH,
              doorWs: wsMatch.wsNorm,
              wsLabel: wsMatch.wsLabel,
              badgeText: "AUTO · DIN 18101",
              ampelTitle: "⚠ TOLERANZ KNAPP",
              ampelSub: reason,
              devLabel: tilt >= 6 ? `${tilt} mm · Ausrichten` : `+${fitW.diff} mm · Knapp`,
              detailText: `DIN-18101-Tür ${brW} × ${brH} mm ist montierbar, liegt aber im Grenzbereich (${reason}). Zarge sauber im Lot unterfüttern.`
            };
          }

          // Fall 4 (GRÜN): DIN Optimal & Schieflage <= 5 mm
          return {
            mode: "auto",
            tone: "green",
            fitError: "none",
            isCustom: false,
            showAutoFix: false,
            effB,
            brW,
            brH,
            zfW,
            zfH,
            tbW,
            tbH,
            doorWs: wsMatch.wsNorm,
            wsLabel: wsMatch.wsLabel,
            badgeText: "AUTO · DIN 18101",
            ampelTitle: "✓ AUTO · DIN 18101 OPTIMAL",
            ampelSub: `DIN 18101 · +${fitW.diff} mm Luft`,
            devLabel: tilt === 0 ? "0 mm · Lotrecht" : `${tilt} mm · Im Lot`,
            detailText: `Die Maueröffnung (${st.width} × ${mauerH} mm) liegt optimal im DIN-18101-Fenster für Baurichtmaß ${brW} × ${brH} mm (+${fitW.diff} mm Breite, +${fitH.diff} mm Höhe). Montage ohne Nacharbeit.`
          };
        }

        // ==================== MODUS B: TÜRMAß MANUELL ====================
        const tbW = st.manTbW;
        const tbH = st.manTbH;
        const brW = tbW + 15;
        const brH = tbH + 15;
        const zfW = brW - 34;
        const zfH = brH - 17;
        const doorWs = st.manWs;
        const wsMin = doorWs - 5;
        const wsMax = doorWs + 15;
        const wsOk = st.wall >= wsMin && st.wall <= wsMax;

        const fitW = evalWidthFit(effB, brW);
        const fitH = evalHeightFit(mauerH, brH);
        const isDinDoor = DIN_BRM_W.includes(brW) && DIN_BRM_H.includes(brH);

        // Fall 1 (ROT): Schieflage > 14 mm
        if (tilt > 14) {
          return {
            mode: "manual",
            tone: "red",
            fitError: fitW.kind === "collision" || fitH.kind === "collision" ? "collision" : "tilt",
            isCustom: !isDinDoor,
            showAutoFix: false,
            effB,
            brW,
            brH,
            zfW,
            zfH,
            tbW,
            tbH,
            doorWs,
            wsLabel: `${doorWs} mm (-5/+15)`,
            badgeText: "MANUELL · EIGENE TÜRWAHL",
            ampelTitle: "✕ WAND ZU SCHIEF",
            ampelSub: `Schieflage ${tilt} mm – bauseits ausgleichen`,
            devLabel: `${tilt} mm · Nacharbeit nötig`,
            detailText: `Schieflage ${tilt} mm überschreitet 14 mm – die Rohbauwand muss vor dem Einbau bauseits ausgeglichen werden.`
          };
        }

        // Fall 2 (ROT): Manuell gewählte Tür passt physisch NICHT (Kollision / zu großer Spalt / falsche Zargentiefe)
        if (fitW.kind === "collision" || fitH.kind === "collision") {
          const msg =
            fitW.kind === "collision"
              ? `Breite ${Math.abs(fitW.diff)} mm zu groß für Öffnung`
              : `Höhe ${Math.abs(fitH.diff)} mm zu hoch für Öffnung`;
          return {
            mode: "manual",
            tone: "red",
            fitError: "collision",
            isCustom: !isDinDoor,
            showAutoFix: true,
            effB,
            brW,
            brH,
            zfW,
            zfH,
            tbW,
            tbH,
            doorWs,
            wsLabel: `${doorWs} mm (-5/+15)`,
            badgeText: "MANUELL · EIGENE TÜRWAHL",
            ampelTitle: "✕ PASST NICHT · KOLLISION",
            ampelSub: msg,
            devLabel: `Kollision · ${msg}`,
            detailText: `Die manuell gewählte Tür (${tbW} × ${tbH} mm, BRM ${brW} × ${brH} mm) kollidiert mit dem Rohbau (${msg}).`
          };
        }

        if (fitW.kind === "gap" || fitH.kind === "gap") {
          const msg =
            fitW.kind === "gap"
              ? `Öffnung +${fitW.diff} mm breiter als BRM`
              : `Öffnung +${fitH.diff} mm höher als BRM`;
          return {
            mode: "manual",
            tone: "red",
            fitError: "gap",
            isCustom: !isDinDoor,
            showAutoFix: true,
            effB,
            brW,
            brH,
            zfW,
            zfH,
            tbW,
            tbH,
            doorWs,
            wsLabel: `${doorWs} mm (-5/+15)`,
            badgeText: "MANUELL · EIGENE TÜRWAHL",
            ampelTitle: "✕ SPALT ZU GROSS · BLENDE DECKT NICHT",
            ampelSub: msg,
            devLabel: `Spalt zu groß · +${Math.max(fitW.diff, fitH.diff)} mm`,
            detailText: `Die manuell gewählte Tür (${tbW} × ${tbH} mm) ist zu klein für die Maueröffnung (${msg}) – die 60-mm-Bekleidung deckt die Fuge nicht sicher ab.`
          };
        }

        if (!wsOk) {
          const msg =
            st.wall < wsMin
              ? `Zarge ${wsMin - st.wall} mm zu tief für Wand (${st.wall} mm)`
              : `Wand ${st.wall - wsMax} mm zu dick für Zarge (${doorWs} mm)`;
          return {
            mode: "manual",
            tone: "red",
            fitError: "wall",
            isCustom: !isDinDoor,
            showAutoFix: true,
            effB,
            brW,
            brH,
            zfW,
            zfH,
            tbW,
            tbH,
            doorWs,
            wsLabel: `${doorWs} mm (-5/+15)`,
            badgeText: "MANUELL · EIGENE TÜRWAHL",
            ampelTitle: "✕ PASST NICHT · WANDSTÄRKE",
            ampelSub: msg,
            devLabel: "Zargentiefe passt nicht",
            detailText: `Die gewählte Zargen-Wandstärke (${doorWs} mm, Verstellbereich ${wsMin}–${wsMax} mm) passt nicht zur Rohbauwand (${st.wall} mm).`
          };
        }

        // Fall 3 (GELB): Manuelle Tür passt knapp oder Schieflage 6..14 mm
        if (tilt >= 6 || fitW.kind !== "optimal" || fitH.kind !== "optimal") {
          let reason = `Schieflage ${tilt} mm – lotrecht ausrichten`;
          if (tilt < 6) {
            if (fitW.kind === "tight") reason = `Wenig Luft (+${fitW.diff} mm) – Bandtaschen prüfen`;
            else if (fitW.kind === "wide") reason = `Große Fuge (+${fitW.diff} mm) – Überdeckung prüfen`;
            else if (fitH.kind === "tight") reason = `Höhe eng (+${fitH.diff} mm) – OKFF prüfen`;
            else reason = `Hohe Kopffuge (+${fitH.diff} mm) – Überdeckung prüfen`;
          }
          return {
            mode: "manual",
            tone: "amber",
            fitError: "none",
            isCustom: !isDinDoor,
            showAutoFix: false,
            effB,
            brW,
            brH,
            zfW,
            zfH,
            tbW,
            tbH,
            doorWs,
            wsLabel: `${doorWs} mm (-5/+15)`,
            badgeText: "MANUELL · EIGENE TÜRWAHL",
            ampelTitle: "⚠ TOLERANZ KNAPP",
            ampelSub: reason,
            devLabel: tilt >= 6 ? `${tilt} mm · Ausrichten` : `+${fitW.diff} mm · Knapp`,
            detailText: `Manuelle Türwahl (${tbW} × ${tbH} mm) liegt im Grenzbereich (${reason}).`
          };
        }

        // Fall 4 (GRÜN): Manuelle Türwahl passt optimal!
        return {
          mode: "manual",
          tone: "green",
          fitError: "none",
          isCustom: !isDinDoor,
          showAutoFix: false,
          effB,
          brW,
          brH,
          zfW,
          zfH,
          tbW,
          tbH,
          doorWs,
          wsLabel: `${doorWs} mm (-5/+15)`,
          badgeText: "MANUELL · EIGENE TÜRWAHL",
          ampelTitle: isDinDoor ? "✓ DIN 18101 OPTIMAL" : "✓ TÜRWAHL PASST OPTIMAL",
          ampelSub: `Manuell · +${fitW.diff} mm Luft`,
          devLabel: tilt === 0 ? "0 mm · Lotrecht" : `${tilt} mm · Im Lot`,
          detailText: `Die manuell gewählte Tür (${tbW} × ${tbH} mm, BRM ${brW} × ${brH} mm) passt optimal in die Öffnung (+${fitW.diff} mm Breite, +${fitH.diff} mm Höhe).`
        };
      };

      const renderTab2FromCalc = (calc, dims) => {
        if (!calc) return;
        if (ampelHousing) ampelHousing.setAttribute("data-tone", calc.tone);
        if (redLight) redLight.classList.toggle("is-on", calc.tone === "red");
        if (yellowLight) yellowLight.classList.toggle("is-on", calc.tone === "amber");
        if (greenLight) greenLight.classList.toggle("is-on", calc.tone === "green" || calc.tone === "blue");

        if (ampelBadge) {
          if (calc.tone === "green") {
            ampelBadge.className = "ampel-status-badge ampel-status-badge--green";
            ampelBadge.innerHTML = `<span>●</span> <span>${calc.ampelTitle}</span>`;
          } else if (calc.tone === "blue") {
            ampelBadge.className = "ampel-status-badge ampel-status-badge--blue";
            ampelBadge.innerHTML = `<span>✦</span> <span>${calc.ampelTitle} · KEIN PROBLEM</span>`;
          } else if (calc.tone === "amber") {
            ampelBadge.className = "ampel-status-badge ampel-status-badge--yellow";
            ampelBadge.innerHTML = `<span>▲</span> <span>${calc.ampelTitle}</span>`;
          } else {
            ampelBadge.className = "ampel-status-badge ampel-status-badge--red";
            ampelBadge.innerHTML = `<span>✕</span> <span>${calc.ampelTitle}</span>`;
          }
        }

        if (ampelText) ampelText.textContent = calc.detailText;
        if (ampelLi1) {
          ampelLi1.textContent = `Zargen-Wandstärke ${calc.wsLabel} · Rohbauwand ${dims.wall} mm.`;
        }
        if (ampelLi2) {
          ampelLi2.textContent = `${calc.isCustom ? "Sonder-BRM" : "Baurichtmaß"} ${calc.brW} × ${calc.brH} mm · Zargenfalz ${calc.zfW} × ${calc.zfH} mm · Türblatt ${calc.tbW} × ${calc.tbH} mm.`;
        }
      };

      const applyDoor3dState = (nextState, syncInputs = true) => {
        state = {
          mode: nextState.mode === "manual" ? "manual" : "auto",
          width: clampVal(nextState.width, 600, 1300),
          height: clampVal(nextState.height, 1800, 2300),
          wall: clampVal(nextState.wall, 80, 360),
          tilt: clampVal(nextState.tilt, 0, 24),
          manTbW: clampVal(nextState.manTbW ?? state.manTbW, 550, 1300),
          manTbH: clampVal(nextState.manTbH ?? state.manTbH, 1750, 2300),
          manWs: clampVal(nextState.manWs ?? state.manWs, 80, 360)
        };

        const calc = computeDoorNorms(state);
        lastCalc = calc;

        // Modus-UI & Manuell-Panel synchronisieren
        modeBtns.forEach((b) => {
          const active = b.getAttribute("data-dm-mode") === state.mode;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        if (manualPanel) {
          manualPanel.classList.toggle("is-hidden", state.mode !== "manual");
        }
        dinWChips.forEach((c) => {
          c.classList.toggle("is-active", Number(c.getAttribute("data-man-tbw")) === state.manTbW);
        });
        dinHChips.forEach((c) => {
          c.classList.toggle("is-active", Number(c.getAttribute("data-man-tbh")) === state.manTbH);
        });

        // 1. Proportionale 3D-Geometrie: Maueröffnung exakt aus Wandmaßen, Tür/Zarge exakt aus gewählter Tür!
        const openW = state.width * SCALE_XY;
        const openH = state.height * SCALE_XY;
        const wallD = state.wall * SCALE_Z;
        const doorOuterW = calc.brW * SCALE_XY;
        const doorOuterH = calc.brH * SCALE_XY;
        const frameD = calc.doorWs * SCALE_Z + 10;
        const maxDepth = Math.max(wallD, frameD);
        const pillarW = 40;
        const lintelH = 26;
        const frameThick = 10.5;
        const leafD = 7;

        const extraL = 32;
        const tiltPx = Math.min(openW * 0.25, state.tilt * 1.18);
        const rBoxW = pillarW + extraL;

        if (stage) {
          stage.setAttribute("data-tone", calc.tone);
          stage.setAttribute("data-mode", state.mode);
          stage.classList.toggle("is-custom", calc.isCustom);
          stage.style.setProperty("--wall-depth", `${maxDepth.toFixed(1)}px`);
          stage.style.setProperty("--open-w", `${openW.toFixed(1)}px`);
          stage.style.setProperty("--open-h", `${openH.toFixed(1)}px`);
        }
        if (workflowHeader) {
          workflowHeader.setAttribute("data-tone", calc.tone);
        }

        // Bodenraster exakt auf OKFF (Unterkante der Maueröffnung = +openH/2)
        if (floorPlane) {
          floorPlane.style.setProperty("--floor-y", `${(openH / 2 + 1).toFixed(1)}px`);
        }

        // EBENE 1: Echte 3D-Mauerwerk-Quader (exakt nach Rohbau-Wandmaßen)
        const totalWallW = openW + pillarW * 2;
        setSolidBox(solidLintel, totalWallW, lintelH, wallD, 0, -(openH / 2 + lintelH / 2), 0);
        setSolidBox(solidWallLeft, pillarW, openH, wallD, -(openW / 2 + pillarW / 2), 0, 0);
        setSolidBox(solidWallRight, rBoxW, openH, wallD, openW / 2 + (pillarW - extraL) / 2, 0, 0);

        const plumbX = extraL;
        const slantedTopX = +(extraL - tiltPx).toFixed(2);
        const bPlumbX = rBoxW - extraL;
        const bSlantedTopX = +(bPlumbX + tiltPx).toFixed(2);

        if (rwallFrontSvg) rwallFrontSvg.setAttribute("viewBox", `0 0 ${rBoxW} ${openH.toFixed(1)}`);
        if (rwallBackSvg) rwallBackSvg.setAttribute("viewBox", `0 0 ${rBoxW} ${openH.toFixed(1)}`);

        const frontPoly = `${slantedTopX},0 ${rBoxW},0 ${rBoxW},${openH.toFixed(1)} ${plumbX},${openH.toFixed(1)}`;
        const backPoly = `0,0 ${bSlantedTopX},0 ${bPlumbX},${openH.toFixed(1)} 0,${openH.toFixed(1)}`;
        const wedgeOp = state.tilt > 0 ? Math.min(0.92, 0.28 + state.tilt * 0.03).toFixed(2) : "0";

        if (rwallPolyF) rwallPolyF.setAttribute("points", frontPoly);
        if (rwallHatchF) rwallHatchF.setAttribute("points", frontPoly);
        if (rwallWedgeF) {
          rwallWedgeF.setAttribute("points", `${slantedTopX},0 ${plumbX},0 ${plumbX},${openH.toFixed(1)}`);
          rwallWedgeF.setAttribute("opacity", wedgeOp);
        }
        if (rwallLotF) {
          rwallLotF.setAttribute("x1", String(plumbX));
          rwallLotF.setAttribute("y1", "0");
          rwallLotF.setAttribute("x2", String(plumbX));
          rwallLotF.setAttribute("y2", openH.toFixed(1));
        }
        if (rwallEdgeF) {
          rwallEdgeF.setAttribute("x1", String(slantedTopX));
          rwallEdgeF.setAttribute("y1", "0");
          rwallEdgeF.setAttribute("x2", String(plumbX));
          rwallEdgeF.setAttribute("y2", openH.toFixed(1));
        }

        if (rwallPolyB) rwallPolyB.setAttribute("points", backPoly);
        if (rwallHatchB) rwallHatchB.setAttribute("points", backPoly);
        if (rwallWedgeB) {
          rwallWedgeB.setAttribute("points", `${bSlantedTopX},0 ${bPlumbX},0 ${bPlumbX},${openH.toFixed(1)}`);
          rwallWedgeB.setAttribute("opacity", wedgeOp);
        }
        if (rwallLotB) {
          rwallLotB.setAttribute("x1", String(bPlumbX));
          rwallLotB.setAttribute("y1", "0");
          rwallLotB.setAttribute("x2", String(bPlumbX));
          rwallLotB.setAttribute("y2", openH.toFixed(1));
        }
        if (rwallEdgeB) {
          rwallEdgeB.setAttribute("x1", String(bSlantedTopX));
          rwallEdgeB.setAttribute("y1", "0");
          rwallEdgeB.setAttribute("x2", String(bPlumbX));
          rwallEdgeB.setAttribute("y2", openH.toFixed(1));
        }

        if (rwallSlantedReveal) {
          const revealLen = Math.hypot(openH, tiltPx);
          const angleDeg = (Math.atan2(tiltPx, openH) * 180) / Math.PI;
          const midX = (slantedTopX + plumbX) / 2;
          const midY = openH / 2;
          rwallSlantedReveal.style.width = `${wallD.toFixed(1)}px`;
          rwallSlantedReveal.style.height = `${revealLen.toFixed(1)}px`;
          rwallSlantedReveal.style.left = `${(midX - wallD / 2).toFixed(1)}px`;
          rwallSlantedReveal.style.top = `${(midY - revealLen / 2).toFixed(1)}px`;
          rwallSlantedReveal.style.transform = `rotateZ(${(-angleDeg).toFixed(2)}deg) rotateY(-90deg)`;
        }

        // EBENE 2: Echte 3D-Umfassungszarge (steht exakt auf OKFF = +openH/2, skaliert nach gewählter Tür!)
        const frameCY = openH / 2 - doorOuterH / 2;
        setSolidBox(solidFrameLeft, frameThick, doorOuterH, frameD, -(doorOuterW / 2 - frameThick / 2), frameCY, 0);
        setSolidBox(solidFrameRight, frameThick, doorOuterH, frameD, doorOuterW / 2 - frameThick / 2, frameCY, 0);
        setSolidBox(solidFrameTop, doorOuterW, frameThick, frameD, 0, openH / 2 - doorOuterH + frameThick / 2, 0);

        const isCollision = calc.fitError === "collision" || calc.fitError === "wall" || calc.fitError === "tilt";
        const isGapError = calc.fitError === "gap";
        if (layerFrame) {
          layerFrame.classList.toggle("is-collision", isCollision);
          layerFrame.classList.toggle("is-gap-error", isGapError);
        }
        if (solidFrameRight) {
          solidFrameRight.classList.toggle("is-collision", calc.tone === "red");
        }

        if (depthCallout && depthPill) {
          depthCallout.style.setProperty("--depth-w", `${wallD.toFixed(1)}px`);
          depthCallout.style.setProperty("--depth-x", `${(-(Math.max(openW, doorOuterW) / 2 + pillarW + 10)).toFixed(1)}px`);
          depthPill.textContent = `${state.wall} mm`;
        }

        // EBENE 3: Echtes 3D-Türblatt (exakt nach gewählter Türblatt-Größe, bodenbündig über OKFF)
        const leafW = Math.max(40, doorOuterW - frameThick * 2 + 2);
        const leafH = Math.max(150, doorOuterH - frameThick - 1);
        const leafCenterY = openH / 2 - leafH / 2 - 1;
        if (leafPivot) {
          leafPivot.style.setProperty("--leaf-w", `${leafW.toFixed(1)}px`);
          leafPivot.style.setProperty("--leaf-h", `${leafH.toFixed(1)}px`);
          leafPivot.style.setProperty("--leaf-x", `${(-leafW / 2).toFixed(1)}px`);
          leafPivot.style.setProperty("--leaf-y", `${leafCenterY.toFixed(1)}px`);
        }
        setSolidBox(solidLeaf, leafW, leafH, leafD, 0, 0, 0);

        // EBENE 4: Dynamisches Laser-Messgitter & Callouts
        const refMaxW = Math.max(totalWallW, doorOuterW + 24);
        const refMaxH = Math.max(openH, doorOuterH);
        const svgW = Math.max(300, Math.round(refMaxW + 128));
        const svgH = Math.max(335, Math.round(refMaxH + lintelH + 74));
        const cx = svgW / 2;
        const cy = svgH / 2;
        const openLeftX = +(cx - openW / 2).toFixed(1);
        const openRightTopX = +(cx + openW / 2 - tiltPx).toFixed(1);
        const openTopY = +(cy - openH / 2).toFixed(1);
        const openBotY = +(cy + openH / 2).toFixed(1);
        const laserBarY = +(openTopY + 10).toFixed(1);

        if (laserSvg) {
          laserSvg.setAttribute("viewBox", `0 0 ${svgW} ${svgH}`);
          laserSvg.style.width = `${svgW}px`;
          laserSvg.style.height = `${svgH}px`;
          const fGreen = laserSvg.querySelector("#dm3dGreenGlow");
          const fTone = laserSvg.querySelector("#dm3dToneGlow");
          if (fGreen) { fGreen.setAttribute("width", String(svgW)); fGreen.setAttribute("height", String(svgH)); }
          if (fTone) { fTone.setAttribute("width", String(svgW)); fTone.setAttribute("height", String(svgH)); }
        }
        if (scanBeam) {
          scanBeam.setAttribute("x1", String(openLeftX));
          scanBeam.setAttribute("x2", String(openRightTopX));
          scanBeam.setAttribute("y1", String(openTopY + 8));
          scanBeam.setAttribute("y2", String(openTopY + 8));
          scanBeam.style.setProperty("--scan-dist", `${Math.round(openH - 18)}px`);
        }
        if (laserHeight) {
          laserHeight.setAttribute("x1", String(cx));
          laserHeight.setAttribute("x2", String(cx));
          laserHeight.setAttribute("y1", String(openTopY));
          laserHeight.setAttribute("y2", String(openBotY));
        }
        if (laserWidth) {
          laserWidth.setAttribute("x1", String(openLeftX));
          laserWidth.setAttribute("x2", String(openRightTopX));
          laserWidth.setAttribute("y1", String(laserBarY));
          laserWidth.setAttribute("y2", String(laserBarY));
        }
        if (laserLeftDot) {
          laserLeftDot.setAttribute("cx", String(openLeftX));
          laserLeftDot.setAttribute("cy", String(laserBarY));
        }
        if (pinchTarget) {
          pinchTarget.setAttribute("transform", `translate(${openRightTopX}, ${laserBarY})`);
        }
        if (widthPillGroup) {
          const midW = +((openLeftX + openRightTopX) / 2).toFixed(1);
          widthPillGroup.setAttribute("transform", `translate(${midW}, ${(openTopY - lintelH - 11).toFixed(1)})`);
        }
        if (tiltBadgeGroup && svgTilt) {
          svgTilt.textContent = `∠ ${state.tilt} mm`;
          tiltBadgeGroup.setAttribute("transform", `translate(${(cx + openW / 2 + pillarW + 18).toFixed(1)}, ${(openTopY + 12).toFixed(1)})`);
          tiltBadgeGroup.setAttribute("opacity", state.tilt > 0 ? "1" : "0");
        }
        if (heightPillGroup) {
          heightPillGroup.setAttribute("transform", `translate(${(cx + Math.max(openW, doorOuterW) / 2 + pillarW + 22).toFixed(1)}, ${cy.toFixed(1)})`);
        }
        if (wsPillGroup) {
          wsPillGroup.setAttribute("transform", `translate(${(cx - Math.max(openW, doorOuterW) / 2 - pillarW - 20).toFixed(1)}, ${cy.toFixed(1)})`);
        }
        if (okffLine) {
          okffLine.setAttribute("x1", String(Math.max(12, Math.round(cx - refMaxW / 2 - 22))));
          okffLine.setAttribute("x2", String(Math.min(svgW - 12, Math.round(cx + refMaxW / 2 + 22))));
          okffLine.setAttribute("y1", String(openBotY));
          okffLine.setAttribute("y2", String(openBotY));
        }
        if (okffDotL) {
          okffDotL.setAttribute("cx", String(Math.max(14, Math.round(cx - refMaxW / 2 - 20))));
          okffDotL.setAttribute("cy", String(openBotY));
        }
        if (okffDotR) {
          okffDotR.setAttribute("cx", String(Math.min(svgW - 14, Math.round(cx + refMaxW / 2 + 20))));
          okffDotR.setAttribute("cy", String(openBotY));
        }
        if (okffPillGroup) {
          okffPillGroup.setAttribute("transform", `translate(${Math.round(cx - refMaxW / 2 + 24)}, ${(openBotY + 18).toFixed(1)})`);
        }

        // 2. HUD, 4-Farben-Ampel & Telemetrie aktualisieren
        if (svgMo) svgMo.textContent = `${calc.effB} mm`;
        if (svgWs) svgWs.textContent = `${state.wall} mm`;
        if (svgHeight) svgHeight.textContent = `${state.height} mm`;

        if (modeBadge) modeBadge.textContent = calc.badgeText;
        if (ledRed) ledRed.classList.toggle("is-on", calc.tone === "red");
        if (ledAmber) ledAmber.classList.toggle("is-on", calc.tone === "amber");
        if (ledGreen) ledGreen.classList.toggle("is-on", calc.tone === "green");
        if (ledBlue) ledBlue.classList.toggle("is-on", calc.tone === "blue");
        if (ampelTitle) ampelTitle.textContent = calc.ampelTitle;
        if (ampelSub) ampelSub.textContent = calc.ampelSub;
        if (autofixBtn) autofixBtn.classList.toggle("is-hidden", !calc.showAutoFix);

        const suffix = state.mode === "auto" ? " (Auto)" : " (Manuell)";
        if (lblBr) lblBr.textContent = (calc.isCustom ? "Sonder-BRM" : "Baurichtmaß") + suffix;
        if (lblZf) lblZf.textContent = (calc.isCustom ? "Sonder-Falz" : "Zargenfalz") + suffix;
        if (lblTb) lblTb.textContent = (calc.isCustom ? "Sonder-Blatt" : "Türblatt") + suffix;
        if (lblWs) lblWs.textContent = "Wandstärke" + suffix;

        if (valBr) valBr.textContent = `${calc.brW} × ${calc.brH} mm`;
        if (valZf) valZf.textContent = `${calc.zfW} × ${calc.zfH} mm`;
        if (valTb) valTb.textContent = `${calc.tbW} × ${calc.tbH} mm`;
        if (valWs) valWs.textContent = calc.wsLabel;
        if (valDev) valDev.textContent = calc.devLabel;

        // Eingabefelder & Schieflage-Slider synchronisieren
        if (syncInputs) {
          if (inputWidth && Number(inputWidth.value) !== state.width) inputWidth.value = String(state.width);
          if (inputHeight && Number(inputHeight.value) !== state.height) inputHeight.value = String(state.height);
          if (inputWall && Number(inputWall.value) !== state.wall) inputWall.value = String(state.wall);
          if (inputManTbW && Number(inputManTbW.value) !== state.manTbW) inputManTbW.value = String(state.manTbW);
          if (inputManTbH && Number(inputManTbH.value) !== state.manTbH) inputManTbH.value = String(state.manTbH);
          if (inputManWs && Number(inputManWs.value) !== state.manWs) inputManWs.value = String(state.manWs);
        }
        if (tiltSlider) {
          if (Number(tiltSlider.value) !== state.tilt) tiltSlider.value = String(state.tilt);
          tiltSlider.style.setProperty("--slider-pct", `${((state.tilt / 24) * 100).toFixed(1)}%`);
          tiltSlider.setAttribute("data-tone", calc.tone);
        }
        if (tiltReadout) {
          tiltReadout.textContent = `${state.tilt} mm`;
          tiltReadout.setAttribute("data-tone", calc.tone);
        }

        // Schritt 2 & Schritt 3 live mit den aktuellen Maßen synchronisieren
        const activeAmpelMode = host.querySelector("[data-ampel-test].is-active")?.getAttribute("data-ampel-test") || "live";
        if (activeAmpelMode === "live") {
          renderTab2FromCalc(calc, state);
        }
        if (pdfLiveBr) pdfLiveBr.textContent = `${calc.brW} × ${calc.brH} mm`;
        if (pdfLiveWs) pdfLiveWs.textContent = `${calc.doorWs} mm`;
        if (pdfLiveType) pdfLiveType.textContent = calc.isCustom ? "Sonder" : "DIN";
        if (pdfStamp) pdfStamp.textContent = calc.isCustom ? "✓ SONDERMASS GEPRÜFT" : "✓ DIN 18101 GEPRÜFT";
        if (pdfMatchHead) {
          pdfMatchHead.textContent = calc.isCustom
            ? `✓ Sondermaß ${calc.brW} × ${calc.brH} mm im Angebot bestätigt`
            : `✓ 12 Zargen & Türblätter abgeglichen`;
        }
        if (pdfMatchSub) {
          pdfMatchSub.textContent = `Wandstärke ${calc.wsLabel} · 0 Maßabweichungen · Alle DIN-Richtungen korrekt`;
        }
      };

      const clearPresetHighlight = () => {
        presets.forEach((b) => b.classList.remove("is-active"));
      };

      // Szenario-Presets (immer Auto-Modus + füllen Wandmaße & Schieflage aus)
      presets.forEach((btn) => {
        btn.addEventListener("click", () => {
          presets.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          const key = btn.getAttribute("data-dm-preset");
          const p = DM_PRESETS[key] || DM_PRESETS.standard;
          applyDoor3dState({ ...state, ...p }, true);
        });
      });

      // 2-Wege-Modus-Umschalter: Auto-Berechnung vs. Türmaß manuell
      modeBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextMode = btn.getAttribute("data-dm-mode");
          if (nextMode === state.mode) return;
          clearPresetHighlight();
          if (nextMode === "manual" && lastCalc) {
            // Beim Wechsel in den Manuell-Modus aktuell berechnete Tür als Startwert übernehmen
            applyDoor3dState(
              {
                ...state,
                mode: "manual",
                manTbW: lastCalc.tbW,
                manTbH: lastCalc.tbH,
                manWs: lastCalc.doorWs
              },
              true
            );
          } else {
            applyDoor3dState({ ...state, mode: "auto" }, true);
          }
        });
      });

      // 1-Klick-Button im roten Manuell-HUD: „Passende Tür automatisch wählen“
      if (autofixBtn) {
        autofixBtn.addEventListener("click", () => {
          clearPresetHighlight();
          applyDoor3dState({ ...state, mode: "auto" }, true);
        });
      }

      // DIN-Schnellwahl-Chips im Manuell-Modus
      dinWChips.forEach((chip) => {
        chip.addEventListener("click", () => {
          clearPresetHighlight();
          applyDoor3dState({ ...state, mode: "manual", manTbW: Number(chip.getAttribute("data-man-tbw")) }, true);
        });
      });
      dinHChips.forEach((chip) => {
        chip.addEventListener("click", () => {
          clearPresetHighlight();
          applyDoor3dState({ ...state, mode: "manual", manTbH: Number(chip.getAttribute("data-man-tbh")) }, true);
        });
      });

      // Freie Wandmaß- & Manuell-Türmaß-Eingabefelder
      const bindDimInput = (el, key, min, max, forceManual = false) => {
        if (!el) return;
        const onChange = (commitClamp) => {
          const parsed = Number(el.value);
          if (!Number.isFinite(parsed)) return;
          if (!commitClamp && (parsed < min || parsed > max)) return;
          clearPresetHighlight();
          applyDoor3dState(
            {
              ...state,
              mode: forceManual ? "manual" : state.mode,
              [key]: clampVal(parsed, min, max)
            },
            commitClamp
          );
        };
        el.addEventListener("input", () => onChange(false));
        el.addEventListener("change", () => onChange(true));
      };
      bindDimInput(inputWidth, "width", 600, 1300);
      bindDimInput(inputHeight, "height", 1800, 2300);
      bindDimInput(inputWall, "wall", 80, 360);
      bindDimInput(inputManTbW, "manTbW", 550, 1300, true);
      bindDimInput(inputManTbH, "manTbH", 1750, 2300, true);
      bindDimInput(inputManWs, "manWs", 80, 360, true);

      nudgers.forEach((btn) => {
        btn.addEventListener("click", () => {
          const field = btn.getAttribute("data-dm-nudge");
          const delta = Number(btn.getAttribute("data-delta") || "0");
          clearPresetHighlight();
          applyDoor3dState({ ...state, [field]: (state[field] || 0) + delta }, true);
        });
      });

      manNudgers.forEach((btn) => {
        btn.addEventListener("click", () => {
          const field = btn.getAttribute("data-dm-man-nudge");
          const delta = Number(btn.getAttribute("data-delta") || "0");
          clearPresetHighlight();
          applyDoor3dState({ ...state, mode: "manual", [field]: (state[field] || 0) + delta }, true);
        });
      });

      // Schieflage-Slider (0 bis 24 mm)
      if (tiltSlider) {
        tiltSlider.addEventListener("input", () => {
          clearPresetHighlight();
          applyDoor3dState({ ...state, tilt: Number(tiltSlider.value) }, false);
        });
      }

      // Explosions-Ansicht Toggle & Reset-Hilfsfunktion
      const DEFAULT_ORBIT_Y = -20;
      const DEFAULT_ORBIT_X = 8;
      let targetOrbitY = DEFAULT_ORBIT_Y;
      let targetOrbitX = DEFAULT_ORBIT_X;
      let smoothOrbitY = DEFAULT_ORBIT_Y;
      let smoothOrbitX = DEFAULT_ORBIT_X;

      const setExplodedState = (exploded) => {
        isExploded = Boolean(exploded);
        stage?.classList.toggle("is-exploded", isExploded);
        explodeBtn?.classList.toggle("is-active", isExploded);
        explodeBtn?.setAttribute("aria-pressed", isExploded ? "true" : "false");
        if (explodeLabel) {
          explodeLabel.textContent = isExploded
            ? "Einbau-Ansicht schließen"
            : "3D-Schichten aufklappen";
        }
      };

      if (explodeBtn && stage) {
        explodeBtn.addEventListener("click", () => {
          setExplodedState(!isExploded);
          const normY = (((targetOrbitY + 180) % 360) + 360) % 360 - 180;
          if (isExploded && Math.abs(normY) < 12) {
            targetOrbitY -= 26;
          }
        });
      }

      // Button „Ansicht zurücksetzen“: setzt ausschließlich Kamera + Explosions-Status zurück
      if (resetViewBtn) {
        resetViewBtn.addEventListener("click", () => {
          targetOrbitY = DEFAULT_ORBIT_Y;
          targetOrbitX = DEFAULT_ORBIT_X;
          setExplodedState(false);
        });
      }

      // Button „Werte zurücksetzen“: setzt alle Eingaben auf DIN-Standard (Auto, 885x2005, 145mm, 0mm)
      if (resetValuesBtn) {
        resetValuesBtn.addEventListener("click", () => {
          presets.forEach((b) => {
            b.classList.toggle("is-active", b.getAttribute("data-dm-preset") === "standard");
          });
          applyDoor3dState(
            {
              mode: "auto",
              width: 885,
              height: 2005,
              wall: 145,
              tilt: 0,
              manTbW: 860,
              manTbH: 1985,
              manWs: 145
            },
            true
          );
        });
      }

      // Echte 360°-Orbit-Steuerung (linke Maustaste ziehen & Touch-Drag)
      const prefersReducedMotion =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      let isDragging = false;
      let dragStartX = 0;
      let dragStartY = 0;
      let startOrbitY = DEFAULT_ORBIT_Y;
      let startOrbitX = DEFAULT_ORBIT_X;
      let activePointerId = null;
      let rafId = 0;

      const onPointerDown = (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        if (e.target && e.target.closest("button")) return;
        isDragging = true;
        activePointerId = e.pointerId;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        startOrbitY = targetOrbitY;
        startOrbitX = targetOrbitX;
        viewport?.classList.add("is-dragging");
        orbitHint?.classList.add("is-faded");
        try {
          viewport?.setPointerCapture(e.pointerId);
        } catch {}
      };

      const onPointerMove = (e) => {
        if (!stage) return;
        const rect = stage.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          stage.style.setProperty("--mx", `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
          stage.style.setProperty("--my", `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
        }

        if (!isDragging || e.pointerId !== activePointerId) return;
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        targetOrbitY = startOrbitY + dx * 0.48;
        targetOrbitX = Math.max(-55, Math.min(55, startOrbitX - dy * 0.38));
      };

      const onPointerUp = (e) => {
        if (!isDragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
        isDragging = false;
        activePointerId = null;
        viewport?.classList.remove("is-dragging");
        try {
          viewport?.releasePointerCapture(e.pointerId);
        } catch {}
      };

      if (viewport) {
        viewport.addEventListener("pointerdown", onPointerDown);
        viewport.addEventListener("pointermove", onPointerMove);
        viewport.addEventListener("pointerup", onPointerUp);
        viewport.addEventListener("pointercancel", onPointerUp);
      }

      const tickOrbit = () => {
        if (!rig || !document.body.contains(stage)) return;
        const ease = prefersReducedMotion ? 1 : 0.16;
        smoothOrbitY += (targetOrbitY - smoothOrbitY) * ease;
        smoothOrbitX += (targetOrbitX - smoothOrbitX) * ease;
        rig.style.setProperty("--orbit-x", `${smoothOrbitX.toFixed(2)}deg`);
        rig.style.setProperty("--orbit-y", `${smoothOrbitY.toFixed(2)}deg`);
        rafId = requestAnimationFrame(tickOrbit);
      };
      rafId = requestAnimationFrame(tickOrbit);

      // 3-SCHRITTE-WORKFLOW & ANIMIERTE HANDWERKER-STRICHMÄNNCHEN-STORY
      let currentStep = 1;
      let travelTimer = null;

      const switchDoorStep = (targetStep) => {
        const nextStep = Number(targetStep);
        if (![1, 2, 3].includes(nextStep)) return;
        const prevStep = currentStep;
        currentStep = nextStep;

        if (travelTimer) {
          clearTimeout(travelTimer);
          travelTimer = null;
        }

        // Stepper-Buttons & Fortschrittspfad aktualisieren
        stepBtns.forEach((btn) => {
          const s = Number(btn.getAttribute("data-dm-step"));
          const active = s === nextStep;
          btn.classList.toggle("is-active", active);
          btn.classList.toggle("is-done", s < nextStep);
          btn.setAttribute("aria-selected", active ? "true" : "false");
        });

        if (stepperProgress) {
          const pct = nextStep === 1 ? 16 : nextStep === 2 ? 56 : 100;
          stepperProgress.style.width = `${pct}%`;
        }

        // Zugehörige Ansicht umschalten
        const targetId =
          nextStep === 1 ? "dm-tab-aufmass" : nextStep === 2 ? "dm-tab-ampel" : "dm-tab-pdf";
        dmViews.forEach((v) => v.classList.toggle("is-active", v.id === targetId));

        if (!workflowHeader) return;

        // Story-Übergangsanimation (Transporter fährt Baustelle <-> Büro!)
        const needsDriveToOffice = prevStep === 1 && (nextStep === 2 || nextStep === 3);
        const needsDriveToSite = (prevStep === 2 || prevStep === 3) && nextStep === 1;

        workflowHeader.classList.remove("is-driving-to-office", "is-driving-to-site", "is-mail-playing");

        if (!prefersReducedMotion && needsDriveToOffice) {
          workflowHeader.setAttribute("data-step", String(nextStep));
          workflowHeader.classList.add("is-driving-to-office");
          travelTimer = setTimeout(() => {
            workflowHeader.classList.remove("is-driving-to-office");
            if (nextStep === 3) {
              // Post-Flug direkt nach Ankunft im Büro abspielen
              void workflowHeader.offsetWidth;
              workflowHeader.classList.add("is-mail-playing");
            }
          }, 1050);
        } else if (!prefersReducedMotion && needsDriveToSite) {
          workflowHeader.setAttribute("data-step", "1");
          workflowHeader.classList.add("is-driving-to-site");
          travelTimer = setTimeout(() => {
            workflowHeader.classList.remove("is-driving-to-site");
          }, 1050);
        } else {
          workflowHeader.setAttribute("data-step", String(nextStep));
          if (nextStep === 3 && !prefersReducedMotion) {
            void workflowHeader.offsetWidth;
            workflowHeader.classList.add("is-mail-playing");
          }
        }
      };

      stepBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          switchDoorStep(btn.getAttribute("data-dm-step"));
        });
      });

      gotoBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          switchDoorStep(btn.getAttribute("data-dm-goto"));
          workflowHeader?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      });

      activeModalCleanup = () => {
        if (rafId) cancelAnimationFrame(rafId);
        if (travelTimer) clearTimeout(travelTimer);
        if (viewport) {
          viewport.removeEventListener("pointerdown", onPointerDown);
          viewport.removeEventListener("pointermove", onPointerMove);
          viewport.removeEventListener("pointerup", onPointerUp);
          viewport.removeEventListener("pointercancel", onPointerUp);
        }
      };

      // Tab 2: Ampel-Szenario-Chips (inkl. Live-Übernahme aus Schritt 1 + alle 4 Zustände)
      ampelButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          ampelButtons.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          const mode = btn.getAttribute("data-ampel-test");

          if (mode === "live") {
            renderTab2FromCalc(lastCalc, state);
          } else if (mode === "green") {
            const p = { ...state, ...DM_PRESETS.standard };
            renderTab2FromCalc(computeDoorNorms(p), p);
          } else if (mode === "blue") {
            const p = { ...state, ...DM_PRESETS.sondermass };
            renderTab2FromCalc(computeDoorNorms(p), p);
          } else if (mode === "yellow") {
            const p = { ...state, mode: "auto", width: 890, height: 2010, wall: 165, tilt: 8 };
            renderTab2FromCalc(computeDoorNorms(p), p);
          } else if (mode === "red") {
            const p = { ...state, ...DM_PRESETS.alarm };
            renderTab2FromCalc(computeDoorNorms(p), p);
          }
        });
      });

      // Initialen Zustand setzen (Auto-Modus, DIN Standard 885x2005, 145mm, 0mm)
      applyDoor3dState({ ...state, ...DM_PRESETS.standard }, true);
      if (stepperProgress) stepperProgress.style.width = "16%";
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
        montage: "Morgen 14:30 Aufmaß prüfen #Montage @Baustelle p1 +Manuel",
        privat: "Freitag 9 Uhr Steuerbelege scannen #Privat @Büro p2",
        ki: "Login-Maske und PDF-Bericht erweitern #KundenApp !ai:bereit p1"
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

        const prioMatch = rest.match(/(?:^|\s)!?p([1-4])\b/i);
        const prioNum = prioMatch ? prioMatch[1] : "4";
        const prioLabels = {
          "1": "P1 · Hoch (Rot)",
          "2": "P2 · Wichtig (Gelb)",
          "3": "P3 · Normal (Blau)",
          "4": "P4 · Standard"
        };
        rest = rest.replace(/(?:^|\s)!?p([1-4])\b/gi, " ");

        const assignMatch = rest.match(/\+([A-Za-zÄÖÜäöüß0-9_-]+)/);
        const aiMatch = rest.match(/!ai:([A-Za-z0-9_-]+)/i);
        let assignText = "Eigenes To-Do";
        if (assignMatch) assignText = `+${assignMatch[1]} (Zugewiesen)`;
        else if (aiMatch) assignText = `!ai:${aiMatch[1]} (KI-Pipeline)`;
        rest = rest.replace(/\+[A-Za-zÄÖÜäöüß0-9_-]+/g, "").replace(/!ai:[A-Za-z0-9_-]+/gi, "");

        const dateRegex = /\b(morgen|heute|freitag|montag|dienstag|mittwoch|donnerstag|samstag|sonntag|täglich|werktags)(?:\s+\d{1,2}(?::\d{2})?(?:\s*uhr)?)?/i;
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

    // 6. PaperCraft 3D-Archiv, Datenschutz-Schleuse, Dry-Run, Sortierung & 1-Klick-Undo
    if (projectId === "papercraft") {
      const stage = host.querySelector("#pc3d-stage");
      const cockpit = host.querySelector("#pc3d-cockpit");
      const scannerUnit = host.querySelector("#pc-scanner-unit");
      const scannerBtn = host.querySelector("#pc-scanner-btn");
      const extraScansHost = host.querySelector("#pc3d-extra-scans");
      const resetDemoBtn = host.querySelector("#pc3d-reset-demo-btn");

      const statusText = host.querySelector("#pc3d-status-text");
      const counterMain = host.querySelector("#pc3d-counter-main");
      const counterSub = host.querySelector("#pc3d-counter-sub");
      const inboxCount = host.querySelector("#pc3d-inbox-count");

      const glassGate = host.querySelector("#pc3d-glass-gate");

      const FOLDERS = {
        alltag: {
          el: host.querySelector("#pc3d-folder-alltag"),
          cntEl: host.querySelector("#pc3d-cnt-alltag"),
          label: "Alltag / Kassenbons",
          x: 502,
          y: 82,
          entry: { tx: 162, ty: -82, tz: 24, rz: 0, rx: 0, ry: 0, sc: 0.68 },
          tuck: { tx: 162, ty: -58, tz: 6, rz: 0, rx: 0, ry: 0, sc: 0.5 }
        },
        rechnungen: {
          el: host.querySelector("#pc3d-folder-rechnungen"),
          cntEl: host.querySelector("#pc3d-cnt-rechnungen"),
          label: "Rechnungen / 2026",
          x: 616,
          y: 82,
          entry: { tx: 276, ty: -82, tz: 24, rz: 0, rx: 0, ry: 0, sc: 0.68 },
          tuck: { tx: 276, ty: -58, tz: 6, rz: 0, rx: 0, ry: 0, sc: 0.5 }
        },
        versicherungen: {
          el: host.querySelector("#pc3d-folder-versicherungen"),
          cntEl: host.querySelector("#pc3d-cnt-versicherungen"),
          label: "Versicherungen",
          x: 502,
          y: 196,
          entry: { tx: 162, ty: 34, tz: 24, rz: 0, rx: 0, ry: 0, sc: 0.68 },
          tuck: { tx: 162, ty: 56, tz: 6, rz: 0, rx: 0, ry: 0, sc: 0.5 }
        },
        neu: {
          el: host.querySelector("#pc3d-folder-neu"),
          cntEl: host.querySelector("#pc3d-cnt-neu"),
          label: "Anleitungen / Neugerät",
          x: 616,
          y: 196,
          entry: { tx: 276, ty: 34, tz: 24, rz: 0, rx: 0, ry: 0, sc: 0.68 },
          tuck: { tx: 276, ty: 56, tz: 6, rz: 0, rx: 0, ry: 0, sc: 0.5 }
        }
      };
      const FOLDER_KEYS = ["alltag", "rechnungen", "versicherungen", "neu"];
      const lblNeu = host.querySelector("#pc3d-lbl-neu");

      const btnScan = host.querySelector("#pc3d-btn-scan");
      const btnDryRun = host.querySelector("#pc3d-btn-dryrun");
      const btnSort = host.querySelector("#pc3d-btn-sort");
      const btnUndo = host.querySelector("#pc3d-btn-undo");
      const kfzClone = host.querySelector("#pc3d-doc-kfz-clone");

      // 5 weiße A4-PDFs (vor Dry-Run ohne Namen!) mit dynamisch anpassbaren Dry-Run-Zielordnern
      const PC_DOCS = {
        aldi: {
          el: host.querySelector("#pc3d-doc-aldi"),
          pathMain: host.querySelector("#pc3d-path-aldi"),
          shortLabel: "ALDI-Bon",
          sortedName: "2026-10-15_ALDI_34€.pdf",
          defaultTargets: ["alltag"],
          startX: 90,
          startY: 74,
          gateY: 112,
          gateFlightY: -22,
          chaos: { tx: -264, ty: -78, tz: 14, rz: -9, rx: 4, ry: 3, sc: 1 }
        },
        stadtwerke: {
          el: host.querySelector("#pc3d-doc-stadtwerke"),
          pathMain: host.querySelector("#pc3d-path-stadtwerke"),
          shortLabel: "Stadtwerke",
          sortedName: "2026-10-15_Stadtwerke.pdf",
          defaultTargets: ["rechnungen"],
          startX: 168,
          startY: 82,
          gateY: 126,
          gateFlightY: -10,
          chaos: { tx: -164, ty: -74, tz: 18, rz: 7, rx: -3, ry: -4, sc: 1 }
        },
        handwerker: {
          el: host.querySelector("#pc3d-doc-handwerker"),
          pathMain: host.querySelector("#pc3d-path-handwerker"),
          shortLabel: "Handwerker",
          sortedName: "2026-11-12_Handwerker_485€.pdf",
          defaultTargets: ["rechnungen"],
          startX: 126,
          startY: 142,
          gateY: 140,
          gateFlightY: 2,
          chaos: { tx: -214, ty: 2, tz: 44, rz: -4, rx: 3, ry: 5, sc: 1.02 }
        },
        kfz: {
          el: host.querySelector("#pc3d-doc-kfz"),
          pathMain: host.querySelector("#pc3d-path-kfz-a"),
          pathClone: host.querySelector("#pc3d-path-kfz-b"),
          shortLabel: "Kfz-Beitrag",
          sortedName: "2026-11-04_HUK-Kfz_612€.pdf",
          defaultTargets: ["rechnungen", "versicherungen"],
          startX: 88,
          startY: 214,
          gateY: 156,
          gateFlightY: 14,
          chaos: { tx: -264, ty: 78, tz: 16, rz: -8, rx: -3, ry: 3, sc: 1 }
        },
        handbuch: {
          el: host.querySelector("#pc3d-doc-handbuch"),
          pathMain: host.querySelector("#pc3d-path-handbuch"),
          shortLabel: "Bild-Scan",
          sortedName: "2026-11-18_Bosch_Handbuch.pdf",
          defaultTargets: ["neu"],
          startX: 168,
          startY: 216,
          gateY: 170,
          gateFlightY: 26,
          chaos: { tx: -164, ty: 78, tz: 24, rz: 9, rx: 4, ry: -4, sc: 1 }
        }
      };

      const EXTRA_TEMPLATES = [
        { head: "REWE Markt", amt: "28,40 €", tx: -272, ty: -38, rz: -15 },
        { head: "Telekom GmbH", amt: "49,95 €", tx: -158, ty: 24, rz: 14 },
        { head: "Apotheke", amt: "19,20 €", tx: -270, ty: 30, rz: -13 },
        { head: "Strom-Abrechn.", amt: "118,00 €", tx: -162, ty: -32, rz: 12 },
        { head: "Hausrat-Police", amt: "94,00 €", tx: -222, ty: -68, rz: 9 },
        { head: "Baumarkt Bon", amt: "63,50 €", tx: -210, ty: 72, rz: -11 }
      ];

      const DOC_KEYS = ["aldi", "stadtwerke", "handwerker", "kfz", "handbuch"];
      let docTargets = {};
      let phase = "chaos"; // chaos | dryrun | sorting | sorted | undone
      let scannerView = false;
      let selectedDocKey = null;
      let scanCycleIdx = 0; // Unendlich weiterzählender Index für Scan-Einflug-Animationen
      let feedTimer = 0;
      let animTimers = [];

      const resetDefaultRoutes = () => {
        DOC_KEYS.forEach((k) => {
          docTargets[k] = [...PC_DOCS[k].defaultTargets];
        });
      };
      resetDefaultRoutes();

      const clearAnimTimers = () => {
        animTimers.forEach((t) => clearTimeout(t));
        animTimers = [];
        if (feedTimer) {
          clearTimeout(feedTimer);
          feedTimer = 0;
        }
      };

      const setScannerView = (open) => {
        scannerView = Boolean(open);
        cockpit?.classList.toggle("is-scanner-view", scannerView);
        scannerUnit?.setAttribute("aria-hidden", scannerView ? "false" : "true");
        btnScan?.classList.toggle("is-active", scannerView);
      };

      const clearExtraScans = () => {
        if (extraScansHost) extraScansHost.innerHTML = "";
      };

      const buildMainCurve = (d, folderKey) => {
        const f = FOLDERS[folderKey];
        if (!f) return "";
        const gx = 340;
        const gy = d.gateY;
        const cp1x = Math.round((d.startX + gx) * 0.56);
        const cp2x = Math.round(gx - 78);
        const cp3x = Math.round(gx + 82);
        const cp4x = Math.round(f.x - 56);
        return `M ${d.startX} ${d.startY} C ${cp1x} ${d.startY}, ${cp2x} ${gy}, ${gx} ${gy} C ${cp3x} ${gy}, ${cp4x} ${f.y}, ${f.x} ${f.y}`;
      };

      const buildForkCurve = (d, folderKey) => {
        const f = FOLDERS[folderKey];
        if (!f) return "";
        const gx = 340;
        const gy = d.gateY;
        const cp1x = Math.round(gx + 76);
        const cp2x = Math.round(f.x - 54);
        return `M ${gx} ${gy} C ${cp1x} ${gy}, ${cp2x} ${f.y}, ${f.x} ${f.y}`;
      };

      const getDocPaths = (key) => {
        const d = PC_DOCS[key];
        const list = [];
        if (d.pathMain) list.push(d.pathMain);
        if (d.pathClone && docTargets[key].length > 1) list.push(d.pathClone);
        return list;
      };

      const syncAllPaths = () => {
        DOC_KEYS.forEach((k) => {
          const d = PC_DOCS[k];
          const targets = docTargets[k];
          if (d.pathMain) {
            d.pathMain.setAttribute("d", buildMainCurve(d, targets[0]));
          }
          if (d.pathClone) {
            if (targets.length > 1) {
              d.pathClone.setAttribute("d", buildForkCurve(d, targets[1]));
              d.pathClone.classList.remove("is-path-unused");
            } else {
              d.pathClone.setAttribute("d", "");
              d.pathClone.classList.add("is-path-unused");
            }
          }
        });

        const anyToNeu = DOC_KEYS.some((k) => docTargets[k].includes("neu"));
        if (FOLDERS.neu.el && phase !== "sorted" && phase !== "sorting") {
          const preview = (phase === "dryrun" || selectedDocKey === "handbuch") && anyToNeu;
          FOLDERS.neu.el.classList.toggle("is-preview", preview);
          FOLDERS.neu.el.classList.toggle("is-ghost", !preview);
        }
      };

      const clearPathDoneStates = () => {
        DOC_KEYS.forEach((k) => {
          PC_DOCS[k].pathMain?.classList.remove("is-path-done");
          PC_DOCS[k].pathClone?.classList.remove("is-path-done");
        });
      };

      const setDocTransform = (el, p) => {
        if (!el || !p) return;
        el.style.setProperty("--tx", `${p.tx}px`);
        el.style.setProperty("--ty", `${p.ty}px`);
        el.style.setProperty("--tz", `${p.tz}px`);
        el.style.setProperty("--rz", `${p.rz}deg`);
        el.style.setProperty("--rx", `${p.rx}deg`);
        el.style.setProperty("--ry", `${p.ry}deg`);
        el.style.setProperty("--sc", String(p.sc));
      };

      // nameMode: "none" (vor Dry-Run -> kein Name!) | "preview" (im Dry-Run -> Namensvorschlag) | "confirmed" (sortiert -> grün)
      const setDocState = (key, { nameMode = "none", redacted = false, tucked = false } = {}) => {
        const d = PC_DOCS[key];
        if (!d || !d.el) return;
        const nameEl = d.el.querySelector('[data-role="name"]');
        d.el.classList.toggle("is-unnamed", nameMode === "none");
        d.el.classList.toggle("is-preview-named", nameMode === "preview");
        d.el.classList.toggle("is-renamed", nameMode === "confirmed");
        d.el.classList.toggle("is-redacted", redacted);
        d.el.classList.toggle("is-tucked", tucked);
        if (nameEl) {
          nameEl.textContent = nameMode === "none" ? "" : d.sortedName;
        }
      };

      const triggerGlassScan = () => {
        if (!glassGate) return;
        glassGate.classList.remove("is-scanning");
        void glassGate.offsetWidth;
        glassGate.classList.add("is-scanning");
      };

      const highlightDoc = (key) => {
        DOC_KEYS.forEach((k) => {
          const isFocus = k === key;
          PC_DOCS[k].el?.classList.toggle("is-focused", isFocus);
          PC_DOCS[k].pathMain?.classList.toggle("is-focused", isFocus);
          PC_DOCS[k].pathClone?.classList.toggle("is-focused", isFocus);
        });

        FOLDER_KEYS.forEach((fk) => {
          const isTarget = Boolean(key && docTargets[key].includes(fk));
          FOLDERS[fk].el?.classList.toggle("is-lit", isTarget);
          FOLDERS[fk].el?.classList.toggle("is-pickable", Boolean(phase === "dryrun" && selectedDocKey));
        });
      };

      const computeFolderCounts = () => {
        const counts = { alltag: 0, rechnungen: 0, versicherungen: 0, neu: 0 };
        DOC_KEYS.forEach((k) => {
          docTargets[k].forEach((fk) => {
            if (counts[fk] !== undefined) counts[fk] += 1;
          });
        });
        return counts;
      };

      const applyFolderVisualCount = (fk, count) => {
        const f = FOLDERS[fk];
        if (!f || !f.el) return;
        f.el.classList.remove("is-receiving");
        f.el.classList.toggle("is-filled", count > 0);
        f.el.setAttribute("data-count", String(Math.min(3, count)));
        if (f.cntEl) f.cntEl.textContent = count > 0 ? `+${count}` : "";
        if (fk === "neu") {
          const created = count > 0;
          f.el.classList.toggle("is-created", created);
          f.el.classList.toggle("is-ghost", !created);
          f.el.classList.remove("is-preview");
          if (lblNeu) lblNeu.textContent = created ? "Anleitungen / Neugerät" : "+ Neuer Ordner";
        }
      };

      const setPhaseHud = (nextPhase) => {
        phase = nextPhase;
        if (stage) stage.setAttribute("data-phase", nextPhase);

        btnDryRun?.classList.toggle("is-active", nextPhase === "dryrun" && !scannerView);
        btnSort?.classList.toggle("is-active", (nextPhase === "sorting" || nextPhase === "sorted") && !scannerView);
        if (btnUndo) btnUndo.disabled = nextPhase !== "sorted";

        const totalDrops = DOC_KEYS.reduce((sum, k) => sum + docTargets[k].length, 0);

        if (nextPhase === "chaos") {
          if (statusText) statusText.textContent = "EINGANG · UNBENANNTE PDFS";
          if (counterMain) counterMain.textContent = "0 Dateien verändert";
          if (counterSub) {
            counterSub.textContent = scannerView
              ? "Drücke links auf „SCAN“ zum Einziehen neuer Belege"
              : "Noch keine Dateinamen · Bereit für die Vorschau";
          }
          if (inboxCount) inboxCount.textContent = "Ohne Namen";
        } else if (nextPhase === "dryrun") {
          if (statusText) statusText.textContent = "VORSCHAU AKTIV · ZIELE ANPASSBAR";
          if (counterMain) counterMain.textContent = "0 Dateien verändert";
          if (counterSub) counterSub.textContent = "Namensvorschläge & Zielordner live anpassbar";
          if (inboxCount) inboxCount.textContent = "Vorschau aktiv";
        } else if (nextPhase === "sorting") {
          if (statusText) statusText.textContent = "ANALYSE & DATENSCHUTZ LÄUFT …";
          if (counterMain) counterMain.textContent = "Sortiere PDFs in Windows-Ordner …";
          if (counterSub) counterSub.textContent = "IBAN-Schutz & Umbenennung aktiv";
        } else if (nextPhase === "sorted") {
          if (statusText) statusText.textContent = "ARCHIV SORTIERT · 0 FEHLER";
          if (counterMain) counterMain.textContent = `5 PDFs sortiert · ${totalDrops} Ablagen`;
          if (counterSub) counterSub.textContent = "Alle Belege einsortiert · Jederzeit rückgängig";
          if (inboxCount) inboxCount.textContent = "Eingang leer";
        } else if (nextPhase === "undone") {
          if (statusText) statusText.textContent = "ALLES ZURÜCKGEHOLT";
          if (counterMain) counterMain.textContent = "0 Dateien verändert";
          if (counterSub) counterSub.textContent = "Ausgangszustand 1:1 wiederhergestellt";
          if (inboxCount) inboxCount.textContent = "Ohne Namen";
        }
      };

      const resetFolders = () => {
        FOLDER_KEYS.forEach((fk) => {
          const f = FOLDERS[fk];
          f.el?.classList.remove("is-receiving", "is-filled", "is-lit", "is-pickable", "is-rerouted");
          f.el?.removeAttribute("data-count");
          if (f.cntEl) f.cntEl.textContent = "";
        });
        if (FOLDERS.neu.el) {
          FOLDERS.neu.el.classList.remove("is-created", "is-preview");
          FOLDERS.neu.el.classList.add("is-ghost");
        }
        if (lblNeu) lblNeu.textContent = "+ Neuer Ordner";
      };

      const resetToChaosImmediate = (nextPhase = "chaos", { keepRoutes = false } = {}) => {
        clearAnimTimers();
        if (!keepRoutes) resetDefaultRoutes();
        clearExtraScans();
        selectedDocKey = null;
        glassGate?.classList.remove("is-scanning");
        clearPathDoneStates();
        DOC_KEYS.forEach((k) => {
          PC_DOCS[k].el?.classList.remove("is-teleporting");
          setDocTransform(PC_DOCS[k].el, PC_DOCS[k].chaos);
          setDocState(k, { nameMode: nextPhase === "dryrun" ? "preview" : "none", redacted: false, tucked: false });
        });
        if (kfzClone) {
          kfzClone.classList.add("is-hidden-clone");
          kfzClone.classList.remove("is-tucked", "is-renamed");
          setDocTransform(kfzClone, { tx: 0, ty: 14, tz: 34, rz: 0, rx: 0, ry: 0, sc: 0.72 });
        }
        resetFolders();
        setPhaseHud(nextPhase);
        syncAllPaths();
        highlightDoc(null);
      };

      // Physische Scanner-Aktion (unendlich oft nutzbar!)
      const triggerScannerFeedFx = () => {
        if (!scannerUnit) return;
        if (feedTimer) clearTimeout(feedTimer);
        scannerUnit.classList.remove("is-feeding");
        void scannerUnit.offsetWidth;
        scannerUnit.classList.add("is-feeding");
        feedTimer = setTimeout(() => {
          scannerUnit.classList.remove("is-feeding");
          feedTimer = 0;
        }, 780);
      };

      const runPhysicalScan = () => {
        if (phase === "sorting") return;

        // Fall A: Eingang war nach dem Sortieren leer -> PDFs fliegen OHNE Umweg über die Ordner direkt vom Scanner links ein!
        if (phase === "sorted") {
          clearAnimTimers();
          clearExtraScans();
          clearPathDoneStates();
          resetFolders();
          triggerScannerFeedFx();
          if (kfzClone) {
            kfzClone.classList.add("is-hidden-clone");
            kfzClone.classList.remove("is-tucked", "is-renamed");
          }

          // Sofort (ohne Transition!) links beim Scanner positionieren -> danach weich in den Eingang fliegen lassen!
          DOC_KEYS.forEach((k) => {
            const d = PC_DOCS[k];
            if (!d.el) return;
            d.el.classList.add("is-teleporting");
            setDocState(k, { nameMode: "none", redacted: false, tucked: false });
            setDocTransform(d.el, { tx: -410, ty: d.chaos.ty, tz: d.chaos.tz, rz: -18, rx: 0, ry: 0, sc: 0.78 });
            void d.el.offsetWidth;
            d.el.classList.remove("is-teleporting");
          });

          DOC_KEYS.forEach((k, idx) => {
            const d = PC_DOCS[k];
            animTimers.push(
              setTimeout(() => {
                setDocTransform(d.el, d.chaos);
              }, 40 + idx * 95)
            );
          });

          setPhaseHud("chaos");
          if (counterSub) counterSub.textContent = "✓ Neue Belege direkt vom Scanner eingezogen";
          syncAllPaths();
          return;
        }

        triggerScannerFeedFx();

        // Fall B: Alle 5 PDFs liegen bereits im Eingang -> unendlich oft neue Scans vom Scanner UNTER den Stapel einfliegen lassen!
        if (phase === "dryrun") {
          DOC_KEYS.forEach((k) => setDocState(k, { nameMode: "none", redacted: false, tucked: false }));
          selectedDocKey = null;
          highlightDoc(null);
          setPhaseHud("chaos");
        }

        const tpl = EXTRA_TEMPLATES[scanCycleIdx % EXTRA_TEMPLATES.length];
        scanCycleIdx += 1;

        const card = document.createElement("div");
        card.className = "pc3d-pdf pc3d-pdf--under is-unnamed";
        card.innerHTML = `
          <span class="pc3d-pdf-ear"></span>
          <div class="pc3d-pdf-top">
            <span class="pc3d-pdf-badge">PDF</span>
          </div>
          <div class="pc3d-pdf-body">
            <i class="pc3d-pdf-line w-70"></i>
            <i class="pc3d-pdf-line w-85"></i>
            <i class="pc3d-pdf-line w-65"></i>
            <i class="pc3d-pdf-line w-75"></i>
          </div>
        `;
        // Start direkt am Scanner links (hinter/unter dem 5er-Stapel: tz = 2px)
        setDocTransform(card, { tx: -415, ty: tpl.ty, tz: 2, rz: -16, rx: 0, ry: 0, sc: 0.8 });
        extraScansHost?.appendChild(card);

        // Einflug-Animation direkt unter den bestehenden 5er-Stapel -> bleibt dort dauerhaft sichtbar liegen!
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setDocTransform(card, { tx: tpl.tx, ty: tpl.ty, tz: 2, rz: tpl.rz, rx: 2, ry: 2, sc: 0.96 });
          });
        });

        // Unendlich scannbar: ab 8 Blättern im Unter-Stapel das älteste verdeckte Blatt leise entfernen, Optik bleibt voll!
        if (extraScansHost && extraScansHost.children.length > 8) {
          extraScansHost.firstElementChild?.remove();
        }

        if (counterSub) counterSub.textContent = "✓ Neuer Scan vom Scanner unter den Stapel gelegt";
      };

      // Schritt 1: Einscannen (Kamera schwenkt zurück -> 3D-Scanner links neben dem Monitor sichtbar!)
      if (btnScan) {
        btnScan.addEventListener("click", () => {
          if (phase === "sorting") return;
          setScannerView(!scannerView);
          if (scannerView) {
            if (counterSub) counterSub.textContent = "Drücke links auf „SCAN“ zum Einziehen neuer Belege";
          } else {
            setPhaseHud(phase);
          }
        });
      }

      if (scannerBtn) {
        scannerBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          runPhysicalScan();
        });
      }

      // Schritt 2: Dry-Run prüfen (Kamera zoomt auf Monitor, PDFs erhalten jetzt Namensvorschläge & anpassbare Pfade!)
      if (btnDryRun) {
        btnDryRun.addEventListener("click", () => {
          setScannerView(false);
          if (phase === "sorted" || phase === "sorting") {
            resetToChaosImmediate("dryrun", { keepRoutes: true });
          } else {
            clearPathDoneStates();
            DOC_KEYS.forEach((k) => setDocState(k, { nameMode: "preview", redacted: false, tucked: false }));
            setPhaseHud("dryrun");
          }
          selectedDocKey = "aldi";
          syncAllPaths();
          highlightDoc(selectedDocKey);
          triggerGlassScan();
        });
      }

      // Schritt 3: Jetzt sortieren (Kamera zoomt auf Monitor, Pfade verschwinden sofort mit jedem File!)
      if (btnSort) {
        btnSort.addEventListener("click", () => {
          if (phase === "sorting" || phase === "sorted") return;
          setScannerView(false);
          clearAnimTimers();
          clearExtraScans();
          selectedDocKey = null;
          highlightDoc(null);
          clearPathDoneStates();
          syncAllPaths();
          setPhaseHud("sorting");

          const prefersReduced =
            window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          const finalCounts = computeFolderCounts();

          if (prefersReduced) {
            DOC_KEYS.forEach((k) => {
              const primaryFk = docTargets[k][0];
              setDocTransform(PC_DOCS[k].el, FOLDERS[primaryFk].tuck);
              setDocState(k, { nameMode: "confirmed", redacted: k === "handwerker", tucked: true });
              getDocPaths(k).forEach((p) => p.classList.add("is-path-done"));
            });
            if (kfzClone && docTargets.kfz.length > 1) {
              const secFk = docTargets.kfz[1];
              kfzClone.classList.remove("is-hidden-clone");
              kfzClone.classList.add("is-renamed", "is-tucked");
              setDocTransform(kfzClone, FOLDERS[secFk].tuck);
            }
            FOLDER_KEYS.forEach((fk) => applyFolderVisualCount(fk, finalCounts[fk]));
            setPhaseHud("sorted");
            return;
          }

          const liveCounts = { alltag: 0, rechnungen: 0, versicherungen: 0, neu: 0 };

          DOC_KEYS.forEach((k, idx) => {
            const d = PC_DOCS[k];
            const targets = docTargets[k];
            const primaryFk = targets[0];
            const secondaryFk = targets.length > 1 ? targets[1] : null;
            const t0 = idx * 230;

            // Phase A: Blatt hebt ab & fliegt in die Glas-Prüfscheibe -> eigener Pfad verschwindet sofort mit der Bewegung!
            animTimers.push(
              setTimeout(() => {
                setDocTransform(d.el, { tx: 0, ty: d.gateFlightY, tz: 44, rz: 0, rx: 0, ry: 0, sc: 1.04 });
                d.pathMain?.classList.add("is-path-done");
                d.pathClone?.classList.add("is-path-done");
                triggerGlassScan();
              }, t0)
            );

            // Phase B: In der Scheibe: Dateiname wird grün bestätigt (+ IBAN-Schwärzung bei Dok 3) & Zielordner klappt auf
            animTimers.push(
              setTimeout(() => {
                setDocState(k, { nameMode: "confirmed", redacted: k === "handwerker", tucked: false });
                targets.forEach((fk) => {
                  if (fk === "neu" && FOLDERS.neu.el) {
                    FOLDERS.neu.el.classList.remove("is-ghost", "is-preview");
                    FOLDERS.neu.el.classList.add("is-created");
                    if (lblNeu) lblNeu.textContent = "Anleitungen / Neugerät";
                  }
                  FOLDERS[fk].el?.classList.add("is-receiving");
                });
              }, t0 + 320)
            );

            // Phase C: Blatt fliegt zum Zielordner (+ Zwillings-Kopie bei Dok 4)
            animTimers.push(
              setTimeout(() => {
                setDocTransform(d.el, FOLDERS[primaryFk].entry);

                if (k === "kfz" && secondaryFk && kfzClone) {
                  setDocTransform(kfzClone, { tx: 18, ty: 18, tz: 48, rz: 4, rx: 0, ry: 0, sc: 0.96 });
                  kfzClone.classList.remove("is-hidden-clone", "is-tucked");
                  kfzClone.classList.add("is-renamed");
                  animTimers.push(
                    setTimeout(() => {
                      setDocTransform(kfzClone, FOLDERS[secondaryFk].entry);
                    }, 90)
                  );
                  animTimers.push(
                    setTimeout(() => {
                      setDocTransform(kfzClone, FOLDERS[secondaryFk].tuck);
                      kfzClone.classList.add("is-tucked");
                      liveCounts[secondaryFk] += 1;
                      applyFolderVisualCount(secondaryFk, liveCounts[secondaryFk]);
                    }, 490)
                  );
                }
              }, t0 + 600)
            );

            // Phase D: Blatt gleitet in den Windows-Ordner -> weiße Papierkante schaut raus & Zähler aktualisiert sich
            animTimers.push(
              setTimeout(() => {
                setDocTransform(d.el, FOLDERS[primaryFk].tuck);
                setDocState(k, { nameMode: "confirmed", redacted: k === "handwerker", tucked: true });
                liveCounts[primaryFk] += 1;
                applyFolderVisualCount(primaryFk, liveCounts[primaryFk]);
              }, t0 + 960)
            );
          });

          // Abschluss
          animTimers.push(
            setTimeout(() => {
              glassGate?.classList.remove("is-scanning");
              FOLDER_KEYS.forEach((fk) => applyFolderVisualCount(fk, finalCounts[fk]));
              setPhaseHud("sorted");
            }, 2120)
          );
        });
      }

      // Schritt 4: 1-Klick-Undo (alle weißen PDFs gleiten rückwärts ins Chaos & sind wieder namenlos)
      if (btnUndo) {
        btnUndo.addEventListener("click", () => {
          if (phase !== "sorted") return;
          setScannerView(false);
          clearAnimTimers();
          selectedDocKey = null;
          highlightDoc(null);
          if (statusText) statusText.textContent = "RÜCKGÄNGIG LÄUFT RÜCKWÄRTS …";
          if (counterMain) counterMain.textContent = "Stelle Original-Stapel wieder her …";
          if (btnUndo) btnUndo.disabled = true;

          FOLDER_KEYS.forEach((fk) => {
            const f = FOLDERS[fk];
            if (f.el?.classList.contains("is-filled")) {
              f.el.classList.remove("is-filled");
              f.el.classList.add("is-receiving");
            }
            if (f.cntEl) f.cntEl.textContent = "";
          });

          // Kfz-Kopie fliegt zurück zur Scheibe
          const secKfzFk = docTargets.kfz.length > 1 ? docTargets.kfz[1] : null;
          if (kfzClone && secKfzFk) {
            kfzClone.classList.remove("is-tucked");
            setDocTransform(kfzClone, FOLDERS[secKfzFk].entry);
            animTimers.push(
              setTimeout(() => {
                setDocTransform(kfzClone, { tx: 0, ty: 14, tz: 36, rz: 0, rx: 0, ry: 0, sc: 0.72 });
              }, 120)
            );
            animTimers.push(setTimeout(() => kfzClone.classList.add("is-hidden-clone"), 520));
          }

          [...DOC_KEYS].reverse().forEach((k, idx) => {
            const d = PC_DOCS[k];
            const primaryFk = docTargets[k][0];
            const t0 = idx * 115;

            animTimers.push(
              setTimeout(() => {
                setDocState(k, { nameMode: "confirmed", redacted: k === "handwerker", tucked: false });
                setDocTransform(d.el, FOLDERS[primaryFk].entry);
              }, t0)
            );

            animTimers.push(
              setTimeout(() => {
                setDocTransform(d.el, { tx: 0, ty: d.gateFlightY, tz: 40, rz: 0, rx: 0, ry: 0, sc: 0.96 });
                triggerGlassScan();
              }, t0 + 170)
            );

            animTimers.push(
              setTimeout(() => {
                setDocState(k, { nameMode: "none", redacted: false, tucked: false });
                setDocTransform(d.el, d.chaos);
              }, t0 + 520)
            );
          });

          animTimers.push(
            setTimeout(() => {
              glassGate?.classList.remove("is-scanning");
              resetFolders();
              clearPathDoneStates();
              setPhaseHud("undone");
              syncAllPaths();
            }, 1420)
          );
        });
      }

      // Klick / Hover auf PDFs (kein störender Tooltip mehr – nur dezentes Pfad-Highlight & Auswahl im Dry-Run!)
      DOC_KEYS.forEach((k) => {
        const el = PC_DOCS[k].el;
        if (!el) return;
        el.addEventListener("mouseenter", () => {
          if (phase === "dryrun" && !selectedDocKey) {
            highlightDoc(k);
          }
        });
        el.addEventListener("mouseleave", () => {
          if (phase === "dryrun" && !selectedDocKey) {
            highlightDoc(null);
          }
        });
        const selectDoc = (e) => {
          e.stopPropagation();
          if (phase !== "dryrun") return;
          selectedDocKey = selectedDocKey === k ? null : k;
          highlightDoc(selectedDocKey);
        };
        el.addEventListener("click", selectDoc);
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectDoc(e);
          }
        });
      });

      // Klick auf einen gelben Windows-Ordner im Dry-Run -> Pfad des gewählten PDFs live umleiten!
      FOLDER_KEYS.forEach((fk) => {
        const fEl = FOLDERS[fk].el;
        if (!fEl) return;
        const assignFolder = (e) => {
          e.stopPropagation();
          if (phase !== "dryrun" || !selectedDocKey) return;

          if (selectedDocKey === "kfz") {
            docTargets.kfz = fk === "versicherungen" ? ["versicherungen"] : [fk, "versicherungen"];
          } else {
            docTargets[selectedDocKey] = [fk];
          }

          syncAllPaths();
          highlightDoc(selectedDocKey);

          fEl.classList.remove("is-rerouted");
          void fEl.offsetWidth;
          fEl.classList.add("is-rerouted");
          if (counterSub) {
            counterSub.textContent = `✓ Pfad geändert: ${PC_DOCS[selectedDocKey].shortLabel} → ${FOLDERS[fk].label}`;
          }
        };
        fEl.addEventListener("click", assignFolder);
        fEl.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            assignFolder(e);
          }
        });
      });

      // Klick auf freie Fläche hebt PDF-Auswahl auf
      stage?.addEventListener("click", (e) => {
        if (selectedDocKey && !e.target.closest(".pc3d-pdf") && !e.target.closest(".pc3d-winfolder")) {
          selectedDocKey = null;
          highlightDoc(null);
        }
      });

      // Demo & angepasste Pfade zurücksetzen
      if (resetDemoBtn) {
        resetDemoBtn.addEventListener("click", () => {
          setScannerView(false);
          resetToChaosImmediate("chaos", { keepRoutes: false });
        });
      }

      activeModalCleanup = () => {
        clearAnimTimers();
      };

      // Initialen namenlosen Chaos-Zustand aufbauen
      resetToChaosImmediate("chaos", { keepRoutes: false });
    }
  }

  function openProjectModal(projectId) {
    const proj = projectsData.find((p) => p.id === projectId);
    if (!proj || !modal || !modalContentHost) return;

    if (typeof activeModalCleanup === "function") {
      activeModalCleanup();
      activeModalCleanup = null;
    }

    // 5. Tool (WeDoIst Pop-up-Faltblatt): Minimaler Header oben, sofort voller Fokus auf die interaktive Demo, Details + Features unten
    if (proj.id === "wedoist-popup") {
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

        ${
          metricsHtml
            ? `<div class="modal-metrics-grid modal-metrics-grid--below">${metricsHtml}</div>`
            : ""
        }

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

        ${
          featuresHtml
            ? `<div class="modal-features-section">
          <h4 class="modal-section-title">Wichtige Funktionen im Überblick</h4>
          <div class="modal-features-grid">${featuresHtml}</div>
        </div>`
            : ""
        }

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

      const modalDialog = modal.querySelector(".modal-dialog");
      if (modalDialog) modalDialog.scrollTop = 0;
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
    } else if (proj.id === "papercraft") {
      showcaseHtml = renderPaperCraftShowcase();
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

    const isDoorHeroFirst = proj.id === "doormeasure-pro";
    const isPaperCraftCompact = proj.id === "papercraft";

    const headerHtml = isPaperCraftCompact
      ? `<!-- Kompakter WeDoIst-Stil-Header mit PaperCraft-Logo: 3D-Monitor sofort ganz oben -->
      <div class="modal-header-compact">
        <img src="${proj.logo || "assets/papercraft-logo.svg"}" alt="${proj.title} Logo" class="modal-compact-icon" width="44" height="44" />
        <div class="modal-compact-titles">
          <h3 id="modal-project-title" class="modal-project-title modal-project-title--compact">${proj.title}</h3>
          <p class="modal-project-subtitle modal-project-subtitle--compact">${proj.subtitle}</p>
        </div>
      </div>`
      : `<!-- Header -->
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
        ${isDoorHeroFirst ? "" : `<p class="modal-project-subtitle">${proj.subtitle}</p>`}
      </div>`;

      const subtleFactsHtml = (proj.metrics || [])
        .map(
          (m) => `
          <div class="modal-fact-pill">
            <span class="modal-fact-icon" aria-hidden="true">${m.iconSvg || m.icon || ""}</span>
            <div>
              <strong>${m.value} ${m.label}</strong>
              <span>${m.desc}</span>
            </div>
          </div>
        `
        )
        .join("");

      modalContentHost.innerHTML = `
      ${headerHtml}

      ${
        isPaperCraftCompact
          ? `<!-- 3D-Hero-Showcase direkt ganz oben -->
      ${showcaseHtml}

      <!-- Vorher vs. Nachher direkt unterm Monitor: Nutzen sofort sichtbar -->
      <div class="modal-compare-grid modal-compare-grid--below">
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

      <!-- Priorisierte Kundenvorteile -->
      <div class="modal-features-section">
        <h4 class="modal-section-title">
          Warum das im Alltag wirklich Zeit spart &amp; Vertrauen schafft
        </h4>
        <div class="modal-features-grid">
          ${featuresHtml}
        </div>
      </div>

      <!-- Zahlen & Fakten dezent im Kleinen darunter -->
      <div class="modal-facts-strip" aria-label="Zahlen und Fakten">
        ${subtleFactsHtml}
      </div>`
          : isDoorHeroFirst
            ? `<!-- 3D-Hero-Showcase direkt ganz oben -->
      ${showcaseHtml}

      <!-- Impact-Kennzahlen im Detailbereich darunter -->
      <div class="modal-metrics-grid modal-metrics-grid--below">
        ${metricsHtml}
      </div>

      <!-- Vorher vs. Nachher -->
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
      </div>`
            : `<!-- Impact-Kennzahlen (Sofort ins Auge springend) -->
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
      </div>`
      }

      <!-- Footer CTA -->
      <div class="modal-footer-cta">
        <div class="modal-footer-text">
          <h4>${proj.ctaTitle || "Ähnliches Werkzeug für deinen Betrieb gewünscht?"}</h4>
          <p>${proj.ctaSubtitle || "Auf deine betrieblichen Abläufe abgestimmt, lokal lauffähig, ohne laufende Lizenzgebühren."}</p>
        </div>
        <button type="button" class="btn btn--primary btn--sm js-modal-inquire-trigger" data-project-title="${proj.title}">
          Ähnliches Projekt anfragen →
        </button>
      </div>
    `;

    bindShowcaseEvents(modalContentHost, proj.id);

    const modalDialog = modal.querySelector(".modal-dialog");
    if (modalDialog) modalDialog.scrollTop = 0;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (typeof activeModalCleanup === "function") {
      activeModalCleanup();
      activeModalCleanup = null;
    }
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
