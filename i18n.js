/* Dither-Werkstatt: Sprachumschaltung Englisch/Deutsch. Klassisches Skript, legt window.DW_I18N an. */
(() => {
  'use strict';

  const STORE = 'dither-werkstatt-lang';

  const en = {
    'meta.description': '1-bit and ASCII editor in the browser: convert images to Braille, blocks or ASCII, keep drawing by hand and export as PNG, SVG or text.',
    'home.title': 'To the portfolio',
    'sub': '1-bit and ASCII editor',
    'lang.btn': 'Deutsch',
    'lang.title': 'Auf Deutsch umschalten',
    'work.aria': 'Canvas',
    'tools.aria': 'Tools',
    'tool.pen': 'Pen', 'tool.pen.title': 'Pen (B)',
    'tool.erase': 'Eraser', 'tool.erase.title': 'Eraser (E)',
    'tool.line': 'Line', 'tool.line.title': 'Line (L)',
    'tool.rect': 'Rectangle', 'tool.rect.title': 'Rectangle (R)',
    'tool.fill': 'Fill', 'tool.fill.title': 'Fill (F)',
    'tool.text': 'Text', 'tool.text.title': 'Text (T)',
    'tool.pick': 'Picker', 'tool.pick.title': 'Eyedropper (I)',
    'tool.pan': 'Pan', 'tool.pan.title': 'Pan (H)',
    'undo': 'Undo', 'undo.title': 'Undo (Ctrl+Z)',
    'redo': 'Redo', 'redo.title': 'Redo (Ctrl+Shift+Z)',
    'zoomOut.title': 'Zoom out (-)',
    'zoomFit.title': 'Fit to view (0)',
    'zoomIn.title': 'Zoom in (+)',
    'drop': 'Drop image',
    'panel.aria': 'Settings',
    'img.h': 'Image',
    'img.open': 'Open image',
    'img.demo': 'Sample',
    'img.noteDefault': 'You can also drag and drop or paste (Ctrl+V).',
    'img.noteDemo': 'Sample image loaded. Open your own image or start drawing.',
    'img.noteFile': 'Image: {name}',
    'img.noteCleared': 'Canvas cleared. Undo brings the image back.',
    'img.noteRestored': 'Your last drawing is back. Open an image or keep drawing.',
    'img.fallbackName': 'image',
    'img.cols': 'Width in characters',
    'img.algo': 'Method',
    'algo.cluster': 'Dot screen',
    'algo.lines': 'Line screen',
    'algo.random': 'Noise',
    'algo.threshold': 'Threshold',
    'img.bright': 'Brightness',
    'img.contrast': 'Contrast',
    'img.gamma': 'Gamma',
    'img.invert': 'Invert',
    'img.sliderNote': 'The sliders recalculate the image. Use Undo to get back what you drew on top of it.',
    'sets.h': 'Character set',
    'set.braille': 'Braille',
    'set.quad': 'Quarter blocks',
    'set.half': 'Half blocks',
    'set.bit': '1-bit block',
    'set.shade': 'Shading',
    'set.ascii': 'ASCII classic',
    'set.fine': 'ASCII fine',
    'brush.h': 'Brush',
    'brush.aria': 'Brush type',
    'brush.dot': 'Dot',
    'brush.char': 'Character',
    'brush.noteDot': 'Dot sets single grid dots in the {set} character set ({sx} × {sy} per character).',
    'brush.noteChar': 'Character puts the selected character into whole cells.',
    'chars.aria': 'Characters',
    'char.title': 'Character {c}',
    'char.custom': 'Custom character',
    'char.placeholder': 'e.g. ☼',
    'colors.h': 'Colors',
    'color.ink': 'Ink',
    'color.bg': 'Background',
    'preset.night': 'Night', 'preset.cobalt': 'Cobalt', 'preset.paper': 'Paper',
    'preset.terminal': 'Terminal', 'preset.amber': 'Amber', 'preset.magenta': 'Magenta',
    'canvas.h': 'Canvas',
    'canvas.width': 'Width',
    'canvas.height': 'Height',
    'canvas.resize': 'Resize',
    'canvas.clear': 'Clear',
    'export.copy': 'Copy text',
    'export.scale': 'PNG scale',
    'foot': 'Everything runs locally in your browser, no image leaves your device. Your drawing is saved automatically in this browser.',
    'foot.source': 'Source code',
    'kbd.aria': 'Text input',
    'status.size': '{cols} × {rows} characters',
    'status.pos': 'Column {c}, row {r}',
    'hint.pen': 'Drag to draw', 'hint.erase': 'Drag to erase', 'hint.line': 'Drag for a line', 'hint.rect': 'Drag for a rectangle',
    'hint.fill': 'Tap to fill the area', 'hint.text': 'Tap to place the cursor, then type', 'hint.pick': 'Tap to pick up the character', 'hint.pan': 'Drag to move the view',
    'toast.readError': 'The image could not be read.',
    'toast.notImage': 'Please choose an image file.',
    'toast.copied': 'Text copied.',
    'toast.copyFailed': 'Copying is not possible, use .txt instead.',
  };

  const de = {
    'meta.description': '1-Bit- und ASCII-Editor im Browser: Bilder in Braille, Blöcke oder ASCII umrechnen, von Hand weiterzeichnen und als PNG, SVG oder Text exportieren.',
    'home.title': 'Zum Portfolio',
    'sub': '1-Bit- und ASCII-Editor',
    'lang.btn': 'English',
    'lang.title': 'Switch to English',
    'work.aria': 'Zeichenfläche',
    'tools.aria': 'Werkzeuge',
    'tool.pen': 'Stift', 'tool.pen.title': 'Stift (B)',
    'tool.erase': 'Radierer', 'tool.erase.title': 'Radierer (E)',
    'tool.line': 'Linie', 'tool.line.title': 'Linie (L)',
    'tool.rect': 'Rechteck', 'tool.rect.title': 'Rechteck (R)',
    'tool.fill': 'Füllen', 'tool.fill.title': 'Füllen (F)',
    'tool.text': 'Text', 'tool.text.title': 'Text (T)',
    'tool.pick': 'Pipette', 'tool.pick.title': 'Pipette (I)',
    'tool.pan': 'Verschieben', 'tool.pan.title': 'Verschieben (H)',
    'undo': 'Zurück', 'undo.title': 'Rückgängig (Strg+Z)',
    'redo': 'Vor', 'redo.title': 'Wiederholen (Strg+Umschalt+Z)',
    'zoomOut.title': 'Verkleinern (-)',
    'zoomFit.title': 'Einpassen (0)',
    'zoomIn.title': 'Vergrößern (+)',
    'drop': 'Bild loslassen',
    'panel.aria': 'Einstellungen',
    'img.h': 'Bild',
    'img.open': 'Bild öffnen',
    'img.demo': 'Beispiel',
    'img.noteDefault': 'Auch per Ziehen und Ablegen oder Einfügen (Strg+V).',
    'img.noteDemo': 'Beispielbild geladen. Öffne ein eigenes Bild oder zeichne los.',
    'img.noteFile': 'Bild: {name}',
    'img.noteCleared': 'Leere Leinwand. Mit Zurück kommt das Bild wieder.',
    'img.noteRestored': 'Deine letzte Zeichnung ist wieder da. Öffne ein Bild oder zeichne weiter.',
    'img.fallbackName': 'Bild',
    'img.cols': 'Breite in Zeichen',
    'img.algo': 'Verfahren',
    'algo.cluster': 'Punktraster',
    'algo.lines': 'Linienraster',
    'algo.random': 'Rauschen',
    'algo.threshold': 'Schwelle',
    'img.bright': 'Helligkeit',
    'img.contrast': 'Kontrast',
    'img.gamma': 'Gamma',
    'img.invert': 'Invertieren',
    'img.sliderNote': 'Die Regler rechnen das Bild neu. Was du darauf gezeichnet hast, holst du mit Zurück wieder.',
    'sets.h': 'Zeichensatz',
    'set.braille': 'Braille',
    'set.quad': 'Viertelblöcke',
    'set.half': 'Halbblöcke',
    'set.bit': '1-Bit-Block',
    'set.shade': 'Schattierung',
    'set.ascii': 'ASCII klassisch',
    'set.fine': 'ASCII fein',
    'brush.h': 'Pinsel',
    'brush.aria': 'Pinselart',
    'brush.dot': 'Punkt',
    'brush.char': 'Zeichen',
    'brush.noteDot': 'Punkt setzt einzelne Rasterpunkte im Zeichensatz {set} ({sx} × {sy} pro Zeichen).',
    'brush.noteChar': 'Zeichen setzt das gewählte Zeichen in ganze Zellen.',
    'chars.aria': 'Zeichen',
    'char.title': 'Zeichen {c}',
    'char.custom': 'Eigenes Zeichen',
    'char.placeholder': 'z. B. ☼',
    'colors.h': 'Farben',
    'color.ink': 'Tinte',
    'color.bg': 'Grund',
    'preset.night': 'Nacht', 'preset.cobalt': 'Kobalt', 'preset.paper': 'Papier',
    'preset.terminal': 'Terminal', 'preset.amber': 'Bernstein', 'preset.magenta': 'Magenta',
    'canvas.h': 'Leinwand',
    'canvas.width': 'Breite',
    'canvas.height': 'Höhe',
    'canvas.resize': 'Größe ändern',
    'canvas.clear': 'Leeren',
    'export.copy': 'Text kopieren',
    'export.scale': 'PNG-Maßstab',
    'foot': 'Alles läuft lokal im Browser, kein Bild verlässt dein Gerät. Die Zeichnung wird automatisch in diesem Browser gespeichert.',
    'foot.source': 'Quellcode',
    'kbd.aria': 'Texteingabe',
    'status.size': '{cols} × {rows} Zeichen',
    'status.pos': 'Spalte {c}, Zeile {r}',
    'hint.pen': 'Ziehen zum Zeichnen', 'hint.erase': 'Ziehen zum Radieren', 'hint.line': 'Ziehen für eine Linie', 'hint.rect': 'Ziehen für ein Rechteck',
    'hint.fill': 'Tippen füllt die Fläche', 'hint.text': 'Tippen setzt den Cursor, dann schreiben', 'hint.pick': 'Tippen übernimmt das Zeichen', 'hint.pan': 'Ziehen verschiebt die Ansicht',
    'toast.readError': 'Das Bild konnte nicht gelesen werden.',
    'toast.notImage': 'Bitte eine Bilddatei wählen.',
    'toast.copied': 'Text kopiert.',
    'toast.copyFailed': 'Kopieren nicht möglich, nutze .txt.',
  };

  const DICTS = { en, de };
  let lang = 'en';
  try {
    const v = localStorage.getItem(STORE);
    if (v === 'en' || v === 'de') lang = v;
  } catch (e) { /* gesperrt: Standard Englisch */ }

  // Fehlender Schluessel: andere Sprache, sonst Schluessel selbst – nie ein Absturz.
  function t(key, params) {
    let s = DICTS[lang][key] ?? DICTS[lang === 'en' ? 'de' : 'en'][key] ?? key;
    if (params) for (const k of Object.keys(params)) s = s.split('{' + k + '}').join(String(params[k]));
    return s;
  }

  function setLang(next) {
    if (next !== 'en' && next !== 'de') return;
    lang = next;
    try { localStorage.setItem(STORE, next); } catch (e) { /* nur fuer diese Sitzung */ }
  }

  // data-i18n = Text, data-i18n-title = title, data-i18n-aria = aria-label, data-i18n-ph = placeholder.
  function apply(root) {
    root = root || document;
    document.documentElement.lang = lang;
    root.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = t(n.dataset.i18n); });
    root.querySelectorAll('[data-i18n-title]').forEach((n) => { n.title = t(n.dataset.i18nTitle); });
    root.querySelectorAll('[data-i18n-aria]').forEach((n) => { n.setAttribute('aria-label', t(n.dataset.i18nAria)); });
    root.querySelectorAll('[data-i18n-ph]').forEach((n) => { n.placeholder = t(n.dataset.i18nPh); });
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = t('meta.description');
  }

  window.DW_I18N = { t, setLang, apply, getLang: () => lang };
})();
