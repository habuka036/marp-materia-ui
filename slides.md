---
marp: true
theme: ff7
paginate: true
html: true
footer: "Marp × materia-ui (FF7)"
---

<!-- _class: title -->
<!-- _paginate: false -->

# Marp × FF7

PlayStation 1997 風メニューのスライド

---

## はじめに

- Markdown から **スライド** を生成
- HTML / PDF / PPTX に出力
  - テーマは *CSS* だけで差し替え
- `@bruceblay/materia-ui-css` を利用

---

## パーティ状態

<div class="cols">
<div>

| 名前 | HP | MP |
|---|---|---|
| Cloud | 412 | 56 |
| Tifa | 380 | 48 |

</div>
<div>

```js
const hp = 412
console.log(hp)
```

> 「ここからが本番だ」

</div>
</div>

---

<!-- class: crimson -->

## ウィンドウカラー

1. 先頭に `<!-- class: crimson -->` を書く
2. 他に `mako` が使える
3. 以降のスライドに適用される
