(() => {
  'use strict';

  // WATCH TYCOON — TikTok reward panel.
  // This is a one-time, self-confirmed reward stored on this device.
  // It does NOT verify a TikTok follow on TikTok's servers.

  const TIKTOK_NAME = 'rostuk085';
  const TIKTOK_URL = `https://www.tiktok.com/@${TIKTOK_NAME}`;
  const REWARD = 10000;
  const CLAIM_KEY = 'wt-tiktok-follow-reward-v1';

  const nav = document.querySelector('.quicknav');
  const main = document.querySelector('main.wrap');
  if (!nav || !main || document.getElementById('tiktokRewardPanel')) return;

  const style = document.createElement('style');
  style.textContent = `
    .tiktok-reward-card {
      display:grid; gap:14px; padding:clamp(16px,3vw,24px);
      border:1px solid #e8c87555; border-radius:18px;
      background:linear-gradient(145deg,#17263b,#101a2a);
    }
    .tiktok-reward-actions { display:grid; grid-template-columns:1fr; gap:10px; }
    .tiktok-reward-actions a,.tiktok-reward-actions button {
      display:flex; align-items:center; justify-content:center;
      min-height:46px; padding:12px 16px; border-radius:12px;
      font:inherit; font-weight:900; text-align:center; text-decoration:none;
    }
    .tiktok-reward-actions a {
      color:#fff; background:linear-gradient(135deg,#24232d,#12151c);
      border:1px solid #ffffff35;
    }
    .tiktok-reward-actions button {
      border:1px solid #fff2; cursor:pointer;
      background:linear-gradient(180deg,#ffe6a1,#d9aa50); color:#231a0b;
    }
    .tiktok-reward-actions button:disabled { opacity:.55; cursor:not-allowed; }
    .tiktok-reward-note { color:#b9c5d8; font-size:12px; line-height:1.55; }
    .tiktok-reward-amount {
      font-size:clamp(30px,7vw,46px); line-height:1.1;
      color:#ffdc91; font-weight:950; letter-spacing:-1px;
    }
    @media(min-width:520px) {
      .tiktok-reward-actions { grid-template-columns:1fr 1fr; }
    }
  `;
  document.head.appendChild(style);

  const tab = document.createElement('button');
  tab.type = 'button';
  tab.className = 'navtab';
  tab.dataset.pageTarget = 'tiktok';
  tab.innerHTML = '<span class="nav-icon" aria-hidden="true">🎵</span><span>TikTok</span>';
  nav.insertBefore(tab, nav.querySelector('.nav-note'));

  const panel = document.createElement('section');
  panel.className = 'panel page';
  panel.id = 'tiktokRewardPanel';
  panel.dataset.pagePanel = 'tiktok';
  panel.innerHTML = `
    <div class="panelhead">
      <h2>🎵 Награда за TikTok</h2>
      <span class="muted" style="font-size:12px">Бонус один раз</span>
    </div>
    <div class="tiktok-reward-card">
      <div>
        <div class="muted">Поддержи автора WATCH TYCOON</div>
        <h3 style="margin:5px 0 10px;font-size:clamp(20px,4vw,27px)">Подпишись на TikTok</h3>
        <div class="tiktok-reward-amount">+10 000 $</div>
      </div>
      <div class="tiktok-reward-actions">
        <a href="${TIKTOK_URL}" target="_blank" rel="noopener noreferrer">🎵 Открыть @${TIKTOK_NAME}</a>
        <button id="tiktokRewardClaim" type="button">Я подписался — забрать 10 000 $</button>
      </div>
      <div id="tiktokRewardStatus" class="tiktok-reward-note" role="status" aria-live="polite"></div>
      <p class="tiktok-reward-note">
        Важно: игра не может автоматически проверить подписку TikTok.
        Награда выдаётся по честному подтверждению и запоминается на этом устройстве.
        Очистка данных игры может позволить получить её повторно.
      </p>
    </div>
  `;
  nav.insertAdjacentElement('afterend', panel);

  const status = panel.querySelector('#tiktokRewardStatus');
  const claimButton = panel.querySelector('#tiktokRewardClaim');

  function alreadyClaimed() {
    try {
      return localStorage.getItem(CLAIM_KEY) === '1';
    } catch (error) {
      return false;
    }
  }

  function updateRewardUI() {
    const claimed = alreadyClaimed();
    claimButton.disabled = claimed;
    claimButton.textContent = claimed
      ? '✓ Награда уже получена'
      : 'Я подписался — забрать 10 000 $';
    status.textContent = claimed
      ? 'Бонус +10 000 $ уже был получен на этом устройстве.'
      : 'Сначала открой TikTok и подпишись на @' + TIKTOK_NAME + ', затем вернись сюда и нажми кнопку получения.';
  }

  function showTikTokPanel() {
    document.querySelectorAll('[data-page-panel]').forEach((page) => {
      page.classList.toggle('active', page === panel);
    });
    document.querySelectorAll('[data-page-target]').forEach((button) => {
      const active = button === tab;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    updateRewardUI();
    window.scrollTo({
      top: 0,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  }

  tab.addEventListener('click', showTikTokPanel);

  claimButton.addEventListener('click', () => {
    if (alreadyClaimed()) {
      updateRewardUI();
      return;
    }

    // The existing game stores its balance in `state.money` and persists it
    // through save(); these bindings are declared in the main game script.
    try {
      if (typeof state === 'undefined' || typeof save !== 'function' || typeof render !== 'function') {
        status.textContent = 'Не удалось связаться с сохранением игры. Перезагрузи игру и попробуй снова.';
        return;
      }

      state.money += REWARD;
      save();

      try {
        localStorage.setItem(CLAIM_KEY, '1');
      } catch (storageError) {
        state.money -= REWARD;
        save();
        status.textContent = 'Браузер запретил сохранение награды. Разреши локальное хранилище и попробуй снова.';
        return;
      }

      render();
      updateRewardUI();

      if (typeof showModal === 'function' && typeof fmt === 'function') {
        showModal({
          name: 'TikTok-бонус получен!',
          rarity: 'НАГРАДА АВТОРА',
          info: 'Тебе начислено +' + fmt(REWARD) + ' $. Спасибо за поддержку! 🎵',
          emoji: '🎉'
        });
        const modal = document.getElementById('modal');
        if (modal) modal.classList.add('open');
      }
    } catch (error) {
      status.textContent = 'Не удалось начислить награду. Перезагрузи игру и попробуй снова.';
    }
  });

  updateRewardUI();
})();
