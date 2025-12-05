async function loadElements() {
  const res = await fetch('/data/elements');
  if (!res.ok) {
    return [];
  }
  return res.json();
}

function renderElements(elements) {
  const container = document.getElementById('periodic');
  container.innerHTML = '';
  elements.forEach(el => {
    const d = document.createElement('div');
    d.className = 'element';
    d.dataset.symbol = el.symbol;
    d.innerHTML = `<div><strong>${el.symbol}</strong><div style="font-size:11px">${el.number}</div></div>`;
    d.addEventListener('click', () => onElementClick(el.symbol, d));
    container.appendChild(d);
  });
}

const selectedCounts = {};

function onElementClick(symbol, elNode) {
  selectedCounts[symbol] = (selectedCounts[symbol] || 0) + 1;
  updateSelectedUI();
  elNode.classList.add('selected');
}

function updateSelectedUI() {
  const container = document.getElementById('selected');
  container.innerHTML = '';
  Object.keys(selectedCounts).forEach(s => {
    const count = selectedCounts[s];
    const div = document.createElement('div');
    div.textContent = `${s} × ${count}`;
    div.style.margin = '4px';
    div.style.display = 'inline-block';
    div.style.padding = '4px 8px';
    div.style.border = '1px solid #ccc';
    div.style.cursor = 'pointer';
    div.addEventListener('click', () => {
      // decrement or remove
      selectedCounts[s] = selectedCounts[s] - 1;
      if (selectedCounts[s] <= 0) delete selectedCounts[s];
      updateSelectedUI();
      // unselect element tile if count becomes zero
      if (!selectedCounts[s]) {
        const tile = document.querySelector(`.element[data-symbol="${s}"]`);
        if (tile) tile.classList.remove('selected');
      }
    });
    container.appendChild(div);
  });
}

async function combine() {
  const body = { selected: selectedCounts };
  const res = await fetch('/api/combine', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
    body: JSON.stringify(body)
  });
  const data = await res.json();
  const out = document.getElementById('results');
  out.innerHTML = '';
  if (data.matches && data.matches.length) {
    data.matches.forEach(m => {
      const div = document.createElement('div');
      div.innerHTML = `<strong>${m.name}</strong> — ${m.formula}`;
      out.appendChild(div);
    });
  } else {
    out.textContent = 'No exact matches found.';
  }
}

async function search(q) {
  const url = '/api/search?q=' + encodeURIComponent(q);
  const res = await fetch(url);
  const data = await res.json();
  const out = document.getElementById('results');
  out.innerHTML = '';
  if (data.results && data.results.length) {
    data.results.forEach(m => {
      const div = document.createElement('div');
      div.innerHTML = `<strong>${m.name}</strong> — ${m.formula}`;
      out.appendChild(div);
    });
  } else {
    out.textContent = 'No results.';
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  // Try load elements from storage path (public storage link)
  const elems = await loadElements();
  renderElements(elems);

  document.getElementById('combineBtn').addEventListener('click', combine);
  document.getElementById('searchBtn').addEventListener('click', () => {
    const q = document.getElementById('searchInput').value.trim();
    if (q) search(q);
  });
});
