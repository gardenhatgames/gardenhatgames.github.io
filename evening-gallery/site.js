'use strict';
(() => {
  const sw = navigator.serviceWorker; if (!sw) return; const FLAG = 'evening-gallery fresh';
  const lately = () => { try { return Date.now() - (+sessionStorage.getItem(FLAG) || 0) < 60000 } catch (e) { return true } };
  if (sw.controller && !lately()) sw.getRegistration().then(r => {
    if (!r || !r.waiting || performance.now() > 8000) return; try { sessionStorage.setItem(FLAG, Date.now()) } catch (e) { return }
    sw.addEventListener('controllerchange', () => location.reload(), { once: true }); r.waiting.postMessage('now');
  }).catch(() => { });
  addEventListener('load', async () => {
    try {
      const r = await sw.register('sw.js', { updateViaCache: 'none' }); let seen = Date.now();
      const watch = () => { const w = r.installing; if (w && sw.controller) w.addEventListener('statechange', () => { if (w.state === 'installed') w.postMessage('fill') }) }; watch(); r.addEventListener('updatefound', watch);
      document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - seen > 6 * 36e5) { seen = Date.now(); r.update().catch(() => { }) } });
      const a = await sw.ready; setTimeout(() => { for (const w of [a.active, a.waiting]) if (w) w.postMessage('fill') }, 5000);
      if (matchMedia('(display-mode: standalone)').matches && navigator.storage && navigator.storage.persist) navigator.storage.persist();
    } catch (e) { }
  });
})();
