/* WATCH TYCOON — Galaxy Case 500M update.
 * Loads 20 separate framed watch photos from galaxy-assets/watches.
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
  function preloadGalaxyWatchImage(path) {
    return new Promise((resolve,reject) => {
      const image = new Image();
      image.onload = () => resolve(path);
      image.onerror = () => reject(new Error('Не загружено фото галактических часов: '+path));
      image.src = path;
    });
  }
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
  const FALLBACK_WATCH_IMAGES = WATCH_IMAGES.slice(-20);
  const GALAXY_WATCH_PATHS = MODELS.map((_, index) =>
    `./galaxy-assets/watches/galaxy-watch-${String(index+1).padStart(2,'0')}.webp`
  );
  const style = document.createElement('style');
  style.textContent = `
    .case.galaxy500{position:relative;overflow:hidden;border:1px solid #bd68ff;background:radial-gradient(ellipse at 50% 0%,#8d32d955,transparent 58%),linear-gradient(145deg,#160629,#090511 75%);box-shadow:0 0 0 1px #b65bff33,0 8px 26px #0007,0 0 24px #a33cff25}
    .case.galaxy500:before{content:'✦';position:absolute;right:13px;top:8px;color:#e5b7ff;text-shadow:0 0 12px #b34aff}
    .case.galaxy500 .case-photo{display:block;width:100%;max-width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;background:#090313;border:2px solid #a34ce8;border-radius:14px;padding:0;margin:4px auto 10px;box-sizing:border-box;box-shadow:0 0 22px #9f48ef77,0 5px 16px #0008}
    .watch .watch-photo{display:block;width:calc(100% + 18px);aspect-ratio:1/1;object-fit:contain!important;object-position:center;background:radial-gradient(ellipse at 50% 42%,#251044 0%,#0b0b18 74%);border:1.5px solid #9c69d8;border-bottom:1.5px solid #9c69d8;border-radius:12px;box-sizing:border-box;margin:-9px -9px 8px;padding:7px;box-shadow:inset 0 0 18px #9b42e533,0 0 0 1px #ffffff12,0 6px 16px #0006}
    .watch:hover .watch-photo{transform:none}
    .watch.galaxy-watch .watch-photo{object-fit:contain!important;border-color:#c17aff;background:radial-gradient(circle at 50% 42%,#311253,#090313 76%);box-shadow:0 0 15px #a34ce855,inset 0 0 20px #a34ce833}
    .modalbox .modalphoto{object-fit:contain!important;object-position:center;background:radial-gradient(circle at 50% 42%,#241044,#080510 76%);border:2px solid #bd75ff;padding:8px;box-sizing:border-box;box-shadow:0 0 18px #a34ce855}
    @media(max-width:680px){.watch .watch-photo{width:calc(100% + 14px);margin:-7px -7px 7px;padding:6px;border-radius:10px}.case.galaxy500 .case-photo{max-width:150px}}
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
    @media(max-width:380px){.case.galaxy500 .case-photo{width:100%;max-width:100%;aspect-ratio:3/2}}
    @media(prefers-reduced-motion:reduce){.modalbox.galaxy-opening{animation:none!important}}
    html.perf-low .modalbox.galaxy-opening{box-shadow:0 0 12px #a94cff66}
  `;
  document.head.appendChild(style);

  const caseGrid = document.querySelector('#cases .casegrid');
  if (!caseGrid) return;
  const card = document.createElement('article');
  card.className = 'case galaxy500';
  card.innerHTML = `
    <img class="case-photo" src="./galaxy-assets/galaxy-case.webp" alt="Космический кейс «Галактики»" loading="eager" decoding="async">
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
      if (id >= START_ID && id < START_ID+MODELS.length) {
        el.classList.add('galaxy-watch');
        const rarity = el.querySelector('.rarity');
        if (rarity) rarity.textContent = 'ГАЛАКТИЧЕСКИЕ · ТОЛЬКО ИЗ КЕЙСА';
      }
    });
    convertVisibleWatchPhotosToPng();
  };

  function roundedRect(ctx,x,y,w,h,r) {
    ctx.beginPath();
    ctx.moveTo(x+r,y);
    ctx.lineTo(x+w-r,y); ctx.quadraticCurveTo(x+w,y,x+w,y+r);
    ctx.lineTo(x+w,y+h-r); ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
    ctx.lineTo(x+r,y+h); ctx.quadraticCurveTo(x,y+h,x,y+h-r);
    ctx.lineTo(x,y+r); ctx.quadraticCurveTo(x,y,x+r,y);
    ctx.closePath();
  }

  function createGalaxyCasePng() {
    const canvas = document.createElement('canvas');
    canvas.width = 640; canvas.height = 480;
    const ctx = canvas.getContext('2d');
    const bg = ctx.createLinearGradient(0,0,640,480);
    bg.addColorStop(0,'#080616'); bg.addColorStop(.52,'#1b0b35'); bg.addColorStop(1,'#050611');
    ctx.fillStyle = bg; ctx.fillRect(0,0,640,480);
    const nebula = ctx.createRadialGradient(320,205,20,320,205,310);
    nebula.addColorStop(0,'#9b37e766'); nebula.addColorStop(.42,'#4d25b244'); nebula.addColorStop(1,'#09061100');
    ctx.fillStyle = nebula; ctx.fillRect(0,0,640,480);
    for (let i=0;i<110;i++) {
      const x=(i*83+31)%640, y=(i*137+17)%480, r=(i%4===0)?2.1:1;
      ctx.globalAlpha=.35+(i%5)*.12;
      ctx.fillStyle=i%3===0?'#dcaeff':'#ffffff';
      ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
    }
    ctx.globalAlpha=1;
    ctx.save();
    ctx.translate(320,220); ctx.rotate(-.16);
    ctx.shadowColor='#9b48ff'; ctx.shadowBlur=20;
    ctx.strokeStyle='#7d4be9'; ctx.lineWidth=5;
    ctx.beginPath(); ctx.ellipse(0,0,275,116,0,0,Math.PI*2); ctx.stroke();
    ctx.strokeStyle='#38c8ff88'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.ellipse(0,0,302,132,0,0,Math.PI*2); ctx.stroke();
    ctx.restore();
    // Raised lid and metallic frame.
    ctx.save();
    ctx.shadowColor='#b34cff'; ctx.shadowBlur=28;
    ctx.beginPath();
    ctx.moveTo(112,205); ctx.lineTo(182,125); ctx.quadraticCurveTo(194,111,214,111);
    ctx.lineTo(424,111); ctx.quadraticCurveTo(444,111,456,125);
    ctx.lineTo(528,205); ctx.closePath();
    const lid=ctx.createLinearGradient(140,110,500,220);
    lid.addColorStop(0,'#17112f'); lid.addColorStop(.45,'#56318c'); lid.addColorStop(.72,'#18102e'); lid.addColorStop(1,'#7044b5');
    ctx.fillStyle=lid; ctx.fill(); ctx.strokeStyle='#c58bff'; ctx.lineWidth=5; ctx.stroke();
    ctx.restore();
    // Main case body.
    ctx.save(); ctx.shadowColor='#a64cff'; ctx.shadowBlur=30;
    roundedRect(ctx,106,190,428,220,28);
    const body=ctx.createLinearGradient(110,195,530,410);
    body.addColorStop(0,'#31205a'); body.addColorStop(.35,'#130d27'); body.addColorStop(.68,'#38205e'); body.addColorStop(1,'#090716');
    ctx.fillStyle=body; ctx.fill(); ctx.strokeStyle='#c58cff'; ctx.lineWidth=6; ctx.stroke();
    ctx.restore();
    // Front inset panel.
    roundedRect(ctx,144,238,352,130,18);
    const panel=ctx.createLinearGradient(150,240,490,370);
    panel.addColorStop(0,'#120d26'); panel.addColorStop(.5,'#271044'); panel.addColorStop(1,'#090814');
    ctx.fillStyle=panel; ctx.fill(); ctx.strokeStyle='#8651bf'; ctx.lineWidth=3; ctx.stroke();
    // Violet galaxy orb / lock.
    const orb=ctx.createRadialGradient(320,297,7,320,297,66);
    orb.addColorStop(0,'#e6c6ff'); orb.addColorStop(.14,'#9e4cff'); orb.addColorStop(.48,'#342080'); orb.addColorStop(.78,'#080a23'); orb.addColorStop(1,'#05050e');
    ctx.save(); ctx.shadowColor='#a84cff'; ctx.shadowBlur=30;
    ctx.fillStyle=orb; ctx.beginPath(); ctx.arc(320,297,61,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='#e2bcff'; ctx.lineWidth=4; ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.translate(320,297); ctx.rotate(-.3);
    for(let i=0;i<3;i++){
      ctx.strokeStyle=i===0?'#f2d8ff':'#8c72ff'; ctx.globalAlpha=.9-i*.18; ctx.lineWidth=3-i*.4;
      ctx.beginPath(); ctx.ellipse(0,0,18+i*13,8+i*12,.3+i*.4,0,Math.PI*1.65); ctx.stroke();
    }
    ctx.restore(); ctx.globalAlpha=1;
    // Corner clasps and small luminous details.
    for(const x of [128,512]){
      roundedRect(ctx,x-10,245,20,82,7); ctx.fillStyle='#d5a5ff'; ctx.fill();
      ctx.fillStyle='#281344'; ctx.fillRect(x-4,258,8,56);
    }
    ctx.fillStyle='#f0d7ff'; ctx.font='900 22px Arial,sans-serif'; ctx.textAlign='center';
    ctx.shadowColor='#b85cff'; ctx.shadowBlur=12; ctx.fillText('GALAXY',320,392);
    ctx.shadowBlur=0;
    ctx.fillStyle='#cda6ff'; ctx.font='700 13px Arial,sans-serif'; ctx.fillText('500M  •  COSMIC EDITION',320,430);
    return canvas.toDataURL('image/png');
  }

  function makeGalaxyWatchPng(source,index) {
    return new Promise(resolve => {
      const image = new Image();
      let done = false;
      const draw = () => {
        if (done) return; done = true;
        const canvas = document.createElement('canvas');
        canvas.width = 320; canvas.height = 320;
        const ctx = canvas.getContext('2d');
        const bg = ctx.createLinearGradient(0,0,320,320);
        bg.addColorStop(0,'#090717'); bg.addColorStop(.5,'#1d0c35'); bg.addColorStop(1,'#050611');
        ctx.fillStyle=bg; ctx.fillRect(0,0,320,320);
        const glow=ctx.createRadialGradient(160,150,15,160,150,175);
        glow.addColorStop(0,'#7633b988'); glow.addColorStop(.7,'#29104d66'); glow.addColorStop(1,'#08061200');
        ctx.fillStyle=glow; ctx.fillRect(0,0,320,320);
        for(let i=0;i<38;i++){
          const x=(i*67+index*23+11)%320, y=(i*113+index*41+7)%320;
          ctx.globalAlpha=.35+(i%4)*.13; ctx.fillStyle=i%3===0?'#e4beff':'#ffffff';
          ctx.beginPath(); ctx.arc(x,y,i%6===0?1.8:1,0,Math.PI*2); ctx.fill();
        }
        ctx.globalAlpha=1;
        if(image.naturalWidth>0){
          const maxW=248,maxH=266;
          const scale=Math.min(maxW/image.naturalWidth,maxH/image.naturalHeight);
          const w=image.naturalWidth*scale,h=image.naturalHeight*scale;
          ctx.save(); ctx.shadowColor='#c16aff'; ctx.shadowBlur=18;
          ctx.drawImage(image,(320-w)/2,(320-h)/2-2,w,h);
          ctx.restore();
        } else {
          // Fail-safe dial if a source photo is unavailable.
          ctx.fillStyle='#171329'; roundedRect(ctx,132,36,56,84,15); ctx.fill();
          roundedRect(ctx,132,200,56,84,15); ctx.fill();
          ctx.fillStyle='#c6a5ff'; ctx.beginPath(); ctx.arc(160,160,79,0,Math.PI*2); ctx.fill();
          ctx.fillStyle='#111126'; ctx.beginPath(); ctx.arc(160,160,70,0,Math.PI*2); ctx.fill();
          ctx.strokeStyle='#f2d7ff'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(160,160); ctx.lineTo(160,103); ctx.moveTo(160,160); ctx.lineTo(206,180); ctx.stroke();
        }
        roundedRect(ctx,9,9,302,302,22);
        ctx.strokeStyle='#d29aff'; ctx.lineWidth=5; ctx.shadowColor='#aa4dff'; ctx.shadowBlur=17; ctx.stroke();
        ctx.shadowBlur=0; ctx.strokeStyle='#6b9cff'; ctx.lineWidth=1.5; roundedRect(ctx,17,17,286,286,17); ctx.stroke();
        resolve(canvas.toDataURL('image/png'));
      };
      image.onload=draw; image.onerror=draw;
      if(source) image.src=source; else draw();
      if(image.complete && image.naturalWidth>0) draw();
    });
  }

  const pngConverted = new WeakMap();
  function convertWatchPhotoToPng(img) {
    if(!img) return;
    const source = img.getAttribute('src') || '';
    if(!source.startsWith('data:image/webp') || pngConverted.get(img) === source) return;
    pngConverted.set(img,source);
    const convert = () => {
      if(!img.isConnected || (img.getAttribute('src') || '') !== source || !img.naturalWidth || !img.naturalHeight) return;
      const canvas = document.createElement('canvas');
      canvas.width=img.naturalWidth; canvas.height=img.naturalHeight;
      const ctx=canvas.getContext('2d');
      if(!ctx) return;
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      const png = canvas.toDataURL('image/png');
      pngConverted.set(img,png);
      img.src=png;
    };
    if(img.complete && img.naturalWidth) convert();
    else img.addEventListener('load',convert,{once:true});
  }

  function convertVisibleWatchPhotosToPng() {
    document.querySelectorAll('#watches .watch-photo').forEach(convertWatchPhotoToPng);
  }

  const modalPhoto = document.getElementById('modalphoto');
  if(modalPhoto && typeof MutationObserver !== 'undefined') {
    new MutationObserver(() => convertWatchPhotoToPng(modalPhoto))
      .observe(modalPhoto,{attributes:true,attributeFilter:['src']});
    convertWatchPhotoToPng(modalPhoto);
  }

  function convertVisibleWatchPhotosToPng() {
    document.querySelectorAll('#watches .watch-photo').forEach(convertWatchPhotoToPng);
  }

  async function installModels() {
    try {
      const images = await Promise.all(GALAXY_WATCH_PATHS.map((path,index) =>
        preloadGalaxyWatchImage(path).catch(error => {
          console.warn('[WATCH TYCOON] Используется прежнее фото галактических часов до установки нового набора.',error);
          return FALLBACK_WATCH_IMAGES[index] || FALLBACK_WATCH_IMAGES[0];
        })
      ));
      MODELS.forEach(([name,watchIncome],index) => {
        const id = START_ID+index;
        WATCH_IMAGES[id] = images[index];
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
      console.error('[WATCH TYCOON] Не удалось подготовить PNG-фото галактических часов',error);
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
