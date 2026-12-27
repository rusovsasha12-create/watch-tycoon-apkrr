/* WATCH TYCOON — встроенное обновление существующей игры.
 * ВАЖНО: этот файл подключается отдельным classic <script> в конце index.html.
 * Верхнеуровневые let/const исходной игры доступны следующим classic-скриптам.
 */
(() => {
  'use strict';
  if (window.__wtPremium150Installed) return;

  // Fail safely if this file was added to the wrong page or loaded before the game.
  const required = {
    state: typeof state !== 'undefined',
    watches: typeof watches !== 'undefined' && Array.isArray(watches),
    images: typeof WATCH_IMAGES !== 'undefined' && Array.isArray(WATCH_IMAGES),
    render: typeof render === 'function',
    renderHud: typeof renderHud === 'function',
    renderWatches: typeof renderWatches === 'function',
    dropWatch: typeof dropWatch === 'function',
    showModal: typeof showModal === 'function',
    save: typeof save === 'function'
  };
  if (Object.values(required).some(ok => !ok)) {
    console.error('[WATCH TYCOON] Премиум-кейс не подключён: не найдены функции игры.', required);
    return;
  }

  const PRICE = 150_000_000;
  const PREMIUM_MODELS = [
    { name: 'Aurex Crown Black', income: 10000000 },
    { name: 'Chronos Goldline', income: 12000000 },
    { name: 'Velora Sapphire', income: 14000000 },
    { name: 'Nexis Midnight', income: 16000000 },
    { name: 'Orion Emerald', income: 18000000 },
    { name: 'Lunaris Skeleton', income: 20000000 },
    { name: 'Vanta Burgundy', income: 22000000 },
    { name: 'Solari Moonphase', income: 24000000 },
    { name: 'Titan Diamond', income: 26000000 },
    { name: 'Aurex Chronograph', income: 28000000 },
    { name: 'Chronos Deep Blue', income: 30000000 },
    { name: 'Velora Tourbillon', income: 32000000 },
    { name: 'Nexis Royal Black', income: 34000000 },
    { name: 'Orion Grandmaster', income: 36000000 },
    { name: 'Lunaris Sapphire', income: 38000000 },
    { name: 'Solari Imperial', income: 40000000 },
    { name: 'Titan Carbon X', income: 42000000 },
    { name: 'Aurex Celestial', income: 45000000 },
    { name: 'Chronos Eclipse', income: 48000000 },
    { name: 'Velora Golden One', income: 50000000 }
  ];
  const PREMIUM_IMAGES = [
    './assets/premium-watches/premium-01.webp',
    './assets/premium-watches/premium-02.webp',
    './assets/premium-watches/premium-03.webp',
    './assets/premium-watches/premium-04.webp',
    './assets/premium-watches/premium-05.webp',
    './assets/premium-watches/premium-06.webp',
    './assets/premium-watches/premium-07.webp',
    './assets/premium-watches/premium-08.webp',
    './assets/premium-watches/premium-09.webp',
    './assets/premium-watches/premium-10.webp',
    './assets/premium-watches/premium-11.webp',
    './assets/premium-watches/premium-12.webp',
    './assets/premium-watches/premium-13.webp',
    './assets/premium-watches/premium-14.webp',
    './assets/premium-watches/premium-15.webp',
    './assets/premium-watches/premium-16.webp',
    './assets/premium-watches/premium-17.webp',
    './assets/premium-watches/premium-18.webp',
    './assets/premium-watches/premium-19.webp',
    './assets/premium-watches/premium-20.webp'
  ];
  const PREMIUM_CASE_IMAGE = './assets/premium-case.webp';
  const START_ID = watches.length;

  if (PREMIUM_MODELS.length !== 20 || PREMIUM_IMAGES.length !== 20 || WATCH_IMAGES.length !== START_ID) {
    console.error('[WATCH TYCOON] Проверка премиум-данных не пройдена. Нужны 20 моделей, 20 фото и синхронные ID.', {
      models: PREMIUM_MODELS.length, images: PREMIUM_IMAGES.length,
      watches: watches.length, watchImages: WATCH_IMAGES.length
    });
    return;
  }

  // Add 20 items into the EXISTING collection and income calculation.
  PREMIUM_MODELS.forEach((model, index) => {
    const id = START_ID + index;
    WATCH_IMAGES.push(PREMIUM_IMAGES[index]);
    watches.push({
      id,
      name: model.name,
      rarity: 'ultra',
      rarityName: 'Премиальные',
      income: model.income,
      r: 6,
      premiumCaseOnly: true
    });
    state.inventory[id] = Math.max(0, Math.floor(Number(state.inventory[id]) || 0));
  });

  const style = document.createElement('style');
  style.textContent = `
    .case.premium150{border:1px solid #f7d36b;background:radial-gradient(circle at 50% 0%,#ffe8a044,transparent 48%),linear-gradient(145deg,#4b3718,#171a22 76%);box-shadow:0 0 0 1px #ffdf7b22,0 8px 24px #0005,0 0 22px #ffc94a20}
    .case.premium150:before{content:'✦';color:#ffe49a;opacity:.35}
    .case.premium150 .case-photo{border-color:#ffd66e;object-fit:contain;background:#090e17}
    .case.premium150 .price{color:#ffe49a;text-shadow:0 0 16px #f4c25e77}
    .case.premium150 button{background:linear-gradient(180deg,#fff0b5,#e4ad36);color:#251805}
    .case.premium150 .odds p{max-height:220px;overflow:auto}
    .watch.premium-watch{border-color:#e9bd57;box-shadow:0 0 0 1px #e9bd5722,0 5px 16px #0004}
    .watch.premium-watch .watch-photo{border-bottom-color:#f7d36b;object-fit:contain;object-position:center;background:#050b14;padding:7px}
    .watch.premium-watch .rarity{color:#ffdd79;text-shadow:0 0 9px #f5c44c66}
    .modal.premium-flash:before{content:'';position:fixed;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse at center,#ffe58b66 0%,#ffc43c22 38%,transparent 72%);animation:wtPremiumFlash .85s ease-out both}
    .modalbox.premium-opening{position:relative;border:2px solid #ffe08a;background:radial-gradient(circle at 50% 0%,#8c641e 0%,#263047 46%,#101927 100%);box-shadow:0 0 25px #ffd65fbb,0 0 90px #ffb82b66}
    .modalbox.premium-opening .eyebrow{color:#ffe9a8}
    .modalbox.premium-opening #modalname{color:#ffe6a0;text-shadow:0 0 18px #f8c64e99}
    .premium-spark{position:fixed;z-index:1200;pointer-events:none;user-select:none;color:#ffe48b;font-size:clamp(14px,3vw,24px);text-shadow:0 0 12px #fff0a8,0 0 25px #f6b92e;animation:wtPremiumSpark .95s cubic-bezier(.12,.7,.25,1) forwards}
    @keyframes wtPremiumFlash{0%{opacity:0}18%{opacity:1}100%{opacity:0}}
    @keyframes wtPremiumSpark{from{opacity:1;transform:translate(0,0) scale(.5) rotate(0)}to{opacity:0;transform:translate(var(--tx),var(--ty)) scale(1.35) rotate(var(--rot))}}
    @media(max-width:680px){.case.premium150{padding:9px 8px;border-radius:13px;box-shadow:0 4px 12px #0004,0 0 12px #ffd65f18}.case.premium150 .case-photo{width:100%;max-width:150px;aspect-ratio:1/1}.case.premium150 strong{font-size:13px;line-height:1.25}.case.premium150 small{font-size:10px}.case.premium150 .price{font-size:16px}.case.premium150 button{min-height:44px;font-size:11px}.modalbox.premium-opening{box-shadow:0 0 18px #ffd65f99,0 0 38px #ffb82b55}}
    @media(prefers-reduced-motion:reduce){.modal.premium-flash:before,.modalbox.premium-opening,.premium-spark{animation:none!important}.premium-spark{display:none!important}}
    html.perf-low .premium-spark{display:none!important}
    html.perf-low .modalbox.premium-opening{box-shadow:0 0 14px #ffd65f77!important}
  `;
  document.head.appendChild(style);

  const caseGrid = document.querySelector('#cases .casegrid');
  if (!caseGrid) {
    console.error('[WATCH TYCOON] Не найдена сетка кейсов #cases .casegrid.');
    return;
  }

  const caseCard = document.createElement('article');
  caseCard.className = 'case premium150';
  caseCard.innerHTML = `
    <img class="case-photo" src="${PREMIUM_CASE_IMAGE}" alt="Чёрно-золотой премиум-кейс" loading="lazy" decoding="async">
    <strong>💎 ПРЕМИУМ-КЕЙС</strong>
    <small>Только 20 эксклюзивных наручных часов. При открытии выпадает ровно одна случайная модель.</small>
    <div class="price">150 000 000 $</div>
    <button id="openPremium150" type="button">ОТКРЫТЬ КЕЙС</button>
    <details class="odds"><summary>🎁 Все 20 возможных наград</summary>
      <p>${PREMIUM_MODELS.map(m => `${m.name} — +${Math.round(m.income/1_000_000)} млн $/сек · 5%`).join('<br>')}</p>
    </details>`;
  caseGrid.appendChild(caseCard);
  const premiumButton = caseCard.querySelector('#openPremium150');

  // Ordinary cases can never award the 20 premium-only watches.
  const previousDropWatch = dropWatch;
  dropWatch = function(type) {
    const odds = getCaseOdds(type);
    const selected = weighted([
      ...ranks.map((rank, index) => ({item:{kind:'watch',rank:index},weight:odds[rank.id]})),
      {item:{kind:'bonus'},weight:odds.bonus}
    ]);
    if (selected.kind === 'bonus') return {bonus:true,chance:odds.bonus};
    const pool = watches.filter(w => !w.premiumCaseOnly && w.r === selected.rank);
    if (!pool.length) return previousDropWatch(type);
    const watch = pool[Math.floor(Math.random()*pool.length)];
    return {...watch,chance:odds[ranks[selected.rank].id]};
  };

  // Mark the 20 premium models in the original collection grid.
  const previousRenderWatches = renderWatches;
  renderWatches = function() {
    previousRenderWatches();
    document.querySelectorAll('#watches .watch').forEach(card => {
      const image = card.querySelector('.watch-photo');
      if (!image) return;
      const source = image.getAttribute('src') || '';
      if (!PREMIUM_IMAGES.includes(source)) return;
      card.classList.add('premium-watch');
      const rarity = card.querySelector('.rarity');
      if (rarity) rarity.textContent = 'ПРЕМИАЛЬНЫЕ · ТОЛЬКО ИЗ КЕЙСА 150 МЛН';
    });
  };

  // The original HUD displays 100; update it to the expanded 120-item collection.
  const previousRenderHud = renderHud;
  renderHud = function() {
    previousRenderHud();
    const total = watches.length;
    const found = unique();
    ['owned','count','percent'].forEach(id => {
      const node = document.getElementById(id);
      if (node) node.textContent = `${found} / ${total}`;
    });
    const progress = document.getElementById('progress');
    if (progress) progress.style.width = `${Math.min(100, found / total * 100)}%`;
    premiumButton.disabled = busy || state.money < PRICE;
  };

  const heroDescription = document.querySelector('.hero-main p');
  if (heroDescription) heroDescription.textContent = 'Собери все 120 часов: 20 премиальных моделей приносят от 10 до 50 миллионов $/сек!';
  const navNote = document.querySelector('.nav-note');
  if (navNote) navNote.textContent = '120 ЧАСОВ · 10 МАШИН · 25 ПОДАРКОВ';
  const footerText = document.querySelector('.footer span');
  if (footerText) footerText.textContent = '💾 Прогресс сохраняется автоматически. 120 часов и 10 машин; 20 премиальных часов выпадают только из кейса за 150 000 000 $. Доход премиум-часов: 10–50 млн $/сек.';

  function premiumGoldBurst() {
    if ((typeof perfSettings !== 'undefined' && perfSettings.profile === 'low') ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const count = window.matchMedia('(max-width:680px)').matches ? 7 : 18;
    const symbols = ['✦','✧','◆','✺'];
    for (let i=0;i<count;i++) {
      const spark = document.createElement('span');
      spark.className = 'premium-spark';
      spark.textContent = symbols[i % symbols.length];
      spark.style.left = (28 + Math.random()*44) + 'vw';
      spark.style.top = (34 + Math.random()*34) + 'vh';
      spark.style.setProperty('--tx',(-110 + Math.random()*220)+'px');
      spark.style.setProperty('--ty',(-150 + Math.random()*260)+'px');
      spark.style.setProperty('--rot',(-160 + Math.random()*320)+'deg');
      document.body.appendChild(spark);
      window.setTimeout(() => spark.remove(), 1000);
    }
  }

  function openPremiumCase() {
    if (busy || state.money < PRICE) return;
    state.money -= PRICE;
    busy = true;
    render();
    save();

    const modal = document.getElementById('modal');
    const box = modal.querySelector('.modalbox');
    const photo = document.getElementById('modalphoto');
    const emoji = document.getElementById('modalemoji');
    box.classList.remove('jackpot');
    box.classList.add('spinning','premium-opening');
    modal.classList.add('open','premium-flash');
    photo.style.display = 'block';
    emoji.style.display = 'none';
    document.getElementById('modalname').textContent = 'Открываем золотой кейс...';
    document.getElementById('modalrarity').textContent = '✨ ПРЕМИАЛЬНАЯ РУЛЕТКА · 20 МОДЕЛЕЙ';
    document.getElementById('modalinfo').textContent = 'Из кейса выпадут одни случайные часы. У каждой модели шанс 5%.';

    // One light-weight image change loop; cap it at 60 FPS for mobile devices.
    const delay = Math.max(40, Math.round(1000 / Math.min(60, effectiveFPS())));
    const reel = window.setInterval(() => {
      photo.src = PREMIUM_IMAGES[Math.floor(Math.random()*PREMIUM_IMAGES.length)];
    }, delay);

    window.setTimeout(() => {
      window.clearInterval(reel);
      const watchIndex = Math.floor(Math.random()*PREMIUM_MODELS.length);
      const watch = PREMIUM_MODELS[watchIndex];
      const id = START_ID + watchIndex;
      const oldCount = state.inventory[id] || 0;
      state.inventory[id] = oldCount + 1;
      state.opened += 1;

      box.classList.remove('spinning');
      box.classList.add('jackpot','premium-opening');
      showModal({
        name: watch.name,
        rarity: '💎 ПРЕМИАЛЬНЫЕ ЧАСЫ · ШАНС 5%',
        info: `${oldCount ? `Дубликат! Теперь у тебя ${state.inventory[id]} шт. ` : 'НОВАЯ МОДЕЛЬ! '}Доход: +${Math.floor(watch.income).toLocaleString('ru-RU')} $/сек. Эти часы выпадают только из премиум-кейса.`,
        index: id
      });
      modal.classList.add('open','premium-flash');
      premiumGoldBurst();
      busy = false;
      render();
      save();
    }, 1550);
  }

  premiumButton.addEventListener('click', openPremiumCase);
  document.getElementById('close').addEventListener('click', () => {
    const modal = document.getElementById('modal');
    modal.querySelector('.modalbox').classList.remove('premium-opening','spinning');
    modal.classList.remove('premium-flash');
  });

  render();
  save();
  window.__wtPremium150Installed = true;
  console.info('[WATCH TYCOON] В существующую игру добавлен премиум-кейс: 20 часов, цена 150 млн.');
})();
