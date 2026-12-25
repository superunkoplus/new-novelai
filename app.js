// NovelAI プロンプトツール
// データは Danbooru タグ（data/cat_*.js、カテゴリ別に分割）。
// 色違い・種類違いなどは @tree の階層チップにまとめている。
const COLORS = {
  "": ["指定なし", "transparent"],
  black: ["黒", "#111827"], white: ["白", "#ffffff"], red: ["赤", "#dc2626"],
  blue: ["青", "#2563eb"], green: ["緑", "#16a34a"], yellow: ["黄", "#eab308"],
  pink: ["ピンク", "#ec4899"], purple: ["紫", "#9333ea"],
  orange: ["オレンジ", "#f97316"], brown: ["茶", "#92400e"],
  grey: ["灰", "#6b7280"], aqua: ["水色", "#22d3ee"],
  gold: ["金", "#d4af37"], silver: ["銀", "#c0c0c0"],
  multicolored: ["多色", "linear-gradient(135deg,#ef4444,#f59e0b,#22c55e,#3b82f6,#a855f7)"],
};
const DEFAULT_COLORS = Object.keys(COLORS).filter((c) => c !== "multicolored");
const MANIFEST = window.NAI_MANIFEST || { version: "0", groups: [] };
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
function sanitizeSelected(list) {
  if (!Array.isArray(list)) return [];
  return list.filter((s) => s && s.text).map((s) => ({
    text: String(s.text),
    label: s.label || s.text,
    weight: Number.isFinite(Number(s.weight)) ? Number(s.weight) : 1.0,
    cat: Number.isInteger(s.cat) ? s.cat : -1,
    group: s.group || "",
  }));
}
function loadSelected() {
  try {
    const v3 = localStorage.getItem("nai_v3");
    if (v3) return sanitizeSelected(JSON.parse(v3));
    const chips = JSON.parse(localStorage.getItem("naiChips") || "null");
    if (Array.isArray(chips) && chips.length) {
      return sanitizeSelected(chips.map((c) => ({
        text: c.eng, label: c.label, weight: c.weight || 1.0, cat: -1, group: "",
      })));
    }
    const old = JSON.parse(localStorage.getItem("nai_selected") || "[]");
    if (Array.isArray(old)) {
      return sanitizeSelected(old.map((c) => ({
        text: c.text, label: c.label, weight: c.weight || 1.0, cat: -1,
        group: c.group || "",
      })));
    }
  } catch (e) { /* 壊れた保存データは無視 */ }
  return [];
}
function save() {
  try {
    localStorage.setItem("nai_v3", JSON.stringify(state.selected));
    localStorage.setItem("naiChips", JSON.stringify(
      state.selected.map((s) => ({ eng: s.text, label: s.label, weight: s.weight }))));
    localStorage.setItem("nai_selected", JSON.stringify(
      state.selected.map((s) => ({
        text: s.text, label: s.label, weight: s.weight, group: s.group,
      }))));
  } catch (e) { /* 保存できなくても動作は続ける */ }
}
function saveUi() {
  try {
    localStorage.setItem("nai_ui_v2", JSON.stringify({
      tab: state.tab, open: [...state.open],
    }));
  } catch (e) { /* ignore */ }
}
function loadUi() {
  try {
    const ui = JSON.parse(localStorage.getItem("nai_ui_v2") || "null");
    if (!ui) return false;
    if (Number.isInteger(ui.tab) && MANIFEST.groups[ui.tab]) state.tab = ui.tab;
    if (Array.isArray(ui.open)) {
      state.open = new Set(ui.open.filter((i) => SECTIONS[i]));
    }
    return true;
  } catch (e) { return false; }
}

// ===== データ読み込み（開いたセクションだけ） =====
function decode(row, sec, path = []) {
  const base = { cat: sec.index, catName: sec.name, path };
  if (row[0] === "@clothing") {
    return {
      ...base, kind: "clothing", base: row[1], label: row[2],
      colors: Array.isArray(row[3]) ? row[3] : DEFAULT_COLORS,
    };
  }
  if (row[0] === "@tree" || row[0] === "@group") {
    const label = row[1];
    const children = row[2].map((r) => decode(
      Array.isArray(r) && r[0] && !String(r[0]).startsWith("@") && r.length === 2
        ? r : r, sec, [...path, label]));
    return {
      ...base, kind: "tree", label, children,
      exclusive: row[3] === "exclusive",
    };
  }
  if (row[0] === "@number") {
    return {
      ...base, kind: "number", prefix: row[1], singular: row[2],
      label: row[3], jpBase: row[4],
    };
  }
  return { ...base, kind: "normal", eng: row[0], label: row[1] };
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
function flattenItems(items, out = []) {
  items.forEach((it) => {
    out.push(it);
    if (it.kind === "tree") flattenItems(it.children, out);
  });
  return out;
}
function backfillCats(items) {
  const byText = new Map();
  flattenItems(items).forEach((it) => {
    if (it.kind === "normal") byText.set(it.eng, it.cat);
    if (it.kind === "clothing") {
      it.colors.forEach((c) => byText.set(c ? c + "_" + it.base : it.base, it.cat));
    }
  });
  let changed = false;
  state.selected.forEach((s) => {
    if ((s.cat === -1 || s.cat == null) && byText.has(s.text)) {
      s.cat = byText.get(s.text);
      changed = true;
    }
  });
  if (changed) { save(); refreshBadges(); renderTabs(); }
}

// ===== 選択操作 =====
const groupKeyOf = (it) =>
  it.kind === "clothing" ? "clothing:" + it.base :
  it.kind === "number" ? "number:" + it.prefix :
  it.kind === "tree" ? "tree:" + it.cat + ":" + [...it.path, it.label].join("/") : "";

function descendantTexts(it) {
  if (it.kind === "normal") return [it.eng];
  if (it.kind === "clothing") {
    return it.colors.map((c) => (c ? c + "_" + it.base : it.base));
  }
  if (it.kind === "tree") return it.children.flatMap(descendantTexts);
  return [];
}
function descendantGroups(it) {
  if (it.kind === "clothing" || it.kind === "number") return [groupKeyOf(it)];
  if (it.kind === "tree") return it.children.flatMap(descendantGroups);
  return [];
}
function leafCount(it) {
  if (it.kind === "tree") return it.children.reduce((n, c) => n + leafCount(c), 0);
  return 1;
}
function isItemOn(it) {
  const texts = selectedTexts();
  if (it.kind === "normal") return texts.has(it.eng);
  if (descendantTexts(it).some((t) => texts.has(t))) return true;
  const groups = descendantGroups(it);
  return state.selected.some((s) => groups.includes(s.group));
}
function afterSelectionChange() {
  save();
  renderChips();
  renderPreview();
  refreshSelectionUI();
  refreshBadges();
}
function toggleChip(chip, exclusiveGroup) {
  const i = state.selected.findIndex((s) => s.text === chip.text);
  if (i >= 0) {
    state.selected.splice(i, 1);
  } else {
    if (exclusiveGroup) {
      state.selected = state.selected.filter((s) => s.group !== exclusiveGroup);
    }
    state.selected.push({
      text: chip.text, label: chip.label, weight: 1.0,
      cat: chip.cat, group: chip.group || "",
    });
  }
  afterSelectionChange();
}
function onItemClick(it, opts = {}) {
  if (it.kind === "normal") {
    toggleChip(
      { text: it.eng, label: it.label, cat: it.cat, group: opts.groupKey || "" },
      opts.exclusiveGroup || "");
  } else if (it.kind === "clothing") openClothing(it, opts);
  else if (it.kind === "tree") openTree(it, opts);
  else if (it.kind === "number") openNumber(it, opts);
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
  return state.selected.filter(
    (s) => s.cat >= 0 && SECTIONS[s.cat] && SECTIONS[s.cat].groupIndex === gi).length;
}
function renderTabs() {
  const box = $("tabs");
  box.innerHTML = "";
  MANIFEST.groups.forEach((g, i) => {
    const b = el("button", g.name, i === state.tab && !state.query ? "active" : "", () => {
      state.tab = i;
      clearSearch(false);
      saveUi();
      window.scrollTo(0, 0);
      renderTabs();
      renderContent();
    });
    b.type = "button";
    const n = groupSelectedCount(i);
    if (n) b.appendChild(el("span", String(n), "tabcount"));
    box.appendChild(b);
  });
}
function itemButton(it, showCat) {
  const on = isItemOn(it);
  const cls = ["tagbtn",
    it.kind !== "normal" ? "var" : "",
    on ? "on" : ""].filter(Boolean).join(" ");
  const b = el("button", "", cls, () => onItemClick(it));
  b.type = "button";
  b.setAttribute("aria-pressed", on ? "true" : "false");
  const label = el("span", it.label, "taglabel");
  b.appendChild(label);
  if (it.kind === "tree") {
    b.appendChild(el("span", leafCount(it) + "件 ›", "tagmeta"));
  } else if (it.kind === "clothing") {
    b.appendChild(el("span", "色 ›", "tagmeta"));
  } else if (it.kind === "number") {
    b.appendChild(el("span", "入力 ›", "tagmeta"));
  }
  if (it.kind === "normal") b.dataset.text = it.eng;
  else {
    b.dataset.options = descendantTexts(it).join("\n");
    b.dataset.groups = descendantGroups(it).join("\n");
  }
  if (showCat) {
    const path = [...(it.path || []), it.catName].filter(Boolean).join(" › ");
    b.appendChild(el("small", ((it.eng || it.base || "") + " · " + path).trim()));
  }
  return b;
}
function renderContent() {
  const box = $("content");
  box.innerHTML = "";
  if (state.query) { renderSearchResults(box); return; }
  const group = MANIFEST.groups[state.tab];
  if (!group) return;
  group.sections.forEach((sec) => {
    const card = el("section", "", "seccard");
    const isOpen = state.open.has(sec.index);
    const head = el("button", "", "sechead" + (isOpen ? " open" : ""), () => {
      if (isOpen) state.open.delete(sec.index); else state.open.add(sec.index);
      saveUi();
      renderContent();
    });
    head.type = "button";
    head.setAttribute("aria-expanded", isOpen ? "true" : "false");
    head.appendChild(el("span", sec.name, "secname"));
    const n = sectionSelectedCount(sec);
    const badge = el("span", n ? String(n) : "", "selbadge");
    badge.dataset.badgeFor = sec.index;
    badge.hidden = !n;
    head.appendChild(badge);
    head.appendChild(el("span", sec.count + "件", "seccount"));
    head.appendChild(el("span", isOpen ? "▾" : "▸", "chev"));
    card.appendChild(head);
    if (isOpen) {
      const row = el("div", "", "buttons");
      const items = state.loaded.get(sec.index);
      if (items) {
        items.forEach((it) => row.appendChild(itemButton(it, false)));
      } else {
        row.appendChild(el("span", "読み込み中...", "loading"));
        loadSection(sec)
          .then(() => { if (state.open.has(sec.index) && !state.query) renderContent(); })
          .catch(() => {
            row.innerHTML = "";
            row.appendChild(el("span",
              "読み込みに失敗しました。通信を確認して開き直してください。", "loading"));
          });
      }
      card.appendChild(row);
    }
    box.appendChild(card);
  });
}
function refreshSelectionUI() {
  const texts = selectedTexts();
  document.querySelectorAll("#content button[data-text]").forEach((b) => {
    const on = texts.has(b.dataset.text);
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  document.querySelectorAll("#content button[data-options]").forEach((b) => {
    const options = b.dataset.options ? b.dataset.options.split("\n") : [];
    const groups = b.dataset.groups ? b.dataset.groups.split("\n") : [];
    const on = options.some((t) => texts.has(t)) ||
      state.selected.some((s) => groups.includes(s.group));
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
function formatWeight(w) {
  return String(Math.round(w * 1000) / 1000);
}
function renderChips() {
  const box = $("chips");
  box.innerHTML = "";
  if (!state.selected.length) {
    box.appendChild(el("span", "ここに選択したプロンプトが表示されます", "hint"));
  }
  state.selected.forEach((s, i) => {
    const c = el("button", "", "chip" + (s.weight < 0 ? " negative" : ""),
      () => openWeight(i));
    c.type = "button";
    c.appendChild(el("span", s.label || s.text));
    if (s.weight !== 1.0) c.appendChild(el("b", formatWeight(s.weight)));
    box.appendChild(c);
  });
}
function promptText() {
  if (!state.selected.length) return "";
  const out = state.selected.map((s) => {
    const t = s.text.replace(/[,\s]+$/, "");
    return s.weight === 1.0 ? t : formatWeight(s.weight) + "::" + t + "::";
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
  const add = (item) => index.push(item);
  const walk = (it, exclusiveGroup = "") => {
    if (it.kind === "tree") {
      add({ item: it, label: it.label, eng: "", path: it.path, catName: it.catName });
      const ex = it.exclusive ? groupKeyOf(it) : exclusiveGroup;
      it.children.forEach((c) => walk(c, ex));
    } else if (it.kind === "clothing") {
      add({ item: it, label: it.label, eng: it.base, path: it.path, catName: it.catName });
      it.colors.forEach((c) => {
        if (!c) return;
        const text = c + "_" + it.base;
        add({
          item: {
            kind: "normal", eng: text, label: COLORS[c][0] + "の" + it.label,
            cat: it.cat, catName: it.catName, path: [...it.path, it.label],
          },
          label: COLORS[c][0] + "の" + it.label, eng: text,
          path: [...it.path, it.label], catName: it.catName,
          groupKey: groupKeyOf(it), exclusiveGroup: groupKeyOf(it),
        });
      });
    } else if (it.kind === "normal") {
      add({
        item: it, label: it.label, eng: it.eng, path: it.path, catName: it.catName,
        groupKey: exclusiveGroup || "", exclusiveGroup,
      });
    } else if (it.kind === "number") {
      add({ item: it, label: it.label, eng: it.prefix, path: it.path, catName: it.catName });
    }
  };
  all.flat().forEach((it) => walk(it));
  state.searchIndex = index;
  return index;
}
function renderSearchResults(box) {
  const q = state.query.trim().toLowerCase();
  if (!state.searchIndex) {
    box.appendChild(el("div", "検索用のデータを読み込み中...", "searchnote"));
    ensureSearchIndex()
      .then(() => { if (state.query) renderContent(); })
      .catch(() => {
        box.innerHTML = "";
        box.appendChild(el("div", "読み込みに失敗しました。", "searchnote"));
      });
    return;
  }
  const qNorm = q.replace(/[\s_]+/g, "");
  const scored = [];
  state.searchIndex.forEach((entry) => {
    const label = (entry.label || "").toLowerCase();
    const eng = (entry.eng || "").toLowerCase();
    const path = (entry.path || []).join(" ").toLowerCase();
    let score = -1;
    if (label === q || eng === q) score = 0;
    else if (label.startsWith(q) || eng.startsWith(q)) score = 1;
    else if (label.includes(q) || eng.includes(q) ||
             eng.replace(/_/g, "").includes(qNorm)) score = 2;
    else if (path.includes(q)) score = 3;
    if (score >= 0) scored.push({ entry, score });
  });
  scored.sort((a, b) => a.score - b.score ||
    (a.entry.item.kind === "normal") - (b.entry.item.kind === "normal"));
  const hits = scored.map((s) => s.entry);
  box.appendChild(el("div",
    "「" + state.query + "」の検索結果: " + hits.length + "件" +
    (hits.length > 200 ? "（先頭200件を表示）" : ""), "searchnote"));
  const row = el("div", "", "buttons searchbuttons");
  hits.slice(0, 200).forEach((entry) => {
    const b = itemButton(entry.item, true);
    b.onclick = () => onItemClick(entry.item, {
      groupKey: entry.groupKey || "", exclusiveGroup: entry.exclusiveGroup || "",
    });
    row.appendChild(b);
  });
  box.appendChild(row);
}
function clearSearch(rerender = true) {
  state.query = "";
  $("search").value = "";
  $("searchClear").hidden = true;
  if (rerender) { renderTabs(); renderContent(); }
}

// ===== パネル（階層 / 色 / 人数 / 重み） =====
function openPanel(title, nodes, opts = {}) {
  const p = $("panel");
  const top = opts.preserveScroll ? p.scrollTop : 0;
  p.innerHTML = "";
  const head = el("div", "", "panelhead");
  if (opts.back) {
    const back = el("button", "‹ 戻る", "backbtn", opts.back);
    back.type = "button";
    head.appendChild(back);
  }
  const titleBox = el("div", "", "paneltitle");
  titleBox.appendChild(el("h3", title));
  if (opts.subtitle) titleBox.appendChild(el("p", opts.subtitle, "panelsub"));
  head.appendChild(titleBox);
  const close = el("button", "×", "closebtn", closePanel);
  close.type = "button";
  close.setAttribute("aria-label", "閉じる");
  head.appendChild(close);
  p.appendChild(head);
  nodes.forEach((n) => p.appendChild(n));
  $("overlay").hidden = false;
  p.scrollTop = top;
}
function closePanel() { $("overlay").hidden = true; }

function openTree(it, opts = {}) {
  const path = [...(it.path || []), it.label];
  const gk = groupKeyOf(it);
  let filter = opts.filter || "";
  const grid = el("div", "", "optiongrid");
  const renderGrid = () => {
    grid.innerHTML = "";
    const q = filter.trim().toLowerCase();
    const children = it.children.filter((c) => {
      if (!q) return true;
      const eng = (c.eng || c.base || "").toLowerCase();
      return c.label.toLowerCase().includes(q) || eng.includes(q);
    });
    if (!children.length) grid.appendChild(el("p", "該当する項目がありません", "empty"));
    children.forEach((child) => {
      const on = isItemOn(child);
      const b = el("button", "", "option" + (on ? " on" : ""), () => {
        if (child.kind === "normal") {
          toggleChip(
            { text: child.eng, label: child.label, cat: child.cat, group: gk },
            it.exclusive ? gk : "");
          if (it.exclusive) closePanel();
          else openTree(it, { ...opts, filter, preserveScroll: true });
        } else {
          onItemClick(child, {
            back: () => openTree(it, { ...opts, filter }),
          });
        }
      });
      b.type = "button";
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.appendChild(el("span", child.label, "optionlabel"));
      if (child.kind === "tree") b.appendChild(el("span", leafCount(child) + "件 ›", "optionmeta"));
      else if (child.kind === "clothing") b.appendChild(el("span", "色 ›", "optionmeta"));
      else if (child.kind === "number") b.appendChild(el("span", "入力 ›", "optionmeta"));
      grid.appendChild(b);
    });
  };
  const nodes = [];
  if (it.children.length > 18) {
    const input = document.createElement("input");
    input.type = "search";
    input.className = "panelfilter";
    input.placeholder = "この中から検索";
    input.value = filter;
    input.addEventListener("input", () => { filter = input.value; renderGrid(); });
    nodes.push(input);
  }
  renderGrid();
  nodes.push(grid);
  openPanel(it.label, nodes, {
    subtitle: path.slice(0, -1).join(" › ") || it.catName,
    back: opts.back,
    preserveScroll: opts.preserveScroll,
  });
}

function openClothing(it, opts = {}) {
  const gk = groupKeyOf(it);
  const grid = el("div", "", "optiongrid colorgrid");
  it.colors.forEach((value) => {
    const [label, swatch] = COLORS[value] || [value, "#999"];
    const text = value ? value + "_" + it.base : it.base;
    const chipLabel = value ? label + "の" + it.label : it.label;
    const on = state.selected.some((s) => s.text === text);
    const b = el("button", "", "option coloroption" + (on ? " on" : ""), () => {
      toggleChip({ text, label: chipLabel, cat: it.cat, group: gk }, gk);
      closePanel();
    });
    b.type = "button";
    b.setAttribute("aria-pressed", on ? "true" : "false");
    const dot = el("span", "", "swatch");
    dot.style.background = swatch;
    b.appendChild(dot);
    b.appendChild(el("span", label, "optionlabel"));
    grid.appendChild(b);
  });
  openPanel(it.label + "：色を選ぶ", [grid], {
    subtitle: [...(it.path || []), it.catName].filter(Boolean).join(" › "),
    back: opts.back,
  });
}

function openNumber(it, opts = {}) {
  const gk = groupKeyOf(it);
  const current = state.selected.find((s) => s.group === gk);
  const currentN = current ? parseInt(current.text, 10) : NaN;
  const wrap = el("div", "", "numberwrap");
  wrap.appendChild(el("p", "人数を入力してください", "sub"));
  const row = el("div", "", "numberrow");
  const minus = el("button", "−", "stepbtn");
  minus.type = "button";
  const input = document.createElement("input");
  input.type = "number";
  input.min = "1";
  input.max = "999";
  input.step = "1";
  input.inputMode = "numeric";
  input.value = Number.isFinite(currentN) ? currentN : 1;
  input.setAttribute("aria-label", it.label);
  const plus = el("button", "＋", "stepbtn");
  plus.type = "button";
  const clamp = () => {
    let v = parseInt(input.value, 10);
    if (!Number.isFinite(v)) v = 1;
    input.value = Math.min(999, Math.max(1, v));
    return Number(input.value);
  };
  minus.onclick = () => { input.value = clamp() - 1; clamp(); };
  plus.onclick = () => { input.value = clamp() + 1; clamp(); };
  row.append(minus, input, plus);
  wrap.appendChild(row);
  const preview = el("p", "", "numberpreview");
  const updatePreview = () => {
    const n = clamp();
    const text = n === 1 ? "1" + it.singular : n + it.prefix;
    preview.textContent = n + "人の" + it.jpBase + "（" + text + "）";
  };
  input.addEventListener("input", updatePreview);
  updatePreview();
  wrap.appendChild(preview);
  const apply = el("button", "決定", "primarybtn", () => {
    const n = clamp();
    const text = n === 1 ? "1" + it.singular : n + it.prefix;
    const label = n + "人の" + it.jpBase;
    const i = state.selected.findIndex((s) => s.group === gk);
    const chip = { text, label, weight: i >= 0 ? state.selected[i].weight : 1.0,
                   cat: it.cat, group: gk };
    if (i >= 0) state.selected[i] = chip;
    else state.selected.unshift(chip);
    afterSelectionChange();
    closePanel();
  });
  apply.type = "button";
  wrap.appendChild(apply);
  if (current) {
    const remove = el("button", "人数指定を外す", "dangerbtn", () => {
      state.selected = state.selected.filter((s) => s.group !== gk);
      afterSelectionChange();
      closePanel();
    });
    remove.type = "button";
    wrap.appendChild(remove);
  }
  openPanel(it.label, [wrap], { back: opts.back });
  setTimeout(() => { input.focus(); input.select(); }, 50);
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
  const wrap = el("div", "", "weightwrap");
  wrap.appendChild(el("p", s.text, "engtext"));

  const moverow = el("div", "", "moverow");
  const prev = el("button", "◀ 前へ", "", () => move(i, -1));
  const next = el("button", "後ろへ ▶", "", () => move(i, 1));
  prev.type = next.type = "button";
  moverow.append(prev, next);
  wrap.appendChild(moverow);

  wrap.appendChild(el("p", "重み（マイナスも可）", "sub"));
  const slider = document.createElement("input");
  slider.type = "range";
  slider.min = "-2";
  slider.max = "3";
  slider.step = "0.05";
  slider.value = Math.min(3, Math.max(-2, s.weight));
  slider.className = "weightslider";
  slider.setAttribute("aria-label", "重みスライダー");
  wrap.appendChild(slider);

  const row = el("div", "", "weightrow");
  const minus = el("button", "−0.05", "stepbtn");
  minus.type = "button";
  const input = document.createElement("input");
  input.type = "number";
  input.step = "0.01";
  input.value = formatWeight(s.weight);
  input.setAttribute("aria-label", "重みを直接入力");
  const plus = el("button", "＋0.05", "stepbtn");
  plus.type = "button";
  row.append(minus, input, plus);
  wrap.appendChild(row);

  const applyWeight = (v, updateInput = true) => {
    if (!Number.isFinite(v)) return;
    s.weight = Math.round(v * 1000) / 1000;
    if (updateInput) input.value = formatWeight(s.weight);
    slider.value = Math.min(3, Math.max(-2, s.weight));
    save();
    renderChips();
    renderPreview();
  };
  slider.addEventListener("input", () => applyWeight(parseFloat(slider.value)));
  input.addEventListener("change", () => applyWeight(parseFloat(input.value)));
  minus.onclick = () => applyWeight(s.weight - 0.05);
  plus.onclick = () => applyWeight(s.weight + 0.05);

  const reset = el("button", "重みを 1 に戻す", "subbtn", () => applyWeight(1.0));
  reset.type = "button";
  wrap.appendChild(reset);

  const del = el("button", "このチップを削除", "dangerbtn", () => {
    state.selected.splice(i, 1);
    afterSelectionChange();
    closePanel();
  });
  del.type = "button";
  wrap.appendChild(del);

  openPanel((s.label || s.text) + "（" + (i + 1) + "/" + state.selected.length + "）",
    [wrap]);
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
function clearAll() {
  if (!state.selected.length) return;
  state.selected = [];
  afterSelectionChange();
}

// ===== 起動 =====
function init() {
  state.selected = loadSelected();
  const hadUi = loadUi();
  if (!hadUi && MANIFEST.groups[0] && MANIFEST.groups[0].sections[0]) {
    state.open.add(MANIFEST.groups[0].sections[0].index);
  }
  $("copy").onclick = copyPrompt;
  $("clear").onclick = clearAll;
  $("overlay").onclick = (e) => { if (e.target.id === "overlay") closePanel(); };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePanel();
  });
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
