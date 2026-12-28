/* WATCH TYCOON — Galaxy Case 500M update.
 * Loads one optimized 5x4 sprite sheet and crops each watch once for reuse.
 * Existing save keys and inventory are preserved.
 */
(() => {
  'use strict';
  if (window.__wtGalaxyCase500Installed) return;
  const required = ['state','watches','WATCH_IMAGES','render','renderHud','renderWatches','showModal','setWatchSprite','save','income','unique'];
  if (required.some(key => typeof window[key] === 'undefined' && !['state','watches','WATCH_IMAGES'].includes(key))) {
    // Classic-script top-level lexical bindings are not properties of window;
    // the direct references below are the authoritative availability check.
  }
  if (!Array.isArray(watches) || !Array.isArray(WATCH_IMAGES) || typeof render !== 'function' || typeof save !== 'function') {
    console.error('[WATCH TYCOON] Galaxy Case: базовая игра не найдена.');
    return;
  }

  const PRICE = 500_000_000;
  const START_ID = watches.length;
  const SHEET_URL = './galaxy-watches.webp';
  const MODELS = [
    ['Rolex Cosmograph Daytona',100_000_000],
    ['Audemars Piguet Royal Oak',121_052_632],
    ['Patek Philippe Nautilus',142_105_263],
    ['Richard Mille RM 67-02',163_157_895],
    ['Omega Speedmaster',184_210_526],
    ['Cartier Santos',205_263_158],
    ['IWC Portugieser',226_315_789],
    ['Breitling Navitimer',247_368_421],
    ['Vacheron Constantin Overseas',268_421_053],
    ['TAG Heuer Carrera',289_473_684],
    ['Panerai Luminor',310_526_316],
    ['Zenith El Primero',331_578_947],
    ['Tudor Black Bay',352_631_579],
    ['Blancpain Fifty Fathoms',373_684_211],
    ['Hublot Big Bang',394_736_842],
    ['Jaeger-LeCoultre Reverso',415_789_474],
    ['Breguet Classique',436_842_105],
    ['Seiko Astron',457_894_737],
    ['Daniel Roth Tourbillon',478_947_368],
    ['Longines Spirit',500_000_000]
  ];
  const style = document.createElement('style');
  style.textContent = `
    .case.galaxy500{position:relative;overflow:hidden;border:1px solid #bd68ff;background:radial-gradient(ellipse at 50% 0%,#8d32d955,transparent 58%),linear-gradient(145deg,#160629,#090511 75%);box-shadow:0 0 0 1px #b65bff33,0 8px 26px #0007,0 0 24px #a33cff25}
    .case.galaxy500:before{content:'✦';position:absolute;right:13px;top:8px;color:#e5b7ff;text-shadow:0 0 12px #b34aff}
    .case.galaxy500 .case-photo{width:100%;max-width:180px;aspect-ratio:4/3;object-fit:contain;background:#090313;border:1px solid #a34ce8;border-radius:12px}
    .case.galaxy500 strong{color:#f1d6ff;text-shadow:0 0 12px #9d43e8}
    .case.galaxy500 .price{color:#e8b8ff;text-shadow:0 0 12px #a84bff}
    .case.galaxy500 button{background:linear-gradient(180deg,#e9c2ff,#a34be0);color:#1b092b;font-weight:900}
    .case.galaxy500 button:disabled{opacity:.45}
    .case.galaxy500 details{font-size:11px;text-align:left}
    .case.galaxy500 details p{max-height:180px;overflow:auto;line-height:1.6}
    .watch.galaxy-watch{border-color:#b65aff;box-shadow:0 0 0 1px #a64ce533,0 5px 16px #0005}
    .watch.galaxy-watch .watch-photo{background:#090313;object-fit:contain;padding:4px;border-bottom:1px solid #9d4bd7}
    .watch.galaxy-watch .rarity{color:#e2b4ff;text-shadow:0 0 8px #a74bff88}
    .modalbox.galaxy-opening{border:2px solid #bd75ff;background:radial-gradient(circle at 50% 0%,#502078,#171026 60%,#0b0812);box-shadow:0 0 24px #a94cff88,0 0 60px #7c2bbd44}
    .modalbox.galaxy-opening #modalname{color:#e9c5ff;text-shadow:0 0 15px #b55aff}
    @media(max-width:680px){
      .case.galaxy500{padding:9px 8px;border-radius:13px;box-shadow:0 4px 12px #0005,0 0 12px #a34ce822}
      .case.galaxy500 .case-photo{max-width:150px;aspect-ratio:4/3}
      .case.galaxy500 strong{font-size:13px;line-height:1.25}
      .case.galaxy500 small{font-size:10px}
      .case.galaxy500 .price{font-size:15px}
      .case.galaxy500 button{min-height:44px;font-size:11px}
    }
    @media(max-width:380px){.case.galaxy500 .case-photo{max-width:125px}}
    @media(prefers-reduced-motion:reduce){.modalbox.galaxy-opening{animation:none!important}}
    html.perf-low .modalbox.galaxy-opening{box-shadow:0 0 12px #a94cff66}
  `;
  document.head.appendChild(style);

  const caseGrid = document.querySelector('#cases .casegrid');
  if (!caseGrid) return;
  const card = document.createElement('article');
  card.className = 'case galaxy500';
  card.innerHTML = `
    <img class="case-photo" src="${SHEET_URL}" alt="20 галактических часов" loading="lazy" decoding="async">
    <strong>🌌 КЕЙС «ГАЛАКТИКИ»</strong>
    <small>20 эксклюзивных часов. Каждый экземпляр приносит от 100 до 500 млн $/сек. Шанс каждой модели — 5%.</small>
    <div class="price">500 000 000 $</div>
    <button id="openGalaxy500" type="button" disabled>ЗАГРУЗКА ЧАСОВ…</button>
    <details><summary>✨ Все 20 возможных наград</summary><p>${MODELS.map(([name,value]) => name+' — +'+Math.round(value/1_000_000)+' млн $/сек · 5%').join('<br>')}</p></details>`;
  caseGrid.appendChild(card);
  const button = card.querySelector('#openGalaxy500');

  const oldRenderHud = renderHud;
  renderHud = function() {
    oldRenderHud();
    const total = watches.length;
    const found = unique();
    ['owned','count','percent'].forEach(id => {
      const node = document.getElementById(id);
      if (node) node.textContent = found+' / '+total;
    });
    const progress = document.getElementById('progress');
    if (progress) progress.style.width = Math.min(100,found/total*100)+'%';
    button.disabled = busy || state.money < PRICE || !window.__wtGalaxyImagesReady;
  };

  const oldRenderWatches = renderWatches;
  renderWatches = function() {
    oldRenderWatches();
    document.querySelectorAll('#watches .watch').forEach(el => {
      const id = Number(el.dataset.watchId);
      if (id < START_ID || id >= START_ID+MODELS.length) return;
      el.classList.add('galaxy-watch');
      const rarity = el.querySelector('.rarity');
      if (rarity) rarity.textContent = 'ГАЛАКТИЧЕСКИЕ · ТОЛЬКО ИЗ КЕЙСА';
    });
  };

  function loadSheet() {
    return new Promise((resolve,reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = SHEET_URL;
    });
  }
  async function installModels() {
    try {
      const sheet = await loadSheet();
      if (sheet.naturalWidth < 5 || sheet.naturalHeight < 4) throw new Error('Некорректный спрайт-лист');
      const cellW = sheet.naturalWidth/5, cellH = sheet.naturalHeight/4;
      MODELS.forEach(([name,watchIncome],index) => {
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(cellW); canvas.height = Math.round(cellH);
        const ctx = canvas.getContext('2d',{alpha:false});
        ctx.drawImage(sheet,(index%5)*cellW,Math.floor(index/5)*cellH,cellW,cellH,0,0,canvas.width,canvas.height);
        const id = START_ID+index;
        WATCH_IMAGES.push(canvas.toDataURL('image/webp',0.88));
        watches.push({id,name,rarity:'ultra',rarityName:'Галактические',income:watchIncome,r:6,premiumCaseOnly:true,galaxyCaseOnly:true});
        state.inventory[id] = Math.max(0,Math.floor(Number(state.inventory[id])||0));
      });
      window.__wtGalaxyImagesReady = true;
      button.textContent = 'ОТКРЫТЬ КЕЙС';
      const hero = document.querySelector('.hero-main p');
      if (hero) hero.textContent = 'Собери все 140 часов, включая 20 галактических моделей с доходом до 500 млн $/сек!';
      const navNote = document.querySelector('.nav-note');
      if (navNote) navNote.textContent = '140 ЧАСОВ · 10 МАШИН · 25 ПОДАРКОВ';
      const footer = document.querySelector('.footer span');
      if (footer) footer.textContent = '💾 Прогресс сохраняется автоматически. 140 часов, 10 машин и 25 подарков. Галактические часы приносят 100–500 млн $/сек.';
      render();
      save();
    } catch (error) {
      console.error('[WATCH TYCOON] Не удалось загрузить www/galaxy-watches.webp',error);
      button.textContent = 'ФОТО ЧАСОВ НЕ ЗАГРУЖЕНО';
      button.disabled = true;
    }
  }

  function openGalaxyCase() {
    if (busy || !window.__wtGalaxyImagesReady || state.money < PRICE) return;
    state.money -= PRICE;
    busy = true;
    render();
    save();
    const modal = document.getElementById('modal');
    const box = modal.querySelector('.modalbox');
    const photo = document.getElementById('modalphoto');
    box.classList.remove('jackpot');
    box.classList.add('spinning','galaxy-opening');
    modal.classList.add('open');
    photo.style.display='block';
    document.getElementById('modalemoji').style.display='none';
    document.getElementById('modalname').textContent='Открываем кейс «Галактики»…';
    document.getElementById('modalrarity').textContent='🌌 ГАЛАКТИЧЕСКАЯ РУЛЕТКА · 20 МОДЕЛЕЙ';
    document.getElementById('modalinfo').textContent='Каждые часы имеют одинаковый шанс выпадения — 5%.';
    const delay = Math.max(40,Math.round(1000/Math.min(30,effectiveFPS())));
    setWatchSprite(photo,START_ID);
    const reel = window.setInterval(() => setWatchSprite(photo,START_ID+Math.floor(Math.random()*MODELS.length)),delay);
    window.setTimeout(() => {
      window.clearInterval(reel);
      const index = Math.floor(Math.random()*MODELS.length);
      const [name,watchIncome] = MODELS[index];
      const id = START_ID+index;
      const previous = state.inventory[id]||0;
      state.inventory[id] = previous+1;
      state.opened += 1;
      box.classList.remove('spinning');
      box.classList.add('jackpot','galaxy-opening');
      showModal({name,rarity:'🌌 ГАЛАКТИЧЕСКИЕ ЧАСЫ · ШАНС 5%',info:(previous?'Дубликат! Теперь у тебя '+state.inventory[id]+' шт. ':'НОВАЯ МОДЕЛЬ! ')+'Доход: +'+Math.floor(watchIncome).toLocaleString('ru-RU')+' $/сек.',index:id});
      modal.classList.add('open');
      busy = false;
      render();
      save();
    },1550);
  }
  button.addEventListener('click',openGalaxyCase);
  document.getElementById('close').addEventListener('click',() => {
    document.querySelector('#modal .modalbox')?.classList.remove('galaxy-opening');
  });
  window.__wtGalaxyCase500Installed = true;
  installModels();
})();
