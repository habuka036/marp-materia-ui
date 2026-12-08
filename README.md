# marp-materia-ui

Marp slides styled like the 1997 FF7 menus, using [`@bruceblay/materia-ui-css`](https://github.com/bruceblay/materia-ui) (MIT, unofficial fan-made; FF7 is a trademark of Square Enix).

## Usage
```sh
npm install
npm run build        # theme -> HTML, PDF, PPTX in dist/
npm run build:html   # HTML only (no browser needed)
npm run watch        # live preview
```
- `slides.md` is the sample deck. Theme source: `src/ff7.src.css`; `npm run build:theme` generates `themes/ff7.css` (fonts and sprites inlined).
- PDF/PPTX need Chrome, Edge or Firefox (set `CHROME_PATH` if not detected). PPTX is image-based (not text-editable).
- Per-slide window colour: `<!-- class: crimson -->` or `mako`. Title slide: `<!-- _class: title -->`.
- Other materia-ui classes (`mako-window`, `mako-badge`, `mako-gauge`...) work in inline HTML (`--html`).
- `scripts/with-chrome.sh` is a helper for the unprivileged ARM sandbox used to create this repo; ignore it normally.

## License
Original files: MIT (`LICENSE`). The generated theme embeds third-party material, including the **non-commercial** font Reactor7 (CC BY-NC-SA 3.0). See `NOTICE.md` before commercial use. Unofficial fan-made; *Final Fantasy VII* is a trademark of Square Enix Holdings Co., Ltd.
