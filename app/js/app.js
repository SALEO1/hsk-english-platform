/* HSK 1→3 platform — vanilla JS, no build step. */
(() => {
'use strict';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];

// Two courses share this app: 'zh' (Chinese, HSK) and 'en' (English). Switching reloads the page.
const COURSES = window.COURSES || {};
// A link like ?course=dar opens that course directly (and remembers it).
const COURSE_ID = (() => {
  const q = new URLSearchParams(location.search).get('course');
  try { if (COURSES[q]) localStorage.setItem('course', q); const c = localStorage.getItem('course'); return COURSES[c] ? c : 'zh'; }
  catch { return COURSES[q] ? q : 'zh'; }
})();
const C = COURSES[COURSE_ID];
const IS_ZH = COURSE_ID === 'zh';
const IS_DAR = COURSE_ID === 'dar'; // Darija for Chinese speakers (interface in Chinese, see i18n-zh.js)
const HANDWRITE = IS_ZH || IS_DAR;
const { LESSONS, OUTLINE } = C;
const TONE_SET = C.TONE_SET || [];
const lessonById = id => LESSONS.find(l => l.id === id);

/* ---------------- progress (localStorage) ---------------- */
const KEY = { zh: 'hsk-progress-v1', en: 'eng-progress-v1', dar: 'dar-progress-v1' }[COURSE_ID];
const progress = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
const save = () => localStorage.setItem(KEY, JSON.stringify(progress));
const lp = id => (progress[id] ||= { quiz: 0, listen: {}, respond: {}, chars: {} });
function isDone(id) { const p = progress[id]; return !!p && p.quiz >= 80; }

/* ---------------- speech: TTS ---------------- */
const state = { slow: false, lesson: null, tab: 'learn', lang: localStorage.getItem('hsk-lang') || 'both' };

/* ---------------- translations: Darija / English / both ---------------- */
function trPair(ar, en) {
  if (state.lang === 'en' && en) return `<span class="en only">${esc(en)}</span>`;
  if (state.lang === 'both' && en) return `${esc(ar)}<span class="en">${esc(en)}</span>`;
  return esc(ar);
}
const tr = o => trPair(o.ar, o.en);
let zhVoice = null;
function loadVoices() {
  const vs = speechSynthesis.getVoices();
  const pre = C.lang.slice(0, 2), full = new RegExp('^' + C.lang.replace('-', '[-_]'), 'i');
  const zh = vs.filter(v => v.lang.toLowerCase().startsWith(pre));
  zhVoice = zh.find(v => full.test(v.lang) && /natural|online|xiaoxiao|aria|jenny|google/i.test(v.name))
         || zh.find(v => full.test(v.lang)) || zh[0] || null;
  const b = $('#voiceBadge');
  if (zhVoice) { b.textContent = '🔊 ' + zhVoice.name.replace(/Microsoft |Google /, '').slice(0, 28); b.className = 'voice-badge'; b.title = zhVoice.name; }
  else if (vs.length) { b.textContent = IS_ZH ? '⚠️ ما كاينش صوت شينوي' : IS_DAR ? '⚠️ 没有阿拉伯语语音' : '⚠️ ما كاينش صوت إنگليزي'; b.className = 'voice-badge warn'; }
}
if ('speechSynthesis' in window) { speechSynthesis.onvoiceschanged = loadVoices; loadVoices(); setTimeout(loadVoices, 800); }

function speak(text, rate, pitch = 1) {
  return new Promise(res => {
    if (!('speechSynthesis' in window)) return res();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = C.lang;
    if (zhVoice) u.voice = zhVoice;
    u.rate = rate ?? (state.slow ? 0.55 : 0.85);
    u.pitch = pitch;
    u.onend = u.onerror = () => res();
    setTimeout(() => speechSynthesis.speak(u), 30);
  });
}

/* ---------------- speech: recognition ---------------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen() {
  return new Promise((res, rej) => {
    if (!SR) return rej('unsupported');
    const r = new SR();
    r.lang = C.lang; r.interimResults = false; r.maxAlternatives = 5;
    let got = false;
    r.onresult = e => { got = true; res([...e.results[0]].map(a => a.transcript)); };
    r.onerror = e => rej(e.error);
    r.onend = () => { if (!got) res([]); };
    r.start();
  });
}

/* ---------------- answer checking ---------------- */
const normHz = s => String(s).toLowerCase().replace(/[\s，。！？、,.!?~…'’"“”：:；;-]/g, '');
const normPy = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/v/g, 'u').replace(/[^a-z]/g, '');
function accepts(item, answer) {
  const h = normHz(answer), p = normPy(answer);
  if (h && item.ok.some(k => h.includes(normHz(k)))) return true;
  return !!p && (item.okPy || []).some(k => p.includes(k));
}
// character-level similarity for "repeat after me"
function similarity(target, heard) {
  const t = [...normHz(target)], h = [...normHz(heard)];
  if (!t.length) return 0;
  const pool = [...h]; let hit = 0;
  for (const c of t) { const i = pool.indexOf(c); if (i >= 0) { hit++; pool.splice(i, 1); } }
  return Math.round(100 * hit / Math.max(t.length, h.length));
}

/* ---------------- tone curve svg ---------------- */
function toneSvg(t, w = 54, h = 34) {
  const y = v => h - 3 - (v - 1) * (h - 6) / 4;
  const pts = { 1: [[5, 5]], 2: [[3, 5]], 3: [[2, 1, 4]], 4: [[5, 1]] }[t][0];
  const step = (w - 10) / (pts.length - 1);
  const d = pts.map((v, i) => `${i ? 'L' : 'M'}${5 + i * step},${y(v)}`).join(' ');
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><path d="${d}" fill="none" stroke="#c8372d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

/* ================= WRITING PAD (stylus / pen / mouse / finger) ================= */
// host gets a canvas with a 田 grid per character cell. Pen pressure changes the line width.
function makePad(host, opts = {}) {
  const cells = Math.max(1, opts.cells || 1);
  let ghostText = opts.ghost || '', showGhost = false;
  host.innerHTML = `
    <canvas class="pad"></canvas>
    <div class="row pad-tools">
      <button class="btn" data-pad="undo">↩ رجع خط</button>
      <button class="btn" data-pad="clear">🗑 مسح</button>
      ${opts.noGhost ? '' : '<label class="row" style="gap:4px"><input type="checkbox" data-pad="ghost"> 👻 بين الحرف خفيف من تحت</label>'}
    </div>`;
  const cv = $('canvas', host), ctx = cv.getContext('2d');
  const avail = Math.max(220, host.clientWidth || 600);
  const cell = Math.min(opts.size || 340, Math.floor(avail / cells));
  const W = cell * cells, H = cell, dpr = window.devicePixelRatio || 1;
  cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
  ctx.scale(dpr, dpr);
  const strokes = []; let cur = null, penSeen = false;

  function grid() {
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#f0c8c3'; ctx.lineWidth = 1; ctx.setLineDash([5, 5]);
    for (let i = 0; i < cells; i++) {
      const x = i * cell; ctx.beginPath();
      ctx.moveTo(x + cell / 2, 0); ctx.lineTo(x + cell / 2, H);
      ctx.moveTo(x, H / 2); ctx.lineTo(x + cell, H / 2);
      ctx.moveTo(x, 0); ctx.lineTo(x + cell, H);
      ctx.moveTo(x + cell, 0); ctx.lineTo(x, H);
      ctx.stroke();
    }
    ctx.setLineDash([]); ctx.strokeStyle = '#c8372d'; ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, W - 2, H - 2);
    for (let i = 1; i < cells; i++) { ctx.beginPath(); ctx.moveTo(i * cell, 0); ctx.lineTo(i * cell, H); ctx.stroke(); }
    if (showGhost && ghostText) {
      ctx.fillStyle = 'rgba(0,0,0,.13)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (opts.arabic) { ctx.font = `${Math.round(cell * 0.62)}px "Amiri","Traditional Arabic","Arial",sans-serif`; ctx.direction = 'rtl'; ctx.fillText(ghostText, W / 2, H / 2); }
      else {
      ctx.font = `${Math.round(cell * 0.78)}px "KaiTi","STKaiti","Microsoft YaHei","Noto Sans SC",sans-serif`;
      [...ghostText].slice(0, cells).forEach((ch, i) => ctx.fillText(ch, i * cell + cell / 2, H / 2 + cell * 0.03));
      }
    }
  }
  const width = p => Math.max(2.5, cell * 0.032 * (0.35 + p * 1.3));
  function seg(a, b) {
    ctx.strokeStyle = '#1f1d1a'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineWidth = width(b.p); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  function drawStroke(s) {
    if (s.length === 1) { ctx.fillStyle = '#1f1d1a'; ctx.beginPath(); ctx.arc(s[0].x, s[0].y, width(s[0].p) / 2, 0, 7); ctx.fill(); }
    for (let i = 1; i < s.length; i++) seg(s[i - 1], s[i]);
  }
  const redraw = () => { grid(); strokes.forEach(drawStroke); };
  const pt = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, p: e.pointerType === 'mouse' ? 0.5 : (e.pressure || 0.5) }; };

  cv.addEventListener('pointerdown', e => {
    if (e.pointerType === 'pen') penSeen = true;
    if (e.pointerType === 'touch' && penSeen) return;   // palm rejection once a pen was used
    e.preventDefault(); cv.setPointerCapture(e.pointerId);
    cur = [pt(e)]; strokes.push(cur); drawStroke(cur);
  });
  cv.addEventListener('pointermove', e => {
    if (!cur) return;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of (evs.length ? evs : [e])) { const p = pt(ev); seg(cur[cur.length - 1], p); cur.push(p); }
  });
  const end = () => { cur = null; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  cv.addEventListener('contextmenu', e => e.preventDefault());
  $('[data-pad="undo"]', host).onclick = () => { strokes.pop(); redraw(); };
  $('[data-pad="clear"]', host).onclick = () => { strokes.length = 0; redraw(); };
  const g = $('[data-pad="ghost"]', host);
  if (g) g.onchange = () => { showGhost = g.checked; redraw(); };
  redraw();
  return {
    clear() { strokes.length = 0; redraw(); },
    setGhost(t) { ghostText = t; redraw(); },
    get count() { return strokes.length; },
  };
}

/* ================= SPACED REPETITION (so you don't forget) ================= */
const SRS_KEY = { zh: 'hsk-srs-v1', en: 'eng-srs-v1', dar: 'dar-srs-v1' }[COURSE_ID];
const srs = (() => { try { return JSON.parse(localStorage.getItem(SRS_KEY)) || { cards: {}, days: {} }; } catch { return { cards: {}, days: {} }; } })();
const saveSrs = () => localStorage.setItem(SRS_KEY, JSON.stringify(srs));
const DAY = 864e5;
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const WORDS = new Map();
LESSONS.forEach(l => l.words.forEach(w => { if (!WORDS.has(w.hz)) WORDS.set(w.hz, { ...w, lesson: l.id }); }));

function addToDeck(words) {
  let n = 0;
  for (const w of words) if (!srs.cards[w.hz]) { srs.cards[w.hz] = { due: Date.now(), ivl: 0, ease: 2.5, reps: 0, lapses: 0, added: dayKey() }; n++; }
  if (n) saveSrs();
  return n;
}
const dueList = () => Object.entries(srs.cards).filter(([hz, c]) => c.due <= Date.now() && WORDS.has(hz)).sort((a, b) => a[1].due - b[1].due).map(([hz]) => hz);
// grade: 0 = عاود (forgot), 1 = صعيب, 2 = مزيان, 3 = ساهل  → next interval in days
function nextIvl(c, g) {
  if (g === 0) return 0;
  if (g === 1) return c.reps === 0 ? 0.5 : Math.max(1, Math.round(c.ivl * 1.2));
  if (g === 2) return c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.round(c.ivl * c.ease);
  return c.reps === 0 ? 3 : Math.round(c.ivl * c.ease * 1.3);
}
function grade(hz, g) {
  const c = srs.cards[hz], ivl = nextIvl(c, g);
  if (g === 0) { c.lapses++; c.reps = 0; c.ease = Math.max(1.3, c.ease - 0.2); c.due = Date.now() + 60e3; }
  else { if (g === 1) c.ease = Math.max(1.3, c.ease - 0.15); if (g === 3) c.ease += 0.15; c.reps++; c.due = Date.now() + ivl * DAY; }
  c.ivl = ivl;
  srs.days[dayKey()] = (srs.days[dayKey()] || 0) + 1;
  saveSrs();
}
const ivlText = d => d === 0 ? 'دابا' : d < 1 ? 'غدا' : d < 30 ? `${d} يوم` : `${Math.round(d / 30)} شهر`;
function streak() {
  const d = new Date(); let n = 0;
  if (!srs.days[dayKey(d)]) d.setDate(d.getDate() - 1);
  while (srs.days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

let reviewKeys = null;
function renderReview() {
  state.lesson = null; renderSidebar();
  const main = $('#main');
  if (!Object.keys(srs.cards).length) {
    main.innerHTML = `<h1>📚 المراجعة</h1><div class="card">ما زال ما كاينة حتى كلمة ف المراجعة. حل <b>📖 الدرس</b> ديال اليوم 1، والكلمات كيتزادو هنا بوحدهم.</div>`;
    return;
  }
  let queue = dueList(), again = [], done = 0, revealed = false, cur = null, pad = null;
  const show = () => {
    revealed = false;
    if (!queue.length && again.length) queue = again.splice(0);
    if (!queue.length) return finish();
    cur = queue.shift();
    const w = WORDS.get(cur), c = srs.cards[cur];
    // first time: read it. After that rotate read → listen → write, offset per word so the session is mixed
    const seed = [...cur].reduce((s, ch) => s + ch.charCodeAt(0), 0);
    const mode = c.reps === 0 && c.lapses === 0 ? 'read' : ['read', 'listen', 'write'][(seed + c.reps + c.lapses) % 3];
    const ask = {
      read: `<div class="zh rv-big">${w.hz}</div><p class="sub">شنو كتعني؟ وكيفاش كتنطق؟ گولها بصوت عالي قبل ما تشوف الجواب.</p>`,
      listen: `<button class="btn primary big" id="rvPlay">🔊 سمع</button><p class="sub">شنو سمعتي؟ شنو كتعني؟ وكيفاش كتكتب؟</p>`,
      write: HANDWRITE
        ? `<div class="rv-mean">${tr(w)}</div><div class="py" style="font-size:20px">${w.py}</div><p class="sub">كتبها بالستيلو ف المربع ✍️</p><div id="rvPad" style="display:flex;flex-direction:column;align-items:center"></div>`
        : `<div class="rv-mean">${tr(w)}</div><p class="sub">كتب الكلمة بالإنگليزية ✍️ (كيفاش كتتكتب بالضبط)</p><input id="rvSpell" class="spell-input" autocomplete="off" spellcheck="false" dir="ltr"><div id="rvSpellRes"></div>`,
    }[mode];
    main.innerHTML = `
      <div class="row" style="justify-content:space-between"><h1>📚 المراجعة</h1><span class="sub">باقي: ${queue.length + again.length + 1} · درتي: ${done} · 🔥 ${streak()}</span></div>
      <div class="card rv-card">
        <div class="sub" style="margin:0 0 8px">${{ read: '👁 قرا', listen: '🎧 سمع', write: '✍️ كتب' }[mode]}</div>
        ${ask}
        <div id="rvAnswer" hidden>
          <hr>
          <div class="zh rv-big" data-say="${esc(w.say || w.hz)}">${w.hz}</div>
          <div class="py" style="font-size:22px">${w.py}</div>
          <div class="rv-mean">${tr(w)}</div>
        </div>
        <div style="margin-top:18px">
          <button class="btn primary big" id="rvShow">👁 بين الجواب <small>(Space)</small></button>
          <div class="grade-btns" id="rvGrades" hidden>
            ${[['عاود', 'نسيتها'], ['صعيب', 'عقلت بزز'], ['مزيان', 'عقلت'], ['ساهل', 'بلا ما نفكر']].map(([a, b], g) =>
              `<button class="g${g}" data-grade="${g}"><b>${a}</b><small>${b}</small><small>⏱ ${ivlText(nextIvl(c, g))}</small><kbd>${g + 1}</kbd></button>`).join('')}
          </div>
        </div>
      </div>`;
    if (mode === 'listen') { $('#rvPlay').onclick = () => speak(w.say || w.hz); speak(w.say || w.hz); }
    if (mode === 'write' && HANDWRITE) pad = IS_DAR ? makePad($('#rvPad'), { cells: 2, size: 240, noGhost: true }) : makePad($('#rvPad'), { cells: [...w.hz].length, size: 300, noGhost: true });
    if (mode === 'write' && !HANDWRITE) { const si = $('#rvSpell'); si.focus(); si.onkeydown = e => { if (e.key === 'Enter') { e.stopPropagation(); reveal(); } }; }
    $('#rvShow').onclick = reveal;
    $$('[data-grade]').forEach(b => b.onclick = () => rate(+b.dataset.grade));
  };
  const reveal = () => {
    if (revealed) return; revealed = true;
    $('#rvAnswer').hidden = false; $('#rvShow').hidden = true; $('#rvGrades').hidden = false;
    const si = $('#rvSpell');
    if (si) { const ok = si.value.trim().toLowerCase() === WORDS.get(cur).hz.toLowerCase(); si.disabled = true; $('#rvSpellRes').innerHTML = `<div class="${ok ? 'ok' : 'bad'}" style="margin-top:8px">${ok ? '✅ مكتوبة صحيح' : '❌ الكتابة الصحيحة تحت'}</div>`; }
    const w = WORDS.get(cur); speak(w.say || w.hz);
  };
  const rate = g => {
    if (!revealed) return;
    grade(cur, g); done++;
    if (g === 0) again.push(cur);
    show();
  };
  const finish = () => {
    const next = Object.values(srs.cards).reduce((m, c) => Math.min(m, c.due), Infinity);
    const hrs = Math.max(0, Math.round((next - Date.now()) / 36e5));
    main.innerHTML = `<h1>📚 المراجعة</h1>
      <div class="card" style="text-align:center">
        ${MASCOT(done ? 'cheer' : 'happy', 130)}
        <div class="score">🎉 ${done}</div>
        <p>${done ? 'سالات المراجعة ديال دابا. الدماغ ديالك شكرك! 🧠' : 'ما كاين والو للمراجعة دابا.'}</p>
        <p class="sub">المراجعة الجاية: ${isFinite(next) ? (hrs < 1 ? 'من دابا شوية' : hrs < 24 ? `من دابا ${hrs} ساعة` : `من دابا ${Math.round(hrs / 24)} يوم`) : '—'} · 🔥 ${streak()} يوم متتابعين</p>
        <button class="btn primary" data-go="home">🏠 الرئيسية</button>
      </div>`;
    renderSidebar();
  };
  if (reviewKeys) document.removeEventListener('keydown', reviewKeys);
  reviewKeys = e => {
    if (location.hash !== '#review') return;
    if (e.target.closest?.('input,textarea,select')) return;
    if (e.code === 'Space') { e.preventDefault(); reveal(); }
    else if (/^[1-4]$/.test(e.key)) rate(+e.key - 1);
  };
  document.addEventListener('keydown', reviewKeys);
  show();
}

/* ================= MOCK EXAMS (official HSK format) ================= */
const EXAMS = window.EXAMS || [];
const LETTER = i => 'ABCDEF'[i];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const VOICE_PITCH = { '女': 1.3, '男': 0.75 };
let examTimer = null;
const examBest = () => (progress._exams ||= {});

async function playExamItem(it) {
  if (it.lines) for (const ln of it.lines) { await speak(ln.hz, 0.8, VOICE_PITCH[ln.who] || 1); await sleep(400); }
  else await speak(it.say, 0.8);
  if (it.q) { await sleep(700); await speak('问：' + it.q, 0.8); }
}
const optView = o => typeof o === 'string'
  ? `<span class="pic">${o}</span>`
  : `<span class="zh">${o.hz}</span><span class="py exam-py">${o.py}</span>`;
const itemText = it => it.lines ? it.lines.map(l => `${l.who}：${l.hz}`).join(' ') : (it.say || it.hz) + (it.q ? ` 问：${it.q}` : '');

function renderExamList() {
  state.lesson = null; renderSidebar();
  $('#main').innerHTML = `
    <h1>🏆 امتحانات تجريبية</h1>
    <p class="sub">بنفس الشكل ديال الامتحان الرسمي: الأجزاء، عدد الأسئلة، الوقت، والنقطة. <b>ولكن الأسئلة كتبتهم أنا، ماشي امتحان رسمي.</b> باش تعرف المستوى ديالك الحقيقي، دوز حتى الامتحانات الرسمية ديال chinesetest.cn ولا ديال الكتاب الرسمي.</p>
    ${EXAMS.map(e => {
      const best = examBest()[e.id];
      return `<div class="card row" style="justify-content:space-between">
        <div><h3 style="margin:0">${esc(e.title)}</h3>
          <span class="sub">40 سؤال · ${e.minutes} دقيقة · النجاح: ${e.pass}/200
          ${best != null ? ` · أحسن نقطة: <b style="color:${best >= e.pass ? 'var(--green)' : 'var(--bad)'}">${best}/200</b>` : ''}</span></div>
        <button class="btn primary" data-go="exam-${e.id}">ابدا ⟵</button>
      </div>`;
    }).join('')}
    <div class="note">💡 <b>إمتى تدوزو؟</b> هاد الامتحان فيه كاع الكلمات ديال HSK1، إذن دوزو ف الأسبوع 4 (اليوم 22–30). إلا دوزتيه دابا، غيعطيك فكرة على شنو باقي ليك.</div>`;
}

function renderExamIntro(e) {
  state.lesson = null; renderSidebar();
  clearInterval(examTimer);
  $('#main').innerHTML = `
    <h1>${esc(e.title)}</h1>
    <div class="card">
      <table>
        <tr><th>القسم</th><th>الأجزاء</th><th>الأسئلة</th><th>النقطة</th></tr>
        <tr><td>听力 السمع</td><td>4</td><td>1–20</td><td>100</td></tr>
        <tr><td>阅读 القراية</td><td>4</td><td>21–40</td><td>100</td></tr>
        <tr><th>المجموع</th><td></td><td>40 · ${e.minutes} دقيقة</td><th>200 · النجاح ${e.pass}</th></tr>
      </table>
      <h3>القواعد</h3>
      <ul>
        <li>ف السمع، <b>كل سؤال كتقدر تسمعو جوج مرات بالضبط</b>، بحال الامتحان الحقيقي.</li>
        <li>ف الحوارات، الصوت الرقيق هو <b>女</b> (مرا) والصوت الغليظ هو <b>男</b> (راجل).</li>
        <li>ملي تدوز للقراية، <b>ما تقدرش ترجع للسمع</b>.</li>
        <li>ملي يسالي الوقت، الامتحان كيتسلم بوحدو.</li>
        <li>ف الامتحان الرسمي ديال HSK1، الـ pinyin كيكون مكتوب. تقدر تخبيه إلا بغيتي تحدّي أكبر.</li>
      </ul>
      <label class="row" style="gap:6px;margin:12px 0"><input type="checkbox" id="hidePyExam"> خبّي الـ pinyin (أصعب)</label>
      <button class="btn primary big" id="startExam">▶ ابدا الامتحان</button>
    </div>`;
  $('#startExam').onclick = () => runExam(e, $('#hidePyExam').checked);
}

function runExam(e, hidePy) {
  const flat = []; // [{section, part, item, n}]
  e.sections.forEach((s, si) => s.parts.forEach(p => p.items.forEach(it => flat.push({ si, p, it, n: flat.length + 1 }))));
  const answers = {}, plays = {};
  let section = 0;
  const end = Date.now() + e.minutes * 60e3;

  const itemHtml = ({ p, it, n }) => {
    const ans = v => `<button class="ans" data-n="${n}" data-v="${v}">`;
    const play = `<button class="icon-btn exam-play" data-play="${n}" title="سمع">🔊<small>${2 - (plays[n] || 0)}</small></button>`;
    const text = `<div class="exam-text"><span class="zh">${it.hz}</span><span class="py exam-py">${it.py}</span></div>`;
    const tf = `<div class="tf">${ans('true')}✓</button>${ans('false')}✗</button></div>`;
    const letters = (p.options || []).map((_, i) => `${ans(i)}${LETTER(i)}</button>`).join('');
    const body = {
      'tf-audio': () => `${play}<span class="pic">${it.pic}</span>${tf}`,
      'pic-choice': () => `${play}<div class="choices">${it.pics.map((pic, i) => `${ans(i)}<b>${LETTER(i)}</b><span class="pic">${pic}</span></button>`).join('')}</div>`,
      'match-audio': () => `${play}<div class="letters">${letters}</div>`,
      'text-choice': () => `${play}<div class="choices">${it.options.map((o, i) => `${ans(i)}<b>${LETTER(i)}</b>${optView(o)}</button>`).join('')}</div>`,
      'tf-pic': () => `<span class="pic">${it.pic}</span>${text}${tf}`,
      'match': () => `${text}<div class="letters">${letters}</div>`,
      'fill': () => `${text}<div class="letters">${letters}</div>`,
    }[p.type]();
    return `<div class="exam-q" id="q${n}"><span class="ex-num">${n}.</span>${body}</div>`;
  };

  const render = () => {
    const s = e.sections[section];
    const parts = s.parts.map(p => {
      const items = flat.filter(f => f.p === p);
      return `<div class="card exam-part">
        <div class="part-head"><b>${esc(p.title)}</b><span class="sub">${esc(p.intro)}</span></div>
        ${p.options ? `<div class="match-opts">${p.options.map((o, i) => `<div class="mopt"><span class="letter">${LETTER(i)}</span>${optView(o)}</div>`).join('')}</div>` : ''}
        ${items.map(itemHtml).join('')}
      </div>`;
    }).join('');
    const last = section === e.sections.length - 1;
    $('#main').innerHTML = `
      <div class="exam-bar"><b>${esc(s.title)}</b><span id="examProgress"></span><span id="examClock" class="exam-clock"></span></div>
      <div class="${hidePy ? 'hide-py' : ''}">${parts}</div>
      <div class="row" style="justify-content:flex-end">
        <button class="btn primary big" id="examNext">${last ? '✅ سلّم الامتحان' : 'دوز للقراية ⟵'}</button>
      </div>`;
    $$('.ans').forEach(b => {
      const n = +b.dataset.n;
      if (String(answers[n]) === b.dataset.v) b.classList.add('sel');
      b.onclick = () => {
        answers[n] = b.dataset.v === 'true' ? true : b.dataset.v === 'false' ? false : +b.dataset.v;
        $$(`.ans[data-n="${n}"]`).forEach(x => x.classList.toggle('sel', x === b));
        updateProgress();
      };
    });
    $$('.exam-play').forEach(b => b.onclick = async () => {
      const n = +b.dataset.play;
      if ((plays[n] || 0) >= 2 || b.classList.contains('playing')) return;
      plays[n] = (plays[n] || 0) + 1;
      $('small', b).textContent = 2 - plays[n];
      $$('.exam-play').forEach(x => x.disabled = true); b.classList.add('playing');
      await playExamItem(flat[n - 1].it);
      b.classList.remove('playing');
      $$('.exam-play').forEach(x => { x.disabled = (plays[+x.dataset.play] || 0) >= 2; });
    });
    $('#examNext').onclick = () => {
      const left = flat.filter(f => f.si === section && answers[f.n] === undefined).length;
      if (left && !confirm(`باقي ${left} أسئلة بلا جواب. واش متأكد؟`)) return;
      if (last) submit(); else { section++; render(); window.scrollTo(0, 0); }
    };
    updateProgress(); tick();
  };
  const updateProgress = () => {
    const inSec = flat.filter(f => f.si === section);
    const el = $('#examProgress'); if (el) el.textContent = `جاوبتي: ${inSec.filter(f => answers[f.n] !== undefined).length}/${inSec.length}`;
  };
  const tick = () => {
    if (!location.hash.startsWith('#exam-')) return clearInterval(examTimer);
    const s = Math.max(0, Math.round((end - Date.now()) / 1000));
    const el = $('#examClock');
    if (el) { el.textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; el.classList.toggle('low', s < 300); }
    if (s === 0) submit();
  };
  const submit = () => {
    clearInterval(examTimer); speechSynthesis.cancel();
    const ok = f => answers[f.n] === f.it.answer;
    const score = si => flat.filter(f => f.si === si && ok(f)).length * 5;
    const L = score(0), R = score(1), total = L + R, passed = total >= e.pass;
    const best = examBest(); best[e.id] = Math.max(best[e.id] ?? 0, total); save();
    const showAns = (f, v) => {
      if (v === undefined) return '—';
      if (typeof v === 'boolean') return v ? '✓' : '✗';
      const o = f.p.options ? f.p.options[v] : f.it.pics ? f.it.pics[v] : f.it.options[v];
      return `${LETTER(v)} ${typeof o === 'string' ? `<span class="pic sm">${o}</span>` : `<span class="zh">${o.hz}</span>`}`;
    };
    $('#main').innerHTML = `
      <h1>النتيجة · ${esc(e.title)}</h1>
      <div class="card" style="text-align:center">
        <div class="score">${total} / 200</div>
        <p style="font-size:20px">${passed ? '🎉 <b style="color:var(--green)">ناجح!</b>' : `<b style="color:var(--bad)">ما زال</b> · خاصك ${e.pass} باش تنجح`}</p>
        <div class="stats" style="max-width:420px;margin:0 auto">
          <div class="stat"><b>${L}/100</b><span>听力 السمع</span></div>
          <div class="stat"><b>${R}/100</b><span>阅读 القراية</span></div>
        </div>
        <div class="row" style="justify-content:center;margin-top:12px">
          <button class="btn" data-go="exam-${e.id}">🔁 عاود</button>
          <button class="btn primary" data-go="exams">🏆 الامتحانات</button>
        </div>
      </div>
      <h2>التصحيح <small class="sub">· كليكي 🔊 باش تعاود تسمع</small></h2>
      ${flat.map(f => `
        <div class="ex review-row ${ok(f) ? 'good' : 'wrong'}">
          <div class="row">
            <span class="ex-num">${f.n}.</span>${ok(f) ? '✅' : '❌'}
            <span>جوابك: ${showAns(f, answers[f.n])}</span>
            ${ok(f) ? '' : `<span>· الصحيح: <b>${showAns(f, f.it.answer)}</b></span>`}
            <button class="icon-btn" data-replay="${f.n}" style="margin-inline-start:auto">🔊</button>
          </div>
          <div style="margin-top:6px"><span class="zh">${f.it.hz && f.p.type === 'fill' ? f.it.hz.replace('（ ）', `（${f.p.options[f.it.answer].hz}）`) : esc(itemText(f.it))}</span></div>
          <div class="py">${f.it.py}</div>
          <div>${tr(f.it)}</div>
        </div>`).join('')}`;
    $$('[data-replay]').forEach(b => b.onclick = () => {
      const f = flat[+b.dataset.replay - 1];
      if (f.si === 0) playExamItem(f.it);
      else speak(f.p.type === 'fill' ? f.it.hz.replace('（ ）', f.p.options[f.it.answer].hz) : f.it.hz);
    });
    window.scrollTo(0, 0);
  };

  clearInterval(examTimer);
  examTimer = setInterval(tick, 1000);
  render();
}

/* ================= CONVERSATION: scenarios (free) + AI partner (Claude API) ================= */
const SCENARIOS = (IS_ZH ? window.SCENARIOS : C.SCENARIOS) || [];
const chatPrefs = (() => { try { return JSON.parse(localStorage.getItem('hsk-chat-prefs')) || {}; } catch { return {}; } })();
const saveChatPrefs = () => localStorage.setItem('hsk-chat-prefs', JSON.stringify(chatPrefs));

function bubble(log, who, d) {
  const el = document.createElement('div');
  el.className = `bubble ${who}`;
  if (who === 'note') el.innerHTML = d.html;
  else if (who === 'me') el.innerHTML = `<span class="zh">${esc(d.text)}</span>`;
  else el.innerHTML = `
    <div class="row" style="gap:8px;flex-wrap:nowrap">
      <button class="icon-btn" data-say="${esc(d.hz)}">🔊</button>
      <div><div class="zh b-hz">${esc(d.hz)}</div><div class="py b-py">${esc(d.py || '')}</div>
      <div class="b-tr ${chatPrefs.hideTr ? 'blur' : ''}" title="كليكي باش تشوف">${trPair(d.ar || '', d.en)}</div></div>
    </div>
    ${d.fix ? `<div class="b-fix">🛠 ${esc(d.fix)}</div>` : ''}`;
  log.appendChild(el);
  $$('.b-tr.blur', el).forEach(x => x.onclick = () => x.classList.remove('blur'));
  el.scrollIntoView({ behavior: 'smooth', block: 'end' });
  return el;
}

function answerBar(onSend) {
  return {
    html: `<div class="chat-bar">
      ${SR ? '<button class="icon-btn mic" id="chatMic" title="جاوب بالصوت" style="width:48px;height:48px">🎤</button>' : ''}
      <input id="chatInput" placeholder="جاوب بالشينوية، بالـ pinyin، ولا بالدارجة…" autocomplete="off">
      <button class="btn primary" id="chatSend">صيفط</button>
    </div>`,
    bind() {
      const inp = $('#chatInput');
      const send = alts => { const t = (alts ? alts[0] : inp.value).trim(); if (!t) return; inp.value = ''; onSend(t, alts || [t]); };
      $('#chatSend').onclick = () => send();
      inp.onkeydown = e => { if (e.key === 'Enter') send(); };
      const mic = $('#chatMic');
      if (mic) mic.onclick = async () => {
        mic.classList.add('rec');
        try { const alts = await listen(); mic.classList.remove('rec'); if (alts.length) send(alts); }
        catch (err) { mic.classList.remove('rec'); alert('الميكرو ما خدامش: ' + err + '\nعطي الإذن للبراوزر، ولا كتب الجواب.'); }
      };
      inp.focus();
    },
  };
}

function renderChat(mode = chatPrefs.mode || 'scenarios') {
  state.lesson = null; renderSidebar();
  chatPrefs.mode = mode; saveChatPrefs();
  $('#main').innerHTML = `
    <h1>💬 المحادثة</h1>
    <p class="sub">تدرب على الهضرة: كيسولك ${IS_ZH ? 'بالشينوية' : IS_DAR ? 'بالدارجة' : 'بالإنگليزية'} ونتا كتجاوب بالصوت ولا بالكتابة.</p>
    <div class="tabs">
      <button class="tab ${mode === 'scenarios' ? 'active' : ''}" data-mode="scenarios">🎭 سيناريوهات (مجاني)</button>
      <button class="tab ${mode === 'ai' ? 'active' : ''}" data-mode="ai">🤖 小林 · AI (مجاني)</button>
    </div>
    <div id="chatBody"></div>`;
  $$('[data-mode]').forEach(b => b.onclick = () => renderChat(b.dataset.mode));
  (mode === 'ai' ? chatAiHome : chatScenarioList)($('#chatBody'));
}

/* ---- 🎭 scenarios ---- */
function chatScenarioList(el) {
  const best = progress._scenarios || {};
  el.innerHTML = `
    <p class="sub">حوارات واجدين بالكلمات لي قريتي. البوت كيفهم غير الأجوبة لي كيتسناها، ولكن كيعاونك إلا تبلوكيتي.</p>
    ${SCENARIOS.map(s => `
      <div class="card row" style="justify-content:space-between">
        <div class="row"><span style="font-size:36px">${s.icon}</span>
          <div><b class="zh-ar">${esc(s.title)}</b><div class="sub" style="margin:0">${esc(s.level)} · ${s.steps.length} ردود ${best[s.id] != null ? `· أحسن: ${best[s.id]}/${s.steps.length} ⭐` : ''}</div></div></div>
        <button class="btn primary" data-scn="${s.id}">ابدا ⟵</button>
      </div>`).join('')}`;
  $$('[data-scn]', el).forEach(b => b.onclick = () => runScenario(SCENARIOS.find(s => s.id === b.dataset.scn), el));
}

function runScenario(sc, el) {
  let i = 0, firstTry = 0, tries = 0, done = false;
  const bar = answerBar((text, alts) => handle(text, alts));
  el.innerHTML = `
    <div class="row" style="justify-content:space-between"><h3 style="margin:0">${sc.icon} ${esc(sc.title)}</h3>
      <div class="row"><label class="row" style="gap:4px"><input type="checkbox" id="hideTr" ${chatPrefs.hideTr ? 'checked' : ''}> 🙈 خبّي الترجمة</label>
      <button class="btn" id="scBack">⟶ رجع</button></div></div>
    <div class="chat-log" id="chatLog"></div>
    ${bar.html}
    <div class="row" style="margin-top:8px"><button class="btn" id="scHint">💡 عاوني</button><button class="btn" id="scSkip">⏭ دوز</button></div>`;
  const log = $('#chatLog');
  bar.bind();
  $('#scBack').onclick = () => chatScenarioList(el);
  $('#hideTr').onchange = e => { chatPrefs.hideTr = e.target.checked; saveChatPrefs(); $$('.b-tr', log).forEach(x => x.classList.toggle('blur', e.target.checked)); };
  const botSay = () => {
    const s = sc.steps[i]; tries = 0;
    bubble(log, 'bot', { hz: s.bot, py: s.py, ar: s.ar, en: s.en });
    speak(s.bot);
  };
  const advance = () => { i++; if (i < sc.steps.length) setTimeout(botSay, 700); else finish(); };
  const examples = s => s.examples.map(x => `<span class="zh" data-say="${esc(x)}">${x}</span>`).join(' · ');
  const handle = (text, alts) => {
    if (done) return;
    const s = sc.steps[i];
    bubble(log, 'me', { text });
    if (alts.some(a => accepts(s, a))) {
      if (tries === 0) firstTry++;
      bubble(log, 'note', { html: '✅ مزيان!' });
      advance();
    } else {
      tries++;
      bubble(log, 'note', { html: tries === 1 ? `🤔 ما فهمتش. سمع مزيان وعاود. 💡 تقدر تگول: ${examples(s)}` : `جواب ممكن: ${examples(s)} — عاود ولا كليكي ⏭ دوز.` });
    }
  };
  $('#scHint').onclick = () => !done && bubble(log, 'note', { html: `💡 ${examples(sc.steps[i])}` });
  $('#scSkip').onclick = () => { if (done) return; bubble(log, 'note', { html: `⏭ جواب ممكن: ${examples(sc.steps[i])}` }); advance(); };
  const finish = () => {
    done = true;
    const b = (progress._scenarios ||= {}); b[sc.id] = Math.max(b[sc.id] ?? 0, firstTry); save();
    bubble(log, 'note', { html: `🎉 سالا الحوار! جاوبتي صحيح من أول مرة على <b>${firstTry}/${sc.steps.length}</b>. <button class="btn" id="scAgain">🔁 عاود</button>` });
    $('#scAgain').onclick = () => runScenario(sc, el);
  };
  botSay();
}

/* ---- 🤖 AI partner: the free 小林 page on claude.ai (uses the learner's Claude plan, no API key) ---- */
const XIAOLIN_URL = 'https://claude.ai/artifact/8Yo9cu1aiW8z2LLWzHKfco';
function chatAiHome(el) {
  el.innerHTML = `
    <div class="card" style="text-align:center">
      <div style="font-size:48px" class="zh">林</div>
      <h3 style="margin:6px 0">小林: شريك المحادثة بالذكاء الاصطناعي</h3>
      <p>محادثة حقيقية على أي موضوع، بالمستوى ديالك. كيصحح ليك الأخطاء 🛠، وكيفهم حتى الـ pinyin والدارجة والإنگليزية.</p>
      <p class="ok" style="display:inline-block">✅ <b>مجاني</b>: كيخدم بالحساب ديالك ف Claude، بلا API key وبلا خلاص زايد.</p>
      <p><a class="btn primary big" href="${XIAOLIN_URL}" target="_blank" rel="noopener">💬 حل 小林 ف claude.ai</a></p>
      <p class="sub">كيتحل ف claude.ai (ف التطبيق ديال Claude ولا ف البراوزر لي داخل بيه للحساب ديالك). أول مرة غيطلب منك الإذن باش يستعمل Claude، والميكرو والصوت.</p>
    </div>`;
}

/* ================= SIDEBAR ================= */
function renderSidebar() {
  const sb = $('#sidebar');
  const due = dueList().length;
  let html = `<div class="side-tools">
      <button data-go="home">🏠 الرئيسية</button>
      <button data-go="review">📚 المراجعة ${due ? `<span class="badge">${due}</span>` : ''}</button>
      <button data-go="chat">💬 المحادثة</button>
      ${IS_ZH ? '<button data-go="tones">🎵 تدريب الـ tones</button>' : ''}
      ${IS_ZH ? '<button data-go="exams">🏆 امتحانات تجريبية</button>' : ''}
    </div>`;
  for (const lvl of OUTLINE) {
    const days = lvl.weeks.flatMap(w => range(w.from, w.to));
    const done = days.filter(isDone).length;
    html += `<div class="level"><span>${lvl.level}</span><span>${done}/${days.length}</span></div>`;
    for (const w of lvl.weeks) {
      html += `<div class="week">الأسبوع ${w.n} · ${esc(w.title)}</div>`;
      for (const d of range(w.from, w.to)) {
        const l = lessonById(d);
        const cls = ['lesson-link', state.lesson === d ? 'active' : '', isDone(d) ? 'done' : ''].join(' ');
        html += `<button class="${cls}" data-lesson="${d}" ${l ? '' : 'disabled title="قريبا"'}>
          <span class="num">${isDone(d) ? '✓' : d}</span>${l ? esc(l.title) : 'اليوم ' + d + ' 🔒'}</button>`;
      }
    }
  }
  sb.innerHTML = html;
}
function range(a, b) { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; }

/* ================= HOME ================= */
function mascotGreeting() {
  const due = dueList().length, st = streak(), h = new Date().getHours();
  if (due) return `عندك <b>${due}</b> كلمات كيتسناوك ف المراجعة! يلاه نبداو بيهم 💪`;
  if (st >= 3) return `🔥 ${st} أيام متتابعين! ما تقطعش السلسلة اليوم.`;
  return h < 12 ? 'صباح الخير! جاهز للدرس ديال اليوم؟ ☀️' : h < 18 ? 'مرحبا! شوية ديال القراية دابا؟ 📖' : 'مساء الخير! 15 دقيقة قبل النعاس؟ 🌙';
}
function renderHome() {
  state.lesson = null; renderSidebar();
  const done = LESSONS.filter(l => isDone(l.id)).length;
  const words = LESSONS.filter(l => isDone(l.id)).reduce((n, l) => n + l.words.length, 0);
  const next = LESSONS.find(l => !isDone(l.id)) || LESSONS[LESSONS.length - 1];
  $('#main').innerHTML = `
    <section class="hero">
      <div class="hero-text">
        <h1>${C.heroTitle}</h1>
        <p>${C.heroText}</p>
        <button class="btn big" data-lesson="${next.id}">▶ كمّل: اليوم ${next.id} · ${esc(next.title)}</button>
      </div>
      <div class="hero-mascot">
        <div class="speech">${mascotGreeting()}</div>
        ${MASCOT(dueList().length ? 'wave' : 'happy', 150)}
      </div>
    </section>
    ${Object.keys(srs.cards).length ? `
    <div class="card review-cta">
      <div>
        <h3 style="margin:0">📚 المراجعة ديال اليوم: ${dueList().length ? `<span style="color:var(--red)">${dueList().length} كلمات</span>` : 'سالات ✓'}</h3>
        <p class="sub" style="margin:4px 0 0">🔥 ${streak()} يوم متتابعين · ${Object.keys(srs.cards).length} كلمات ف الذاكرة ديالك. <b>دير المراجعة قبل الدرس الجديد.</b></p>
      </div>
      ${dueList().length ? '<button class="btn primary big" data-go="review">ابدا المراجعة</button>' : ''}
    </div>` : ''}
    <div class="stats">
      <div class="stat"><b>${done} / 90</b><span>الأيام لي كملتي</span><div class="bar"><i style="width:${done / 90 * 100}%"></i></div></div>
      <div class="stat"><b>${words}</b><span>كلمات تعلمتيهم</span><div class="bar"><i style="width:${words / 600 * 100}%"></i></div></div>
      <div class="stat"><b>${LESSONS.length}</b><span>دروس واجدين دابا</span></div>
    </div>
    <div class="card">
      <h3 style="margin-top:0">كيفاش تخدم كل نهار</h3>
      <ol>
        <li><b>📚 المراجعة</b> (10–15 دقيقة): الكلمات القدام كيرجعو ليك قبل ما تنساهم. هادي أهم حاجة!</li>
        <li><b>📖 الدرس</b>: سمع كل كلمة (كليكي عليها) وعاودها بصوت عالي.</li>
        <li><b>✍️ الكتابة</b>: شوف الأنيماسيون ديال كل حرف، ومن بعد كتبو نتا بالسوري ولا بالصبع.</li>
        <li><b>🎧 السمع</b>: سمع وجاوب. ما تشوفش النص حتى تجاوب.</li>
        <li><b>🗣️ سمع وجاوب</b>: كيهضر معاك بالشينوية، ونتا كتجاوب بالميكرو ولا بالكتابة.</li>
        <li><b>📝 الاختبار</b>: خاصك <b>80%</b> باش يتحسب النهار كامل ✓.</li>
      </ol>
      <p class="note">💡 خدم بـ <b>Chrome</b> ولا <b>Edge</b> باش يخدم الصوت والميكرو. وإلا الصوت ما خدامش، شوف الشارة الفوق على اليسار.</p>
    </div>`;
}

/* ================= TONE TRAINER ================= */
function renderTones() {
  state.lesson = null; renderSidebar();
  let streak = 0, total = 0, right = 0, cur = null;
  $('#main').innerHTML = `
    <h1>🎵 تدريب الـ tones</h1>
    <p class="sub">سمع الكلمة، وگول أشمن tone. هادا أهم تمرين ف الأسابيع الأولى: دير 2 دقايق منو كل نهار.</p>
    <div class="card" style="text-align:center">
      <div class="row" style="justify-content:center;margin-bottom:16px">
        <button class="btn primary big" id="tPlay">🔊 سمع</button>
        <button class="btn" id="tNext">التالي ⟵</button>
      </div>
      <div class="tone-btns" style="margin:0 auto">
        ${[1, 2, 3, 4].map(t => `<button data-tone="${t}">${toneSvg(t)}<b>${t}</b> · ${['', 'ā مستوي', 'á طالع', 'ǎ هابط-طالع', 'à هابط'][t]}</button>`).join('')}
      </div>
      <div id="tFeedback" style="margin-top:16px;min-height:48px"></div>
      <p class="sub" id="tScore"></p>
    </div>`;
  const next = () => {
    cur = pick(TONE_SET);
    $$('.tone-btns button').forEach(b => { b.className = ''; b.disabled = false; });
    $('#tFeedback').innerHTML = '';
    speak(cur.hz, state.slow ? 0.5 : 0.7);
  };
  $('#tPlay').onclick = () => cur && speak(cur.hz, state.slow ? 0.5 : 0.7);
  $('#tNext').onclick = next;
  $$('.tone-btns button').forEach(b => b.onclick = () => {
    if (!cur) return;
    const t = +b.dataset.tone; total++;
    $$('.tone-btns button').forEach(x => x.disabled = true);
    $(`.tone-btns [data-tone="${cur.tone}"]`).classList.add('right');
    if (t === cur.tone) { right++; streak++; } else { streak = 0; b.classList.add('wrong'); }
    $('#tFeedback').innerHTML = `<div class="${t === cur.tone ? 'ok' : 'bad'}"><span class="zh" style="font-size:28px">${cur.hz}</span> · <span class="py">${cur.py}</span> · ${tr(cur)} — tone ${cur.tone}</div>`;
    $('#tScore').textContent = `صحيح: ${right}/${total} · السلسلة: ${streak} 🔥`;
    setTimeout(next, t === cur.tone ? 1300 : 2600);
  });
  next();
}

/* ================= LESSON ================= */
const TABS = [
  ['learn', '📖 الدرس'], ['write', IS_ZH ? '✍️ الكتابة' : IS_DAR ? '✍️ 字母书写' : '✍️ Dictation & Writing'], ['listen', '🎧 السمع'],
  ['respond', '🗣️ سمع وجاوب'], ['shadow', '🔁 عاود موراه'], ['quiz', '📝 الاختبار'],
];

function openLesson(id, tab = 'learn') {
  const l = lessonById(id); if (!l) return;
  state.lesson = id; state.tab = tab; renderSidebar();
  $('#main').innerHTML = `
    <p class="sub" style="margin:0">${l.level} · اليوم ${l.id}</p>
    <h1>${esc(l.title)}</h1>
    <div class="tabs">${TABS.map(([k, v]) => `<button class="tab ${k === tab ? 'active' : ''}" data-tab="${k}">${v}</button>`).join('')}</div>
    <div id="tabBody"></div>`;
  $$('.tab').forEach(b => b.onclick = () => openLesson(id, b.dataset.tab));
  ({ learn: tabLearn, write: IS_ZH ? tabWrite : IS_DAR ? tabLetters : tabSpell, listen: tabListen, respond: tabRespond, shadow: tabShadow, quiz: tabQuiz })[tab](l, $('#tabBody'));
  window.scrollTo(0, 0);
  $('#sidebar').classList.remove('open');
}

function nextTabButton(l, tab, label) {
  return `<div class="row" style="justify-content:flex-end;margin-top:20px"><button class="btn primary" data-open="${l.id}:${tab}">${label} ⟵</button></div>`;
}

/* ---- 📖 learn ---- */
function tabLearn(l, el) {
  const added = addToDeck(l.words);
  if (added) renderSidebar();
  el.innerHTML = `
    ${added ? `<div class="ok" style="margin-bottom:14px">📚 تزادو ${added} كلمات للمراجعة. البرنامج غيرجعهم ليك ف الوقت المناسب باش ما تنساهمش.</div>` : ''}
    ${l.intro ? `<div class="card">${l.intro}</div>` : ''}
    <h2>الكلمات (${l.words.length}) <small class="sub">· كليكي على الكلمة باش تسمعها</small></h2>
    <div class="words">${l.words.map((w, i) => `
      <div class="word" data-word="${i}">
        <div class="hz">${w.hz}</div><div class="py">${w.py}</div><div class="ar">${tr(w)}</div>
      </div>`).join('')}</div>
    ${l.dialogue ? `
    <h2>الحوار</h2>
    <div class="card">
      <div class="row" style="margin-bottom:8px">
        <button class="btn primary" id="playAll">▶ سمع الحوار كامل</button>
        <label class="row" style="gap:4px"><input type="checkbox" id="hidePy"> خبّي الـ pinyin</label>
        <label class="row" style="gap:4px"><input type="checkbox" id="hideAr"> خبّي الترجمة</label>
      </div>
      ${l.dialogue.map((d, i) => `
        <div class="line" data-line="${i}">
          <span class="who ${d.who}">${d.who}</span>
          <button class="icon-btn" data-say="${esc(d.hz)}" style="border:0">🔊</button>
          <div style="flex:1"><div class="hz">${d.hz}</div><div class="py lpy">${d.py}</div><div class="ar lar">${tr(d)}</div></div>
        </div>`).join('')}
    </div>` : ''}
    ${l.grammar ? `<h2>القاعدة</h2><div class="card">${l.grammar}</div>` : ''}
    ${nextTabButton(l, 'write', 'دابا نكتبو')}`;
  $$('.word', el).forEach(c => c.onclick = () => speak(l.words[+c.dataset.word].say || l.words[+c.dataset.word].hz));
  const pa = $('#playAll', el);
  if (pa) {
    pa.onclick = async () => {
      for (const [i, d] of l.dialogue.entries()) {
        const line = $(`[data-line="${i}"]`, el); line.classList.add('playing');
        await speak(d.hz); line.classList.remove('playing');
        await new Promise(r => setTimeout(r, 450));
      }
    };
    $('#hidePy', el).onchange = e => $$('.lpy', el).forEach(x => x.style.visibility = e.target.checked ? 'hidden' : '');
    $('#hideAr', el).onchange = e => $$('.lar', el).forEach(x => x.style.visibility = e.target.checked ? 'hidden' : '');
  }
}

/* ---- ✍️ English: spelling dictation + writing practice ---- */
function tabSpell(l, el) {
  const p = lp(l.id);
  const items = l.words;
  el.innerHTML = `
    <h2 style="margin-top:0">🎧 Dictation: سمع وكتب</h2>
    <p class="sub">سمع الكلمة ولا العبارة وكتبها بالضبط. هادي كتقوي الـ spelling والسمع ف نفس الوقت.</p>
    ${items.map((w, i) => `
      <div class="ex" data-sp="${i}">
        <div class="row">
          <button class="icon-btn" data-play="${i}">🔊</button>
          <button class="icon-btn" data-slow="${i}">🐢</button>
          <input class="spell-input" dir="ltr" autocomplete="off" spellcheck="false" placeholder="type what you hear…" style="flex:1">
          <button class="btn primary" data-check="${i}">تأكد</button>
        </div>
        <div class="reveal"></div>
      </div>`).join('')}
    <h2>✍️ Writing: كتب بالإنگليزية</h2>
    <p class="sub">كتب جواب على كل موضوع ف الكاييه ولا هنا. من بعد كليكي <b>📋 نسخ وصحح</b>: كتتنسخ الكتابة ديالك، ولصقها ف <b>✍️ المصحح</b> ديال 小林 (مجاني) باش يصحح ليك كل غلطة ويشرحها بالدارجة.</p>
    ${(l.writing || []).map((t, i) => `
      <div class="ex" data-wr="${i}">
        <div style="margin-bottom:8px"><b dir="ltr" style="display:block;text-align:left">${esc(t.en)}</b><span class="sub">${esc(t.ar)}</span></div>
        <textarea class="write-box" dir="ltr" spellcheck="false" placeholder="Write here…">${esc(p.writing?.[i] || '')}</textarea>
        <div class="row" style="margin-top:8px">
          <span class="sub wc">0 words</span>
          <button class="btn primary" data-copy="${i}" style="margin-inline-start:auto">📋 نسخ وصحح</button>
          <a class="btn" href="${XIAOLIN_URL}" target="_blank" rel="noopener">✍️ حل المصحح</a>
        </div>
      </div>`).join('')}
    ${nextTabButton(l, 'listen', 'دابا نسمعو')}`;
  items.forEach((w, i) => {
    const box = $(`[data-sp="${i}"]`, el), inp = $('input', box);
    $(`[data-play="${i}"]`, box).onclick = () => speak(w.hz);
    $(`[data-slow="${i}"]`, box).onclick = () => speak(w.hz, 0.6);
    const go = () => {
      if (!inp.value.trim()) return;
      const clean = s => s.toLowerCase().replace(/[^a-z' ]/g, '').replace(/\s+/g, ' ').trim();
      const ok = clean(inp.value) === clean(w.hz);
      $('.reveal', box).innerHTML = `<div class="${ok ? 'ok' : 'bad'}">${ok ? '✅' : '❌'} <b dir="ltr">${esc(w.hz)}</b> <span class="py">${esc(w.py)}</span> · ${tr(w)}</div>`;
    };
    $(`[data-check="${i}"]`, box).onclick = go;
    inp.onkeydown = e => e.key === 'Enter' && go();
  });
  (l.writing || []).forEach((t, i) => {
    const box = $(`[data-wr="${i}"]`, el), ta = $('textarea', box), wc = $('.wc', box);
    const count = () => { const n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0; wc.textContent = `${n} words`; };
    ta.oninput = () => { (p.writing ||= {})[i] = ta.value; save(); count(); };
    count();
    $(`[data-copy="${i}"]`, box).onclick = async () => {
      const text = `Task: ${t.en}\n\n${ta.value.trim()}`;
      try { await navigator.clipboard.writeText(text); $(`[data-copy="${i}"]`, box).textContent = '✅ تنسخات'; } catch { ta.select(); }
      window.open(XIAOLIN_URL, '_blank', 'noopener');
    };
  });
}

/* ---- ✍️ write ---- */
function tabWrite(l, el) {
  const p = lp(l.id);
  el.innerHTML = `
    <p class="sub">اختار حرف. <b>▶ شوف</b> كيوريك الترتيب ديال الخطوط (strokes) بحال فيديو. من بعد <b>✍️ كتب نتا</b> بالسوري ولا بالصبع، والبرنامج كيصحح ليك كل خط.</p>
    <div class="char-picker">${l.chars.map(c => `<button data-char="${c.hz}" class="${p.chars[c.hz] ? 'passed' : ''}">${c.hz}</button>`).join('')}</div>
    <div class="write-area">
      <div class="grid-box" id="gridBox">
        <svg class="guide" width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="0" y1="0" x2="100" y2="100" stroke="#f0c8c3" stroke-dasharray="2 2" stroke-width=".4"/>
          <line x1="100" y1="0" x2="0" y2="100" stroke="#f0c8c3" stroke-dasharray="2 2" stroke-width=".4"/>
          <line x1="50" y1="0" x2="50" y2="100" stroke="#f0c8c3" stroke-dasharray="2 2" stroke-width=".4"/>
          <line x1="0" y1="50" x2="100" y2="50" stroke="#f0c8c3" stroke-dasharray="2 2" stroke-width=".4"/>
        </svg>
        <div class="hw" id="hw"></div>
      </div>
      <div class="char-info" id="charInfo"></div>
    </div>
    <h2>✍️ لوحة الستيلو <small class="sub">· كتب بحرية بحال ف الكاييه</small></h2>
    <p class="sub">كتب الحرف هنا بالستيلو (ولا بالسوري / بالصبع). الستيلو كيحس بالضغط: ضغط أكثر = خط أغلظ. شعل 👻 باش يبان الحرف خفيف وتكتب فوقو، ومن بعد طفيه وكتب من الذاكرة. كتب كل حرف <b>5 مرات على الأقل</b>.</p>
    <div class="card" id="freePad" style="display:flex;flex-direction:column;align-items:center"></div>
    ${nextTabButton(l, 'listen', 'دابا نسمعو')}`;
  let writer = null;
  const pad = makePad($('#freePad', el), { size: 340 });
  const select = hz => {
    const c = l.chars.find(x => x.hz === hz);
    pad.setGhost(hz); pad.clear();
    $$('.char-picker button', el).forEach(b => b.classList.toggle('active', b.dataset.char === hz));
    $('#hw').innerHTML = '';
    $('#charInfo').innerHTML = `
      <div class="row"><span class="big">${c.hz}</span><div><div class="py" style="font-size:20px">${c.py}</div><div>${tr(c)}</div><div class="sub" id="strokeCount" style="margin:0"></div></div></div>
      ${c.tip ? `<p class="note" style="margin-top:12px">💡 ${esc(c.tip)}</p>` : ''}
      <div class="controls">
        <button class="btn primary" id="wAnim">▶ شوف كيفاش يتكتب</button>
        <button class="btn" id="wLoop">🔁 عاود بلا حبس</button>
        <button class="btn" id="wQuiz">✍️ كتب نتا</button>
        <button class="btn" id="wSay">🔊 سمع</button>
      </div>
      <div id="wFeedback" style="margin-top:12px"></div>`;
    $('#wSay').onclick = () => speak(c.say || c.hz);
    if (!window.HanziWriter) {
      $('#wFeedback').innerHTML = '<div class="bad">الأنيماسيون محتاجة الأنترنت (كتجيب المعلومات ديال الحروف من cdn.jsdelivr.net). تأكد من الكونيكسيون وعاود.</div>';
      return;
    }
    const size = $('#gridBox').clientWidth - 4;
    writer = HanziWriter.create('hw', hz, {
      width: size, height: size, padding: 18, showOutline: true, showCharacter: false,
      strokeColor: '#1f1d1a', radicalColor: '#c8372d', outlineColor: '#e9e4da',
      strokeAnimationSpeed: 0.9, delayBetweenStrokes: 280, drawingWidth: 26,
      onLoadCharDataSuccess: d => { $('#strokeCount').textContent = `${d.strokes.length} strokes`; },
      onLoadCharDataError: () => { $('#wFeedback').innerHTML = '<div class="bad">ما قدرتش نجيب الحرف. شوف الأنترنت.</div>'; },
    });
    writer.showCharacter();
    $('#wAnim').onclick = () => { writer.cancelQuiz(); writer.animateCharacter(); };
    $('#wLoop').onclick = () => { writer.cancelQuiz(); writer.loopCharacterAnimation(); };
    $('#wQuiz').onclick = () => {
      $('#wFeedback').innerHTML = '<div class="note">كتب الحرف ف المربع، خط بخط، بالترتيب. إلا غلطتي 3 مرات ف خط، كيوريك فين.</div>';
      writer.quiz({
        showHintAfterMisses: 3,
        onComplete: s => {
          const good = s.totalMistakes <= 2;
          if (good) { p.chars[hz] = true; save(); $(`.char-picker [data-char="${hz}"]`, el).classList.add('passed'); }
          $('#wFeedback').innerHTML = `<div class="${good ? 'ok' : 'bad'}">${good ? '🎉 مزيان!' : 'عاود مرة أخرى 💪'} — الأخطاء: ${s.totalMistakes}</div>`;
          speak(c.say || c.hz);
        },
      });
    };
    setTimeout(() => writer.animateCharacter(), 300);
  };
  $$('.char-picker button', el).forEach(b => b.onclick = () => select(b.dataset.char));
  select(l.chars[0].hz);
}

/* ---- ✍️ Darija course: Arabic letters (animated writing + stylus pad) ---- */
function tabLetters(l, el) {
  const p = lp(l.id);
  el.innerHTML = `
    <p class="sub">选一个字母。<b>▶ 看怎么写</b> 会像视频一样把字母写出来。阿拉伯文 <b>从右往左</b> 写，很多字母在词首、词中、词尾的样子不一样。然后在下面用触控笔练习。</p>
    <div class="char-picker ar-picker">${l.letters.map(c => `<button data-char="${c.hz}" class="${p.chars[c.hz] ? 'passed' : ''}">${c.hz}</button>`).join('')}</div>
    <div class="write-area">
      <div class="grid-box letter-box" id="letterBox"></div>
      <div class="char-info" id="charInfo"></div>
    </div>
    <h2>✍️ 触控笔练习 <small class="sub">· 像在本子上一样自由书写</small></h2>
    <p class="sub">打开 👻 可以看到淡淡的字母，先描写，再关掉凭记忆写。每个字母 <b>至少写 5 遍</b>，然后写例词。</p>
    <div class="card" id="freePad" style="display:flex;flex-direction:column;align-items:center"></div>
    <div class="row" style="justify-content:center;margin-top:8px" id="padTargets"></div>
    ${nextTabButton(l, 'listen', 'دابا نسمعو')}`;
  const pad = makePad($('#freePad', el), { size: 340, arabic: true });
  const select = hz => {
    const c = l.letters.find(x => x.hz === hz);
    pad.setGhost(hz); pad.clear();
    $$('.char-picker button', el).forEach(b => b.classList.toggle('active', b.dataset.char === hz));
    $('#letterBox').innerHTML = `
      <svg viewBox="0 0 200 200" width="100%" height="100%"><text x="100" y="132" text-anchor="middle" class="ar-anim">${c.hz}</text></svg>`;
    $('#charInfo').innerHTML = `
      <div class="row"><span class="big ar-big">${c.hz}</span><div><div style="font-size:20px"><b>${esc(c.name)}</b> · <span class="py">${esc(c.py)}</span></div><div>${tr(c)}</div></div></div>
      <table class="forms"><tr><th>词尾</th><th>词中</th><th>词首</th><th>单独</th></tr>
        <tr>${c.forms.split(' ').reverse().map(f => `<td class="ar-form">${f}</td>`).join('')}</tr></table>
      ${c.tip ? `<p class="note" style="margin-top:12px">💡 ${esc(c.tip)}</p>` : ''}
      <p>例词：<span class="ar-word" data-say="${esc(c.word)}">${esc(c.word)}</span> <span class="py">${esc(c.wordPy)}</span> · ${esc(c.wordMeaning)}</p>
      <div class="controls">
        <button class="btn primary" id="wAnim">▶ 看怎么写</button>
        <button class="btn" id="wSay">🔊 听</button>
        <button class="btn" id="wDone">✅ 我写会了</button>
      </div>`;
    const anim = () => { const t = $('.ar-anim', el); t.classList.remove('go'); void t.getBoundingClientRect(); t.classList.add('go'); };
    $('#wAnim').onclick = anim; anim();
    $('#wSay').onclick = () => speak(c.say || c.hz);
    $('#wDone').onclick = () => { p.chars[hz] = true; save(); $(`.char-picker [data-char="${hz}"]`, el).classList.add('passed'); };
    $('#padTargets').innerHTML = `<button class="btn" data-ghost="${esc(c.hz)}">${c.hz}</button><button class="btn" data-ghost="${esc(c.word)}">${esc(c.word)}</button>`;
    $$('[data-ghost]', el).forEach(b => b.onclick = () => { pad.setGhost(b.dataset.ghost); pad.clear(); });
  };
  $$('.char-picker button', el).forEach(b => b.onclick = () => select(b.dataset.char));
  select(l.letters[0].hz);
}

/* ---- 🎧 listen ---- */
function tabListen(l, el) {
  const p = lp(l.id);
  el.innerHTML = `
    <p class="sub">كليكي 🔊 وسمع مزيان. <b>ما تقراش النص قبل ما تجاوب</b>: الهدف هو الودنين ديالك. تقدر تسمع حتى 10 مرات، ماشي مشكل.</p>
    ${l.listening.map((q, i) => `
      <div class="ex" data-q="${i}">
        <div class="ex-head">
          <span class="ex-num">${i + 1}.</span>
          <button class="icon-btn" data-play="${i}">🔊</button>
          <button class="icon-btn" data-slow="${i}" title="بشوية">🐢</button>
          <span>${esc(q.q)}</span>
        </div>
        ${q.type === 'number'
          ? `<div class="answer-row"><input type="number" placeholder="كتب الرقم…" dir="ltr"><button class="btn primary" data-check="${i}">تأكد</button></div>`
          : `<div class="options">${q.options.map((o, j) => `<button data-opt="${j}" class="${/[一-鿿]/.test(o) ? 'zh-opt' : ''}">${trPair(o, q.optionsEn && q.optionsEn[j])}</button>`).join('')}</div>`}
        <div class="reveal"></div>
      </div>`).join('')}
    <div id="listenScore"></div>
    ${nextTabButton(l, 'respond', 'دابا نجاوبو')}`;
  let answered = 0, right = 0;
  const finish = (i, ok) => {
    const q = l.listening[i], box = $(`[data-q="${i}"]`, el);
    answered++; if (ok) right++;
    p.listen[i] = ok; save();
    $('.reveal', box).innerHTML = `<div class="${ok ? 'ok' : 'bad'}">${ok ? '✅ صحيح' : '❌ لا'} · <span class="zh" style="font-size:20px">${q.say}</span> · <span class="py">${q.py || ''}</span> ${q.ar ? '· ' + tr(q) : ''}</div>`;
    if (answered === l.listening.length)
      $('#listenScore').innerHTML = `<div class="card" style="text-align:center">${MASCOT(right / answered >= 0.8 ? 'cheer' : 'think', 110)}<div class="score">${right}/${answered}</div>${right / answered >= 0.8 ? 'ودنين مزيانين! 👂🔥' : 'عاود السمع ديال لي غلطتي فيهم 2–3 مرات.'}</div>`;
  };
  l.listening.forEach((q, i) => {
    const box = $(`[data-q="${i}"]`, el);
    $(`[data-play="${i}"]`, box).onclick = () => speak(q.say);
    $(`[data-slow="${i}"]`, box).onclick = () => speak(q.say, 0.5);
    if (q.type === 'number') {
      const inp = $('input', box), btn = $(`[data-check="${i}"]`, box);
      const go = () => { if (inp.value === '' || btn.disabled) return; btn.disabled = inp.disabled = true; finish(i, +inp.value === q.answer); };
      btn.onclick = go; inp.onkeydown = e => e.key === 'Enter' && go();
    } else {
      $$('[data-opt]', box).forEach(b => b.onclick = () => {
        const j = +b.dataset.opt;
        $$('[data-opt]', box).forEach(x => x.disabled = true);
        $(`[data-opt="${q.answer}"]`, box).classList.add('right');
        if (j !== q.answer) b.classList.add('wrong');
        finish(i, j === q.answer);
      });
    }
  });
}

/* ---- 🗣️ respond ---- */
function tabRespond(l, el) {
  const p = lp(l.id);
  el.innerHTML = `
    <p class="sub">${IS_DAR ? '像真正的对话一样：他用达里贾语跟你说话，<b>你来回答</b>。可以用麦克风 🎤，也可以用阿拉伯字母或拉丁字母（Arabizi，例如 <span class="py">labas, smiti…</span>）打字。' : IS_ZH ? 'بحال محادثة حقيقية: كيهضر معاك بالشينوية، <b>ونتا كتجاوب</b>. جاوب بالميكرو 🎤، ولا كتب بالـ 汉字 ولا بالـ pinyin (بلا tones ماشي مشكل: <span class="py">wo jiao…</span>).' : 'بحال محادثة حقيقية: كيهضر معاك بالإنگليزية، <b>ونتا كتجاوب بجملة كاملة</b>. جاوب بالميكرو 🎤 ولا بالكتابة.'}</p>
    ${SR ? '' : '<p class="note">⚠️ هاد البراوزر ما فيهش التعرف على الصوت. حل هاد الصفحة ف <b>Chrome</b> ولا <b>Edge</b> باش تجاوب بالميكرو. دابا تقدر تجاوب بالكتابة.</p>'}
    ${l.respond.map((r, i) => `
      <div class="ex" data-r="${i}">
        <div class="ex-head">
          <span class="ex-num">${i + 1}.</span>
          <button class="icon-btn" data-play="${i}">🔊</button>
          <button class="icon-btn" data-slow="${i}" title="بشوية">🐢</button>
          <span class="sub" style="margin:0">${r.hint ? esc(r.hint) : 'سمع وجاوب'}</span>
          <button class="btn" data-show="${i}" style="margin-inline-start:auto;font-size:13px">👁 بين النص</button>
        </div>
        <div class="prompt-text" hidden><span class="zh" style="font-size:22px">${r.say}</span> · <span class="py">${r.py}</span> · ${tr(r)}</div>
        <div class="answer-row" style="margin-top:10px">
          ${SR ? `<button class="icon-btn mic" data-mic="${i}" title="جاوب بالصوت" style="width:44px;height:44px">🎤</button>` : ''}
          <input placeholder="جوابك…" lang="zh">
          <button class="btn primary" data-check="${i}">تأكد</button>
        </div>
        <div class="reveal"></div>
      </div>`).join('')}
    ${nextTabButton(l, 'shadow', 'دابا نعاودو النطق')}`;
  l.respond.forEach((r, i) => {
    const box = $(`[data-r="${i}"]`, el), inp = $('input', box);
    $(`[data-play="${i}"]`, box).onclick = () => speak(r.say);
    $(`[data-slow="${i}"]`, box).onclick = () => speak(r.say, 0.5);
    $(`[data-show="${i}"]`, box).onclick = () => { $('.prompt-text', box).hidden = false; };
    const check = alts => {
      const answers = alts || [inp.value];
      const hit = answers.find(a => accepts(r, a));
      const ok = !!hit;
      p.respond[i] = ok || p.respond[i] || false; save();
      $('.prompt-text', box).hidden = false;
      $('.reveal', box).innerHTML = `<div class="${ok ? 'ok' : 'bad'}">
        ${alts ? `سمعت: <span class="zh">${esc(alts[0] || '…')}</span><br>` : ''}
        ${ok ? '✅ جواب مزيان!' : '❌ ماشي هادا الجواب لي كنتسناو.'}
        <br>أجوبة ممكنة: ${r.examples.map(x => `<span class="zh" data-say="${esc(x)}">${x}</span>`).join(' · ')}</div>`;
      if (ok) setTimeout(() => speak(r.examples[0]), 400);
    };
    $(`[data-check="${i}"]`, box).onclick = () => inp.value.trim() && check();
    inp.onkeydown = e => e.key === 'Enter' && inp.value.trim() && check();
    const mic = $(`[data-mic="${i}"]`, box);
    if (mic) mic.onclick = async () => {
      mic.classList.add('rec');
      try { const alts = await listen(); mic.classList.remove('rec'); if (alts.length) { inp.value = alts[0]; check(alts); } else $('.reveal', box).innerHTML = '<div class="bad">ما سمعت والو. عاود وهضر قريب من الميكرو.</div>'; }
      catch (e) { mic.classList.remove('rec'); $('.reveal', box).innerHTML = `<div class="bad">الميكرو ما خدامش (${esc(e)}). عطي الإذن للبراوزر، ولا جاوب بالكتابة.</div>`; }
    };
  });
}

/* ---- 🔁 shadow (repeat after me) ---- */
function tabShadow(l, el) {
  const lines = [...(l.dialogue || []).map(d => d), ...l.words.filter(w => [...w.hz].length > 1)];
  el.innerHTML = `
    <p class="sub">سمع، ومن بعد <b>عاود بنفس الطريقة</b>: ${IS_ZH ? 'نفس الـ tones' : IS_DAR ? 'نفس النطق' : 'نفس الـ stress والـ intonation'}، نفس السرعة. ${SR ? 'كليكي 🎤 والبرنامج كيگولك واش فهمك.' : 'هاد البراوزر ما فيهش الميكرو: عاود بصوت عالي وقارن بودنيك.'}</p>
    ${lines.map((d, i) => `
      <div class="ex" data-s="${i}">
        <div class="row">
          <button class="icon-btn" data-play="${i}">🔊</button>
          <button class="icon-btn" data-slow="${i}">🐢</button>
          ${SR ? `<button class="icon-btn mic" data-mic="${i}">🎤</button>` : ''}
          <div style="flex:1"><span class="zh" style="font-size:22px">${d.hz}</span> <span class="py">${d.py}</span> <span class="sub">· ${tr(d)}</span></div>
        </div>
        <div class="reveal"></div>
      </div>`).join('')}
    ${nextTabButton(l, 'quiz', 'دابا الاختبار')}`;
  lines.forEach((d, i) => {
    const box = $(`[data-s="${i}"]`, el);
    $(`[data-play="${i}"]`, box).onclick = () => speak(d.say || d.hz);
    $(`[data-slow="${i}"]`, box).onclick = () => speak(d.say || d.hz, 0.5);
    const mic = $(`[data-mic="${i}"]`, box);
    if (mic) mic.onclick = async () => {
      mic.classList.add('rec');
      try {
        const alts = await listen(); mic.classList.remove('rec');
        const best = alts.reduce((b, a) => Math.max(b, similarity(d.hz, a)), 0);
        $('.reveal', box).innerHTML = alts.length
          ? `<div class="${best >= 80 ? 'ok' : 'bad'}">سمعت: <span class="zh">${esc(alts[0])}</span> · ${best}% ${best >= 80 ? '🎉 نطق مزيان!' : best >= 50 ? '👍 قريب، عاود' : '🔁 سمع مرة أخرى وعاود بشوية'}</div>`
          : '<div class="bad">ما سمعت والو.</div>';
      } catch (e) { mic.classList.remove('rec'); $('.reveal', box).innerHTML = `<div class="bad">الميكرو ما خدامش (${esc(e)}).</div>`; }
    };
  });
}

/* ---- 📝 quiz ---- */
function tabQuiz(l, el) {
  const p = lp(l.id);
  const pool = l.words;
  const N = Math.min(10, pool.length);
  const types = ['audio', 'hz2ar', 'ar2hz', 'audio'];
  const qs = shuffle(pool).slice(0, N).map((w, k) => {
    const t = types[k % types.length];
    const others = shuffle(pool.filter(x => x !== w && x.ar !== w.ar && x.hz !== w.hz && x.py !== w.py)).slice(0, 3);
    const opts = shuffle([w, ...others]);
    return { w, t, opts, answer: opts.indexOf(w) };
  });
  let i = 0, right = 0;
  const show = () => {
    if (i >= qs.length) return end();
    const q = qs[i];
    const label = { audio: '🎧 شنو سمعتي؟', hz2ar: 'شنو كتعني هاد الكلمة؟', ar2hz: IS_ZH ? 'كيفاش كتگولها بالشينوية؟' : IS_DAR ? 'كيفاش كتگولها بالدارجة؟' : 'كيفاش كتگولها بالإنگليزية؟' }[q.t];
    el.innerHTML = `
      <p class="sub">السؤال ${i + 1} / ${qs.length} · صحيح: ${right}</p>
      <div class="ex" style="text-align:center">
        <h3 style="margin-top:0">${label}</h3>
        ${q.t === 'audio' ? `<button class="btn primary big" id="qPlay">🔊 سمع</button>` : ''}
        ${q.t === 'hz2ar' ? `<div class="zh" style="font-size:${IS_ZH ? 56 : IS_DAR ? 44 : 34}px">${q.w.hz}</div>` : ''}
        ${q.t === 'ar2hz' ? `<div style="font-size:24px;font-weight:700">${tr(q.w)}</div>` : ''}
        <div class="options" style="margin-top:18px">${q.opts.map((o, j) => `<button data-opt="${j}" class="${q.t === 'hz2ar' ? '' : 'zh-opt'}">${q.t === 'hz2ar' ? tr(o) : o.hz}${q.t === 'ar2hz' ? `<br><small class="py">${o.py}</small>` : ''}</button>`).join('')}</div>
        <div class="reveal"></div>
      </div>`;
    if (q.t === 'audio') { $('#qPlay').onclick = () => speak(q.w.say || q.w.hz); speak(q.w.say || q.w.hz); }
    $$('[data-opt]', el).forEach(b => b.onclick = () => {
      const j = +b.dataset.opt, ok = j === q.answer;
      if (ok) right++;
      $$('[data-opt]', el).forEach(x => x.disabled = true);
      $(`[data-opt="${q.answer}"]`, el).classList.add('right');
      if (!ok) b.classList.add('wrong');
      $('.reveal', el).innerHTML = `<div class="${ok ? 'ok' : 'bad'}" style="margin-top:12px"><span class="zh" style="font-size:22px">${q.w.hz}</span> · <span class="py">${q.w.py}</span> · ${tr(q.w)}</div>`;
      if (q.t !== 'audio') speak(q.w.say || q.w.hz);
      i++; setTimeout(show, ok ? 1200 : 2400);
    });
  };
  const end = () => {
    const score = Math.round(100 * right / qs.length);
    const wasDone = isDone(l.id);
    p.quiz = Math.max(p.quiz, score); save(); renderSidebar();
    const nxt = lessonById(l.id + 1);
    el.innerHTML = `
      <div class="card" style="text-align:center">
        ${MASCOT(score >= 80 ? 'cheer' : 'sad', 130)}
        <div class="score">${score}%</div>
        <p>${score >= 80 ? (wasDone ? 'مزيان، باقي حافظ! 💪' : '🎉 برافو! اليوم ' + l.id + ' تحسب كامل ✓') : 'خاصك 80% باش يتحسب النهار. راجع الكلمات وعاود.'}</p>
        <div class="row" style="justify-content:center">
          <button class="btn" data-open="${l.id}:quiz">🔁 عاود الاختبار</button>
          ${score >= 80 && nxt ? `<button class="btn primary" data-lesson="${nxt.id}">اليوم ${nxt.id} ⟵</button>` : ''}
          ${score < 80 ? `<button class="btn primary" data-open="${l.id}:learn">📖 راجع الدرس</button>` : ''}
        </div>
      </div>`;
  };
  show();
}

/* ================= global events ================= */
document.addEventListener('click', e => {
  const say = e.target.closest('[data-say]');
  if (say) { speak(say.dataset.say); return; }
  const les = e.target.closest('[data-lesson]');
  if (les && !les.disabled) { location.hash = 'day-' + les.dataset.lesson; return; }
  const op = e.target.closest('[data-open]');
  if (op) { const [id, tab] = op.dataset.open.split(':'); location.hash = `day-${id}/${tab}`; return; }
  const go = e.target.closest('[data-go]');
  if (go) { if (location.hash.slice(1) === go.dataset.go) route(); else location.hash = go.dataset.go; return; }
});
$('#homeLink').onclick = e => { e.preventDefault(); location.hash = 'home'; };
// course switch (Chinese / English): each course keeps its own progress and reviews
$('#homeLink').innerHTML = MASCOT('happy', 34) + C.brand;
document.title = C.title;
document.documentElement.dataset.course = COURSE_ID;
if (C.ui === 'zh' && window.I18N_ZH) window.I18N_ZH.start();
$('#courseSelect').innerHTML = Object.values(COURSES).map(c => `<option value="${c.id}">${c.flag} ${esc(c.name)}</option>`).join('');
$('#courseSelect').value = COURSE_ID;
$('#courseSelect').onchange = e => { try { localStorage.setItem('course', e.target.value); } catch {} location.hash = ''; location.reload(); };
$('#menuBtn').onclick = () => $('#sidebar').classList.toggle('open');
$('#slowToggle').onchange = e => { state.slow = e.target.checked; };
$('#langSelect').value = state.lang;
$('#langSelect').onchange = e => { state.lang = e.target.value; localStorage.setItem('hsk-lang', state.lang); if (!location.hash.startsWith('#exam-')) route(); };
$('#voiceBadge').onclick = () => {
  if (zhVoice) return speak(C.voiceTest);
  if (IS_DAR) return alert('浏览器里没有阿拉伯语语音。请使用 Microsoft Edge（有摩洛哥阿拉伯语语音 Jamal / Mouna）或 Google Chrome。');
  if (!IS_ZH) return alert('ما لقيتش صوت إنگليزي ف البراوزر. استعمل Microsoft Edge ولا Google Chrome.');
  alert('ما لقيتش صوت شينوي ف البراوزر.\n\nالحل:\n1) استعمل Microsoft Edge (فيه أصوات شينوية مزيانين بحال Xiaoxiao) ولا Google Chrome.\n2) ولا ف Windows: Settings → Time & Language → Speech → Add voices → 中文(中国).\nمن بعد عاود حل الصفحة.');
};

function route() {
  const h = location.hash.slice(1);
  const m = h.match(/^day-(\d+)(?:\/(\w+))?$/);
  if (m && lessonById(+m[1])) return openLesson(+m[1], m[2] || 'learn');
  if (h === 'tones' && IS_ZH) return renderTones();
  if (h === 'review') return renderReview();
  if (h === 'exams' && IS_ZH) return renderExamList();
  if (h === 'chat') return renderChat();
  const ex = h.match(/^exam-([\w-]+)$/);
  if (ex && EXAMS.find(e => e.id === ex[1])) return renderExamIntro(EXAMS.find(e => e.id === ex[1]));
  renderHome();
}
window.addEventListener('hashchange', route);
route();
})();

// Installable app + works offline once opened (see sw.js). Only on http(s), not file://.
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
