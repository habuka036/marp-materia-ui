# marp-materia-ui

[English](README.md)

1997 年の『ファイナルファンタジーVII』のメニュー風に見せる [Marp](https://marp.app/) 用テーマです。[`@bruceblay/materia-ui-css`](https://github.com/bruceblay/materia-ui)(MIT、非公式のファン制作)を利用しています。

## 使い方

```sh
npm install
npm run build        # テーマ生成 → dist/ に HTML, PDF, PPTX
npm run build:html   # HTML のみ(ブラウザ不要)
npm run watch        # プレビュー
```

- `slides.md` がサンプルのスライドです。下記のコンポーネントの例は `examples/components.md` にあります。
- テーマの元ファイルは `src/ff7.src.css` です。`npm run build:theme` で `themes/ff7.css`(フォントと画像を埋め込み済み)を生成します。
- PDF と PPTX の出力には Chrome、Edge、Firefox のいずれかが必要です。見つからない場合は `CHROME_PATH` を設定してください。PPTX は画像になるため、テキストは編集できません。
- スライドごとのウィンドウ色は `<!-- class: crimson -->` または `mako` で切り替えます。タイトルスライドは `<!-- _class: title -->` です。
- `scripts/with-chrome.sh` は、このリポジトリを作った権限のない ARM 環境用の補助スクリプトです。通常は使いません。

## Marp の Markdown で materia-ui のコンポーネントを使う

materia-ui の React コンポーネントは、Marp のスライド内では動きません。使えるのは `materia-ui-css` の **CSS クラス**です。React コンポーネントが出力するのと同じ HTML 構造を直接書きます。そのために、front matter に `html: true` が必要です(`slides.md` には設定済みで、npm スクリプトも `--html` を付けて実行します)。

```md
---
marp: true
theme: ff7
html: true
---

<div class="mako-window mako-alert mako-alert--warning" role="alert">
<h5 class="mako-alert-title">注意</h5>
<p class="mako-alert-description">何かが起きました。</p>
</div>
```

注意点は次のとおりです。
- HTML ブロックの中で Markdown を書くときは、前に空行を入れます。それが面倒なら、全体を HTML で書いてください。
- 出力は静的です(HTML、PDF、PPTX)。クリック、フォーカス、ポップアップが必要なものは使えません。「開いた」「選択中」「チェック済み」などの状態は、`data-*` 属性で手書きします。
- 下記のクラス名は、materia-ui のソース(`packages/react`)と CSS から調べました。上流のバージョンで変わる可能性があります(`@bruceblay/materia-ui-css` 0.1.2 で確認)。
- そのまま使える例は `examples/components.md` にあります。レイアウトには `style` 属性や、このテーマで定義した 2 列グリッド `.cols` を使います。

### コンポーネント対応表

凡例: ✅ サンプルで表示を確認済み。⚠️ 表示はされるが、一部しか使えない。❌ JavaScript やポップアップが必要で、使えない。❔ 未検証。

**レイアウトと表示**
- [x] ✅ Window(`mako-window`、`--compact` / `--flush`)
- [x] ✅ Alert(`mako-window mako-alert`、`--warning`、`--destructive`、`-title` / `-description`)
- [x] ✅ Badge(`mako-badge`、`--cyan`、`--yellow`、`--destructive`)
- [x] ✅ Button(`mako-button`、`--ghost`、`--destructive`、`--sm`、`--lg`)。ボタンの見た目になるだけです。
- [x] ✅ ButtonGroup(`mako-button-group`)
- [x] ✅ Card(`mako-window mako-card` に `-header`、`-title`、`-description`、`-content`、`-footer`)
- [x] ✅ Gauge(HP/MP は `mako-gauge mako-gauge--thin`。EXP やリミットは `mako-gauge` と `mako-gauge-fill--*`)。バーの長さは `style="width:60%"` で指定します。
- [x] ✅ Chart(`mako-window mako-chart`)。棒の高さは手で指定します。
- [x] ✅ Table(`<table class="mako-table">`)。Markdown の標準の表も、テーマが整えます。
- [x] ✅ Stat row(`mako-stat-row`)
- [x] ✅ Command list(`mako-list` / `mako-list-item`)。`data-highlighted` を付けた行に手のカーソルが出ます。
- [x] ✅ Breadcrumb(`mako-breadcrumb` ほか)
- [x] ✅ Cursor(`mako-cursor`)、Materia の玉(`mako-materia-orb--magic` など)
- [x] ✅ Separator(`mako-separator`)、Skeleton(`mako-skeleton`)
- [x] ✅ Spinner(`mako-spinner`)。小さな 3 つの玉として表示されます(アニメーションは未確認)。
- [x] ✅ Avatar(`mako-avatar` に `mako-avatar-fallback`)
- [x] ✅ Tabs(`mako-window mako-tabs-list`、`mako-tabs-tab`、`data-selected`)。選択中のタブは 1 つだけ指定します。
- [x] ✅ Accordion(`mako-window mako-accordion`)。開いた状態しか表示できず、矢印のアイコンは SVG を自分で書く必要があります。
- [ ] ❔ Progress(Gauge と同じ構造)、Character カード/ポートレート、Banner、Pagination、Calendar、Collapsible、Data table(静的な HTML として)

**フォーム(見た目のみ)**
- [x] ✅ Input、Textarea(`mako-input`、`mako-textarea`)
- [x] ✅ Checkbox(`mako-checkbox-label` に `mako-checkbox`、`mako-checkbox-indicator`)
- [ ] ⚠️ Radio group、Switch、Toggle: 表示はされますが、テストでは ON/OFF の状態が見分けにくい結果でした(ラジオは両方の項目に手のカーソルが出ました)
- [ ] ❔ Field、Input group、OTP input

**操作が必要なもの(スライドでは使えません)**
- [ ] ❌ Dialog、Alert dialog、Drawer
- [ ] ❌ Popover、Tooltip、Hover card、Toast
- [ ] ❌ Dropdown menu、Context menu、Menubar、Navigation menu
- [ ] ❌ Select、Combobox、Date picker、Slider、Resizable

## ライセンス

自作ファイルは MIT です(`LICENSE`)。生成されるテーマには第三者の素材が含まれます。**非商用限定**のフォント Reactor7(CC BY-NC-SA 3.0)もその 1 つです。商用で使う前に `NOTICE.md` を確認してください。

非公式のファン制作物です。『ファイナルファンタジーVII』は Square Enix Holdings Co., Ltd. の商標です。
