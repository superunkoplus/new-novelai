// ===== 状態 =====
let selected = [];
let currentClothing = null;
let currentChipIndex = -1;
let currentTab = 0;
const loadedCategories = {}; // 読み込み済みカテゴリデータ

// ===== 初期化 =====
function init() {
  try {
    selected = JSON.parse(localStorage.getItem("nai_selected") || "[]");
  } catch (e) {}
  renderTabs();
  loadAndRenderCategory(0);
  renderChips();
  document.getElementById("copyBtn").onclick = copyPrompt;
  document.getElementById("clearBtn").onclick = clearAll;
  document.getElementById("colorCancel").onclick = closeColorModal;
  document.getElementById("weightOk").onclick = applyWeight;
  document.getElementById("weightCancel").onclick = closeWeightModal;
}

// ===== タブ =====
function renderTabs() {
  const box = document.getElementById("tabs");
  box.innerHTML = "";
  CATEGORY_NAMES.forEach((cat, i) => {
    const btn = document.createElement("button");
    btn.textContent = cat.name;
    if (i === currentTab) btn.classList.add("active");
    btn.onclick = () => {
      currentTab = i;
      renderTabs();
      loadAndRenderCategory(i);
      window.scrollTo(0, 0);
    };
    box.appendChild(btn);
  });
}

// ===== カテゴリを動的読み込み =====
function loadAndRenderCategory(index) {
  if (loadedCategories[index]) {
    renderButtons(loadedCategories[index]);
    return;
  }
  const box = document.getElementById("buttons");
  box.innerHTML = '<span class="hint">読み込み中...</span>';

  const script = document.createElement("script");
  script.src = CATEGORY_FILES[index];
  script.onload = () => {
    const tags = window.CAT_DATA && window.CAT_DATA[index];
    if (tags) {
      loadedCategories[index] = tags;
      renderButtons(tags);
    } else {
      box.innerHTML = '<span class="hint">読み込み失敗</span>';
    }
  };
  script.onerror = () => {
    box.innerHTML = '<span class="hint">読み込み失敗</span>';
  };
  document.head.appendChild(script);
}

// ===== ボタン描画 =====
function renderButtons(tags) {
  const box = document.getElementById("buttons");
  box.innerHTML = "";
  tags.forEach(tag => {
    const btn = document.createElement("button");
    btn.textContent = tag.label;
    if (tag.clothing) btn.classList.add("clothing");
    btn.onclick = () => onTagClick(tag);
    box.appendChild(btn);
  });
}

// ===== タグクリック =====
function onTagClick(tag) {
  if (tag.clothing) {
    openColorModal(tag);
  } else {
    addTag(tag.text, tag.label);
  }
}

function addTag(text, label, weight = 1.0) {
  const idx = selected.findIndex(s => s.text === text);
  if (idx >= 0) {
    selected.splice(idx, 1);
  } else {
    selected.push({ text, label, weight });
  }
  save();
  renderChips();
}

// ===== 色選択 =====
function openColorModal(tag) {
  currentClothing = tag;
  document.getElementById("colorTitle").textContent = tag.label + " の色を選択";
  const box = document.getElementById("colorButtons");
  box.innerHTML = "";
  COLORS.forEach(c => {
    const btn = document.createElement("button");
    btn.textContent = c.label;
    btn.onclick = () => selectColor(c);
    box.appendChild(btn);
  });
  document.getElementById("colorModal").classList.remove("hidden");
}

function selectColor(color) {
  const base = currentClothing.base;
  const text = color.value + "_" + base.replace(/ /g, "_");
  const label = color.label + "の" + currentClothing.label;
  addTag(text, label);
  closeColorModal();
}

function closeColorModal() {
  document.getElementById("colorModal").classList.add("hidden");
  currentClothing = null;
}

// ===== チップ描画 =====
function renderChips() {
  const box = document.getElementById("chips");
  box.innerHTML = "";
  if (selected.length === 0) {
    box.innerHTML = '<span class="hint">ここに選択したプロンプトが表示されます</span>';
    return;
  }
  selected.forEach((s, i) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = s.label;
    if (s.weight !== 1.0) {
      const w = document.createElement("span");
      w.className = "weight";
      w.textContent = s.weight;
      chip.appendChild(w);
    }
    chip.onclick = () => openWeightModal(i);
    chip.oncontextmenu = (e) => {
      e.preventDefault();
      selected.splice(i, 1);
      save();
      renderChips();
    };
    box.appendChild(chip);
  });
}

// ===== 重み =====
function openWeightModal(index) {
  currentChipIndex = index;
  document.getElementById("weightInput").value = selected[index].weight;
  document.getElementById("weightModal").classList.remove("hidden");
  document.getElementById("weightInput").focus();
}

function applyWeight() {
  const val = parseFloat(document.getElementById("weightInput").value);
  if (!isNaN(val) && val > 0) {
    selected[currentChipIndex].weight = val;
    save();
    renderChips();
  }
  closeWeightModal();
}

function closeWeightModal() {
  document.getElementById("weightModal").classList.add("hidden");
  currentChipIndex = -1;
}

// ===== コピー =====
function copyPrompt() {
  const parts = selected.map(s => {
    if (s.weight === 1.0) return s.text;
    return s.weight + "::" + s.text + "::";
  });
  const text = parts.join(", ");
  navigator.clipboard.writeText(text).then(() => {
    alert("コピーしました:\n" + text);
  }).catch(() => {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    alert("コピーしました:\n" + text);
  });
}

function clearAll() {
  if (confirm("すべて消去しますか？")) {
    selected = [];
    save();
    renderChips();
  }
}

function save() {
  try {
    localStorage.setItem("nai_selected", JSON.stringify(selected));
  } catch (e) {}
}

init();
