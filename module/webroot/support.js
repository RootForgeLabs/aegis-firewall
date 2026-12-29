'use strict';
/* Support card, added under About in the Settings tab. */
(function () {
  const WALLET = '0xe0DF8C180bCb03333Fed32E1a152415556F19EcD';
  const EMAIL = 'apatchroott@proton.me';
  const SELECTABLE = 'user-select:all;-webkit-user-select:all;word-break:break-all';
  function openEmail() {
    if (window.ksu && typeof window.ksu.exec === 'function') {
      const cb = `__support_cb_${Date.now()}`;
      window[cb] = () => { delete window[cb]; };
      try { window.ksu.exec(`am start -a android.intent.action.VIEW -d 'mailto:${EMAIL}' >/dev/null 2>&1`, '{}', cb); } catch (e) { delete window[cb]; }
    } else {
      window.open(`mailto:${EMAIL}`, '_blank', 'noopener');
    }
  }
  function copyWallet(button) {
    const area = document.createElement('textarea');
    area.value = WALLET;
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (e) { copied = false; }
    area.remove();
    button.textContent = copied ? 'Copied' : 'Press and hold the address to copy';
  }
  function inject(box) {
    const last = box.lastElementChild;
    if (!last || box.querySelector('[data-support]')) return;
    const card = document.createElement('div');
    card.className = last.className;
    card.setAttribute('data-support', '');
    card.innerHTML = '<h3>Support</h3>' +
      '<p class="hint">Free and open source, built in spare time. If it saved you time, a small crypto donation keeps it going.</p>' +
      `<p class="hint">Wallet (Ethereum network only, ETH / ERC-20): <span style="${SELECTABLE}">${WALLET}</span></p>` +
      `<p class="hint">Contact: <span style="${SELECTABLE}">${EMAIL}</span></p>` +
      '<button class="ghost" data-copy style="width:100%">Copy wallet address</button>' +
      '<button class="ghost" data-mail style="width:100%;margin-top:8px">Send email</button>';
    const copy = card.querySelector('[data-copy]');
    copy.addEventListener('click', () => copyWallet(copy));
    card.querySelector('[data-mail]').addEventListener('click', openEmail);
    box.appendChild(card);
  }
  const box = document.getElementById('settingsBox');
  if (!box) return;
  new MutationObserver(() => inject(box)).observe(box, { childList: true });
  inject(box);
})();
