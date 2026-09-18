# Stream Text Display

Ein animiertes Fullscreen-Overlay für Streams, um schnell BRB-/Pausen-Texte mit Aurora-Hintergrund, Partikeleffekten und Ripple-Animationen einzublenden.

![made by matschreal](https://img.shields.io/badge/made%20by-matschreal-64b4ff)

## Features

- **Animierter Aurora-Hintergrund** – sanft wandernde, farbige Glow-Orbs
- **Partikelsystem** – aufsteigende Partikel mit Trail-Effekt, reagieren auf Mausbewegung
- **Ripple-Animation** – Wellenimpuls beim Einblenden des Textes
- **Volle Farbanpassung** – Textfarbe, Helligkeit, Glow-Intensität sowie Partikelfarbe/Hue jeweils per Presets, Farbrad oder Slider
- **Tastatursteuerung** – `Enter`/`Leertaste` öffnet den Editor, `Enter` zeigt den Text, `Escape` schließt den Editor
- **Text-Presets** – schnelle Buttons für gängige Stream-Nachrichten (BRB, AFK, Technical issues, …)
- **Responsive** – passt sich per `clamp()` an jede Bildschirmgröße an

## Dateien

```
├── index.html   # Struktur & Editor-UI
├── style.css    # Design, Animationen, Farbverläufe
└── script.js    # Canvas-Rendering (Aurora, Partikel, Ripple) & Logik
```

## Verwendung

1. Alle drei Dateien im selben Ordner ablegen (Dateinamen wie in `index.html` verlinkt: `style.css`, `script.js`).
2. `index.html` im Browser öffnen oder als Browser-Source in OBS/Streamlabs einbinden.
3. Beim Start öffnet sich automatisch der Editor-Overlay.
4. Text eingeben oder ein Preset anklicken.
5. Farbe, Helligkeit und Glow nach Wunsch anpassen.
6. Mit **Enter** oder Klick auf **Display →** den Text einblenden.
7. Auf die Anzeige klicken (oder `Enter`/`Leertaste` drücken), um den Editor erneut zu öffnen.

### Als OBS Browser-Source

- **URL:** Pfad zur lokalen `index.html`
- **Breite/Höhe:** an Canvas/Stream-Auflösung anpassen (z. B. 1920×1080)
- Hintergrund ist transparent-tauglich vorbereitet, kann bei Bedarf in `style.css` (`body { background: ... }`) angepasst werden

## Steuerung im Detail

| Aktion | Ergebnis |
|---|---|
| Klick auf Anzeige | Editor öffnen |
| `Enter` (im Textfeld) | Text anzeigen |
| `Shift + Enter` (im Textfeld) | Neue Zeile |
| `Escape` | Editor schließen (nur wenn bereits Text angezeigt wurde) |
| `Enter` / `Leertaste` (außerhalb des Textfelds) | Editor öffnen |

## Anpassung

- **Text-Presets:** Farben in `TEXT_PRESETS` (`script.js`) erweitern/ändern
- **Partikel-Presets:** Farben in `PARTICLE_PRESETS` (`script.js`) erweitern/ändern
- **Anzahl Partikel:** `for(let i=0;i<220;i++)` in `script.js` anpassen
- **Schriftart:** Google-Font-Import & `font-family` in `style.css` (`Outfit`) austauschen

## Tech-Stack

Reines Vanilla JavaScript, HTML & CSS – keine externen Abhängigkeiten außer dem Google Font `Outfit`. Läuft direkt im Browser ohne Build-Prozess.

---

## Please Note
The JavaScript part is coded by AI. The rest by my fingers ;)