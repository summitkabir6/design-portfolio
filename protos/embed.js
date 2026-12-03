/* Portfolio embed: shows only the phone of an original LockedIn prototype and fits it to the iframe.
   The prototype's own code and timings are untouched. Parent can send {click:'selector'} or {replay:true}. */
(() => {
  const file = location.pathname.split('/').pop();
  const hash = location.hash.slice(1);
  const CFG = {
    'motion.html': { sel: '#' + (hash || 'ig') + 'Phone', tab: hash || 'ig', css: '.ig-pct,.ig-tick,#igPhone .pct{display:none!important}' },
    'goals.html': { sel: '#phone', replay: '#play' },
    'flame.html': { sel: '#big' },
    'live.html': { sel: '#phone' },
    'friends.html': { sel: '#phone' },
    'locked.html': { sel: '#phone' },
    'effort.html': { sel: '#phone', css: '#phone{transform:none!important}.wrap{height:auto!important;width:auto!important}body{padding:0!important;min-height:0!important}' }
  }[file];
  if (!CFG) return;

  const st = document.createElement('style');
  st.textContent = 'html{overflow:hidden!important;background:transparent!important}body{overflow:visible!important;background:transparent!important;margin:0!important}' +
    'body{transform-origin:0 0!important;will-change:transform}';
  const bg = new URLSearchParams(location.search).get('bg');
  if (bg) st.textContent += `:root{color-scheme:light}html,body{background:${bg}!important}`;
  if (CFG.css) st.textContent += CFG.css;
  document.head.appendChild(st);

  const PAD = file === 'flame.html' ? 6 : 46;
  let target = null;

  function isolate() {
    target = document.querySelector(CFG.sel);
    if (!target) return false;
    let n = target;
    while (n && n.parentElement && n !== document.body) {
      for (const s of n.parentElement.children) {
        if (s !== n && !/^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(s.tagName)) s.style.setProperty('display', 'none', 'important');
      }
      n = n.parentElement;
      if (n && n !== document.body) { n.style.setProperty('background', 'transparent', 'important'); n.style.setProperty('box-shadow', 'none', 'important'); }
    }
    return true;
  }

  function fit() {
    if (!target) return;
    const b = document.body;
    b.style.transform = 'none';
    scrollTo(0, 0);
    const r = target.getBoundingClientRect(), bb = b.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const W = innerWidth, H = innerHeight;
    const k = Math.min(W / (r.width + PAD * 2), H / (r.height + PAD * 2));
    const tx = (W - k * r.width) / 2 - bb.left - k * (r.left - bb.left);
    const ty = (H - k * r.height) / 2 - bb.top - k * (r.top - bb.top);
    b.style.transform = `translate(${tx}px,${ty}px) scale(${k})`;
  }

  function forceMotionOn() {
    document.querySelectorAll('#rm,#rmT').forEach(c => {
      if (c.checked) { c.checked = false; c.dispatchEvent(new Event('change', { bubbles: true })); }
    });
  }

  function start() {
    forceMotionOn();
    if (CFG.tab) { const t = document.querySelector(`button[data-t="${CFG.tab}"]`); if (t) t.click(); }
    if (!isolate()) { setTimeout(start, 200); return; }
    [0, 80, 400, 1200, 2500].forEach(d => setTimeout(fit, d));
    if (document.fonts) document.fonts.ready.then(fit);
  }

  addEventListener('resize', () => setTimeout(fit, 0));
  addEventListener('message', e => {
    const d = e.data || {};
    if (d.click) { const el = document.querySelector(d.click); if (el) el.click(); setTimeout(fit, 60); }
    if (d.replay && CFG.replay) { const el = document.querySelector(CFG.replay); if (el) el.click(); }
    parent.postMessage({ ack: true }, '*');
  });

  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();
