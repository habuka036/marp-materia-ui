# marp-materia-ui

[日本語版](README.ja.md)

[Marp](https://marp.app/) slides styled like the 1997 *Final Fantasy VII* menus, using [`@bruceblay/materia-ui-css`](https://github.com/bruceblay/materia-ui) (MIT, unofficial fan-made).

## Usage

```sh
npm install
npm run build        # theme -> HTML, PDF, PPTX in dist/
npm run build:html   # HTML only (no browser needed)
npm run watch        # live preview
```

- `slides.md` is the sample deck. `examples/components.md` shows the components below.
- Theme source: `src/ff7.src.css`. `npm run build:theme` generates `themes/ff7.css` (fonts and sprites inlined).
- PDF/PPTX need Chrome, Edge or Firefox (set `CHROME_PATH` if not detected). PPTX is image-based, so text is not editable.
- Per-slide window colour: `<!-- class: crimson -->` or `mako`. Title slide: `<!-- _class: title -->`.
- `scripts/with-chrome.sh` is a helper for the unprivileged ARM sandbox used to create this repo. Ignore it normally.

## Using materia-ui components in Marp Markdown

materia-ui's React components cannot run inside a Marp slide. What works is the **CSS classes** from `materia-ui-css`: write the same HTML structure the React component renders, with `html: true` in the front matter (already set in `slides.md`; the npm scripts also pass `--html`).

```md
---
marp: true
theme: ff7
html: true
---

<div class="mako-window mako-alert mako-alert--warning" role="alert">
<h5 class="mako-alert-title">Warning</h5>
<p class="mako-alert-description">Something happened.</p>
</div>
```

Tips:
- Put Markdown content inside an HTML block only after a blank line, or write plain HTML throughout.
- Output is static (HTML, PDF, PPTX). Anything that needs clicks, focus, or popups is not available. States such as "open", "selected", "checked" are set by hand with `data-*` attributes.
- Each class below was read from the materia-ui source (`packages/react`) and its CSS. The structure may change with upstream versions (tested with `@bruceblay/materia-ui-css` 0.1.2).
- See `examples/components.md` for copy-ready markup. Use `<!-- _class: ... -->` or `style` attributes for layout (`.cols` is a 2-column grid defined in this theme).

### Component checklist

Legend: ✅ rendered and checked in the example deck. ⚠️ renders, but only partly useful. ❌ needs JavaScript or a popup, so not usable. ❔ not tested.

**Layout and display**
- [x] ✅ Window (`mako-window`, plus `--compact` / `--flush`)
- [x] ✅ Alert (`mako-window mako-alert`, `--warning`, `--destructive`, with `-title` / `-description`)
- [x] ✅ Badge (`mako-badge`, `--cyan`, `--yellow`, `--destructive`)
- [x] ✅ Button (`mako-button`, `--ghost`, `--destructive`, `--sm`, `--lg`). It only looks like a button.
- [x] ✅ ButtonGroup (`mako-button-group`)
- [x] ✅ Card (`mako-window mako-card` with `-header`, `-title`, `-description`, `-content`, `-footer`)
- [x] ✅ Gauge (HP/MP: `mako-gauge mako-gauge--thin`; EXP, limit: `mako-gauge` with `mako-gauge-fill--*`). Set the bar width with `style="width:60%"`.
- [x] ✅ Chart (`mako-window mako-chart`). Set bar heights by hand.
- [x] ✅ Table (`<table class="mako-table">`). Plain Markdown tables are also styled by the theme.
- [x] ✅ Stat row (`mako-stat-row`)
- [x] ✅ Command list (`mako-list` / `mako-list-item`). Add `data-highlighted` to show the hand cursor on one row.
- [x] ✅ Breadcrumb (`mako-breadcrumb` ...)
- [x] ✅ Cursor (`mako-cursor`), Materia orb (`mako-materia-orb--magic` etc.)
- [x] ✅ Separator (`mako-separator`), Skeleton (`mako-skeleton`)
- [x] ✅ Spinner (`mako-spinner`). Shown as three small orbs (animation was not checked).
- [x] ✅ Avatar (`mako-avatar` with `mako-avatar-fallback`)
- [x] ✅ Tabs (`mako-window mako-tabs-list`, `mako-tabs-tab`, `data-selected`). One selected tab only.
- [x] ✅ Accordion (`mako-window mako-accordion`). Shows only the open state, and the arrow icon is an SVG you would have to write yourself.
- [ ] ❔ Progress (same markup as Gauge), Character card / portrait, Banner, Pagination, Calendar, Collapsible, Data table (static markup)

**Forms (look only)**
- [x] ✅ Input, Textarea (`mako-input`, `mako-textarea`)
- [x] ✅ Checkbox (`mako-checkbox-label` with `mako-checkbox`, `mako-checkbox-indicator`)
- [ ] ⚠️ Radio group, Switch, Toggle: the markup renders, but in the test the on/off states were hard to tell apart (the hand cursor showed on both radio items)
- [ ] ❔ Field, Input group, OTP input

**Interactive (not usable in slides)**
- [ ] ❌ Dialog, Alert dialog, Drawer
- [ ] ❌ Popover, Tooltip, Hover card, Toast
- [ ] ❌ Dropdown menu, Context menu, Menubar, Navigation menu
- [ ] ❌ Select, Combobox, Date picker, Slider, Resizable

## License

Original files: MIT (`LICENSE`). The generated theme embeds third-party material, including the **non-commercial** font Reactor7 (CC BY-NC-SA 3.0). See `NOTICE.md` before commercial use.

Unofficial fan-made; *Final Fantasy VII* is a trademark of Square Enix Holdings Co., Ltd.
