<p align="center">
  <img src="docs/banner.svg" alt="Dither Workshop: turns images into Braille, block or ASCII art that you can keep drawing on." width="100%">
</p>

<p align="center">
  <a href="https://hjorven.github.io/dither-werkstatt/"><b>Play</b></a> ·
  <a href="https://jorven.de">jorven.de</a> ·
  <a href="#run-locally">Run locally</a>
</p>

Turns images into Braille, block or ASCII art that you can keep drawing on.

## Features

- 7 character sets: Braille (2 × 4 dots per character), quarter blocks, half blocks, 1-bit block, shading (`░▒▓█`), classic ASCII and a fine ASCII ramp with 70 characters
- 8 dithering methods: Atkinson, Floyd-Steinberg, Bayer 8 × 8 and 4 × 4, clustered dots, line screen, random noise and plain threshold, with sliders for width, brightness, contrast and gamma
- 8 tools: pen, eraser, line, rectangle, fill, text, picker and pan. The dot brush sets single sub-pixels (one Braille dot, one quarter block), the character brush sets whole cells
- Export as copied text, `.txt`, `.png` at 1×, 2× or 4× (halved while the image would pass 40 megapixels), or `.svg` with blocks and dots as vector paths
- Canvas up to 300 × 200 characters, 100 undo steps, 6 colour presets plus free ink and paper colours
- The drawing and all settings are saved in `localStorage`. Opened images are not sent anywhere

| Key | Action |
|---|---|
| `B` `E` `L` `R` `F` `T` `I` `H` | Pen, eraser, line, rectangle, fill, text, picker, pan |
| `P` | Switch between dot and character brush |
| `+` `-` `0` | Zoom in, zoom out, fit to view |
| `Ctrl+Z` / `Ctrl+Shift+Z` or `Ctrl+Y` | Undo / redo (`Cmd` on a Mac) |

## The hard part

Drawing single dots has to work the same way in three character sets that split a cell differently: Braille into 2 × 4 dots, quarter blocks into 2 × 2 and half blocks into 1 × 2. Unicode also numbers the Braille dots in an odd order (1-2-3 down the left column, 7 and 8 added later at the bottom). [`app.js`](app.js) turns every character into one 8-bit mask on a shared 2 × 4 grid (`charToMask`, `maskToChar`, `DOT_IDX`), so the pen, line, rectangle and fill tools only flip bits and never need to know which set is active. Block and Braille characters are drawn as rectangles in `paintGlyph` instead of with a font, so they line up without gaps whatever font the browser picks.

## Tech stack

- Plain HTML, CSS and JavaScript, no framework and no build step
- Canvas 2D for drawing, image conversion and PNG export
- No backend, the drawing is stored in `localStorage`
- Self-hosted fonts: IBM Plex Mono, Inter Tight, Instrument Serif
- Hosted on GitHub Pages

## Run locally

Requirements: Python 3 (or any other static file server)

```bash
git clone https://github.com/hjorven/dither-werkstatt.git
cd dither-werkstatt
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Project structure

```text
dither-werkstatt/
├── app.js         character sets, dithering, drawing tools, export, saving
├── index.html     toolbar and settings panel
├── style.css      layout, colours, phone layout up to 860 px
├── fonts/         self-hosted WOFF2 fonts and their licenses
├── docs/          banner for this README
├── favicon.svg
├── LICENSE        MIT
└── .nojekyll      tells GitHub Pages to serve the files as they are
```

## License

Released under the [MIT License](LICENSE). The fonts in `fonts/` are under the SIL Open Font License 1.1, see the `OFL-*.txt` files next to them.

---

<p align="center"><sub>Made in Berlin by <a href="https://jorven.de">Jorven</a></sub></p>
