// node src/build.mjs          index.html, en.html 만들기
// node src/build.mjs --pdf    PDF 네 개까지 만들기 (컴퓨터에 깔린 크롬을 씀)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { years, updated, person, rows, sections, bio, photo, film, quote, quoteFrom } from './cv.mjs';
import { letters } from './name.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const hash = f => crypto.createHash('sha1').update(fs.readFileSync(path.join(root, f))).digest('hex').slice(0, 8);
const site = 'https://emelmusekor.github.io/CV/';
const ys = Array.from({ length: years.to - years.from + 1 }, (_, i) => years.from + i);

const ui = {
  title: ['김도용 | Curriculum Vitae', 'Doyong Kim | Curriculum Vitae'],
  desc: ['인천석정초등학교 교사, 가천대학교 교육대학원 AI융합전공 겸임교수 김도용의 논문, 저서, 비버챌린지 문항, 강의와 연수 이력.', 'Curriculum vitae of Doyong Kim, primary school teacher and adjunct professor of AI convergence education in Korea: papers, books, Bebras tasks, teaching and service.'],
  pdf: ['PDF', 'PDF'],
  map: ['연도별 활동', 'Work by year'],
  hint: ['검은 칸은 활동한 해, 숫자는 그해 실적 수', 'Black squares: active years. Numbers: works that year.'],
  all: ['전체', 'Full'],
  pick: ['대표 실적', 'Selected'],
  view: ['보기', 'View'],
  key: ['대표 실적', 'Selected work'],
  cite: ['인용 복사', 'Copy citation'],
  copy: ['복사', 'Copy'],
  done: ['복사했습니다', 'Copied'],
  now: ['현재', 'present'],
  wip: ['집필 중', 'In preparation'],
  more: [n => ` 외 ${n}건`, n => ` and ${n} more`],
  cell: [(t, y, n) => `${t} ${y}년${n ? ` ${n}건` : ''}`, (t, y, n) => `${t} ${y}${n ? `, ${n}` : ''}`],
  upd: [d => `${d} 고침`, d => `Updated ${d}`],
  bio: ['소개글', 'Biography'],
  face: ['김도용', 'Portrait of Doyong Kim'],
  lang: ['언어', 'Language'],
  months: [['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'], ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']],
  times: [n => `${n}회`, n => (n === 1 ? '1 session' : `${n} sessions`)],
  cases: [n => `${n}건`, n => (n === 1 ? '1 item' : `${n} items`)],
  open: ['펼치기', 'Show'],
  shut: ['접기', 'Hide'],
  openAll: ['모두 펼치기', 'Show all'],
  shutAll: ['모두 접기', 'Hide all'],
  logHint: ['숫자는 그달 강의 횟수', 'Sessions per month'],
  play: ['재생', 'Play'],
  stop: ['멈추기', 'Pause'],
  again: ['다시 보기', 'Play again'],
  sheet: ['한 장으로 보기', 'See it on one sheet'],
  vol: [n => `${n}권`, n => `Vol. ${n}`],
  caseHint: ['숫자는 그달에 시작한 건수', 'Items by starting month'],
};
export const pdfName = [['kim-doyong-cv.pdf', 'kim-doyong-cv-selected.pdf'], ['doyong-kim-cv-en.pdf', 'doyong-kim-cv-en-selected.pdf']];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// 낫표는 글자 폭의 절반이 빈칸이라 그 빈칸을 없앤다
const nat = s => s.replace(/[「『]/g, '<span class="lb">$&</span>').replace(/[」』]/g, '<span class="rb">$&</span>');
const rich = s => nat(esc(s)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/\d{4}-KR-\d\d/g, '<span class="nw">$&</span>');
const from = y => (Array.isArray(y) ? y[0] : y);
const to = y => (Array.isArray(y) ? (y[1] ?? years.to) : y);
// n 이 { 2019: 2, 2020: 1 } 처럼 적혀 있으면 해마다 다른 개수로 센다
const count = (i, y) => (i.n && typeof i.n === 'object' ? i.n[y] ?? 0 : i.n ?? (Array.isArray(i.y) ? 0 : 1));
// 기록 한 줄(d: 날짜들)을 다른 항목과 같은 모양으로 바꾼다. 강의는 하루가 1회, one 이 붙은 묶음은 한 줄이 1건
const days = r => r.d.trim().split(/\s+/);
const rec = (g, r) => ({ ...r, row: g.row, n: g.one ? 1 : days(r).length });
const itemsOf = g => [...(g.items || []), ...(g.log || []).map(r => rec(g, r))];
const all = sections.flatMap(s => s.groups.flatMap(itemsOf));

function page(L) {
  const T = v => (Array.isArray(v) ? v[L] : v) ?? '';
  const lang = ['ko', 'en'][L];
  const dash = L ? '–' : '~';
  const span = y => (Array.isArray(y) ? `${y[0]}${dash}${y[1] ?? T(ui.now)}` : (y ?? ''));

  // 이름 칸
  const word = L ? letters('DOYONGKIM', { speed: 11500, gap: 0.02 }) : letters('김도용', { speed: 5200, gap: 0.035 });
  const blank = '<span class="cell"></span>'.repeat(L ? 3 : 0);
  const name = `<h1 class="name${L ? ' latin' : ''}" id="name"><span class="vh">${T(person.name)}</span>${word.cells.join('')}${blank}</h1>`;

  // 연도표
  const tr = rows.map(r => {
    const mine = all.filter(i => i.row === r.id && i.y);
    const tds = ys.map((y, c) => {
      const act = mine.filter(i => from(i.y) <= y && y <= to(i.y));
      if (!act.length) return '<td role="cell"></td>';
      const n = act.reduce((a, i) => a + count(i, y), 0);
      const wip = act.every(i => i.wip); // 모두 집필 중인 책이면 앞에 한 번만 적는다
      const list = [...act].sort((a, b) => (count(b, y) ? 1 : 0) - (count(a, y) ? 1 : 0)).map(i => T(i.t) + (i.wip && !wip ? `${L ? ' ' : ''}(${T(ui.wip).toLowerCase()})` : ''));
      const say = (wip ? T(ui.wip) + ': ' : '') + list.slice(0, 2).join(', ') + (list.length > 2 ? T(ui.more)(list.length - 2) : '');
      return `<td role="cell" class="on" style="--c:${c}"><a href="#${r.to}" data-row="${r.id}" data-year="${y}" data-say="${esc(say)}" aria-label="${esc(T(ui.cell)(T(r.t), y, n))}">${n || ''}</a></td>`;
    }).join('');
    return `<tr role="row"><th role="rowheader" scope="row"><a href="#${r.to}">${esc(T(r.t))}</a></th>${tds}<td role="cell" class="say"><span>${nat(esc(T(r.say)))}</span></td></tr>`;
  }).join('\n');
  const map = `<section class="map" aria-label="${T(ui.map)}" style="--w:${Math.max(0, word.end - 0.9).toFixed(2)}s">
<table role="table">
<colgroup><col class="c-t">${ys.map(() => '<col class="c-y">').join('')}<col class="c-s"></colgroup>
<thead role="rowgroup"><tr role="row"><td role="cell"></td>${ys.map(y => `<th role="columnheader" scope="col" data-y="${y}"><span class="cc">${String(y).slice(0, 2)}</span>${String(y).slice(2)}</th>`).join('')}<td role="cell" class="hint">${T(ui.hint)}</td></tr></thead>
<tbody role="rowgroup">
${tr}
</tbody>
</table>
</section>`;

  // 집필 중인 책 영상: 영상의 모눈 한 칸이 연도표 한 칸과 같은 크기
  const file = film.src[L], ext = f => `${f}?v=${hash(f)}`;
  const books = all.filter(i => i.wip && i.row === 'books');
  const reel = !fs.existsSync(path.join(root, file + '.mp4')) ? '' : `<section class="film" id="film">
<h2>${esc(T(film.t))}</h2>
<video class="reel" width="1154" height="1442" poster="${ext(file + '.webp')}" preload="none" muted playsinline controls aria-label="${esc(T(film.label))}"><source src="${ext(file + '.mp4')}" type="video/mp4"></video>
<div class="note">
<p class="name-s">${esc(T(film.name))}</p>
<ol class="vols">${books.map((b, i) => `<li><span>${T(ui.vol)(i + 1)}</span>${esc(T(b.t))}</li>`).join('')}</ol>
<p class="by">${esc(T(books[0].r))}</p>
<div class="ctl">
<div class="pages" data-all="${film.at[L][9]}" style="background-image:url(${ext(file + '-map.webp')})">${film.pages.map((g, i) => `<button type="button" data-t="${film.at[L][i]}" title="${esc(T(g))}" aria-label="${esc(T(g))}"></button>`).join('')}<i class="eye"></i></div>
<p class="acts"><button type="button" class="act play" data-play="${T(ui.play)}" data-stop="${T(ui.stop)}" data-again="${T(ui.again)}">${T(ui.play)}</button><a class="act" href="${ext(file + '-sheet.png')}">${T(ui.sheet)}</a></p>
</div>
</div>
</section>
`;

  // 목록
  const item = (i, prev) => {
    const y = span(i.y); const same = prev !== undefined && y === prev && !Array.isArray(i.y);
    const href = i.url || (i.doi && `https://doi.org/${i.doi}`);
    const t = href ? `<a href="${esc(href)}">${rich(T(i.t))}</a>` : rich(T(i.t));
    const doi = i.doi ? ` <span class="doi">https://doi.org/${esc(i.doi)}</span>` : '';
    const cite = i.cite ? `<button type="button" class="cite" data-copy="${esc(T(i.cite))}">${T(ui.cite)}</button>` : '';
    const at = i.y ? ` data-row="${i.row || ''}" data-a="${from(i.y)}" data-b="${to(i.y)}"` : '';
    const cls = ['it', i.key && 'key', i.core && 'core'].filter(Boolean).join(' ');
    const foreign = l => (l && l !== lang ? ` lang="${l}"` : '');
    return `<li class="${cls}"${at}><span class="y${same ? ' same' : ''}">${y}</span><div class="m"><p class="t"${foreign(i.tl)}>${i.key ? `<span class="vh">${T(ui.key)} </span>` : ''}${t}</p>${i.d || doi ? `<p class="d"${foreign(i.dl)}>${rich(T(i.d))}${doi}</p>` : ''}</div><div class="r">${i.r ? `<span>${esc(T(i.r))}</span>` : ''}${cite}</div></li>`;
  };
  // 강의 기록과 심사·자문 기록: 한 해가 한 줄, 한 달이 한 칸. 줄을 누르면 그해 목록이 펼쳐진다
  const md = v => {
    const [m, d] = v.split('-').map(Number);
    if (L) return `${d ? d + ' ' : ''}${ui.months[1][m - 1]}`;
    return d ? `${String(m).padStart(2, '0')}.${String(d).padStart(2, '0')}` : `${m}월`;
  };
  const log = g => {
    const unit = T(g.one ? ui.cases : ui.times);
    const list = [...new Set(g.log.map(r => r.y))].sort((a, b) => b - a).map(y => {
      const mine = g.log.filter(r => r.y === y).sort((a, b) => days(b)[0].localeCompare(days(a)[0]));
      const by = Array(12).fill(0);
      mine.forEach(r => (g.one ? days(r).slice(0, 1) : days(r)).forEach(d => { by[+d.slice(0, 2) - 1]++; }));
      const n = by.reduce((a, b) => a + b, 0);
      const lis = mine.map(r => {
        const D = days(r), a = md(D[0]), b = md(D[D.length - 1]);
        const right = [!g.one && D.length > 1 ? unit(D.length) : '', esc(T(r.r))].filter(Boolean).join(', ');
        return `<li class="it rec" data-row="${g.row}" data-a="${y}" data-b="${y}" data-n="${g.one ? 1 : D.length}"><span class="y">${a === b ? a : (L && a.includes(' ') && b.endsWith(a.split(' ')[1]) ? a.split(' ')[0] : a) + dash + b}</span><div class="m"><p class="t">${rich(T(r.t))}</p>${r.p ? `<p class="d">${rich(T(r.p))}</p>` : ''}</div><div class="r">${right ? `<span>${right}</span>` : ''}</div></li>`;
      }).join('\n');
      const cells = by.map(v => `<span class="${v ? 'mo on' : 'mo'}" aria-hidden="true">${v || ''}</span>`).join('');
      return `<details class="yr" data-year="${y}"><summary><span class="y">${y}</span>${cells}<span class="n"><b>${unit(n)}</b> <span class="u"><span class="o">${T(ui.open)}</span><span class="c">${T(ui.shut)}</span></span></span></summary>\n<ol class="list">\n${lis}\n</ol></details>`;
    }).join('\n');
    const head = ui.months[L].map((m, i) => `<span class="mo" aria-hidden="true">${L ? m : i + 1}</span>`).join('');
    return `<div class="log"><div class="mos"><button type="button" class="act every" data-open="${T(ui.openAll)}" data-shut="${T(ui.shutAll)}">${T(ui.openAll)}</button>${head}<span class="hint">${T(g.one ? ui.caseHint : ui.logHint)}</span></div>\n${list}</div>`;
  };
  const shelf = s => (s ? `<ul class="shelf ${s.kind}">${s.list.map(b => `<li><a href="${esc(b.url)}"><img src="img/${b.img}" alt="${esc(T(b.alt))}"></a></li>`).join('')}</ul>\n` : '');
  const body = sections.map(s => {
    const groups = s.groups.map(g => {
      let prev; const lis = (g.items || []).map(i => { const h = item(i, prev); prev = span(i.y); return h; }).join('\n');
      // 대표 실적만 볼 때는 강의 기록만 남기고 심사·자문 기록은 숨긴다
      const some = (g.log && !g.one) || (g.items || []).some(i => i.key || i.core);
      return `<div class="g${some ? '' : ' none'}">\n${g.t ? `<h3>${esc(T(g.t))}</h3>\n` : ''}${shelf(g.shelf)}${lis ? `<ol class="list">\n${lis}\n</ol>\n` : ''}${g.log ? log(g) + '\n' : ''}</div>`;
    }).join('\n');
    return `<section class="sec" id="${s.id}">\n<h2>${esc(T(s.t))}</h2>\n<div class="in">\n${shelf(s.shelf)}${groups}\n</div>\n</section>`;
  }).join('\n\n');

  const bios = `<section class="sec" id="bio">
<h2>${T(ui.bio)}</h2>
<div class="in"><ol class="list">
${bio.map(b => `<li class="it core"><span class="y">${esc(T(b.t))}</span><p class="m">${nat(esc(T(b.x)))}</p><div class="r"><button type="button" class="act" data-copy="${esc(T(b.x))}">${T(ui.copy)}</button></div></li>`).join('\n')}
<li class="it core shot"><span class="y">${T(photo.t)}</span><p class="m"><img src="${photo.url}" alt="${T(ui.face)}" loading="lazy" width="1335" height="1304"></p><div class="r"><a class="act" href="${photo.url}" download="${L ? 'doyong-kim.png' : '김도용.png'}">${T(photo.get)}</a></div></li>
</ol></div>
</section>`;

  const ld = {
    '@context': 'https://schema.org', '@type': 'Person', name: '김도용', alternateName: 'Doyong Kim', url: site,
    image: site + 'img/portrait.jpg', jobTitle: T(person.posts[0]),
    affiliation: [{ '@type': 'School', name: '인천석정초등학교' }, { '@type': 'CollegeOrUniversity', name: '가천대학교' }],
    sameAs: person.links.filter(l => l.url.startsWith('http')).map(l => l.url),
  };
  const here = site + (L ? 'en.html' : '');
  return `<!DOCTYPE html>
<!-- 이 파일은 src/cv.mjs 의 내용으로 만들어집니다. 고칠 때는 src/cv.mjs 를 고치고 node src/build.mjs --pdf 를 실행합니다. -->
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${T(ui.title)}</title>
<meta name="description" content="${T(ui.desc)}">
<link rel="canonical" href="${here}">
<link rel="alternate" hreflang="ko" href="${site}">
<link rel="alternate" hreflang="en" href="${site}en.html">
<meta property="og:type" content="profile">
<meta property="og:url" content="${here}">
<meta property="og:title" content="${T(ui.title)}">
<meta property="og:description" content="${esc(person.posts.map(T).join(', '))}">
<meta property="og:image" content="${site}img/share-${lang}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="img/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="img/icon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;600&display=swap">
<link rel="stylesheet" href="styles.css?v=${hash('styles.css')}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<div class="sheet">
<div class="bar">
<nav aria-label="${T(ui.lang)}"><a href="./" lang="ko" hreflang="ko"${L ? '' : ' aria-current="page"'}>한국어</a><a href="en.html" lang="en" hreflang="en"${L ? ' aria-current="page"' : ''}>English</a></nav>
<div class="tool"><div class="view" role="group" aria-label="${T(ui.view)}"><button type="button" data-view="all" aria-pressed="true">${T(ui.all)}</button><button type="button" data-view="pick" aria-pressed="false">${T(ui.pick)}</button></div><a id="pdf" href="${pdfName[L][0]}" data-all="${pdfName[L][0]}" data-pick="${pdfName[L][1]}">${T(ui.pdf)}</a></div>
</div>
<header class="hero">
${name}
<div class="cell next"><p lang="${L ? 'ko' : 'en'}">${T(person.other)}</p><p lang="en">Curriculum Vitae</p></div>
<img class="face" src="img/portrait.jpg" alt="${T(ui.face)}" width="1152" height="1008">
<div class="who">
${person.posts.map(p => `<p class="post">${esc(T(p))}</p>`).join('\n')}
<p class="field">${esc(T(person.field))}</p>
<p class="links">${person.links.map(l => `<a href="${esc(l.url)}">${esc(l.t)}</a>`).join('')}</p>
</div>
</header>
${map}
${reel}<main>
${body}

${bios}
</main>
<footer><blockquote><p>${esc(T(quote))}</p><cite>${esc(T(quoteFrom))}</cite></blockquote><p class="upd">${T(ui.upd)(T(updated))}</p></footer>
</div>
<script>const DONE=${JSON.stringify(T(ui.done))};</script>
<script src="app.js?v=${hash('app.js')}"></script>
</body>
</html>
`;
}
fs.writeFileSync(path.join(root, 'index.html'), page(0));
fs.writeFileSync(path.join(root, 'en.html'), page(1));
console.log('항목', all.length, '| 대표', all.filter(i => i.key).length, '| index.html', fs.statSync(path.join(root, 'index.html')).size, '| en.html', fs.statSync(path.join(root, 'en.html')).size);

if (process.argv.includes('--pdf')) {
  const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find(p => fs.existsSync(p));
  if (!chrome) { console.log('크롬을 찾지 못해 PDF는 만들지 않음'); process.exit(1); }
  // 크롬 하나를 화면 없이 띄워 네 개를 차례로 뽑는다
  const base = process.env.CV_TMP || ['D:/claude_tmp', os.tmpdir()].find(p => fs.existsSync(p));
  // 지난번에 쓰고 남은 임시 폴더를 지우고 새 폴더로 시작한다
  for (const d of fs.readdirSync(base)) if (/^cvpdf-/.test(d)) try { fs.rmSync(path.join(base, d), { recursive: true, force: true }); } catch {}
  const prof = fs.mkdtempSync(path.join(base, 'cvpdf-'));
  const proc = spawn(chrome, ['--headless=new', '--disable-gpu', '--mute-audio', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${prof}`, 'about:blank'], { stdio: 'ignore' });
  let pid = 0;
  // 파일 속성의 작성자 자리에 이름을 넣는다. 파일 안의 위치가 바뀌지 않게 길이를 똑같이 맞춘다
  const author = buf => {
    const s = buf.toString('latin1'), i = s.indexOf('/Creator ('); if (i < 0) return buf;
    let j = i + 10; while (s[j] !== ')' || s[j - 1] === '\\') j++;
    return Buffer.from(s.slice(0, i) + `/Creator (${person.name[1]}) /Author (${person.name[1]})`.padEnd(j + 1 - i) + s.slice(j + 1), 'latin1');
  };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const limit = setTimeout(() => { proc.kill(); console.log('PDF를 제때 만들지 못함'); process.exit(1); }, 70000);
  try {
    const portFile = path.join(prof, 'DevToolsActivePort');
    while (!fs.existsSync(portFile) || !fs.readFileSync(portFile, 'utf8').includes('\n')) await wait(100);
    const [port, wsPath] = fs.readFileSync(portFile, 'utf8').split('\n');
    const ws = new WebSocket(`ws://127.0.0.1:${port}${wsPath.trim()}`);
    await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
    let id = 0; const wanted = new Map();
    ws.onmessage = e => { const m = JSON.parse(e.data); if (wanted.has(m.id)) { wanted.get(m.id)(m); wanted.delete(m.id); } };
    const call = (method, params, sessionId) => new Promise((ok, no) => { wanted.set(++id, m => m.error ? no(new Error(method + ' ' + m.error.message)) : ok(m.result)); ws.send(JSON.stringify({ id, method, params, sessionId })); });
    pid = (await call('SystemInfo.getProcessInfo')).processInfo.find(p => p.type === 'browser')?.id;
    for (const L of [0, 1]) for (const v of [0, 1]) {
      const url = pathToFileURL(path.join(root, ['index.html', 'en.html'][L])).href + (v ? '?view=selected' : '');
      const { targetId } = await call('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await call('Target.attachToTarget', { targetId, flatten: true });
      await call('Emulation.setEmulatedMedia', { media: 'print' }, sessionId);
      await call('Page.navigate', { url }, sessionId);
      // 글꼴과 그림이 모두 들어온 뒤에 뽑는다
      const ready = await call('Runtime.evaluate', { awaitPromise: true, returnByValue: true, expression: `(async () => {
        while (document.readyState !== 'complete' || location.href === 'about:blank') await new Promise(r => setTimeout(r, 50));
        const imgs = [...document.images]; imgs.forEach(i => { i.loading = 'eager'; });
        await Promise.all(imgs.map(i => i.decode().catch(() => 0)));
        if (!document.documentElement.classList.contains('pick')) document.querySelectorAll('details').forEach(d => { d.open = true; });
        document.body.offsetHeight; await document.fonts.ready;
        return [...document.fonts].filter(f => f.status === 'loaded').length + '/' + imgs.filter(i => i.naturalWidth).length + '/' + imgs.length; })()` }, sessionId);
      const { data } = await call('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, generateDocumentOutline: true }, sessionId);
      const out = path.join(root, pdfName[L][v]); fs.writeFileSync(out, author(Buffer.from(data, 'base64')));
      console.log('PDF', pdfName[L][v], fs.statSync(out).size, '글꼴/그림', ready.result.value);
      await call('Target.closeTarget', { targetId });
    }
  } finally {
    clearTimeout(limit);
    // 여기서 띄운 크롬만 끝낸다
    for (const p of [pid, proc.pid]) try { process.kill(p); } catch {}
  }
  process.exit(0);
}
