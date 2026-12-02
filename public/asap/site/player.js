// Video player (RGAA 4.1, 4.5, 4.10, 4.11, 7.1). Every <a class="vid"> opens its file without script; with script it
// opens a modal dialog with native controls. The dialog is named after the video, carries the text descriptions as a
// <track kind="descriptions">, and offers the version with spoken audio description (data-ad) through a toggle
// button whose state is remembered. Closing (button, Escape or backdrop) returns focus to the link that opened it.
(() => {
  const vids = document.querySelectorAll('a.vid');
  if (!vids.length || typeof HTMLDialogElement === 'undefined') return;
  document.querySelectorAll('dialog.player').forEach(d => d.remove());
  const dlg = document.createElement('dialog');
  dlg.className = 'player'; dlg.setAttribute('aria-labelledby', 'p-title');
  dlg.innerHTML = asapHTML('<div class="p-in"><div class="p-bar"><h2 class="p-title" id="p-title">Video</h2>'
    + '<button type="button" class="p-ad" aria-pressed="false" hidden>Audio description</button>'
    + '<button type="button" class="p-close" aria-label="Close video">✕</button></div>'
    + '<video controls playsinline preload="metadata"></video></div>');
  document.body.append(dlg);
  const video = dlg.querySelector('video'), title = dlg.querySelector('.p-title'), adb = dlg.querySelector('.p-ad');
  const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } };
  const el = (tag, props) => Object.assign(document.createElement(tag), props);
  let cur = null, opener = null;
  const load = (ad, at) => {
    const useAd = ad && !!cur.dataset.ad;
    const kids = useAd ? [el('source', { src: cur.dataset.ad, type: 'video/mp4' })]
      : [el('source', { src: cur.getAttribute('href'), type: 'video/mp4' }), ...(cur.dataset.webm ? [el('source', { src: cur.dataset.webm, type: 'video/webm' })] : [])];
    if (cur.dataset.tx) kids.push(el('track', { kind: 'descriptions', src: `/asap/motion/media/text/${cur.dataset.tx}.vtt`, srclang: 'en', label: 'English text descriptions' }));
    video.replaceChildren(...kids); video.load();
    if (at) video.addEventListener('loadedmetadata', () => { video.currentTime = Math.min(at, video.duration || at); }, { once: true });
    adb.hidden = !cur.dataset.ad; adb.setAttribute('aria-pressed', String(useAd));
  };
  vids.forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    cur = a; opener = a;
    title.textContent = a.dataset.title || 'Video';
    load(store('asap-ad') === 'on');
    dlg.showModal(); video.focus(); video.play().catch(() => {});
  }));
  adb.addEventListener('click', () => {
    const on = adb.getAttribute('aria-pressed') !== 'true', at = video.currentTime, playing = !video.paused;
    store('asap-ad', on ? 'on' : 'off'); load(on, at);
    if (playing) video.play().catch(() => {});
  });
  dlg.querySelector('.p-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { video.pause(); video.replaceChildren(); video.load(); if (opener) opener.focus(); });
})();
