// NovelAI プロンプトツール
// データは Danbooru タグ（data/cat_*.js、カテゴリ別に分割）。
// UI は旧 prompts 版の使い勝手（固定チップ/タブ、開閉セクション、重みプリセット、並べ替え）を踏襲。
const WEIGHTS = [0.8, 1.0, 1.1, 1.2, 1.3, 1.5];
const COLORS = [
  ["", "指定なし"], ["black", "黒"], ["white", "白"], ["red", "赤"], ["blue", "青"],
  ["green", "緑"], ["yellow", "黄"], ["pink", "ピンク"], ["purple", "紫"],
  ["orange", "オレンジ"], ["brown", "茶"], ["grey", "灰"], ["aqua", "水色"],
  ["gold", "金"], ["silver", "銀"],
];
const MANIFEST = window.NAI_MANIFEST || { version: "0", groups: [] };
// セクションに全体通し番号を付ける
const SECTIONS = [];
MANIFEST.groups.forEach((g, gi) => g.sections.forEach((s) => {
  s.index = SECTIONS.length;
  s.groupIndex = gi;
  SECTIONS.push(s);
}));

const state = {
  tab: 0,
  selected: [],          // { text, label, weight, cat, group }
  open: new Set(),       // 展開中のセクション index
  loaded: new Map(),     // section index -> items[]
  loading: new Map(),    // section index -> Promise
  searchIndex: null,
  query: "",
};
const $ = (id) => document.getElementById(id);
const selectedTexts = () => new Set(state.selected.map((s) => s.text));

// ===== 保存・読み込み（旧形式からの移行付き） =====
function loadSelected() {
  try {
    const v3 = localStorage.getItem("nai_v3");
    if (v3) return JSON.parse(v3) || [];
    const chips = JSON.parse(localStorage.getItem("naiChips") || "null");
    if (Array.isArray(chips) && chips.length) {
      return chips.map((c) => ({ text: c.eng, label: c.label, weight: c.weight || 1.0, cat: -1, group: "" }));
    }
    const old = JSON.parse(localStorage.getItem("nai_selected") || "[]");
    if (Array.isArray(old)) {
      return old.map((c) => ({ text: c.text, label: c.label, weight: c.weight || 1.0, cat: -1, group: c.group || "" }));
    }
  } catch (e) { /* 壊れた保存データは無視 */ }
  return [];
}
function save() {
  try {
    localStorage.setItem("nai_v3", JSON.stringify(state.selected));
    // 旧版に戻しても選択が残るよう、旧形式にも書き戻す
    localStorage.setItem("naiChips", JSON.stringify(state.selected.map((s) => ({ eng: s.text, label: s.label, weight: s.weight }))));
    localStorage.setItem("nai_selected", JSON.stringify(state.selected.map((s) => ({ text: s.text, label: s.label, weight: s.weight, group: s.group }))));
  } catch (e) { /* 保存できなくても動作は続ける */ }
}

// ===== データ読み込み（開いたセクションだけ） =====
function decode(row, sec) {
  if (row[0] === "@clothing") return { kind: "clothing", base: row[1], label: row[2], cat: sec.index, catName: sec.name };
  if (row[0] === "@group") return { kind: "group", label: row[1], options: row[2].map((o) => ({ eng: o[0], label: o[1] })), exclusive: row[3] === "exclusive", cat: sec.index, catName: sec.name };
  if (row[0] === "@number") return { kind: "number", prefix: row[1], singular: row[2], label: row[3], jpBase: row[4], cat: sec.index, catName: sec.name };
  return { kind: "normal", eng: row[0], label: row[1], cat: sec.index, catName: sec.name };
}
function loadSection(sec) {
  if (state.loaded.has(sec.index)) return Promise.resolve(state.loaded.get(sec.index));
  if (state.loading.has(sec.index)) return state.loading.get(sec.index);
  const p = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "data/" + sec.file + "?v=" + MANIFEST.version;
    script.onload = () => {
      const rows = (window.NAI_CAT || {})[sec.index];
      if (!rows) { reject(new Error("no data")); return; }
      const items = rows.map((r) => decode(r, sec));
      state.loaded.set(sec.index, items);
      backfillCats(items);
      resolve(items);
    };
    script.onerror = () => reject(new Error("load failed"));
    document.head.appendChild(script);
  });
  state.loading.set(sec.index, p);
  return p;
}
// 移行したチップに、属するセクションを後付けする（選択数表示のため）
function backfillCats(items) {
  const byText = new Map();
  items.forEach((it) => {
    if (it.kind === "normal") byText.set(it.eng, it.cat);
    if (it.kind === "group") it.options.forEach((o) => byText.set(o.eng, it.cat));
  });
  let changed = false;
  state.selected.forEach((s) => {
    if ((s.cat === -1 || s.cat == null) && byText.has(s.text)) { s.cat = byText.get(s.text); changed = true; }
  });
  if (changed) { save(); refreshBadges(); }
}

// ===== 選択操作 =====
const groupKeyOf = (it) =>
  it.kind === "clothing" ? "clothing:" + it.base :
  it.kind === "group" ? "group:" + it.cat + ":" + it.label :
  it.kind === "number" ? "number:" + it.prefix : "";

function isItemOn(it) {
  const texts = selectedTexts();
  if (it.kind === "normal") return texts.has(it.eng);
  if (it.kind === "group") return it.options.some((o) => texts.has(o.eng));
  return state.selected.some((s) => s.group === groupKeyOf(it));
}
// chip: {text,label,cat,group} をトグル。exclusiveGroup があれば同グループの他を外す
function toggleChip(chip, exclusiveGroup) {
  const i = state.selected.findIndex((s) => s.text === chip.text);
  if (i >= 0) {
    state.selected.splice(i, 1);
  } else {
    if (exclusiveGroup) state.selected = state.selected.filter((s) => s.group !== exclusiveGroup);
    state.selected.push({ text: chip.text, label: chip.label, weight: 1.0, cat: chip.cat, group: chip.group || "" });
  }
  save();
  renderChips();
  renderPreview();
  refreshSelectionUI();
  refreshBadges();
}

function onItemClick(it) {
  if (it.kind === "normal") toggleChip({ text: it.eng, label: it.label, cat: it.cat, group: it.groupKey || "" }, it.exclusiveGroup || "");
  else if (it.kind === "clothing") openClothing(it);
  else if (it.kind === "group") openGroup(it);
  else if (it.kind === "number") openNumber(it);
}

// ===== 描画 =====
function el(tag, text, cls, onclick) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  if (onclick) e.onclick = onclick;
  return e;
}
function sectionSelectedCount(sec) {
  return state.selected.filter((s) => s.cat === sec.index).length;
}
function groupSelectedCount(gi) {
  return state.selected.filter((s) => s.cat >= 0 && SECTIONS[s.cat] && SECTIONS[s.cat].groupIndex === gi).length;
}

function renderTabs() {
  const box = $("tabs");
  box.innerHTML = "";
  MANIFEST.groups.forEach((g, i) => {
    const b = el("button", g.name, i === state.tab && !state.query ? "active" : "", () => {
      state.tab = i;
      clearSearch(false);
      window.scrollTo(0, 0);
      renderTabs();
      renderContent();
    });
    const n = groupSelectedCount(i);
    if (n) b.appendChild(el("span", " (" + n + ")", "tabcount"));
    box.appendChild(b);
  });
}

function itemButton(it, showCat) {
  const b = el("button", it.label, (it.kind !== "normal" ? "var" : "") + (isItemOn(it) ? " on" : ""), () => onItemClick(it));
  b.type = "button";
  b.setAttribute("aria-pressed", isItemOn(it) ? "true" : "false");
  if (it.kind === "normal") b.dataset.text = it.eng;
  else b.dataset.group = groupKeyOf(it);
  if (it.kind === "group") b.dataset.options = it.options.map((o) => o.eng).join("\n");
  if (showCat) b.appendChild(el("small", (it.eng || it.base || "") + " · " + it.catName));
  return b;
}

function renderContent() {
  const box = $("content");
  box.innerHTML = "";
  if (state.query) { renderSearchResults(box); return; }
  const group = MANIFEST.groups[state.tab];
  if (!group) return;
  group.sections.forEach((sec) => {
    const isOpen = state.open.has(sec.index);
    const head = el("button", "", "sechead" + (isOpen ? " open" : ""), () => {
      if (isOpen) state.open.delete(sec.index); else state.open.add(sec.index);
      renderContent();
    });
    head.type = "button";
    head.setAttribute("aria-expanded", isOpen ? "true" : "false");
    head.appendChild(el("span", (isOpen ? "▾ " : "▸ ") + sec.name));
    const n = sectionSelectedCount(sec);
    const badge = el("span", n ? String(n) : "", "selbadge");
    badge.dataset.badgeFor = sec.index;
    badge.hidden = !n;
    head.appendChild(badge);
    head.appendChild(el("span", sec.count + "件", "seccount"));
    box.appendChild(head);
    if (!isOpen) return;
    const row = el("div", "", "buttons");
    const items = state.loaded.get(sec.index);
    if (items) {
      items.forEach((it) => row.appendChild(itemButton(it, false)));
    } else {
      row.appendChild(el("span", "読み込み中...", "loading"));
      loadSection(sec).then(() => { if (state.open.has(sec.index) && !state.query) renderContent(); })
        .catch(() => { row.innerHTML = ""; row.appendChild(el("span", "読み込みに失敗しました。通信を確認して開き直してください。", "loading")); });
    }
    box.appendChild(row);
  });
}

// 選択状態の見た目だけを更新する（ボタン全体を描き直さない）
function refreshSelectionUI() {
  const texts = selectedTexts();
  document.querySelectorAll("#content button[data-text]").forEach((b) => {
    const on = texts.has(b.dataset.text);
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  document.querySelectorAll("#content button[data-group]").forEach((b) => {
    let on = state.selected.some((s) => s.group === b.dataset.group);
    if (!on && b.dataset.options) on = b.dataset.options.split("\n").some((t) => texts.has(t));
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  renderTabs();
}
function refreshBadges() {
  document.querySelectorAll("[data-badge-for]").forEach((badge) => {
    const sec = SECTIONS[Number(badge.dataset.badgeFor)];
    const n = sec ? sectionSelectedCount(sec) : 0;
    badge.textContent = n ? String(n) : "";
    badge.hidden = !n;
  });
}

function renderChips() {
  const box = $("chips");
  box.innerHTML = "";
  if (!state.selected.length) box.appendChild(el("span", "ここに選択したプロンプトが表示されます", "hint"));
  state.selected.forEach((s, i) => {
    const c = el("button", s.label || s.text, "chip", () => openWeight(i));
    c.type = "button";
    if (s.weight !== 1.0) c.appendChild(el("b", String(s.weight)));
    box.appendChild(c);
  });
}
function promptText() {
  if (!state.selected.length) return "";
  const out = state.selected.map((s) => {
    const t = s.text.replace(/[,\s]+$/, "");
    return s.weight === 1.0 ? t : s.weight + "::" + t + "::";
  }).join(", ");
  return out.endsWith(",") ? out : out + ",";
}
function renderPreview() {
  $("preview").value = promptText();
}

// ===== 検索（初回だけ全カテゴリを読み込んで索引を作る） =====
async function ensureSearchIndex() {
  if (state.searchIndex) return state.searchIndex;
  const all = await Promise.all(SECTIONS.map((sec) => loadSection(sec).catch(() => [])));
  const index = [];
  all.flat().forEach((it) => {
    if (it.kind === "group") {
      it.options.forEach((o) => index.push({
        kind: "normal", eng: o.eng, label: o.label, cat: it.cat, catName: it.catName,
        groupKey: groupKeyOf(it), exclusiveGroup: it.exclusive ? groupKeyOf(it) : "",
      }));
    } else {
      index.push(it);
    }
  });
  state.searchIndex = index;
  return index;
}
function renderSearchResults(box) {
  const q = state.query.trim().toLowerCase();
  if (!state.searchIndex) {
    box.appendChild(el("div", "検索用のデータを読み込み中...", "searchnote"));
    ensureSearchIndex().then(() => { if (state.query) renderContent(); })
      .catch(() => { box.innerHTML = ""; box.appendChild(el("div", "読み込みに失敗しました。", "searchnote")); });
    return;
  }
  const qNorm = q.replace(/[\s_]+/g, "");
  const hits = state.searchIndex.filter((it) => {
    const label = (it.label || "").toLowerCase();
    const eng = (it.eng || it.base || "").toLowerCase();
    return label.includes(q) || eng.includes(q) || eng.replace(/_/g, "").includes(qNorm);
  });
  box.appendChild(el("div", "「" + state.query + "」の検索結果: " + hits.length + "件" + (hits.length > 200 ? "（先頭200件を表示）" : ""), "searchnote"));
  const row = el("div", "", "buttons");
  hits.slice(0, 200).forEach((it) => row.appendChild(itemButton(it, true)));
  box.appendChild(row);
}
function clearSearch(rerender = true) {
  state.query = "";
  $("search").value = "";
  $("searchClear").hidden = true;
  if (rerender) { renderTabs(); renderContent(); }
}

// ===== パネル（色 / グループ / 人数 / 重み） =====
function openPanel(title, buttons) {
  const p = $("panel");
  const top = p.scrollTop;
  p.innerHTML = "";
  p.appendChild(el("h3", title));
  buttons.forEach((b) => p.appendChild(b));
  p.appendChild(el("button", "閉じる", "close", closePanel));
  $("overlay").hidden = false;
  p.scrollTop = top;
}
function closePanel() { $("overlay").hidden = true; }

function openClothing(it) {
  const gk = groupKeyOf(it);
  const btns = COLORS.map(([value, label]) => {
    const text = value ? value + "_" + it.base : it.base;
    const chipLabel = value ? label + "の" + it.label : it.label;
    const on = state.selected.some((s) => s.text === text);
    return el("button", label, on ? "on" : "", () => {
      toggleChip({ text, label: chipLabel, cat: it.cat, group: gk }, gk);
      closePanel();
    });
  });
  openPanel(it.label + "：色を選ぶ", btns);
}

function openGroup(it) {
  const gk = groupKeyOf(it);
  const build = () => it.options.map((o) => {
    const on = state.selected.some((s) => s.text === o.eng);
    return el("button", o.label, on ? "on" : "", () => {
      toggleChip({ text: o.eng, label: o.label, cat: it.cat, group: gk }, it.exclusive ? gk : "");
      if (it.exclusive) closePanel(); else openGroup(it); // 複数選択できるグループは開いたまま
    });
  });
  openPanel(it.label, build());
}

function openNumber(it) {
  const gk = groupKeyOf(it);
  const choices = [1, 2, 3, 4, 5, 6].map((n) => ({
    text: n === 1 ? "1" + it.singular : n + it.prefix,
    label: n + "人の" + it.jpBase,
  }));
  choices.push({ text: "6+" + it.prefix, label: "6人以上の" + it.jpBase });
  const btns = choices.map((c) => {
    const on = state.selected.some((s) => s.text === c.text);
    return el("button", c.label + "（" + c.text + "）", on ? "on" : "", () => {
      toggleChip({ text: c.text, label: c.label, cat: it.cat, group: gk }, gk);
      closePanel();
    });
  });
  openPanel(it.label, btns);
}

function move(i, d) {
  const j = i + d;
  if (j < 0 || j >= state.selected.length) return;
  [state.selected[i], state.selected[j]] = [state.selected[j], state.selected[i]];
  save();
  renderChips();
  renderPreview();
  openWeight(j);
}
function openWeight(i) {
  const s = state.selected[i];
  if (!s) { closePanel(); return; }
  const btns = [];
  const mv = el("div", "", "moverow");
  mv.appendChild(el("button", "◀ 前へ", "", () => move(i, -1)));
  mv.appendChild(el("button", "後ろへ ▶", "", () => move(i, 1)));
  btns.push(mv);
  btns.push(el("p", "重み", "sub"));
  WEIGHTS.forEach((w) =>
    btns.push(el("button", String(w), w === s.weight ? "on" : "", () => {
      s.weight = w; save(); renderChips(); renderPreview(); openWeight(i);
    })));
  const row = el("div", "", "weightrow");
  const input = document.createElement("input");
  input.type = "number";
  input.step = "0.1";
  input.min = "0.1";
  input.max = "5";
  input.value = s.weight;
  input.setAttribute("aria-label", "重みを直接入力");
  row.appendChild(input);
  row.appendChild(el("button", "適用", "", () => {
    const v = parseFloat(input.value);
    if (!isNaN(v) && v > 0) { s.weight = v; save(); renderChips(); renderPreview(); openWeight(i); }
  }));
  btns.push(row);
  btns.push(el("button", "このチップを削除", "danger", () => {
    state.selected.splice(i, 1);
    save(); renderChips(); renderPreview(); refreshSelectionUI(); refreshBadges();
    closePanel();
  }));
  openPanel((s.label || s.text) + "（" + (i + 1) + "/" + state.selected.length + "）", btns);
}

// ===== コピー・全消去 =====
async function copyPrompt() {
  if (!state.selected.length) return;
  const out = promptText();
  try { await navigator.clipboard.writeText(out); }
  catch (e) {
    const ta = document.createElement("textarea");
    ta.value = out;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  const b = $("copy");
  b.textContent = "コピーしました";
  setTimeout(() => (b.textContent = "コピー"), 1200);
}
let lastCleared = null;
let toastTimer = null;
function clearAll() {
  if (!state.selected.length) return;
  if (!confirm("すべて消去しますか？")) return;
  lastCleared = state.selected;
  state.selected = [];
  save();
  renderChips();
  renderPreview();
  refreshSelectionUI();
  refreshBadges();
  $("toastText").textContent = "すべて消去しました";
  $("toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $("toast").hidden = true; lastCleared = null; }, 6000);
}

// ===== 起動 =====
function init() {
  state.selected = loadSelected();
  if (MANIFEST.groups[0] && MANIFEST.groups[0].sections[0]) {
    state.open.add(MANIFEST.groups[0].sections[0].index);
  }
  $("copy").onclick = copyPrompt;
  $("clear").onclick = clearAll;
  $("overlay").onclick = (e) => { if (e.target.id === "overlay") closePanel(); };
  $("toastUndo").onclick = () => {
    if (lastCleared) {
      state.selected = lastCleared;
      lastCleared = null;
      save(); renderChips(); renderPreview(); refreshSelectionUI(); refreshBadges();
    }
    $("toast").hidden = true;
  };
  let debounce = null;
  $("search").addEventListener("input", (e) => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      state.query = e.target.value.trim();
      $("searchClear").hidden = !state.query;
      renderTabs();
      renderContent();
    }, 150);
  });
  $("searchClear").onclick = () => clearSearch(true);
  renderTabs();
  renderContent();
  renderChips();
  renderPreview();
}
init();
