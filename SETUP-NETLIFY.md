# Netlify Setup-Anleitung für Young App Solutions (ohne Kommandozeile)

Diese Anleitung zeigt dir Schritt für Schritt, wie du die Website **Young App Solutions** inklusive der serverseitigen Live-KI-Demo („Der Chaos-zu-Fertig-Wandler“) direkt über die **Netlify-Weboberfläche** im Browser einrichtest und deinen `GEMINI_API_KEY` sicher hinterlegst.

---

## Schritt 1: Kostenlosen Google Gemini API-Key erstellen (falls noch nicht vorhanden)

1. Öffne im Browser **[Google AI Studio (https://aistudio.google.com/apikey)](https://aistudio.google.com/apikey)** und melde dich mit deinem Google-Konto an.
2. Klicke oben rechts auf **„Create API key“** (API-Schlüssel erstellen).
3. Kopiere den angezeigten Schlüssel (er beginnt mit `AIza...`) in deine Zwischenablage.
   > **Wichtig:** Dieser Schlüssel gehört **niemals** in eine HTML- oder JavaScript-Datei, sondern wird in Schritt 3 geschützt in Netlify hinterlegt.

---

## Schritt 2: Projekt über GitHub mit Netlify verbinden

*(Wichtig: Damit die Serverless Function unter `netlify/functions/ai-demo.js` von Netlify automatisch ausgeführt wird, sollte die Seite über ein verknüpftes GitHub-Repository bereitgestellt werden – nicht nur per reinem Drag-and-Drop-Ordner-Upload.)*

1. Lade den gesamten Ordner `Young App Solutions/Homepage` in ein eigenes GitHub-Repository hoch (z. B. `young-app-solutions`).
2. Melde dich im Browser bei **[https://app.netlify.com](https://app.netlify.com)** an.
3. Klicke in der Übersicht auf **„Add new site“** → **„Import an existing project“**.
4. Wähle **„GitHub“** und klicke auf dein Repository `young-app-solutions`.
5. Die Build-Einstellungen erkennt Netlify automatisch aus der mitgelieferten `netlify.toml`:
   - **Publish directory:** `.`
   - **Functions directory:** `netlify/functions`
6. Klicke noch **nicht** auf Deploy, oder gehe direkt nach dem ersten Deploy weiter zu **Schritt 3**.

---

## Schritt 3: `GEMINI_API_KEY` in der Netlify-Weboberfläche eintragen

1. Öffne in deinem Netlify-Dashboard deine neue Seite **Young App Solutions**.
2. Klicke in der linken Seitenleiste auf **„Site configuration“** (oder **„Project configuration“**).
3. Klicke im Untermenü auf **„Environment variables“** (Umgebungsvariablen).
4. Klicke auf den Button **„Add a variable“** → **„Add a single variable“**.
5. Trage exakt folgende Werte ein:
   - **Key (Name):** `GEMINI_API_KEY` *(exakt so in Großbuchstaben)*
   - **Values (Wert):** Füge hier deinen kopierten Google Gemini API-Key (`AIza...`) ein.
   - *(Optional bei „Scopes“ / „Deploy contexts“: Alles aktiviert lassen, damit der Key in Production und Previews verfügbar ist.)*
6. Klicke unten auf **„Create variable“** (Speichern).

---

## Schritt 4: Einmal neu veröffentlichen (Trigger Deploy), damit der Key aktiv wird

Damit die Serverless Function den neu hinterlegten `GEMINI_API_KEY` übernimmt, starte einmalig einen neuen Deploy über die Weboberfläche:

1. Klicke in der linken Seitenleiste auf **„Deploys“**.
2. Klicke rechts oben auf den Button **„Trigger deploy“** → **„Deploy site“**.
3. Nach ca. 15–30 Sekunden steht der Status auf **„Published“**.

---

## Schritt 5: Funktionstest & lokaler Vorschau-Modus

- **Live auf Netlify:** Öffne deine Netlify-URL und klicke im „Chaos-zu-Fertig-Wandler“ auf **„⚡ Mit KI in 3 Sekunden strukturieren“**. Rechts oben im Ergebnisbereich erscheint das grüne Badge **„Live-KI (Gemini)“**.
- **Lokal ohne Server (`index.html` per Doppelklick geöffnet):** Wenn du die `index.html` lokal auf deinem PC ohne Netlify-Server öffnest, erkennt die Seite das automatisch und schaltet auf das gelbe Badge **„⚡ Vorschau-Modus“** um. Alle Funktionen (Beispiel-Buttons, Eigene Texteingabe, Tabs, E-Mail-Kopieren und der lokale DIN-A4-PDF-Download) funktionieren so auch offline jederzeit sofort.
