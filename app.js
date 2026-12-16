// 俺たちの秋学期 — 本番形式の5択問題アプリ
import SUBJECTS from './data/subjects.js';
import NOTES from './data/patchnotes.js';
import { sfx } from './sfx.js';
import { viewHima, leaveHima, rewardCorrect, himaSummary, owlSVG, giveReward } from './himakoroshi.js';

const VERSION = NOTES[0].version;

const KEY = 'oretachi:v1';
const SKEY = 'oretachi:session';
// バックアップ：この3つ（成績・途中の問題・ヒマコロシ＝冒険と歴史）を1つのファイルに書き出す
const BACKUP_KEYS = ['oretachi:v1', 'oretachi:session', 'oretachi:hima'];
const BKEY = 'oretachi:lastBackup';
const $app = document.getElementById('app');

/* ---------- 保存 ---------- */
function readJSON(k, fallback) {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
function writeJSON(k, v) {
  try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch { /* 保存できない環境 */ }
}
const store = Object.assign({ settings: { shufflePast: false, shuffleOriginal: true, sound: true }, stats: {}, history: [], lessons: {} }, readJSON(KEY, {}));
store.lessons ||= {};
if (store.settings.sound === undefined) store.settings.sound = true;
if (store.settings.spaced === undefined) store.settings.spaced = true;      // 正解した問題も3日後にもう一度
if (store.settings.questReview === undefined) store.settings.questReview = true; // 冒険のボス戦で間違えた問題を復習へ
sfx.enabled = store.settings.sound;
store.settings.theme ||= 'auto';
store.settings.zoom ||= 'm';
const ZOOM = { s: 0.92, m: 1, l: 1.12 };
function applyZoom() { document.documentElement.style.setProperty('--zoom', ZOOM[store.settings.zoom] || 1); }
applyZoom();
function applyTheme() {
  const t = store.settings.theme;
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  else delete document.documentElement.dataset.theme;
  // ブラウザのバーの色を画面の背景に合わせる
  const dark = t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#0b1120' : '#f4f6fb');
}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
applyTheme();
const save = () => writeJSON(KEY, store);
let session = readJSON(SKEY, null);
const saveSession = () => writeJSON(SKEY, session);

/* ---------- 小物 ---------- */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const NUMS = ['(1)', '(2)', '(3)', '(4)', '(5)'];
const numOf = (i) => (cur && cur.letters ? `(${'ABCDE'[i]})` : NUMS[i]); // TOEIC は (A)〜(D)
const ICON = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>',
};

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200);
}

function top(title, { back = null, sub = '', right = '' } = {}) {
  return `<header class="top"><div class="top-in">
    ${back !== null ? `<button class="icon-btn" data-act="back" data-to="${esc(back)}" aria-label="戻る">${ICON.back}</button>` : ''}
    <h1>${esc(title)}</h1>${sub ? `<span class="sub" id="topsub">${sub}</span>` : ''}${right}
  </div></header>`;
}

/* ---------- 科目データ ---------- */
const loaded = {};
async function getSubject(id) {
  if (loaded[id]) return loaded[id];
  const meta = SUBJECTS.find((s) => s.id === id);
  if (!meta) return null;
  const mod = (await import('./data/' + meta.module.replace(/^\.\//, ''))).default;
  const s = { ...meta, ...mod, meta, groupById: {}, qById: {} };
  for (const g of s.groups) {
    g.source = g.source || 'original';
    s.groupById[g.id] = g;
    for (const q of g.questions) { s.qById[q.id] = q; q.group = g; }
  }
  s.lessons = s.lessons || [];
  s.lessonById = {};
  s.lessons.forEach((l, i) => { l.index = i; s.lessonById[l.id] = l; });
  return (loaded[id] = s);
}
const isPast = (g) => g.source !== 'original';
const choicesOf = (q) => q.choices || q.group.sharedChoices;
const monoOf = (q) => q.mono || q.group.sharedMono;
const stat = (qid) => store.stats[qid] || (store.stats[qid] = { c: 0, w: 0, r: false });
const DAY3 = 3 * 86400000;
// 復習：間違えた問題 ＋（設定オンなら）正解してから3日たった問題
const isDue = (st) => !!st && (st.r || (store.settings.spaced && st.due && st.due <= Date.now()));
const reviewIds = (s) => s.groups.flatMap((g) => g.questions).filter((q) => isDue(store.stats[q.id])).map((q) => q.id);
// 苦手だけ特訓：正解より間違いのほうが多い（同じも含む）問題。間違いの差が大きい順に最大20問
const weakIds = (s) => s.groups.flatMap((g) => g.questions).map((q) => [q.id, store.stats[q.id]]).filter(([, st]) => st && st.w > 0 && st.w >= st.c)
  .sort((a, b) => (b[1].w - b[1].c) - (a[1].w - a[1].c) || b[1].w - a[1].w).slice(0, 20).map(([id]) => id);
// 総合模試の配分：すべての回から、問題数に応じてなるべく均等に total 問
function autoBlueprint(s, total) {
  const ks = Object.keys(s.lectures).map(Number).filter((k) => s.groups.some((g) => g.lecture === k && !isPast(g))).sort((a, b) => a - b);
  const base = Math.floor(total / ks.length); let extra = total - base * ks.length;
  return ks.map((k) => ({ lecture: k, n: base + (extra-- > 0 ? 1 : 0) }));
}
const lecRange = (s) => { const ks = Object.keys(s.lectures).map(Number).sort((a, b) => a - b); return ks.length ? `第${ks[0]}〜${ks[ks.length - 1]}回` : ''; };

/* ---------- ルーター ---------- */
let timer = null;
let cur = null; // 表示中の科目
window.addEventListener('hashchange', route);
let routeSeq = 0; // 非同期の描画が古い画面に上書きしないように
async function route() {
  routeSeq++;
  clearInterval(timer);
  document.body.classList.remove('sheet-open');
  leaveHima();
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  window.scrollTo(0, 0);
  if (parts[0] === 's' && parts[1]) {
    const s = await getSubject(parts[1]);
    if (!s) return go('');
    cur = s;
    const page = parts[2] || '';
    if (page === 'lessons') return viewLessons(s);
    if (page === 'lesson' && s.lessonById[parts[3]]) return viewLesson(s, s.lessonById[parts[3]]);
    if (page === 'field') return viewField(s);
    if (page === 'past') return viewPast(s);
    if (page === 'history') return viewHistory(s);
    if (page === 'stats') return viewStats(s);
    if (page === 'quiz') return session && session.subject === s.id && !session.finished ? viewQuiz(s) : go('s/' + s.id);
    if (page === 'result') return session && session.subject === s.id && session.finished ? viewResult(s) : go('s/' + s.id);
    return viewSubject(s);
  }
  if (parts[0] === 'settings') return viewSettings();
  if (parts[0] === 'notes') return viewNotes();
  if (parts[0] === 'hima') return viewHima($app, top, HIMA_API);
  return viewHome();
}
function go(path) {
  const h = '#/' + path;
  if (location.hash === h) route(); else location.hash = h;
}

/* ---------- ホーム ---------- */
// ホームの科目のまとまり（科目が増えたので見出しで分ける。冒険の章の「本編」「エクストラ」と同じ分け方）
const SUBJ_GROUPS = [['授業', ['ccpp', 'db', 'sd']], ['英語・資格', ['toeicL', 'toeic', 'menkyo']], ['宇宙', ['uchu', 'taiyo']], ['エクストラ', ['kyoryu', 'doku', 'taisen', 'shinwa']]];
async function viewHome() {
  const resume = session && !session.finished ? session : null;
  const resumeMeta = resume && SUBJECTS.find((s) => s.id === resume.subject);
  const my = routeSeq;
  const subs = await Promise.all(SUBJECTS.map((m) => getSubject(m.id)));
  if (my !== routeSeq) return; // 読み込み中に別の画面へ移ったとき
  const hs = himaSummary();
  const tile = (s) => {
    const qs = s.groups.flatMap((g) => g.questions);
    let c = 0, w = 0, tried = 0;
    for (const q of qs) { const st = store.stats[q.id]; if (st && st.c + st.w) { c += st.c; w += st.w; tried++; } }
    const acc = c + w ? Math.round((c / (c + w)) * 100) : null;
    const lessonsDone = s.lessons.filter((l) => store.lessons[l.id]).length;
    const days = s.meta.examDate ? Math.ceil((new Date(s.meta.examDate + 'T00:00:00') - new Date(new Date().toDateString())) / 86400000) : null;
    return `<button class="stile" data-act="nav" data-to="s/${s.id}" style="--c:${s.meta.color}">
      <span class="stile-top"><span class="stile-mark">${esc(s.meta.mark || '')}</span>${days != null && days >= 0 ? `<span class="stile-days">${days === 0 ? '本番！' : `あと<b>${days}</b>日`}</span>` : ''}</span>
      <b class="stile-name">${esc(s.meta.short || s.meta.name)}</b>
      <span class="stile-row"><b>${acc == null ? '—' : acc + '<small>%</small>'}</b><small>${tried}/${qs.length}問</small></span>
      <span class="stile-bar"><i style="width:${acc || 0}%"></i></span>
    </button>`;
  };
  $app.innerHTML = `
    ${top('俺たちの秋学期', { right: `<button class="icon-btn" data-act="share" aria-label="共有">${ICON.share}</button><button class="icon-btn" data-act="nav" data-to="settings" aria-label="設定">${ICON.gear}</button>` })}
    <main class="wrap home">
      ${resume && resumeMeta ? `
        <button class="resume-banner" data-act="resume" style="--c:${resumeMeta.color}">
          <span class="rb-play">▶</span>
          <span class="rb-txt"><small>続きから</small><b>${esc(resume.title)}</b><small>${esc(resumeMeta.name)} ・ ${Object.keys(resume.answers).length}/${resume.qids.length}問</small></span>
          <span class="rb-ring" style="--p:${(Object.keys(resume.answers).length / resume.qids.length) * 100}"></span>
        </button>` : `<div class="home-hello"><img src="icons/icon-192.png" alt=""><div><b>今日もやろう。</b><small>本番と同じ形式で、テスト対策。</small></div></div>`}
      ${backupBanner()}${examStrip(subs)}${todayCard(subs)}
      ${SUBJ_GROUPS.map(([h, ids]) => { const xs = subs.filter((x) => ids.includes(x.id)); return xs.length ? `<h3 class="sec">${h}</h3><div class="stiles">${xs.map(tile).join('')}</div>` : ''; }).join('')}
      ${(() => { const rest = subs.filter((x) => !SUBJ_GROUPS.some(([, ids]) => ids.includes(x.id))); return rest.length ? `<h3 class="sec">そのほか</h3><div class="stiles">${rest.map(tile).join('')}</div>` : ''; })()}
      <button class="hima-banner" data-act="nav" data-to="hima">
        <span class="hb-owl">${owlSVG()}</span>
        <span class="hb-txt"><b>ヒマコロシ</b><small>フクロウ育成・ミニゲーム・冒険</small></span>
        <span class="hb-stats"><span>🌰 ${hs.food}</span>${hs.quest ? `<span>⚔️ ${esc(hs.quest)}</span>` : ''}</span>
      </button>
      <button class="note-row" data-act="nav" data-to="notes"><span>📝 パッチノート</span><small>v${VERSION} ・ ${fmtDate(NOTES[0].date)} 更新</small><span class="chev">${ICON.next}</span></button>
    </main>`;
}

/* ---------- 科目トップ ---------- */
function viewSubject(s) {
  const all = s.groups.flatMap((g) => g.questions);
  const tried = all.filter((q) => store.stats[q.id] && store.stats[q.id].c + store.stats[q.id].w > 0);
  const c = tried.reduce((a, q) => a + store.stats[q.id].c, 0);
  const w = tried.reduce((a, q) => a + store.stats[q.id].w, 0);
  const rev = reviewIds(s).length, weak = weakIds(s).length;
  const hist = store.history.filter((h) => h.subject === s.id && h.kind !== 'review' && h.kind !== 'weak');
  const resume = session && !session.finished && session.subject === s.id;
  $app.innerHTML = `
    ${top(s.name, { back: '' })}
    <main class="wrap">
      ${examCountdown(s)}
      <div class="stats mt">
        <div><b>${all.length}</b><small>問題数</small></div>
        <div><b>${tried.length}</b><small>解いた問題</small></div>
        <div><b>${c + w ? Math.round((c / (c + w)) * 100) + '%' : '—'}</b><small>正答率</small></div>
      </div>
      ${resume ? `<h3 class="sec">続きから</h3><div class="menu"><button class="menu-btn resume" data-act="resume"><span class="ic">▶</span><div><b>${esc(session.title)}</b><small>回答 ${Object.keys(session.answers).length}/${session.qids.length}</small></div></button></div>` : ''}
      <h3 class="sec">解く</h3>
      <div class="menu">
        ${s.lessons.length ? `<button class="menu-btn" data-act="nav" data-to="s/${s.id}/lessons"><span class="ic">基</span><div><b>基礎コース</b><small>説明を読んで確認問題 ・ クリア ${s.lessons.filter((l) => store.lessons?.[l.id]).length}/${s.lessons.length}</small></div></button>` : ''}
        <button class="menu-btn" data-act="nav" data-to="s/${s.id}/field"><span class="ic">分</span><div><b>分野別</b><small>回・問題の型を選んで、1問ずつ解説つき</small></div></button>
        ${(s.mocks || []).map((mk, i) => `<button class="menu-btn" data-act="mock" data-i="${i}"><span class="ic">模</span><div><b>${esc(mk.all ? mk.name.replace('{range}', lecRange(s)) : mk.name)}</b><small>${mk.note ? esc(mk.note) : '本番と同じ配分'} ・ ${mk.minutes}分</small></div></button>`).join('')}
        ${s.mock ? `<button class="menu-btn" data-act="mock"><span class="ic">模</span><div><b>${esc(s.mock.name)}</b><small>${s.mock.note ? esc(s.mock.note) : '本番と同じ配分'} ・ 最後にまとめて採点${s.mock.minutes ? ` ・ ${s.mock.minutes}分` : ''}</small></div></button>` : ''}
        <button class="menu-btn" ${(s.pastExams || []).length ? `data-act="nav" data-to="s/${s.id}/past"` : 'disabled'}><span class="ic">本</span><div><b>本番の問題</b><small>${esc((s.pastExams || []).map((p) => p.name).join('・') || 'まだありません')}</small></div></button>
        <button class="menu-btn" data-act="weak" ${weak ? '' : 'disabled'}><span class="ic">苦</span><div><b>苦手だけ特訓</b><small>${weak ? '正解より間違いが多い問題だけ（最大20問）' : '間違いの多い問題はまだありません'}</small></div>${weak ? `<span class="badge">${weak}</span>` : ''}</button>
        <button class="menu-btn" data-act="review" ${rev ? '' : 'disabled'}><span class="ic">復</span><div><b>復習</b><small>${rev ? '間違えた問題と、3日前に正解した問題。正解すると消えます' : 'まだありません'}</small></div>${rev ? `<span class="badge">${rev}</span>` : ''}</button>
      </div>
      <h3 class="sec">成績</h3>
      <div class="menu"><button class="menu-btn" data-act="nav" data-to="s/${s.id}/stats"><span class="ic">📊</span><div><b>苦手分析</b><small>回・型ごとの正答率、最近の伸び、次にやる回</small></div></button></div>
      <div class="card mt">
        ${hist.length ? hist.slice(-5).reverse().map(histRow).join('') + (hist.length > 5 ? `<button class="btn sub wide mt" data-act="nav" data-to="s/${s.id}/history">すべて見る</button>` : '') : '<p class="muted small" style="margin:0">模試や本番の問題を解くと、ここに記録されます。</p>'}
      </div>
    </main>`;
}
function histRow(h) {
  const d = new Date(h.date);
  return `<div class="hist"><span>${esc(h.title)}<br><small class="muted">${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}</small></span><b>${h.score}/${h.total}</b></div>`;
}
function viewHistory(s) {
  const hist = store.history.filter((h) => h.subject === s.id && h.kind !== 'review' && h.kind !== 'weak');
  $app.innerHTML = `${top('成績の記録', { back: 's/' + s.id })}<main class="wrap"><div class="card mt">${hist.slice().reverse().map(histRow).join('') || '<p class="muted">まだありません</p>'}</div></main>`;
}

/* ---------- 本番の問題 ---------- */
function viewPast(s) {
  const list = s.pastExams || [];
  $app.innerHTML = `
    ${top('本番の問題', { back: 's/' + s.id })}
    <main class="wrap">
      ${list.map((p) => {
        const n = s.groups.filter((g) => g.source === p.source).reduce((a, g) => a + g.questions.length, 0);
        return `<div class="card mt"><b>${esc(p.name)}</b> <span class="muted small">全${n}問</span>
          ${p.note ? `<p class="muted small" style="margin:4px 0 12px">${esc(p.note)}</p>` : ''}
          <div class="row"><button class="btn" data-act="past" data-src="${esc(p.source)}" data-mode="exam">本番形式で解く</button>
          <button class="btn sub" data-act="past" data-src="${esc(p.source)}" data-mode="practice">解説を見ながら</button></div></div>`;
      }).join('') || '<p class="muted mt">まだありません</p>'}
      <p class="muted small mt">本番形式：最後にまとめて採点。 解説を見ながら：1問ごとに正解と解説が出ます。</p>
    </main>`;
}

/* ---------- 分野別 ---------- */
let fieldSel = null;
function viewField(s) {
  if (!fieldSel || fieldSel.subject !== s.id) fieldSel = { subject: s.id, lectures: new Set(), types: new Set(), src: 'all', shuffle: true };
  const f = fieldSel;
  const match = (g, ignore) =>
    (ignore === 'l' || !f.lectures.size || f.lectures.has(String(g.lecture))) &&
    (ignore === 't' || !f.types.size || f.types.has(g.type)) &&
    (f.src === 'all' || (f.src === 'original' ? !isPast(g) : isPast(g)));
  const count = (pred) => s.groups.filter(pred).reduce((a, g) => a + g.questions.length, 0);
  const n = count((g) => match(g));
  $app.innerHTML = `
    ${top('分野別', { back: 's/' + s.id })}
    <main class="wrap">
      <div class="sec-row"><h3 class="sec">回（選ばなければ全部）</h3>
        <div class="mini-btns"><button data-act="fall">すべて</button><button data-act="fnone">解除</button></div></div>
      <div class="lec-list">${Object.entries(s.lectures).map(([k, v]) => {
        const m = v.match(/^(第\S+?回)\s*(.*)$/) || [null, v, ''];
        const qn = count((g) => String(g.lecture) === k && match(g, 'l'));
        const acc = accFor(s, (g) => String(g.lecture) === k);
        const on = f.lectures.has(k);
        return `<button class="lec" data-act="fl" data-k="${k}" aria-pressed="${on}" ${qn || on ? '' : 'disabled'}>
          <span class="box">${on ? '✓' : ''}</span>
          <span class="body"><span class="no">${esc(m[1])}</span><span class="ttl">${esc(m[2])}</span>
            <span class="meta"><span>${qn}問 ・ ${acc ? `正答率 ${acc.pct}%` : 'まだ解いていない'}</span>${acc ? `<span class="meter"><i style="width:${acc.pct}%"></i></span>` : ''}</span></span>
        </button>`;
      }).join('')}</div>
      <div class="sec-row"><h3 class="sec">問題の型（選ばなければ全部）</h3>
        <div class="mini-btns"><button data-act="tall">すべて</button><button data-act="tnone">解除</button></div></div>
      <div class="lec-list">${Object.entries(s.types).map(([k, v]) => {
        const qn = count((g) => g.type === k && match(g, 't'));
        const acc = accFor(s, (g) => g.type === k);
        const on = f.types.has(k);
        return `<button class="lec" data-act="ft" data-k="${k}" aria-pressed="${on}" ${qn || on ? '' : 'disabled'}>
          <span class="box">${on ? '✓' : ''}</span>
          <span class="body"><span class="no">${esc(v)}</span>
            <span class="meta"><span>${qn}問 ・ ${acc ? `正答率 ${acc.pct}%` : 'まだ解いていない'}</span>${acc ? `<span class="meter"><i style="width:${acc.pct}%"></i></span>` : ''}</span></span>
        </button>`;
      }).join('')}</div>
      <h3 class="sec">問題の種類</h3>
      <div class="chips">${[['all', '両方'], ['original', 'オリジナル'], ['past', '本番の問題']].map(([k, v]) => `<button class="chip" data-act="fs" data-k="${k}" aria-pressed="${f.src === k}">${v}</button>`).join('')}</div>
      <div class="card mt"><label class="switch"><span>出題順をシャッフル</span><input type="checkbox" data-act="fsh" ${f.shuffle ? 'checked' : ''}></label></div>
    </main>
    <div class="bottom"><div class="bottom-in"><button class="btn" data-act="fstart" ${n ? '' : 'disabled'}>${n}問を解く</button></div></div>`;
  fieldSel.match = match;
}

// 条件に合う大問の自分の正答率（解いたことのある問題の正解・不正解の合計から）
function accFor(s, pred) {
  let c = 0, w = 0;
  for (const g of s.groups) if (pred(g)) for (const q of g.questions) { const st = store.stats[q.id]; if (st) { c += st.c; w += st.w; } }
  return c + w ? { pct: Math.round((c / (c + w)) * 100) } : null;
}

/* ---------- 学習の記録（日ごと）・連続学習・追いこみ ---------- */
const dayKey = (t = new Date()) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
store.daily ||= {};      // { 'YYYY-MM-DD': { 科目id: [解いた数, 正解数] } }
store.cram ||= {};       // { 'YYYY-MM-DD': { 科目id: { ids, done } } } 今日やる分
store.streakGot ||= {};  // 連続学習のごほうびを受け取った記録
function logAnswer(sid, ok, lec) {
  if (!sid) return;
  const e = (store.daily[dayKey()] ||= {}); const a = (e[sid] ||= [0, 0]); a[0]++; if (ok) a[1]++;
  // 冒険との連動：今日その回で正解した数（5問以上で冒険のその回が攻撃×1.2）。今日の分だけ持つ
  if (ok && lec != null) { if (store.lecToday?.d !== dayKey()) store.lecToday = { d: dayKey() }; const m = (store.lecToday[sid] ||= {}); m[lec] = (m[lec] || 0) + 1; }
  checkStreak();
}
// 問題 id → 回（科目ごとに一度だけ作る）
function lecOfQ(s, qid) {
  if (!s?.groups) return null;
  if (!s._lecOf) { s._lecOf = {}; for (const g of s.groups) for (const q of g.questions) s._lecOf[q.id] = g.lecture; }
  return s._lecOf[qid] ?? null;
}
const dayTotal = (d) => Object.values(store.daily[d] || {}).reduce((x, a) => x + a[0], 0);
function streakNow() {
  let n = 0; const t = new Date();
  if (!dayTotal(dayKey(t))) t.setDate(t.getDate() - 1); // 今日まだなら昨日までの連続
  while (dayTotal(dayKey(t))) { n++; t.setDate(t.getDate() - 1); }
  return n;
}
const STREAK_REW = [[3, 3, 0], [7, 5, 1], [14, 10, 2], [30, 20, 3]]; // [日数, 🌰, 🎟️]
function checkStreak() {
  const n = streakNow(); const st = new Date(); st.setDate(st.getDate() - n + 1); const key = dayKey(st);
  for (const [len, food, tk] of STREAK_REW) {
    if (n < len || store.streakGot[`${key}+${len}`]) continue;
    store.streakGot[`${key}+${len}`] = 1; giveReward(food, tk);
    toast(`🔥 ${len}日連続！ 🌰${food}${tk ? ` と 🎟️ガチャチケット${tk}枚` : ''}`);
  }
}
const daysTo = (date) => (date ? Math.ceil((new Date(date + 'T00:00:00') - new Date(new Date().toDateString())) / 86400000) : null);
const lecLabel = (s, k) => { const v = s.lectures[k] || ''; return (v.match(/^(第\S+?回)/) || [null, v.split(/\s/)[0] || `第${k}回`])[1]; };
// 今日やる分：まだ正解していない・間違えたままの問題を、試験日までに1周できるよう割り振る（まだの回・正答率が低い回から）
function cramPlan(s) {
  const days = daysTo(s.meta.examDate); if (days == null || days < 0) return null;
  const d = dayKey(), saved = store.cram[d]?.[s.id];
  const all = s.groups.flatMap((g) => g.questions);
  if (!saved) {
    const pool = all.filter((q) => { const st = store.stats[q.id]; return !st || !st.c || st.r; });
    const src = pool.length ? pool : all;
    const n = Math.min(30, Math.max(5, Math.ceil((pool.length || 10) / Math.max(1, days))));
    const lacc = {}; for (const k of Object.keys(s.lectures)) { const a = accFor(s, (g) => String(g.lecture) === k); lacc[k] = a ? a.pct : -1; }
    const pick = shuffle([...src]).sort((a, b) => (lacc[a.group.lecture] ?? 0) - (lacc[b.group.lecture] ?? 0)).slice(0, n);
    (store.cram[d] ||= {})[s.id] = { ids: pick.map((q) => q.id), done: false };
    for (const k of Object.keys(store.cram)) if (k < dayKey(new Date(Date.now() - 14 * 86400000))) delete store.cram[k]; // 古い記録は消す
    save();
  }
  const c = store.cram[d][s.id], qs = c.ids.map((id) => s.qById[id]).filter(Boolean);
  const lecs = [...new Set(qs.map((q) => String(q.group.lecture)))];
  return { days, n: qs.length, qs, done: c.done, lecs: lecs.slice(0, 2).map((k) => lecLabel(s, k)).join('・') + (lecs.length > 2 ? ' ほか' : '') };
}
function startCram(s) {
  const p = cramPlan(s); if (!p) return;
  const by = new Map(); for (const q of p.qs) { if (!by.has(q.group)) by.set(q.group, []); by.get(q.group).push(q); }
  makeSession(s, { kind: 'cram', mode: 'practice', title: `今日の追いこみ ${p.n}問`, groups: [...by].map(([g, qs]) => ({ g, qs })) });
}
// ホームの「今日」カード：連続日数・今週・今日やる分（月のカレンダーはたたんでおく）
let calOpen = false;
function todayCard(subs) {
  const t = new Date(), n = streakNow(), next = STREAK_REW.find(([len]) => len > n);
  const cell = (d, cls = '') => { const v = dayTotal(dayKey(d)); const lv = v ? (v >= 30 ? 3 : v >= 10 ? 2 : 1) : 0; return `<span class="cal-d l${lv}${dayKey(d) === dayKey(t) ? ' today' : ''}${cls}" title="${v}問">${d.getDate()}</span>`; };
  const ws = new Date(t); ws.setDate(t.getDate() - t.getDay());
  const week = [...Array(7)].map((_, i) => { const d = new Date(ws); d.setDate(ws.getDate() + i); return cell(d, d > t ? ' fut' : ''); }).join('');
  const y = t.getFullYear(), m = t.getMonth(), first = new Date(y, m, 1).getDay(), last = new Date(y, m + 1, 0).getDate();
  const month = [...Array(first)].map(() => '<span class="cal-d emp"></span>').join('') + [...Array(last)].map((_, i) => cell(new Date(y, m, i + 1))).join('');
  const cram = subs.map((s) => ({ s, p: cramPlan(s) })).filter((x) => x.p);
  return `<div class="card today mt">
    <div class="td-head"><b>🔥 ${n}日連続</b><small>${next ? `あと${next[0] - n}日で 🌰${next[1]}${next[2] ? `＋🎟️${next[2]}` : ''}` : '30日達成！'}</small>
      <button class="td-calbtn" data-act="calopen" aria-expanded="${calOpen}">${calOpen ? '閉じる' : `📅 ${m + 1}月`}</button></div>
    <div class="cal-grid">${['日', '月', '火', '水', '木', '金', '土'].map((w) => `<span class="cal-w">${w}</span>`).join('')}${calOpen ? month : week}</div>
    ${cram.length ? `<div class="td-cram"><span class="td-lbl">📌 今日やる分</span>${cram.map(({ s, p }) => p.done
      ? `<span class="td-chip done" style="--c:${s.meta.color}">${esc(s.meta.mark || '')} ✓</span>`
      : `<button class="td-chip" data-act="cram" data-sid="${s.id}" style="--c:${s.meta.color}" title="${esc(p.lecs)}">${esc(s.meta.mark || '')} <b>${p.n}問</b></button>`).join('')}</div>` : ''}
  </div>`;
}

/* ---------- テスト日のカウントダウン ---------- */
// 科目ページの上：本番までの日数と、ここまでの仕上がり（解いた問題の割合・正答率）
function examCountdown(s) {
  const d = daysTo(s.meta.examDate); if (d == null || d < 0) return '';
  const qs = s.groups.flatMap((g) => g.questions); let c = 0, w = 0, tried = 0;
  for (const q of qs) { const st = store.stats[q.id]; if (st && st.c + st.w) { c += st.c; w += st.w; tried++; } }
  const dt = new Date(s.meta.examDate + 'T00:00:00'), wd = '日月火水木金土'[dt.getDay()];
  const per = d > 0 ? Math.ceil(Math.max(0, qs.length - tried) / d) : 0;
  return `<div class="cd-card mt${d <= 7 ? ' hot' : ''}" style="--c:${s.meta.color}">
    <div class="cd-main"><small>本番 ${dt.getMonth() + 1}/${dt.getDate()}（${wd}）まで</small><b>${d === 0 ? '今日が本番！' : `あと<em>${d}</em>日`}</b></div>
    <div class="cd-side"><span>解いた ${tried}/${qs.length}問</span><span>正答率 ${c + w ? Math.round((c / (c + w)) * 100) + '%' : '—'}</span>${per ? `<span>1日 <b>${per}</b>問で全問1周</span>` : ''}</div>
  </div>`;
}
// ホーム：近いテストの順に並べたカウントダウン
function examStrip(subs) {
  const xs = subs.map((s) => ({ s, d: daysTo(s.meta.examDate) })).filter((x) => x.d != null && x.d >= 0).sort((a, b) => a.d - b.d);
  if (!xs.length) return '';
  return `<div class="cd-strip mt"><span class="td-lbl">⏳ テストまで</span>${xs.map(({ s, d }) => `<button class="cd-chip${d <= 7 ? ' hot' : ''}" data-act="nav" data-to="s/${s.id}" style="--c:${s.meta.color}"><small>${esc(s.meta.short || s.meta.name)}</small><b>${d === 0 ? '本番！' : `${d}<small>日</small>`}</b></button>`).join('')}</div>`;
}

/* ---------- 苦手分析 ---------- */
function viewStats(s) {
  const bar = (label, a, total, extra = '') => `<div class="wk-row"><span class="wk-l">${label}</span><span class="wk-track"><i class="${a == null ? '' : a < 60 ? 'bad' : a < 80 ? 'mid' : 'good'}" style="width:${a ?? 0}%"></i></span><b class="wk-v">${a == null ? 'まだ' : a + '%'}</b>${extra}</div>`;
  const lecs = Object.keys(s.lectures).map((k) => { const qs = s.groups.filter((g) => String(g.lecture) === k).flatMap((g) => g.questions); const a = accFor(s, (g) => String(g.lecture) === k); return { k, n: qs.length, a: a ? a.pct : null }; }).filter((x) => x.n);
  const types = Object.entries(s.types || {}).map(([k, v]) => { const a = accFor(s, (g) => g.type === k); const n = s.groups.filter((g) => g.type === k).length; return { v, n, a: a ? a.pct : null }; }).filter((x) => x.n);
  const weakest = [...lecs].sort((a, b) => (a.a ?? -1) - (b.a ?? -1))[0];
  const days = [...Array(14)].map((_, i) => { const t = new Date(); t.setDate(t.getDate() - 13 + i); const e = store.daily[dayKey(t)]?.[s.id] || [0, 0]; return { d: t, n: e[0], c: e[1] }; });
  const sum = (arr) => arr.reduce((x, e) => [x[0] + e.n, x[1] + e.c], [0, 0]);
  const [n7, c7] = sum(days.slice(7)), [n0, c0] = sum(days.slice(0, 7));
  const p7 = n7 ? Math.round((c7 / n7) * 100) : null, p0 = n0 ? Math.round((c0 / n0) * 100) : null;
  const mx = Math.max(1, ...days.slice(7).map((e) => e.n));
  $app.innerHTML = `${top('苦手分析', { back: 's/' + s.id })}
    <main class="wrap">
      ${weakest ? `<div class="card mt wk-next"><small>次はこの回</small><b>${esc(s.lectures[weakest.k])}</b><span class="muted small">${weakest.a == null ? 'まだ解いていない' : `正答率 ${weakest.a}%`} ・ ${weakest.n}問</span>
        <button class="btn mt" data-act="nextlec" data-k="${weakest.k}">この回を解く（解説つき）</button></div>` : ''}
      <h3 class="sec">最近の伸び</h3>
      <div class="card"><div class="wk-recent"><div><small>この7日</small><b>${n7}問</b><span>${p7 == null ? '—' : p7 + '%'}</span></div><div><small>その前の7日</small><b>${n0}問</b><span>${p0 == null ? '—' : p0 + '%'}</span></div>
        <div><small>正答率の変化</small><b class="${p7 != null && p0 != null ? (p7 >= p0 ? 'up' : 'down') : ''}">${p7 != null && p0 != null ? `${p7 >= p0 ? '+' : ''}${p7 - p0}` : '—'}</b><span>ポイント</span></div></div>
        <div class="wk-days">${days.slice(7).map((e) => `<span><i style="height:${(e.n / mx) * 100}%"></i><small>${e.d.getDate()}</small></span>`).join('')}</div></div>
      <h3 class="sec">回ごとの正答率</h3>
      <div class="card">${lecs.map((x) => bar(esc(lecLabel(s, x.k)), x.a, x.n)).join('')}</div>
      ${types.length ? `<h3 class="sec">問題の型ごとの正答率</h3><div class="card">${types.map((x) => bar(esc(x.v), x.a, x.n)).join('')}</div>` : ''}
      <p class="muted small mt">赤：60%未満 ・ 黄：80%未満 ・ 緑：80%以上 ・ グレー：まだ解いていない</p>
    </main>`;
}
function startLecture(s, k) {
  const groups = shuffle(s.groups.filter((g) => String(g.lecture) === String(k))).map((g) => ({ g, qs: g.questions }));
  makeSession(s, { kind: 'field', mode: 'practice', title: `${lecLabel(s, k)} 苦手克服`, groups });
}

/* ---------- セッション作成 ---------- */
function makeSession(s, { kind, mode, title, groups, minutes = 0 }) {
  const pages = [];
  const order = {};
  const shufflePast = store.settings.shufflePast, shuffleOrig = store.settings.shuffleOriginal;
  for (const { g, qs } of groups) {
    pages.push({ gid: g.id, qids: qs.map((q) => q.id) });
    const doShuffle = !s.fixedChoices && (isPast(g) ? shufflePast : shuffleOrig); // 免許の○×は並びを固定
    const perm = (n) => { const a = [...Array(n).keys()]; return doShuffle ? shuffle(a) : a; }; // 選択肢の数に合わせる（TOEIC は4択）
    if (g.sharedChoices) order[g.id] = perm(g.sharedChoices.length);
    for (const q of qs) if (!g.sharedChoices) order[q.id] = perm(q.choices.length);
  }
  session = {
    subject: s.id, kind, mode, title, minutes, pages, order,
    qids: pages.flatMap((p) => p.qids), answers: {}, page: 0,
    startedAt: Date.now(), finished: false,
  };
  saveSession();
  go(`s/${s.id}/quiz`);
}

function startMock(s, mi = null) {
  const mk = mi == null ? s.mock : s.mocks[mi];
  const picked = [];
  for (const { lecture, n } of mk.blueprint || autoBlueprint(s, mk.all)) {
    const orig = shuffle(s.groups.filter((g) => g.lecture === lecture && !isPast(g)));
    const past = shuffle(s.groups.filter((g) => g.lecture === lecture && isPast(g)));
    let rest = n;
    for (const g of [...orig, ...past]) {
      if (rest <= 0) break;
      const qs = g.questions.slice(0, rest);
      picked.push({ g, qs });
      rest -= qs.length;
    }
  }
  makeSession(s, { kind: 'mock', mode: 'exam', title: mk.all ? mk.name.replace('{range}', lecRange(s)) : mk.name, groups: picked, minutes: mk.minutes });
  session.pass = mk.pass || 0; saveSession(); // 合格ライン（免許：仮免45/50・本免90/100）
}

function startPast(s, src, mode) {
  const p = (s.pastExams || []).find((x) => x.source === src);
  const groups = s.groups.filter((g) => g.source === src).map((g) => ({ g, qs: g.questions }));
  makeSession(s, { kind: 'past', mode, title: p ? p.name : '本番の問題', groups, minutes: mode === 'exam' ? s.mock?.minutes : 0 });
}

function startField(s) {
  const f = fieldSel;
  let gs = s.groups.filter((g) => f.match(g)).sort((a, b) => a.lecture - b.lecture);
  if (f.shuffle) gs = shuffle(gs);
  const labels = [...f.lectures].sort().map((k) => { const ln = s.lectures[k] || ''; return /^第/.test(ln) ? ln.match(/^(第\S+?回)/)[1] : ln || `第${k}回`; }) // TOEIC・免許は「Part 6」「仮免 信号・標識」のように分野名で.concat([...f.types].map((k) => s.types[k]));
  makeSession(s, { kind: 'field', mode: 'practice', title: '分野別' + (labels.length ? '：' + labels.join('・') : ''), groups: gs.map((g) => ({ g, qs: g.questions })) });
}

function startReview(s, qids, title = '復習', kind = 'review') {
  const set = new Set(qids);
  const groups = s.groups
    .map((g) => ({ g, qs: g.questions.filter((q) => set.has(q.id)) }))
    .filter((x) => x.qs.length);
  if (!groups.length) return toast('復習する問題はありません');
  makeSession(s, { kind, mode: 'practice', title, groups: shuffle(groups) });
}

/* ---------- 問題画面 ---------- */
function qNumber(qid) { return session.qids.indexOf(qid) + 1; }

const SQL_KW = /\b(SELECT|FROM|WHERE|AND|OR|NOT|IN|BETWEEN|LIKE|IS|NULL|ORDER|BY|ASC|DESC|LIMIT|OFFSET|GROUP|HAVING|AS|DISTINCT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|ALTER|CASE|WHEN|THEN|ELSE|END|JOIN|INNER|LEFT|RIGHT|OUTER|ON|UNION|ALL|EXISTS|ANY|COUNT|SUM|AVG|MAX|MIN|PRIMARY|KEY|INTEGER|INT|VARCHAR|CHAR|DATE|DECIMAL)\b/i;
function highlightSQL(line) {
  const re = new RegExp(String.raw`(--.*$)|('(?:''|[^'])*')|(\?{3,})|` + SQL_KW.source, 'gi');
  let out = '', last = 0, m;
  while ((m = re.exec(line))) {
    out += esc(line.slice(last, m.index));
    const cls = m[1] ? 'cm' : m[2] ? 'str' : m[3] ? 'hole' : 'kw';
    out += `<span class="${cls}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(line.slice(last));
}
function highlight(line) {
  const re = /(\/\/.*$)|("(?:\\.|[^"\\])*")|('(?:\\.|[^'\\])*')|(\?{8})|\b(int|double|float|char|string|void|return|if|else|for|while|do|switch|case|default|break|continue|goto|const|using|namespace|new|delete|unsigned|bool|true|false|sizeof)\b/g;
  let out = '', last = 0, m;
  while ((m = re.exec(line))) {
    out += esc(line.slice(last, m.index));
    const cls = m[1] ? 'cm' : m[2] || m[3] ? 'str' : m[4] ? 'hole' : 'kw';
    out += `<span class="${cls}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(line.slice(last));
}
const yen = (h) => (cur && cur.yen ? h.replace(/\\/g, '¥') : h);
function renderCode(code, gid, lang = 'cpp', numbers = true) {
  const hl = lang === 'sql' ? highlightSQL : lang === 'text' ? esc : highlight;
  const rows = code.split('\n').map((l, i) => `<tr data-line="${i + 1}">${numbers ? `<td class="n">${i + 1}</td>` : ''}<td class="l">${yen(hl(l)) || ' '}</td></tr>`).join('');
  return `<div class="code${numbers ? '' : ' nonum'}" id="code-${gid}"><table>${rows}</table></div>`;
}
function renderTable(t) {
  return `<div class="dtable">${t.name ? `<div class="tname">${esc(t.name)}</div>` : ''}<div class="tscroll"><table>
    <thead><tr>${t.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${t.rows.map((r) => `<tr>${r.map((c) => `<td>${c === null ? '<span class="null">NULL</span>' : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
}
// "列1|列2\n値|値" 形式の文字列を小さな表に
function miniTable(txt) {
  const lines = txt.split('\n');
  if (lines.length === 1 && !lines[0].includes('|')) return esc(txt);
  const [h, ...rows] = lines.map((l) => l.split('|').map((c) => c.trim()));
  return `<table class="mini"><thead><tr>${h.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.length ? rows.map((r) => `<tr>${r.map((c) => `<td>${c === 'NULL' ? '<span class="null">NULL</span>' : esc(c)}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${h.length}" class="null">（0行）</td></tr>`}</tbody></table>`;
}
// 問題を解きながら見られる「コード／表／図」のラベル（無ければ空）
function refLabel(g) { return g.code ? '&lt;/&gt; コード' : g.tables?.length ? '▦ 表' : g.diagram ? '◇ 図' : ''; }
function renderDiagram(svg) { return `<div class="diagram">${svg}</div>`; }
function renderGroupBody(g) {
  return `${g.intro ? `<p class="intro">${inline(g.intro)}</p>` : ''}
      ${g.passage ? renderPassage(g.passage, g.pre) : ''}
      ${g.diagram ? renderDiagram(g.diagram) : ''}
      ${(g.tables || []).map(renderTable).join('')}
      ${g.code ? renderCode(g.code, g.id, g.lang || cur.lang) : ''}
      ${g.listen ? listenHTML(g) : ''}`;
}
/* ---------- TOEIC リスニング：英語は端末の読み上げ、日本語の案内は Open JTalk の音声ファイル ---------- */
const SPK = { W: '女性', M: '男性', W2: '女性2', M2: '男性2', N: 'ナレーター' };
function listenHTML(g) {
  return `<div class="listen"><div class="row"><button class="btn listen-play" data-act="say" data-g="${g.id}">▶ 音声を再生</button><button class="btn sub" data-act="script">📄 スクリプト</button></div>
    <div class="script" hidden>${g.listen.lines.map(([sp, t]) => `<p>${SPK[sp] ? `<b>${SPK[sp]}</b>` : ''}${esc(t)}</p>`).join('')}${g.listen.ja ? `<p class="muted small">${esc(g.listen.ja)}</p>` : ''}</div></div>`;
}
const SAY = { tok: 0, guided: new Set(), btn: null };
const FEMALE = /female|samantha|zira|jenny|aria|karen|moira|tessa|victoria|susan|allison|ava|serena|kate|joanna|salli|kimberly|emma|libby|sonia|natasha|google us english/i;
const MALE = /\bmale|daniel|alex|david|guy|fred|tom\b|aaron|arthur|rishi|oliver|ryan|brian|matthew|justin|thomas|google uk english male/i;
function pickVoice(sp) {
  const vs = (window.speechSynthesis?.getVoices() || []).filter((v) => /^en[-_]/i.test(v.lang));
  const us = vs.filter((v) => /US/i.test(v.lang));
  const pool = (re) => [...us.filter((v) => re.test(v.name)), ...vs.filter((v) => re.test(v.name))];
  const list = sp[0] === 'M' ? pool(MALE).filter((v) => !/female/i.test(v.name)) : pool(FEMALE);
  return (sp.endsWith('2') ? list[1] || list[0] : list[0]) || us[0] || vs[0] || null;
}
function speakLine(t, sp) {
  return new Promise((res) => {
    const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = window.__sayRate || 0.95; // ラスボス「雑音モード」では速く
    const v = pickVoice(sp); if (v) u.voice = v;
    if (!v || !(sp[0] === 'M' ? MALE : FEMALE).test(v.name)) u.pitch = sp[0] === 'M' ? 0.8 : 1.2; // 男女の声がないときは高さで分ける
    let fin = false; const end = () => { if (!fin) { fin = true; res(); } };
    u.onend = u.onerror = end;
    setTimeout(end, 2500 + t.length * 120 / (u.rate || 1)); // 終わりの合図が来ない端末でも先へ進む
    speechSynthesis.speak(u);
  });
}
function stopSay() { SAY.tok++; try { speechSynthesis.cancel(); } catch {} if (SAY.audio) { SAY.audio.pause(); SAY.audio = null; } if (SAY.btn) SAY.btn.textContent = '▶ 音声を再生'; SAY.btn = null; }
async function sayGroup(g, btn) {
  if (SAY.btn === btn) return stopSay(); // 再生中にもう一度押すと止める
  stopSay();
  if (window.__sayLimit) { const k = (+btn.dataset.plays || 0) + 1; if (k > window.__sayLimit) { btn.textContent = '再生は2回まで'; btn.disabled = true; return; } btn.dataset.plays = k; } // ラスボス：再生回数の制限
  if (!window.speechSynthesis) { alert('この端末は読み上げに対応していません。スクリプトを読んでください。'); return; }
  const tok = SAY.tok; SAY.btn = btn; btn.textContent = '■ 止める';
  try { speechSynthesis.speak(new SpeechSynthesisUtterance('')); } catch {} // iPhone は最初の読み上げをタップの中で始める必要がある
  const part = g.listen.part;
  if (part && !SAY.guided.has(part)) { // 日本語の案内（パートごとに最初の1回）
    SAY.guided.add(part);
    await new Promise((res) => { const a = new Audio(`audio/toeicL-p${part}.mp3`); SAY.audio = a; a.onended = a.onerror = res; a.play().catch(res); });
    if (tok !== SAY.tok) return;
    await new Promise((r) => setTimeout(r, 400));
  }
  for (const [sp, t] of g.listen.lines) {
    if (tok !== SAY.tok) return;
    const m = t.match(/^\(([A-D])\)\s*(.+)$/);
    if (m) { // 「(A)」と本文のあいだに間を空ける
      await speakLine(m[1], sp);
      await new Promise((r) => setTimeout(r, 500));
      if (tok !== SAY.tok) return;
      await speakLine(m[2], sp);
    } else await speakLine(t, sp);
    await new Promise((r) => setTimeout(r, /^\([A-D]\)/.test(t) ? 700 : 350));
  }
  if (tok === SAY.tok) { btn.textContent = '▶ もう一度'; SAY.btn = null; }
}
window.addEventListener('hashchange', () => stopSay()); // 画面を移ったら読み上げを止める
function groupById(gid) { for (const s of Object.values(loaded)) if (s.groupById[gid]) return s.groupById[gid]; return null; }
// 説明文中の **太字** と `コード`
function inline(t) {
  return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, (m, c) => `<code>${yen(c)}</code>`);
}
function renderPassage(text, pre = false) {
  return `<div class="passage${pre ? ' pre' : ''}">${esc(text).replace(/［[^］]+］/g, (m) => `<span class="blank">${m}</span>`)}</div>`;
}
function choiceHTML(q, mono, txt) {
  if (q.tableChoices ?? q.group?.tableChoices) return miniTable(txt);
  if (mono) txt = cur && cur.yen ? txt.replace(/\\/g, '¥') : txt;
  if (mono) return txt.includes('\n') ? `<pre>${esc(txt)}</pre>` : `<code>${esc(txt)}</code>`;
  return esc(txt).replace(/\(改行\)/g, '<span class="nl">(改行)</span>');
}
function renderQuestion(q) {
  const g = q.group;
  const perm = session.order[g.sharedChoices ? g.id : q.id];
  const ch = choicesOf(q);
  const ans = session.answers[q.id];
  const reveal = session.mode === 'practice' && ans !== undefined;
  const text = esc(q.q).replace(/(\d+)行目/g, (m, n) => (g.code ? `<span class="lref" data-act="line" data-g="${g.id}" data-line="${n}">${m}</span>` : m));
  const btns = perm.map((oi, di) => {
    let cls = 'choice';
    if (reveal) { if (oi === q.answer) cls += ' ok'; else if (oi === ans) cls += ' ng'; }
    else if (oi === ans) cls += ' sel';
    return `<button class="${cls}" data-act="ans" data-q="${q.id}" data-o="${oi}" ${reveal ? 'disabled' : ''}><span class="num">${numOf(di)}</span><span class="txt">${g.hideChoices && !reveal ? '<span class="muted small">（音声で流れる）</span>' : choiceHTML(q, monoOf(q), ch[oi])}</span></button>`;
  }).join('');
  let exp = '';
  if (reveal) {
    const ok = ans === q.answer;
    const sent = isDue(store.stats[q.id]);
    exp = `<div class="exp ${ok ? 'ok' : 'ng'}"><span class="verdict">${ok ? '正解' : '不正解'}</span>正解は ${numOf(perm.indexOf(q.answer))}。${inline(q.exp)}
      <button class="rev-send${sent ? ' sent' : ''}" data-act="revsend" data-q="${q.id}" ${sent ? 'disabled' : ''}>${sent ? '👻 復讐リストに入っています' : '👻 復讐に送る'}</button></div>`;
  }
  const qcode = q.code ? renderCode(q.code, 'q-' + q.id, q.lang || g.lang || cur.lang, q.code.includes('\n')) : '';
  return `<div class="q" id="q-${q.id}"><div class="q-text"><span class="qn">問${qNumber(q.id)}</span>${text}</div>${qcode}<div class="choices">${btns}</div>${exp}</div>`;
}

function viewQuiz(s) {
  document.body.classList.remove('sheet-open');
  const p = session.pages[session.page];
  const g = s.groupById[p.gid];
  const qs = p.qids.map((id) => s.qById[id]);
  const last = session.page === session.pages.length - 1;
  const answered = Object.keys(session.answers).length;
  const nums = qs.map((q) => qNumber(q.id));
  const label = nums.length > 1 ? `問${nums[0]}〜${nums[nums.length - 1]}` : `問${nums[0]}`;
  const sourceTag = isPast(g) ? (s.pastExams || []).find((x) => x.source === g.source)?.name || '本番' : 'オリジナル';
  $app.innerHTML = `
    ${top(session.title, { back: 's/' + s.id, sub: session.mode === 'exam' && session.minutes ? '<span id="timer"></span>' : `${session.page + 1}/${session.pages.length}` })}
    <div class="progress"><i style="width:${(answered / session.qids.length) * 100}%"></i></div>
    <main class="wrap">
      <div class="group-head">
        <span class="no">${label}</span><span class="tag">${esc(s.lectures[g.lecture] || '')} ・ ${esc(sourceTag)}</span>
        <h2>${esc(g.title)}</h2>
      </div>
      ${renderGroupBody(g)}
      ${qs.map(renderQuestion).join('')}
    </main>
    <div class="bottom"><div class="bottom-in">
      <button class="icon-btn" data-act="prev" aria-label="前へ" ${session.page ? '' : 'disabled'}>${ICON.back}</button>
      <button class="icon-btn" data-act="palette" aria-label="問題一覧">${ICON.grid}</button>
      ${refLabel(g) ? `<button class="ref-btn" data-act="sheet" aria-expanded="false">${refLabel(g)}</button>` : ''}
      ${last
        ? `<button class="btn" data-act="finish">${session.mode === 'exam' ? '採点する' : '結果を見る'}</button>`
        : `<button class="btn" data-act="next">次へ ${ICON.next.replace('<svg', '<svg width="18" height="18"')}</button>`}
    </div></div>
    ${refLabel(g) ? `<div class="sheet" id="sheet" hidden><div class="sheet-head"><b>${refLabel(g)}</b><span class="muted small">${esc(g.title)}</span><button class="icon-btn" data-act="sheet" aria-label="閉じる">✕</button></div>
      <div class="sheet-body">${g.diagram ? renderDiagram(g.diagram) : ''}${(g.tables || []).map(renderTable).join('')}${g.code ? renderCode(g.code, g.id + '-s', g.lang || cur.lang) : ''}</div></div>` : ''}`;
  if (session.mode === 'exam' && session.minutes) {
    const tick = () => {
      const el = document.getElementById('timer');
      if (!el) return clearInterval(timer);
      const left = session.minutes * 60 - Math.floor((Date.now() - session.startedAt) / 1000);
      const a = Math.abs(left);
      el.textContent = `${left < 0 ? '超過 ' : '残り '}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
      el.style.color = left < 0 ? 'var(--ng)' : '';
    };
    tick(); timer = setInterval(tick, 1000);
  }
}

function answer(s, qid, oi) {
  const q = s.qById[qid];
  if (session.mode === 'practice') {
    if (session.answers[qid] !== undefined) return;
    session.answers[qid] = oi;
    record(q, oi === q.answer);
    oi === q.answer ? sfx.ok() : sfx.ng();
  } else {
    session.answers[qid] = oi;
  }
  saveSession();
  const el = document.getElementById('q-' + qid);
  if (el) el.outerHTML = renderQuestion(q);
  const bar = document.querySelector('.progress i');
  if (bar) bar.style.width = (Object.keys(session.answers).length / session.qids.length) * 100 + '%';
}

function record(q, ok) {
  if (ok) rewardCorrect(q.id); // ヒマコロシの知恵の実（1問1日1回）
  const st = stat(q.id);
  const now = Date.now();
  if (ok) {
    st.c++;
    if (st.r) st.r = false;
    else if (st.due && st.due <= now) { st.due = 0; st.d3 = 1; } // 3日後の復習で正解 → 卒業
    else if (!st.d3 && !st.due) st.due = now + DAY3;            // はじめて正解 → 3日後にもう一度
  } else { st.w++; st.r = true; st.due = 0; }
  st.t = now;
  logAnswer(session?.subject || cur?.id, ok, cur && cur.id === (session?.subject || cur.id) ? lecOfQ(cur, q.id) : null);
  save();
}

function openPalette(s) {
  const dlg = document.createElement('dialog');
  const cls = (qid) => {
    const a = session.answers[qid];
    if (a === undefined) return '';
    if (session.mode === 'practice') return a === s.qById[qid].answer ? 'ok' : 'ng';
    return 'done';
  };
  dlg.innerHTML = `<div class="dlg"><h3>問題一覧</h3><div class="palette">${session.pages.map((p, pi) => p.qids.map((qid) => `<button class="${cls(qid)}" data-pi="${pi}" data-q="${qid}">${qNumber(qid)}</button>`).join('')).join('')}</div>
    <button class="btn sub wide mt" data-close>閉じる</button></div>`;
  document.body.appendChild(dlg);
  dlg.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (e.target === dlg || (b && b.hasAttribute('data-close'))) return dlg.close();
    if (b && b.dataset.pi) {
      dlg.close(); session.page = +b.dataset.pi; saveSession(); viewQuiz(s);
      requestAnimationFrame(() => document.getElementById('q-' + b.dataset.q)?.scrollIntoView({ block: 'start' }));
    }
  });
  dlg.addEventListener('close', () => dlg.remove());
  dlg.showModal();
}

function finish(s) {
  const un = session.qids.filter((id) => session.answers[id] === undefined).length;
  if (session.mode === 'exam' && un && !confirm(`未回答が ${un} 問あります。採点しますか？`)) return;
  const res = { score: 0, total: session.qids.length, byLecture: {}, byType: {} };
  for (const qid of session.qids) {
    const q = s.qById[qid];
    const a = session.answers[qid];
    const ok = a === q.answer;
    if (session.mode === 'exam') record(q, ok);
    if (ok) res.score++;
    for (const [k, v] of [['byLecture', q.group.lecture], ['byType', q.group.type]]) {
      const b = (res[k][v] ||= { c: 0, n: 0 }); b.n++; if (ok) b.c++;
    }
  }
  // イラスト問題（危険予測）のように、大問の小問が全部正解で g.points 点（1つでも間違えたら0点）
  if (session.qids.some((id) => s.qById[id].group.points)) {
    let sc = 0, tot = 0;
    for (const p of session.pages) {
      const g = s.groupById[p.gid];
      if (g.points) { tot += g.points; if (p.qids.every((id) => session.answers[id] === s.qById[id].answer)) sc += g.points; }
      else for (const id of p.qids) { tot++; if (session.answers[id] === s.qById[id].answer) sc++; }
    }
    res.score = sc; res.total = tot; res.points = true;
  }
  session.finished = true;
  session.result = res;
  session.seconds = Math.floor((Date.now() - session.startedAt) / 1000);
  if (session.kind === 'cram') { const c = store.cram[dayKey()]?.[s.id]; if (c && !c.done) { c.done = true; giveReward(3, 0); setTimeout(() => toast('📌 今日の追いこみ完了！ 🌰3'), 300); } }
  store.history.push({ subject: s.id, kind: session.kind, title: session.title, score: res.score, total: res.total, date: Date.now() });
  if (store.history.length > 200) store.history = store.history.slice(-200);
  save(); saveSession();
  if (session.mode === 'exam') {
    const pct = res.total ? res.score / res.total : 0;
    if (pct >= 0.8) sfx.fanfare(); else if (pct >= 0.6) sfx.ok(); else sfx.ng();
  }
  go(`s/${s.id}/result`);
}

/* ---------- 結果 ---------- */
function viewResult(s) {
  const r = session.result;
  const pct = r.total ? Math.round((r.score / r.total) * 100) : 0;
  const wrong = session.qids.filter((id) => session.answers[id] !== s.qById[id].answer);
  const bars = (obj, names) => Object.entries(obj).map(([k, b]) => `<div class="bar"><span>${esc(names[k] || k)}</span><b>${b.c}/${b.n}</b><span class="track"><i style="width:${(b.c / b.n) * 100}%"></i></span></div>`).join('');
  const items = session.qids.map((id) => {
    const q = s.qById[id];
    const a = session.answers[id];
    const ok = a === q.answer;
    const perm = session.order[q.group.sharedChoices ? q.group.id : q.id];
    const ch = choicesOf(q);
    return `<details class="res-item-wrap"><summary class="res-item"><span class="mark ${ok ? 'ok' : 'ng'}">${ok ? '○' : '×'}</span><span>問${qNumber(id)} ${esc(q.q.length > 46 ? q.q.slice(0, 46) + '…' : q.q)}<small>あなた：${a === undefined ? '未回答' : numOf(perm.indexOf(a)) + ' ' + esc(ch[a].replace(/\n/g, ' / '))} ／ 正解：${numOf(perm.indexOf(q.answer))} ${esc(ch[q.answer].replace(/\n/g, ' / '))}</small></span></summary>
      <div class="exp ${ok ? 'ok' : 'ng'}">${inline(q.exp)}</div></details>`;
  }).join('');
  const m = Math.floor((session.seconds || 0) / 60);
  $app.innerHTML = `
    ${top('結果', { back: 's/' + s.id })}
    <main class="wrap">
      <div class="score"><div class="big">${r.score}<small> / ${r.total}${r.points ? ' 点' : ''}</small></div><p>${esc(session.title)} ・ 正答率 ${pct}%${session.mode === 'exam' ? ` ・ ${m}分` : ''}</p>
        ${session.pass ? `<div class="passmark ${r.score >= session.pass ? 'ok' : 'ng'}">${r.score >= session.pass ? '🎉 合格' : '不合格'}<small>合格ライン ${session.pass}${r.points ? '点' : '問'}</small></div>` : ''}</div>
      <div class="row mt">
        <button class="btn" data-act="retrywrong" ${wrong.length ? '' : 'disabled'}>間違えた ${wrong.length} 問を解き直す</button>
      </div>
      <h3 class="sec">回ごと</h3><div class="card bars">${bars(r.byLecture, s.lectures)}</div>
      <h3 class="sec">問題の型ごと</h3><div class="card bars">${bars(r.byType, s.types)}</div>
      <h3 class="sec">全問（タップで解説）</h3><div class="card">${items}</div>
      <button class="btn sub wide mt" data-act="nav" data-to="s/${s.id}">${esc(s.name)} のトップへ</button>
    </main>`;
  session.wrong = wrong;
}

/* ---------- 基礎コース ---------- */
const lessonOpen = (s, l) => l.index === 0 || !!store.lessons[s.lessons[l.index - 1].id];
function viewLessons(s) {
  const byL = {};
  for (const l of s.lessons) (byL[l.lecture] ||= []).push(l);
  const done = s.lessons.filter((l) => store.lessons[l.id]).length;
  $app.innerHTML = `
    ${top('基礎コース', { back: 's/' + s.id, sub: `${done}/${s.lessons.length}` })}
    <main class="wrap">
      <p class="muted small mt">説明を読んで確認問題に全問正解するとクリア。クリアすると次のレッスンが開きます。</p>
      ${Object.entries(byL).map(([k, ls]) => `
        <h3 class="sec">${esc(s.lectures[k] || k)}</h3>
        <div class="menu">${ls.map((l) => {
          const open = lessonOpen(s, l), clear = !!store.lessons[l.id];
          return `<button class="menu-btn" ${open ? `data-act="nav" data-to="s/${s.id}/lesson/${l.id}"` : 'disabled'}>
            <span class="ic ${clear ? 'clear' : ''}">${clear ? '✓' : open ? l.index + 1 : '🔒'}</span>
            <div><b>${esc(l.title)}</b><small>${clear ? 'クリア' : open ? `確認問題 ${l.questions.length}問` : '前のレッスンをクリアすると開きます'}</small></div></button>`;
        }).join('')}</div>`).join('')}
    </main>`;
}
let lessonState = null;
function renderBlock(b) {
  if (typeof b === 'string') return `<p>${inline(b)}</p>`;
  if (b.code) return renderCode(b.code, 'lb' + Math.random().toString(36).slice(2, 8), b.lang || cur.lang, b.numbers !== false);
  if (b.table) return renderTable(b.table);
  if (b.svg) return renderDiagram(b.svg);
  if (b.list) return `<ul>${b.list.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>`;
  if (b.note) return `<div class="note">${inline(b.note)}</div>`;
  if (b.h) return `<h4>${inline(b.h)}</h4>`;
  return '';
}
function lessonQ(l, q, i) {
  const st = lessonState;
  const perm = st.order[i];
  const ans = st.answers[i];
  const done = ans !== undefined;
  const btns = perm.map((oi, di) => {
    let cls = 'choice';
    if (done) { if (oi === q.answer) cls += ' ok'; else if (oi === ans) cls += ' ng'; }
    return `<button class="${cls}" data-act="lans" data-i="${i}" data-o="${oi}" ${done ? 'disabled' : ''}><span class="num">${numOf(di)}</span><span class="txt">${choiceHTML(q, q.mono, q.choices[oi])}</span></button>`;
  }).join('');
  const exp = done ? `<div class="exp ${ans === q.answer ? 'ok' : 'ng'}"><span class="verdict">${ans === q.answer ? '正解' : '不正解'}</span>${inline(q.exp)}</div>` : '';
  return `<div class="q" id="lq-${i}"><div class="q-text"><span class="qn">Q${i + 1}</span>${inline(q.q)}</div>${q.code ? renderCode(q.code, 'lq' + i, q.lang || cur.lang) : ''}${q.table ? renderTable(q.table) : ''}<div class="choices">${btns}</div>${exp}</div>`;
}
function viewLesson(s, l) {
  if (!lessonOpen(s, l)) return go(`s/${s.id}/lessons`);
  if (!lessonState || lessonState.id !== l.id) lessonState = { id: l.id, answers: {}, order: l.questions.map((q) => (s.fixedChoices ? q.choices.map((_, i) => i) : shuffle(q.choices.map((_, i) => i)))) };
  const next = s.lessons[l.index + 1];
  $app.innerHTML = `
    ${top(l.title, { back: `s/${s.id}/lessons`, sub: `${l.index + 1}/${s.lessons.length}` })}
    <main class="wrap lesson">
      <div class="group-head"><span class="no">レッスン ${l.index + 1}</span><span class="tag">${esc(s.lectures[l.lecture] || '')}</span><h2>${esc(l.title)}</h2></div>
      <div class="lesson-body">${l.blocks.map(renderBlock).join('')}</div>
      <h3 class="sec">確認問題</h3>
      ${l.questions.map((q, i) => lessonQ(l, q, i)).join('')}
      <div id="lresult"></div>
    </main>
    ${next ? '' : ''}`;
  lessonFinishCheck(s, l);
}
function lessonFinishCheck(s, l) {
  const st = lessonState;
  const box = document.getElementById('lresult');
  if (!box || Object.keys(st.answers).length < l.questions.length) return;
  const ok = l.questions.every((q, i) => st.answers[i] === q.answer);
  const next = s.lessons[l.index + 1];
  if (ok && !store.lessons[l.id]) { store.lessons[l.id] = Date.now(); save(); }
  if (ok) setTimeout(() => sfx.fanfare(), 650);
  box.innerHTML = ok
    ? `<div class="card mt center"><b style="font-size:20px">🎉 クリア！</b><div class="row mt">${next ? `<button class="btn" data-act="lnext" data-to="s/${s.id}/lesson/${next.id}">次のレッスンへ</button>` : `<button class="btn" data-act="nav" data-to="s/${s.id}">${esc(s.name)} のトップへ</button>`}</div></div>`
    : `<div class="card mt center"><b>${l.questions.filter((q, i) => st.answers[i] === q.answer).length}/${l.questions.length} 問正解</b><p class="muted small">全問正解でクリアです。説明を読み直してもう一度。</p><button class="btn wide" data-act="lretry">もう一度</button></div>`;
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// 自分で「復讐に送る」：正解した問題でも復習リスト（＝冒険の復讐）に入れる
function sendRevenge(qid) { const st = stat(qid), prev = { r: st.r, due: st.due, t: st.t }; st.r = true; st.due = 0; st.t = Date.now(); save(); return prev; }
// 「復讐に送る」をもう一度タップ：送る前の状態にもどす
function unsendRevenge(qid, prev) { const st = stat(qid); for (const k of ['r', 'due', 't']) { if (prev[k] === undefined) delete st[k]; else st[k] = prev[k]; } save(); }
const REV_PREV = new Map(); // この画面で送った問題 → 送る前の状態
// 復讐の解説用：その回の基礎コースの説明（要点・コード例）
function lessonDigest(s, lec) {
  const ls = (s.lessons || []).filter((l) => String(l.lecture) === String(lec));
  if (!ls.length) return '';
  cur = s;
  return `<div class="rev-lessons"><div class="rev-lh">📘 ${esc(s.lectures[lec] || '')} の基礎コース</div>${ls.map((l, i) => `<details class="rev-lesson"${i ? '' : ''}><summary>${esc(l.title)}</summary><div class="lesson-body">${l.blocks.map(renderBlock).join('')}</div></details>`).join('')}</div>`;
}

/* ---------- ヒマコロシ「冒険」に渡す道具 ---------- */
const HIMA_API = {
  // 科目ごとの回の一覧 { ccpp: { 1: '第1回 …' }, … }
  async lectures() {
    const out = {};
    for (const m of SUBJECTS) out[m.id] = (await getSubject(m.id)).lectures;
    return out;
  },
  // ボス戦の問題：その回の本番形式5択を1問（コード・表・図つき）
  // used：同じバトルで出た問題（全部出るまで同じ問題は出さない）
  async bossQuestion(sid, lec, used) {
    const s = await getSubject(sid);
    const qs = s.groups.filter((g) => String(g.lecture) === String(lec)).flatMap((g) => g.questions);
    const rest = used ? qs.filter((q) => !used.has(q.id)) : qs;
    if (used && !rest.length) qs.forEach((q) => used.delete(q.id));
    const pool = rest.length ? rest : qs;
    const q = pool[Math.floor(Math.random() * pool.length)];
    if (used) used.add(q.id);
    return HIMA_API.renderQ(s, q);
  },
  // 冒険のリスニングの雑魚戦：英語を読み上げる
  say(text, sp = 'W') { if (!window.speechSynthesis) return Promise.resolve(); stopSay(); const tok = SAY.tok; return Promise.race([speakLine(text, sp), new Promise((r) => setTimeout(r, 2000 + text.length * 150))]).then(() => tok); }, // 読み上げが終わったら resolve（終わりの合図が来ない端末のため時間でも打ち切る）
  sayGroup(gid, btn) { const g = groupById(gid); return g ? sayGroup(g, btn) : Promise.resolve(); },
  // 冒険から「復讐に送る」
  sendRevenge(qid) { return qid ? sendRevenge(qid) : null; },
  unsendRevenge(qid, prev) { if (qid && prev) unsendRevenge(qid, prev); },
  async lessonDigest(sid, lec) { return lessonDigest(await getSubject(sid), lec); },
  // 復讐：決まった1問を出す
  async questionById(sid, qid) {
    const s = await getSubject(sid);
    const q = s.groups.flatMap((g) => g.questions).find((x) => x.id === qid);
    return q ? HIMA_API.renderQ(s, q) : HIMA_API.bossQuestion(sid, s.groups[0].lecture);
  },
  // 復讐の対象：本編の「復習」に入っている問題（間違えた問題・3日後の問題）
  async revengeList() {
    const out = [];
    for (const m of SUBJECTS) {
      const s = await getSubject(m.id);
      for (const g of s.groups) for (const q of g.questions) {
        const st = store.stats[q.id];
        if (isDue(st)) out.push({ sid: s.id, qid: q.id, lec: g.lecture, w: st.w || 0, t: st.t || 0, title: g.title, q: q.q.replace(/\*\*|`/g, '').slice(0, 40), sname: m.name });
      }
    }
    return out;
  },
  // 復讐の結果：正解なら復習リストから消え、間違えたら負けた回数が増える
  async revengeResult(sid, qid, ok) {
    const s = await getSubject(sid);
    const q = s.groups.flatMap((g) => g.questions).find((x) => x.id === qid);
    if (q) record(q, ok);
  },
  renderQ(s, q) {
    cur = s;
    const g = q.group, ch = choicesOf(q);
    const perm = s.fixedChoices ? ch.map((_, i) => i) : shuffle(ch.map((_, i) => i));
    return {
      body: `<div class="rp-gtitle muted small">${esc(g.title)}</div>${renderGroupBody(g)}`,
      q: inline(q.q),
      qcode: q.code ? renderCode(q.code, 'rq' + Math.random().toString(36).slice(2, 7), q.lang || g.lang || s.lang, q.code.includes('\n')) : '',
      choices: perm.map((i) => (g.hideChoices ? '<span class="muted small">（音声で流れる）</span>' : choiceHTML(q, monoOf(q), ch[i]))),
      reveal: g.hideChoices ? perm.map((i) => esc(ch[i])) : null, // 答えたあとに見せる選択肢（Part 1・2）
      letters: !!s.letters,
      answer: perm.indexOf(q.answer),
      exp: `正解は ${numOf(perm.indexOf(q.answer))}。${inline(q.exp)}${g.listen ? `<div class="script">${g.listen.lines.map(([sp, t]) => `<p>${SPK[sp] ? `<b>${SPK[sp]}</b>` : ''}${esc(t)}</p>`).join('')}</div>` : ''}`,
      qid: q.id,
    };
  },
  // 冒険のボス戦の結果：間違えたら本編の「間違えた問題の復習」へ（設定でオフにできる）
  bossResult(qid, ok) {
    if (ok || !store.settings.questReview || !qid) return;
    const st = stat(qid); st.w++; st.r = true; st.due = 0; st.t = Date.now(); save();
  },
};

/* ---------- パッチノート ---------- */
function fmtDate(d) { const [y, m, dd] = d.split('-').map(Number); return `${y}/${m}/${dd}`; }
function viewNotes() {
  $app.innerHTML = `
    ${top('パッチノート', { back: '', sub: `v${VERSION}` })}
    <main class="wrap">
      ${NOTES.map((n, i) => `
        <div class="card mt">
          <div class="note-head"><b>v${esc(n.version)}</b>${i === 0 ? '<span class="cur">現在のバージョン</span>' : ''}<span class="muted small">${fmtDate(n.date)}</span></div>
          <ul class="note-list">${n.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </div>`).join('')}
    </main>`;
}

/* ---------- バックアップと引き継ぎ ---------- */
// お知らせ：最後に書き出してから7日（まだ一度もなければ、記録をつけ始めて7日）たったらホームに帯。×で3日あとにまた出す
const SNKEY = 'oretachi:bkSnooze';
function backupDue() {
  const now = Date.now(), last = +localStorage.getItem(BKEY) || 0, snooze = +localStorage.getItem(SNKEY) || 0;
  if (snooze > now) return 0;
  let since = last;
  if (!since) { const ks = Object.keys(store.daily).sort(); if (!ks.length) return 0; since = new Date(ks[0] + 'T00:00:00').getTime(); }
  const days = Math.floor((now - since) / 86400000);
  return days >= 7 ? { days, never: !last } : 0;
}
function backupBanner() {
  const b = backupDue(); if (!b) return '';
  return `<div class="bk-banner mt"><span class="bk-ic">💾</span><span class="bk-txt"><b>バックアップしよう</b><small>${b.never ? 'まだ一度も書き出していません' : `最後に書き出してから${b.days}日`}。記録はこの端末の中だけにあります</small></span>
    <button class="btn bk-go" data-act="backup">書き出す</button><button class="bk-x" data-act="bksnooze" aria-label="3日後にまた知らせる">×</button></div>`;
}
function exportBackup() {
  const data = {}; for (const k of BACKUP_KEYS) { const v = localStorage.getItem(k); if (v != null) data[k] = v; }
  const d = new Date(), ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const blob = new Blob([JSON.stringify({ app: 'oretachi', version: VERSION, date: d.toISOString(), data })], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `oretachi-backup-${ymd}.json`;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  try { localStorage.setItem(BKEY, String(Date.now())); } catch {}
  toast('💾 バックアップを書き出しました（ダウンロードやファイルに保存されます）');
  if (location.hash.startsWith('#/settings')) viewSettings();
  document.querySelector('.bk-banner')?.remove();
}
async function importBackup(file) {
  let obj;
  try { obj = JSON.parse(await file.text()); } catch { alert('このファイルは読み込めません（バックアップのファイルを選んでください）'); return; }
  if (!obj || obj.app !== 'oretachi' || !obj.data || !Object.keys(obj.data).some((k) => BACKUP_KEYS.includes(k))) { alert('俺たちの秋学期のバックアップではないようです'); return; }
  const when = obj.date ? new Date(obj.date).toLocaleString('ja-JP') : '不明';
  if (!confirm(`${when} に書き出したバックアップ（v${obj.version || '?'}）を読み込みます。\n今この端末にある記録は、バックアップの内容に置きかわります。よろしいですか？`)) return;
  for (const k of BACKUP_KEYS) { if (obj.data[k] != null) localStorage.setItem(k, obj.data[k]); else localStorage.removeItem(k); }
  alert('読み込みました。アプリを開き直します。');
  location.hash = '#/'; location.reload();
}
document.addEventListener('change', (e) => { if (e.target.id === 'restore-file' && e.target.files?.[0]) importBackup(e.target.files[0]); });

/* ---------- 設定 ---------- */
function viewSettings() {
  $app.innerHTML = `
    ${top('設定', { back: '' })}
    <main class="wrap">
      <h3 class="sec">画面の明るさ</h3>
      <div class="card">
        <div class="seg" role="group" aria-label="テーマ">${[['auto', '自動'], ['light', 'ライト'], ['dark', 'ダーク']].map(([k, v]) => `<button data-act="theme" data-v="${k}" aria-pressed="${store.settings.theme === k}">${v}</button>`).join('')}</div>
        <p class="muted small" style="margin:8px 0 0">自動：端末の設定（ライト／ダーク）に合わせる</p>
      </div>
      <h3 class="sec">文字の大きさ</h3>
      <div class="card">
        <div class="seg" role="group" aria-label="文字の大きさ">${[['s', '小'], ['m', '中'], ['l', '大']].map(([k, v]) => `<button data-act="zoom" data-v="${k}" aria-pressed="${store.settings.zoom === k}" style="font-size:${k === 's' ? 13 : k === 'm' ? 15 : 17}px">${v}</button>`).join('')}</div>
        <p class="muted small" style="margin:8px 0 0">問題文・選択肢・コードなど、画面の中身の大きさ</p>
      </div>
      <h3 class="sec">効果音</h3>
      <div class="card">
        <label class="switch"><span>正解・不正解の効果音<br><small class="muted">分野別・復習・基礎コースで1問ごと、模試は採点時に鳴る</small></span><input type="checkbox" data-act="set" data-k="sound" ${store.settings.sound ? 'checked' : ''}></label>
      </div>
      <h3 class="sec">選択肢の順番</h3>
      <div class="card">
        <label class="switch"><span>正解した問題も3日後にもう一度<br><small class="muted">1回正解した問題が3日後に「復習」に出る（もう一度正解すれば卒業）</small></span><input type="checkbox" data-act="set" data-k="spaced" ${store.settings.spaced ? 'checked' : ''}></label>
        <label class="switch"><span>冒険のボス戦で間違えた問題を復習へ<br><small class="muted">ヒマコロシの冒険のボス戦（本番形式5択）で間違えた問題</small></span><input type="checkbox" data-act="set" data-k="questReview" ${store.settings.questReview ? 'checked' : ''}></label>
        <label class="switch"><span>オリジナル問題の選択肢をシャッフル</span><input type="checkbox" data-act="set" data-k="shuffleOriginal" ${store.settings.shuffleOriginal ? 'checked' : ''}></label>
        <label class="switch"><span>本番の問題の選択肢もシャッフル<br><small class="muted">オフ＝本番と同じ並び</small></span><input type="checkbox" data-act="set" data-k="shufflePast" ${store.settings.shufflePast ? 'checked' : ''}></label>
      </div>
      <h3 class="sec">データ</h3>
      <div class="card">
        <p class="small muted" style="margin-top:0">成績・ヒマコロシ・冒険の記録は、この端末のブラウザの中だけに保存されます。ブラウザのデータを消したり機種を変えたりする前に、バックアップを書き出しておこう。</p>
        <button class="btn wide" data-act="backup">💾 バックアップを書き出す</button>
        <button class="btn sub wide mt" data-act="restore">📂 バックアップから読み込む</button>
        <input type="file" id="restore-file" accept=".json,application/json" hidden>
        <p class="small muted center" style="margin:8px 0 0">${(() => { const t = +localStorage.getItem(BKEY) || 0; return t ? `最後に書き出した日：${new Date(t).toLocaleDateString('ja-JP')}` : 'まだ書き出していません'; })()}</p>
        <button class="btn sub wide mt" data-act="reset">記録をすべて消す</button>
      </div>
      <h3 class="sec">クレジット</h3>
      <div class="card small">
        <p style="margin-top:0">TOEIC リスニングの日本語の案内音声：Open JTalk（名古屋工業大学）／ HTS Voice "Mei"（MMDAgent Project Team・名古屋工業大学, CC BY 3.0）／ HTS Voice "NIT ATR503 M001"（名古屋工業大学・東京工業大学, CC BY 3.0）</p>
        <p class="muted" style="margin-bottom:0">英語の音声は端末の読み上げ機能を使っています。TOEIC は ETS の登録商標です。このアプリの問題はすべてオリジナルで、ETS とは関係ありません。</p>
      </div>
      <p class="muted small mt center">俺たちの秋学期 v${VERSION} ・ 解答は公式のものではありません</p>
    </main>`;
}

/* ---------- イベント ---------- */
document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  const sid = (location.hash.match(/#\/s\/([^/]+)/) || [])[1];
  const s = sid ? await getSubject(sid) : null;
  if (act === 'say') { const g = groupById(el.dataset.g); if (g) sayGroup(g, el); return; }
  if (act === 'script') { const sc = el.closest('.listen')?.querySelector('.script'); if (sc) sc.hidden = !sc.hidden; return; }
  switch (act) {
    case 'nav': return go(el.dataset.to);
    case 'back': return go(el.dataset.to);
    case 'resume': return session && go(`s/${session.subject}/quiz`);
    case 'share': {
      const url = location.origin + location.pathname;
      if (navigator.share) return navigator.share({ title: '俺たちの秋学期', url }).catch(() => {});
      try { await navigator.clipboard.writeText(url); toast('リンクをコピーしました'); } catch { prompt('このリンクを共有してください', url); }
      return;
    }
    case 'mock': return confirmReplace() && startMock(s, el.dataset.i == null ? null : +el.dataset.i);
    case 'past': return confirmReplace() && startPast(s, el.dataset.src, el.dataset.mode);
    case 'review': return confirmReplace() && startReview(s, reviewIds(s));
    case 'weak': return confirmReplace() && startReview(s, weakIds(s), '苦手だけ特訓', 'weak');
    case 'cram': { const cs = await getSubject(el.dataset.sid); return cs && confirmReplace() && startCram(cs); }
    case 'calopen': calOpen = !calOpen; return viewHome();
    case 'nextlec': return confirmReplace() && startLecture(s, el.dataset.k);
    case 'retrywrong': return startReview(s, session.wrong, '解き直し');
    case 'fl': case 'ft': {
      const set = act === 'fl' ? fieldSel.lectures : fieldSel.types;
      const k = el.dataset.k; set.has(k) ? set.delete(k) : set.add(k);
      return viewField(s);
    }
    case 'fs': fieldSel.src = el.dataset.k; return viewField(s);
    case 'fsh': fieldSel.shuffle = el.checked; return;
    case 'fstart': return confirmReplace() && startField(s);
    case 'ans': return answer(s, el.dataset.q, +el.dataset.o);
    case 'revsend': { // 2回目のタップで取り消し
      const qid = el.dataset.q;
      if (REV_PREV.has(qid)) { unsendRevenge(qid, REV_PREV.get(qid)); REV_PREV.delete(qid); el.classList.remove('sent'); el.textContent = '👻 復讐に送る'; toast('取り消した'); return; }
      REV_PREV.set(qid, sendRevenge(qid)); el.classList.add('sent'); el.textContent = '👻 復讐リストに送った（もう一度タップで取り消し）'; toast('👻 冒険の「復讐」に送った'); return; }
    case 'prev': session.page--; saveSession(); return viewQuiz(s);
    case 'next': session.page++; saveSession(); window.scrollTo(0, 0); return viewQuiz(s);
    case 'palette': return openPalette(s);
    case 'finish': return finish(s);
    case 'lans': {
      const l = s.lessonById[lessonState.id];
      const i = +el.dataset.i;
      if (lessonState.answers[i] !== undefined) return;
      lessonState.answers[i] = +el.dataset.o;
      const lok = +el.dataset.o === l.questions[i].answer; if (lok) { sfx.ok(); rewardCorrect(`${l.id}#${i}`); } else sfx.ng(); logAnswer(s.id, lok, l.lecture); save();
      document.getElementById('lq-' + i).outerHTML = lessonQ(l, l.questions[i], i);
      return lessonFinishCheck(s, l);
    }
    case 'lretry': { const l = s.lessonById[lessonState.id]; lessonState = null; viewLesson(s, l); window.scrollTo(0, 0); return; }
    case 'lnext': lessonState = null; return go(el.dataset.to);
    case 'sheet': {
      const sh = document.getElementById('sheet'); if (!sh) return;
      sh.hidden = !sh.hidden;
      document.body.classList.toggle('sheet-open', !sh.hidden);
      document.querySelectorAll('[data-act=sheet].ref-btn').forEach((b) => b.setAttribute('aria-expanded', String(!sh.hidden)));
      return;
    }
    case 'line': {
      const sh = document.getElementById('sheet');
      const inSheet = sh && !sh.hidden;
      const tr = document.querySelector(`#code-${el.dataset.g}${inSheet ? '-s' : ''} tr[data-line="${el.dataset.line}"]`);
      if (!tr) return;
      tr.scrollIntoView({ block: 'center', behavior: 'smooth' });
      tr.classList.add('flash'); setTimeout(() => tr.classList.remove('flash'), 1600);
      return;
    }
    case 'set':
      store.settings[el.dataset.k] = el.checked; save();
      if (el.dataset.k === 'sound') { sfx.enabled = el.checked; if (el.checked) sfx.ok(); }
      return;
    case 'zoom':
      store.settings.zoom = el.dataset.v; save(); applyZoom();
      document.querySelectorAll('[data-act=zoom]').forEach((b) => b.setAttribute('aria-pressed', b === el));
      return;
    case 'theme':
      store.settings.theme = el.dataset.v; save(); applyTheme();
      document.querySelectorAll('[data-act=theme]').forEach((b) => b.setAttribute('aria-pressed', b === el));
      return;
    case 'fall': Object.keys(s.lectures).forEach((k) => fieldSel.lectures.add(k)); return viewField(s);
    case 'fnone': fieldSel.lectures.clear(); return viewField(s);
    case 'tall': Object.keys(s.types).forEach((k) => fieldSel.types.add(k)); return viewField(s);
    case 'tnone': fieldSel.types.clear(); return viewField(s);
    case 'backup': return exportBackup();
    case 'bksnooze': try { localStorage.setItem(SNKEY, String(Date.now() + 3 * 86400000)); } catch {} document.querySelector('.bk-banner')?.remove(); toast('3日後にまた知らせます'); return;
    case 'restore': { const f = document.getElementById('restore-file'); if (f) { f.value = ''; f.click(); } return; }
    case 'reset':
      if (confirm('成績と間違えた問題の記録をすべて消しますか？')) { store.stats = {}; store.history = []; save(); toast('消しました'); }
      return;
  }
});
function confirmReplace() {
  if (session && !session.finished && Object.keys(session.answers).length) {
    if (!confirm(`解きかけの「${session.title}」があります。破棄して新しく始めますか？`)) return false;
  }
  return true;
}

route();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
