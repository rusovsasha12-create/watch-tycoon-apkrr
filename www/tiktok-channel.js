(() => {
  'use strict';

  const PROFILE_URL = 'https://www.tiktok.com/@rostuk085';
  const CARD_ID = 'wtTikTokCreatorCard';
  const STYLE_ID = 'wtTikTokCreatorStyle';

  function addTikTokCard() {
    if (document.getElementById(CARD_ID)) return;

    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = `
        .wt-tiktok-card {
          width: min(100%, 1160px);
          margin: 14px auto 24px;
          padding: 0 2px;
          color: #f5f7fc;
        }
        .wt-tiktok-card__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 15px 17px;
          border: 1px solid #ffffff24;
          border-radius: 17px;
          background:
            radial-gradient(circle at 8% 50%, #25f4ee18, transparent 31%),
            radial-gradient(circle at 92% 50%, #fe2c551c, transparent 31%),
            linear-gradient(120deg, #11151e, #1a1d29 55%, #11151e);
          box-shadow: 0 10px 28px #0005, inset 0 1px #ffffff12;
        }
        .wt-tiktok-card__identity {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }
        .wt-tiktok-card__icon {
          display: grid;
          place-items: center;
          flex: 0 0 48px;
          width: 48px;
          height: 48px;
          border-radius: 14px;
          color: #fff;
          font-size: 29px;
          font-weight: 900;
          background: linear-gradient(135deg, #25f4ee 0 23%, #111 23% 77%, #fe2c55 77% 100%);
          box-shadow: 0 5px 16px #0006;
          text-shadow: 2px 1px #fe2c55, -2px -1px #25f4ee;
        }
        .wt-tiktok-card__copy { min-width: 0; }
        .wt-tiktok-card__eyebrow {
          display: block;
          margin-bottom: 2px;
          color: #9eabba;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }
        .wt-tiktok-card__name {
          display: block;
          overflow-wrap: anywhere;
          color: #fff;
          font-size: 17px;
          font-weight: 950;
          line-height: 1.2;
        }
        .wt-tiktok-card__note {
          display: block;
          margin-top: 3px;
          color: #c3cada;
          font-size: 11px;
          line-height: 1.4;
        }
        .wt-tiktok-card__link {
          display: inline-flex;
          flex: 0 0 auto;
          align-items: center;
          justify-content: center;
          min-height: 42px;
          padding: 10px 17px;
          border: 1px solid #ff6b85;
          border-radius: 12px;
          background: linear-gradient(110deg, #fe2c55, #d91e52 58%, #7d3de0);
          color: #fff !important;
          font-size: 12px;
          font-weight: 950;
          text-decoration: none !important;
          box-shadow: 0 6px 18px #fe2c5535, inset 0 1px #ffffff35;
          transition: transform .16s ease, filter .16s ease;
          -webkit-tap-highlight-color: transparent;
        }
        .wt-tiktok-card__link:hover { transform: translateY(-2px); filter: brightness(1.08); }
        .wt-tiktok-card__link:active { transform: scale(.97); }
        @media (max-width: 520px) {
          .wt-tiktok-card { margin: 12px auto 18px; }
          .wt-tiktok-card__inner { gap: 9px; padding: 12px; border-radius: 14px; }
          .wt-tiktok-card__identity { gap: 9px; }
          .wt-tiktok-card__icon { flex-basis: 42px; width: 42px; height: 42px; border-radius: 12px; font-size: 25px; }
          .wt-tiktok-card__name { font-size: 15px; }
          .wt-tiktok-card__note { font-size: 10px; }
          .wt-tiktok-card__link { min-height: 40px; padding: 9px 11px; font-size: 11px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .wt-tiktok-card__link { transition: none; }
        }
      `;
      document.head.appendChild(style);
    }

    const card = document.createElement('section');
    card.id = CARD_ID;
    card.className = 'wt-tiktok-card';
    card.setAttribute('aria-label', 'TikTok автора WATCH TYCOON');
    card.innerHTML = `
      <div class="wt-tiktok-card__inner">
        <div class="wt-tiktok-card__identity">
          <span class="wt-tiktok-card__icon" aria-hidden="true">♪</span>
          <span class="wt-tiktok-card__copy">
            <span class="wt-tiktok-card__eyebrow">TikTok автора WATCH TYCOON</span>
            <span class="wt-tiktok-card__name">@rostuk085</span>
            <span class="wt-tiktok-card__note">Новости игры, обновления и новые ролики</span>
          </span>
        </div>
        <a class="wt-tiktok-card__link" href="${PROFILE_URL}" target="_blank" rel="noopener noreferrer" aria-label="Открыть TikTok @rostuk085">Открыть TikTok ↗</a>
      </div>
    `;

    const footer = document.querySelector('.footer');
    if (footer && footer.parentNode) footer.insertAdjacentElement('afterend', card);
    else document.body.appendChild(card);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addTikTokCard, { once: true });
  } else {
    addTikTokCard();
  }
})();
