<!doctype html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Tabel Periodik - Combine</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/mini.css/3.0.1/mini-default.min.css">
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f5f5f5; }
        header { text-align: center; margin-bottom: 20px; }
        .periodic-table { display: grid; grid-template-columns: repeat(18, 70px); grid-template-rows: repeat(9, 70px); gap: 5px; justify-content: center; margin: 0 auto 20px; max-width: 1300px; }
        .element { width: 60px; height: 60px; border: 1px solid #333; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; user-select: none; font-size: 12px; font-weight: bold; color: #333; box-shadow: 2px 2px 4px rgba(0,0,0,0.2); transition: transform 0.2s; }
        .element:hover { transform: scale(1.1); }
        .element.selected { border: 3px solid #4caf50; box-shadow: 0 0 10px #4caf50; }
        .element.empty { background: transparent; border: none; box-shadow: none; }
        .controls { display: flex; justify-content: center; gap: 20px; margin-bottom: 20px; }
        .selected-list { background: #fff; padding: 15px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-bottom: 20px; }
        #results { background: #fff; padding: 15px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        .element-detail { position: absolute; background: #fff; border: 1px solid #ccc; padding: 10px; border-radius: 5px; box-shadow: 0 2px 8px rgba(0,0,0,0.2); display: none; z-index: 100; max-width: 200px; }
        .element-detail.show { display: block; }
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

  <div id="elementDetail" class="element-detail"></div>
</main>

<script>
const BASE = '';
</script>
<script src="/js/periodic.js"></script>
</body>
</html>
