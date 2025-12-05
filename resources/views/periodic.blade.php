<!doctype html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Tabel Periodik - Combine</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/mini.css/3.0.1/mini-default.min.css">
    <style>
        .element { width:60px; height:60px; display:inline-flex;align-items:center;justify-content:center;border:1px solid #ccc;margin:4px;cursor:pointer; user-select:none; }
        .element.selected { background:#4caf50;color:white }
        .controls { margin-top:12px }
        .selected-list { margin-top:12px }
    </style>
</head>
<body>
<header>
  <h1>Tabel Periodik — Simple Combine</h1>
</header>
<main>
  <section>
    <div id="periodic" aria-label="periodic-table"></div>
  </section>

  <section class="controls">
    <button id="combineBtn">Combine</button>
    <input id="searchInput" placeholder="Search compound name or formula" />
    <button id="searchBtn">Search</button>
  </section>

  <section class="selected-list">
    <h3>Selected elements (click to increase count)</h3>
    <div id="selected"></div>
  </section>

  <section>
    <h3>Results</h3>
    <div id="results"></div>
  </section>
</main>

<script>
const BASE = '';
</script>
<script src="/js/periodic.js"></script>
</body>
</html>
