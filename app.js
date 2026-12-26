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
    lit.say.textContent = lit.keep; lit.say.classList.remove('read'); lit.head.classList.remove('read'); lit = null;
  };
  const read = a => {
    clear();
    const say = $('.say span', a.closest('tr')); const head = $(`th[data-y="${a.dataset.year}"]`, map);
    lit = { say, head, keep: say.textContent };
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
    if (hits.some(i => !i.offsetParent)) show('all');
    $$('.hit').forEach(i => i.classList.remove('hit'));
    hits[0].scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    requestAnimationFrame(() => hits.forEach(i => i.classList.add('hit')));
  });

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
