async function loadElements() {
  const res = await fetch('/data/elements');
  if (!res.ok) {
    return [];
  }
  return res.json();
}

function renderElements(elements) {
  const container = document.getElementById('periodic');
  container.className = 'periodic-table';
  container.innerHTML = '';

  // Create a 9x18 grid (7 main periods + 2 for lanthanides/actinides)
  const grid = Array(9).fill().map(() => Array(18).fill(null));

  elements.forEach(el => {
    let row = el.period - 1; // 0-based
    let col = el.group - 1; // 0-based

    // Adjust for lanthanides and actinides
    if (el.category === 'Lanthanide' || el.category === 'Actinide') {
      if (el.category === 'Lanthanide') {
        row = 7; // row 8 (0-based 7)
        col = el.number - 58; // Ce(58) at col 0, Lu(71) at col 13
      } else { // Actinide
        row = 8; // row 9 (0-based 8)
        col = el.number - 90; // Th(90) at col 0, Lr(103) at col 13
      }
    }

    if (row < 9 && col < 18) {
      grid[row][col] = el;
    }
  });

  // Render the grid
  grid.forEach((row, rowIndex) => {
    row.forEach((el, colIndex) => {
      const d = document.createElement('div');
      if (el) {
        d.className = 'element';
        d.dataset.symbol = el.symbol;
        d.style.backgroundColor = el.color;
        d.innerHTML = `<div><strong>${el.symbol}</strong><div style="font-size:11px">${el.number}</div></div>`;
        d.addEventListener('click', () => onElementClick(el.symbol, d));
        d.addEventListener('mouseenter', (e) => showDetail(e, el));
        d.addEventListener('mouseleave', hideDetail);
      } else {
        d.className = 'element empty';
      }
      container.appendChild(d);
    });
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

function showDetail(event, el) {
  const detail = document.getElementById('elementDetail');
  detail.innerHTML = `
    <h4>${el.name} (${el.symbol})</h4>
    <p><strong>Atomic Number:</strong> ${el.number}</p>
    <p><strong>Category:</strong> ${el.category}</p>
    <p><strong>Period:</strong> ${el.period}</p>
    <p><strong>Group:</strong> ${el.group}</p>
  `;
  detail.style.left = `${event.pageX + 10}px`;
  detail.style.top = `${event.pageY + 10}px`;
  detail.classList.add('show');
}

function hideDetail() {
  const detail = document.getElementById('elementDetail');
  detail.classList.remove('show');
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
