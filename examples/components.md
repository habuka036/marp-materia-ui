---
marp: true
theme: ff7
html: true
paginate: true
---

## Window / Alert / Badge / Button

<div class="mako-window" style="margin-bottom:14px">ウィンドウ本文 <span class="mako-badge">Badge</span> <span class="mako-badge mako-badge--cyan">cyan</span> <span class="mako-badge mako-badge--yellow">yellow</span> <span class="mako-badge mako-badge--destructive">NG</span></div>

<div class="mako-window mako-alert mako-alert--warning" role="alert" style="margin-bottom:14px"><h5 class="mako-alert-title">注意</h5><p class="mako-alert-description">Alert の警告表示です。</p></div>

<button class="mako-button">New Game</button> <button class="mako-button mako-button--ghost">Ghost</button> <button class="mako-button mako-button--destructive">Delete</button>

---

## Card / Gauge

<div class="cols">
<div class="mako-window mako-card"><div class="mako-card-header"><h3 class="mako-card-title">Cloud</h3><p class="mako-card-description">Soldier</p></div><div class="mako-card-content">
<div class="mako-gauge mako-gauge--thin"><span class="mako-label">HP</span><div class="mako-gauge-value-col"><span class="mako-num">412/500</span><div class="mako-gauge-track--thin"><div class="mako-gauge-fill--hp" style="width:82%"></div></div></div></div>
<div class="mako-gauge mako-gauge--thin"><span class="mako-label">MP</span><div class="mako-gauge-value-col"><span class="mako-num">56/80</span><div class="mako-gauge-track--thin"><div class="mako-gauge-fill--mp" style="width:70%"></div></div></div></div>
</div></div>
<div>
<div class="mako-gauge"><div class="mako-gauge-header"><span>EXP</span><span class="mako-num">60/100</span></div><div class="mako-gauge-track--boxed"><div class="mako-gauge-fill--exp" style="width:60%"></div></div></div>
</div>
</div>

---

## Table / Stat / List / Breadcrumb

<div class="cols"><div>

<table class="mako-table"><thead><tr><th>名前</th><th class="mako-table-num">HP</th></tr></thead><tbody><tr><td>Cloud</td><td class="mako-table-num">412</td></tr></tbody></table>

<dl class="mako-stat-row"><dt class="mako-label--regular">Attack</dt><dd class="mako-num" style="margin:0">42</dd></dl>

</div><div>

<div class="mako-window"><ul class="mako-list" style="list-style:none;padding:0;margin:0"><li class="mako-list-item" data-highlighted>Item</li><li class="mako-list-item">Magic</li><li class="mako-list-item">Materia</li></ul></div>

<nav class="mako-breadcrumb"><ol class="mako-breadcrumb-list"><li class="mako-breadcrumb-item"><a class="mako-breadcrumb-link">Home</a></li><li class="mako-breadcrumb-sep">›</li><li class="mako-breadcrumb-item"><span class="mako-breadcrumb-page">Slides</span></li></ol></nav>

</div></div>

---

## Materia / Cursor / Spinner / Skeleton / Separator / Accordion

<span class="mako-materia-orb mako-materia-orb--magic"></span> <span class="mako-materia-orb mako-materia-orb--summon"></span> <span class="mako-materia-orb mako-materia-orb--command"></span> <span class="mako-cursor"></span> <span class="mako-spinner"><span class="mako-spinner-dot"></span><span class="mako-spinner-dot"></span><span class="mako-spinner-dot"></span></span> <span class="mako-skeleton" style="width:160px;height:20px"></span>

<hr class="mako-separator">

<div class="mako-window mako-accordion"><div class="mako-accordion-item"><h3 class="mako-accordion-header"><button class="mako-accordion-trigger">Accordion <span class="mako-accordion-caret"></span></button></h3><div class="mako-accordion-panel">開いた状態のパネル</div></div></div>

---

## Form parts

<div class="cols"><div>

<input class="mako-input" placeholder="Input"> <textarea class="mako-textarea" rows="2">Textarea</textarea>

</div><div>

<label class="mako-checkbox-label"><span class="mako-checkbox"><span class="mako-checkbox-indicator"></span></span><span>Checkbox</span></label>

</div></div>

---
## Chart / Avatar / Spinner / Tabs

<div class="cols"><div class="mako-window mako-chart"><h3 class="mako-chart-title">Damage</h3><div class="mako-chart-frame"><div class="mako-chart-yaxis"><span>100</span><span>50</span><span>0</span></div><div class="mako-chart-plot"><div class="mako-chart-area" style="height:200px"><div class="mako-chart-col"><span class="mako-chart-value">80</span><div class="mako-chart-bar mako-chart-fill--hp" style="height:118px"></div></div><div class="mako-chart-col"><span class="mako-chart-value">40</span><div class="mako-chart-bar mako-chart-fill--mp" style="height:59px"></div></div></div><div class="mako-chart-xaxis"><span class="mako-chart-label">A</span><span class="mako-chart-label">B</span></div></div></div></div>
<div>

<span class="mako-avatar"><span class="mako-avatar-fallback">CL</span></span> <span class="mako-spinner"><span class="mako-spinner-dot"></span><span class="mako-spinner-dot"></span><span class="mako-spinner-dot"></span></span>

<div class="mako-window mako-tabs-list"><button class="mako-tabs-tab" data-selected>Status</button> <button class="mako-tabs-tab">Items</button></div>

</div></div>

---

## Radio / Switch / Toggle / ButtonGroup (partial)

<div class="mako-radio-group"><label class="mako-radio-label"><span class="mako-radio" data-checked><span class="mako-radio-indicator"></span></span><span>On</span></label><label class="mako-radio-label"><span class="mako-radio"><span class="mako-radio-indicator"></span></span><span>Off</span></label></div>

<span class="mako-switch" data-checked><span class="mako-switch-option mako-switch-option--off">Off</span><span class="mako-switch-option mako-switch-option--on">On</span></span>

<span class="mako-button-group"><button class="mako-button">A</button><button class="mako-button">B</button></span> <button class="mako-toggle" data-pressed>Toggle</button>
