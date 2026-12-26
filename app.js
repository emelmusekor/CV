(() => {
  const $ = (s, r = document) => r.querySelector(s); const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const map = $('.map'); const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 전체 / 대표 실적
  const show = v => {
    const pick = v === 'pick';
    document.documentElement.classList.toggle('pick', pick);
    $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.view === 'pick') === pick)));
    const pdf = $('#pdf'); pdf.href = pick ? pdf.dataset.pick : pdf.dataset.all;
    const u = new URL(location); pick ? u.searchParams.set('view', 'selected') : u.searchParams.delete('view');
    try { history.replaceState(null, '', u); } catch {}
  };
  if (new URLSearchParams(location.search).get('view') === 'selected') show('pick');
  $$('[data-view]').forEach(b => b.addEventListener('click', () => show(b.dataset.view)));

  // 연도표: 칸을 가리키면 그해 실적을 오른쪽에 보여 주고, 누르면 목록의 그 항목으로 간다
  let lit;
  const clear = () => {
    if (!lit) return;
    lit.say.innerHTML = lit.keep; lit.say.classList.remove('read'); lit.head.classList.remove('read'); lit = null;
  };
  const read = a => {
    clear();
    const say = $('.say span', a.closest('tr')); const head = $(`th[data-y="${a.dataset.year}"]`, map);
    lit = { say, head, keep: say.innerHTML };
    say.textContent = a.dataset.say; say.classList.add('read'); head.classList.add('read');
  };
  const cell = e => e.target.closest('a[data-say]');
  map.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') { const a = cell(e); a ? read(a) : clear(); } });
  map.addEventListener('pointerleave', clear);
  map.addEventListener('focusin', e => { const a = cell(e); if (a && a.matches(':focus-visible')) read(a); });
  map.addEventListener('focusout', clear);
  map.addEventListener('click', e => {
    const a = cell(e); if (!a) return;
    const y = +a.dataset.year;
    const hits = $$(`.it[data-row="${a.dataset.row}"]`).filter(i => +i.dataset.a <= y && y <= +i.dataset.b);
    if (!hits.length) return;
    e.preventDefault();
    // 강의 기록이 있으면 그해 목록을 펼쳐서 보여 준다
    const year = hits.map(i => i.closest('details')).find(Boolean); if (year) year.open = true;
    const goal = year ? hits.filter(i => year.contains(i)) : hits;
    if (goal.some(i => !i.offsetParent)) show('all');
    $$('.hit').forEach(i => i.classList.remove('hit'));
    (year ? $('summary', year) : goal[0]).scrollIntoView({ block: year ? 'start' : 'center', behavior: calm ? 'auto' : 'smooth' });
    requestAnimationFrame(() => goal.forEach(i => i.classList.add('hit')));
  });

  // 기록 모두 펼치기. 인쇄할 때는 모두 펼친다
  const years = $$('.yr');
  $$('.log').forEach(log => {
    const mine = $$('.yr', log), every = $('.every', log); const full = () => mine.every(d => d.open);
    every.addEventListener('click', () => { const v = !full(); mine.forEach(d => { d.open = v; }); });
    mine.forEach(d => d.addEventListener('toggle', () => { every.textContent = full() ? every.dataset.shut : every.dataset.open; }));
  });
  let was = [];
  addEventListener('beforeprint', () => { if (document.documentElement.classList.contains('pick')) return; was = years.filter(d => !d.open); was.forEach(d => { d.open = true; }); });
  addEventListener('afterprint', () => { was.forEach(d => { d.open = false; }); was = []; });

  // 영상: 화면에 들어오면 시작하고 벗어나면 멈춘다. 사람이 멈춘 뒤에는 저절로 시작하지 않는다
  const reel = $('.reel');
  if (reel) {
    const box = $('.film'), play = $('.play', box), sheet = $('.pages', box), pages = $$('button', sheet);
    const at = pages.map(b => +b.dataset.t), all = +sheet.dataset.all;
    let held = calm || !!(navigator.connection && navigator.connection.saveData);
    const tell = () => { play.textContent = play.dataset[reel.ended ? 'again' : reel.paused ? 'play' : 'stop']; };
    const start = () => { const p = reel.play(); if (p) p.catch(tell); };
    const flip = () => { held = !reel.paused; held ? reel.pause() : start(); };
    // 작은 공책의 빨간 네모가 지금 보이는 화면을 따라간다
    const follow = () => {
      const t = reel.currentTime + .05; let i = at.length - 1; while (i && t < at[i]) i--;
      sheet.style.setProperty('--c', i % 3); sheet.style.setProperty('--r', Math.floor(i / 3)); sheet.classList.toggle('whole', t >= all);
      pages.forEach((b, k) => { b.classList.toggle('seen', k <= i); if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    };
    const go = t => {
      const set = () => { reel.currentTime = t; };
      if (reel.readyState) set(); else reel.addEventListener('loadedmetadata', set, { once: true });
      held = false; start();
    };
    reel.controls = false; box.classList.add('live'); follow(); tell();
    ['play', 'pause', 'ended', 'seeked'].forEach(e => reel.addEventListener(e, tell));
    ['timeupdate', 'seeked', 'ended'].forEach(e => reel.addEventListener(e, follow));
    [reel, play].forEach(b => b.addEventListener('click', flip));
    pages.forEach((b, i) => b.addEventListener('click', () => go(at[i])));
    if ('IntersectionObserver' in window) {
      const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!held) reel.preload = 'auto'; near.disconnect(); } }, { rootMargin: '400px' });
      near.observe(reel);
      new IntersectionObserver(([e]) => {
        if (e.intersectionRatio >= .6) { if (!held && !reel.ended && reel.paused) start(); } else if (e.intersectionRatio < .25 && !reel.paused) reel.pause();
      }, { threshold: [0, .25, .6] }).observe(reel);
    }
  }

  // 이름을 누르면 다시 쓴다
  $('#name').addEventListener('click', e => { const h = e.currentTarget; h.classList.add('wait'); void h.offsetWidth; h.classList.remove('wait'); });

  // 복사
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch {
      const t = document.createElement('textarea'); t.value = b.dataset.copy; document.body.append(t); t.select(); document.execCommand('copy'); t.remove();
    }
    const keep = b.dataset.keep || (b.dataset.keep = b.textContent);
    b.textContent = DONE; b.classList.add('done'); clearTimeout(b.t); b.t = setTimeout(() => { b.textContent = keep; b.classList.remove('done'); }, 1600);
  });
})();
