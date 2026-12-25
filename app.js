const TAG_DATA = window.TAG_DATA || {};
const categories = Object.keys(TAG_DATA);
let currentCat = categories[0] || '';
let chips = JSON.parse(localStorage.getItem('naiChips') || '[]');
let currentWeightChip = null;

const chipArea = document.getElementById('chipArea');
const tabsEl = document.getElementById('tabs');
const buttonsEl = document.getElementById('buttons');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalOptions = document.getElementById('modalOptions');
const weightModal = document.getElementById('weightModal');
const weightInput = document.getElementById('weightInput');

const COLORS = [
  ["black","黒"],["white","白"],["red","赤"],["blue","青"],["green","緑"],
  ["yellow","黄"],["pink","ピンク"],["purple","紫"],["orange","オレンジ"],
  ["brown","茶"],["grey","灰"],["aqua","水色"]
];

function saveChips() {
  localStorage.setItem('naiChips', JSON.stringify(chips));
  renderChips();
}

function renderChips() {
  chipArea.innerHTML = '';
  chips.forEach((chip, idx) => {
    const el = document.createElement('div');
    el.className = 'chip';
    const weightStr = chip.weight && chip.weight !== 1 ? chip.weight + '::' : '';
    el.innerHTML = `${chip.label}${weightStr ? ' (' + chip.weight + ')' : ''} <button class="del" data-idx="${idx}">×</button>`;
    el.querySelector('.del').onclick = () => {
      chips.splice(idx, 1);
      saveChips();
    };
    el.onclick = (e) => {
      if (e.target.classList.contains('del')) return;
      currentWeightChip = idx;
      weightInput.value = chip.weight || 1;
      weightModal.classList.remove('hidden');
    };
    chipArea.appendChild(el);
  });
}

function renderTabs() {
  tabsEl.innerHTML = '';
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'tab' + (cat === currentCat ? ' active' : '');
    btn.textContent = cat;
    btn.onclick = () => {
      currentCat = cat;
      renderTabs();
      renderButtons();
    };
    tabsEl.appendChild(btn);
  });
}

function renderButtons() {
  buttonsEl.innerHTML = '';
  const items = TAG_DATA[currentCat] || [];
  items.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'btn' + (item.type === 'group' ? ' group' : '') + (isSelected(item) ? ' selected' : '');
    btn.textContent = item.label;
    btn.onclick = () => handleClick(item);
    buttonsEl.appendChild(btn);
  });
}

function isSelected(item) {
  if (item.type === 'normal' || item.type === 'clothing') {
    return chips.some(c => c.eng === item.eng);
  }
  return false; // groups not selected as whole
}

function handleClick(item) {
  if (item.type === 'normal') {
    toggleChip({ eng: item.eng, label: item.label, weight: 1 });
  } else if (item.type === 'clothing') {
    openColorModal(item);
  } else if (item.type === 'group') {
    openGroupModal(item);
  }
}

function toggleChip(chipData) {
  const idx = chips.findIndex(c => c.eng === chipData.eng);
  if (idx >= 0) {
    chips.splice(idx, 1);
  } else {
    chips.push(chipData);
  }
  saveChips();
  renderButtons();
}

function openColorModal(item) {
  modalTitle.textContent = item.label + ' の色を選択';
  modalOptions.innerHTML = '';
  COLORS.forEach(([engc, jpc]) => {
    const b = document.createElement('button');
    b.textContent = jpc;
    b.onclick = () => {
      const fullEng = engc + '_' + item.base;
      const fullLabel = jpc + item.label;
      toggleChip({ eng: fullEng, label: fullLabel, weight: 1 });
      modal.classList.add('hidden');
    };
    modalOptions.appendChild(b);
  });
  modal.classList.remove('hidden');
}

function openGroupModal(item) {
  modalTitle.textContent = item.label;
  modalOptions.innerHTML = '';
  item.options.forEach(opt => {
    const b = document.createElement('button');
    b.textContent = opt.label;
    b.onclick = () => {
      toggleChip({ eng: opt.eng, label: opt.label, weight: 1 });
      modal.classList.add('hidden');
    };
    modalOptions.appendChild(b);
  });
  modal.classList.remove('hidden');
}

document.getElementById('modalClose').onclick = () => modal.classList.add('hidden');
document.getElementById('weightSave').onclick = () => {
  if (currentWeightChip !== null) {
    chips[currentWeightChip].weight = parseFloat(weightInput.value) || 1;
    saveChips();
  }
  weightModal.classList.add('hidden');
};
document.getElementById('weightCancel').onclick = () => weightModal.classList.add('hidden');

document.getElementById('copyBtn').onclick = () => {
  const parts = chips.map(c => {
    if (c.weight && c.weight !== 1) {
      return `${c.weight}::${c.eng}::`;
    }
    return c.eng;
  });
  const text = parts.join(', ');
  navigator.clipboard.writeText(text).then(() => alert('コピーしました'));
};

document.getElementById('clearBtn').onclick = () => {
  if (confirm('全部消しますか？')) {
    chips = [];
    saveChips();
  }
};

// Init
renderTabs();
renderButtons();
renderChips();
