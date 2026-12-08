English | [Deutsch](README.de.md)

# Dither-Werkstatt

1-bit and ASCII editor in the browser. Images are converted live into Braille, block characters or ASCII and can then be refined by hand.

**Live:** https://hjorven.github.io/dither-werkstatt/

The interface is in English by default; the **Deutsch / English** button in the top right switches the language (remembered in the browser).

## Features

- **7 character sets:** Braille (2 × 4 dots per character), quarter blocks, half blocks, 1-bit block, shading, ASCII classic, ASCII fine
- **8 methods:** Atkinson, Floyd-Steinberg, Bayer 8 × 8 and 4 × 4, dot screen, line screen, noise, threshold
- **Sliders:** width in characters, brightness, contrast, gamma, invert
- **Tools:** pen, eraser, line, rectangle, fill, text, eyedropper, pan
- **Two brushes:** *Dot* sets single grid dots (e.g. one Braille dot), *Character* sets whole characters
- **Export:** copy text, `.txt`, `.png` (1 ×, 2 ×, 4 ×), `.svg`
- Undo and redo, automatic saving in the browser, open images by drag and drop or paste
- Runs entirely locally, no image leaves your device

## Keyboard shortcuts

| Key | Function |
|---|---|
| `B` `E` `L` `R` `F` `T` `I` `H` | Pen, eraser, line, rectangle, fill, text, eyedropper, pan |
| `P` | Toggle brush between dot and character |
| `+` `-` `0` | Zoom in, zoom out, fit to view |
| `Ctrl+Z` / `Ctrl+Shift+Z` | Undo / redo |

## Running locally

```bash
git clone https://github.com/hjorven/dither-werkstatt.git && cd dither-werkstatt && python3 -m http.server 8000
```

Then open http://localhost:8000. No build step, just plain HTML, CSS and JavaScript.
