// 冒険の敵（バグ）のオリジナルイラスト（SVG）。すべてオリジナル。キーは「科目|敵の名前」
// ゆるコワ：雑魚はちょっと憎めないバグのモンスター、ボスは強そうでこわい。仲間と同じ黒い縁取り
// 枠はつけず、足もとに影。レアは金の光、ボスは角やオーラ。絵がない敵は今までどおり絵文字
const OL = '#1f2937';
const sprite = (id, body, { aura = '', shadow = true } = {}) => `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" class="rp-art en">
<defs><radialGradient id="ea-${id}" cx="50%" cy="55%" r="50%"><stop offset="0" stop-color="${aura || '#fff'}" stop-opacity="${aura ? '.55' : '0'}"/><stop offset="1" stop-color="${aura || '#fff'}" stop-opacity="0"/></radialGradient>
<linearGradient id="eg-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#f5c542"/><stop offset="1" stop-color="#b7791f"/></linearGradient></defs>
${aura ? `<circle cx="60" cy="62" r="58" fill="url(#ea-${id})"/>` : ''}${shadow ? '<ellipse cx="60" cy="110" rx="34" ry="6" fill="#000" opacity=".22"/>' : ''}
${body}</svg>`;
// ゆるコワの目：つり上がった半目（いたずらっぽい）
const evil = (y = 50, dx = 12, col = '#fde047') => `<path d="M${60 - dx - 7} ${y - 2} q7 -3 13 2 q-6 5 -13 -2z" fill="${col}" stroke="${OL}" stroke-width="2"/><path d="M${60 + dx + 7} ${y - 2} q-7 -3 -13 2 q6 5 13 -2z" fill="${col}" stroke="${OL}" stroke-width="2"/>
<circle cx="${60 - dx}" cy="${y}" r="1.8" fill="${OL}"/><circle cx="${60 + dx}" cy="${y}" r="1.8" fill="${OL}"/><path d="M${60 - dx - 8} ${y - 7} l12 4 M${60 + dx + 8} ${y - 7} l-12 4" stroke="${OL}" stroke-width="2.6" stroke-linecap="round"/>`;
// ギザギザの歯の口
const grin = (y = 66, w = 14) => `<path d="M${60 - w} ${y} q${w} ${w * 0.7} ${w * 2} 0 q-${w} ${w * 0.25} -${w * 2} 0z" fill="#7f1d1d" stroke="${OL}" stroke-width="2"/><path d="M${60 - w + 3} ${y + 1} l3 4 l3 -3 l3 4 l3 -3 l3 4 l3 -3 l3 4 l3 -4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>`;

export const ENEMY_ART = {
  // オフバイワン：足が1本だけ多い（ずれている）イモムシのバグ。体の節に 0 1 2 … の番号
  'ccpp|オフバイワン': sprite('offby1', `
<g fill="#86efac" stroke="${OL}" stroke-width="2.5">${[[22, 84], [38, 80], [54, 78], [70, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12"/>`).join('')}</g>
<g font-family="monospace" font-size="8" font-weight="900" fill="#14532d" text-anchor="middle">${[[22, 87, '0'], [38, 83, '1'], [54, 81, '2'], [70, 83, '3']].map(([x, y, t]) => `<text x="${x}" y="${y}">${t}</text>`).join('')}</g>
<g stroke="${OL}" stroke-width="2.5" stroke-linecap="round"><path d="M18 94 v8 M34 92 v8 M50 90 v8 M66 92 v8 M80 92 l6 8"/></g>
<path d="M84 94 l10 8" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
<circle cx="88" cy="66" r="18" fill="#4ade80" stroke="${OL}" stroke-width="3"/>
<path d="M82 50 q-4 -10 -10 -12 M94 50 q4 -10 10 -12" stroke="${OL}" stroke-width="2.5" fill="none"/><circle cx="72" cy="38" r="3" fill="#ef4444" stroke="${OL}" stroke-width="1.5"/><circle cx="104" cy="38" r="3" fill="#ef4444" stroke="${OL}" stroke-width="1.5"/>
<path d="M76 62 q5 -3 9 1 q-5 3 -9 -1z M100 62 q-5 -3 -9 1 q5 3 9 -1z" fill="#fde047" stroke="${OL}" stroke-width="1.6"/><circle cx="81" cy="62" r="1.4" fill="${OL}"/><circle cx="95" cy="62" r="1.4" fill="${OL}"/><path d="M74 56 l9 3 M102 56 l-9 3" stroke="${OL}" stroke-width="2.2" stroke-linecap="round"/>
<path d="M80 72 q8 6 16 0 q-8 2 -16 0z" fill="#7f1d1d" stroke="${OL}" stroke-width="1.8"/>`),

  // ゴールデンバグ（レア）：金色にかがやく甲虫。たおすとコインがたくさん
  'ccpp|ゴールデンバグ': sprite('goldbug', `
<g fill="#fde68a"><path d="M18 30 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z"/><path d="M100 22 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2z"/><path d="M104 88 l2 4 l4 2 l-4 2 l-2 4 l-2 -4 l-4 -2 l4 -2z"/></g>
<g stroke="${OL}" stroke-width="3" stroke-linecap="round"><path d="M36 64 l-14 -6 M34 78 l-16 2 M38 92 l-12 10 M84 64 l14 -6 M86 78 l16 2 M82 92 l12 10"/></g>
<ellipse cx="60" cy="78" rx="28" ry="26" fill="url(#eg-goldbug)" stroke="${OL}" stroke-width="3"/>
<path d="M60 54 v50" stroke="#92400e" stroke-width="2.5"/><path d="M42 66 q6 -10 14 -10" stroke="#fffbeb" stroke-width="4" fill="none" stroke-linecap="round"/>
<g fill="#b45309"><circle cx="46" cy="84" r="4"/><circle cx="74" cy="84" r="4"/><circle cx="50" cy="96" r="3"/><circle cx="70" cy="96" r="3"/></g>
<ellipse cx="60" cy="50" rx="16" ry="12" fill="#b45309" stroke="${OL}" stroke-width="2.5"/>
<path d="M52 40 q-6 -12 -14 -14 M68 40 q6 -12 14 -14" stroke="${OL}" stroke-width="2.5" fill="none"/>
<path d="M50 49 q4 -3 8 1 q-4 3 -8 -1z M70 49 q-4 -3 -8 1 q4 3 8 -1z" fill="#fff" stroke="${OL}" stroke-width="1.5"/><circle cx="54" cy="49" r="1.4" fill="${OL}"/><circle cx="66" cy="49" r="1.4" fill="${OL}"/>
<path d="M54 56 q6 3 12 0" stroke="${OL}" stroke-width="2" fill="none" stroke-linecap="round"/>`, { aura: '#fde047' }),

  // ビルド待ち（ステージ専用）：砂時計のモンスター。ビルドが終わるまで動けない…と思わせて動く
  'ccpp|ビルド待ち': sprite('buildwait', `
<rect x="30" y="18" width="60" height="10" rx="3" fill="#92400e" stroke="${OL}" stroke-width="2.5"/><rect x="30" y="94" width="60" height="10" rx="3" fill="#92400e" stroke="${OL}" stroke-width="2.5"/>
<path d="M36 28 h48 q0 24 -18 33 q18 9 18 33 h-48 q0 -24 18 -33 q-18 -9 -18 -33z" fill="#e0f2fe" fill-opacity=".85" stroke="${OL}" stroke-width="3"/>
<path d="M42 32 h36 q-2 14 -18 22 q-16 -8 -18 -22z" fill="#fcd34d"/><path d="M60 58 v18" stroke="#fcd34d" stroke-width="2" stroke-dasharray="2 3"/><path d="M42 94 q4 -12 18 -14 q14 2 18 14z" fill="#fcd34d"/>
${evil(42, 9, '#fff')}
<path d="M52 50 q8 4 16 0" stroke="${OL}" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M30 60 q-12 0 -16 10 M90 60 q12 0 16 10" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>
<g transform="translate(100 34)"><circle r="9" fill="#fff" stroke="${OL}" stroke-width="2"/><path d="M-4 0 a4 4 0 1 1 1 3" fill="none" stroke="#0284c7" stroke-width="2"/></g>`),

  // コンパイルエラー大王（ボス）：赤いエラー文字のマントと、波線の王冠。手にエラーの巻物
  'ccpp|コンパイルエラー大王': sprite('compileking', `
<path d="M14 110 q4 -40 46 -48 q42 8 46 48z" fill="#991b1b" stroke="${OL}" stroke-width="3"/>
<g font-family="monospace" font-size="7" font-weight="900" fill="#fecaca" opacity=".9"></g>
<path d="M22 40 l-6 -20 l14 10 M98 40 l6 -20 l-14 10" fill="#7f1d1d" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="60" cy="54" r="26" fill="#ef4444" stroke="${OL}" stroke-width="3"/>
<path d="M34 34 l6 -18 l10 12 l10 -16 l10 16 l10 -12 l6 18z" fill="url(#eg-compileking)" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M38 26 q6 4 12 0 t12 0 t12 0 t8 0" stroke="#dc2626" stroke-width="2" fill="none"/>
${evil(50, 11, '#fde047')}
${grin(64, 13)}
<g transform="translate(100 74) rotate(16)"><rect x="-10" y="-16" width="20" height="30" rx="2" fill="#fef3c7" stroke="${OL}" stroke-width="2"/><path d="M-6 -10 h12 M-6 -5 h10 M-6 0 h12 M-6 5 h8" stroke="#dc2626" stroke-width="1.6"/><path d="M-8 -14 q2 4 0 8 M-8 -2 q2 4 0 8" stroke="#ef4444" stroke-width="1.6" fill="none"/></g>`, { aura: '#ef4444' }),

  // 切り捨てゴーレム（ボス）：小数点以下をけずり落とす岩の巨人。7/2 を 3 にする
  'ccpp|切り捨てゴーレム': sprite('truncgolem', `
<path d="M24 66 l-12 6 l-4 18 l12 4 l10 -14z M96 66 l12 6 l4 18 l-12 4 l-10 -14z" fill="#78716c" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M30 108 l-2 -46 l8 -18 h48 l8 18 l-2 46z" fill="#a8a29e" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M36 62 l12 4 l-4 12 M84 62 l-12 6 l6 10 M52 88 l10 -4 l8 8" stroke="#57534e" stroke-width="2" fill="none"/>
<path d="M40 44 l4 -22 h32 l4 22z" fill="#d6d3d1" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M46 34 h12 v5 h-12z M62 34 h12 v5 h-12z" fill="#22d3ee" stroke="${OL}" stroke-width="1.5"/><path d="M44 30 l14 3 M76 30 l-14 3" stroke="${OL}" stroke-width="2.4"/>
<path d="M52 44 h16" stroke="${OL}" stroke-width="2.5"/>
<g transform="translate(60 92)"><rect x="-18" y="-10" width="36" height="18" rx="3" fill="#44403c" stroke="${OL}" stroke-width="2"/><text y="3" text-anchor="middle" font-size="10" font-weight="900" fill="#fde047" font-family="monospace">7/2=3</text></g>
<g fill="#d6d3d1" stroke="${OL}" stroke-width="1.5"><path d="M100 100 l6 -4 l4 6 l-6 3z"/><path d="M92 106 l4 -2 l2 4 l-4 2z"/></g>`, { aura: '#a8a29e' }),
};

// まるいスライム体（色・目・口をかえて使う）
const blob = (c, y = 70, rx = 30, ry = 26) => `<path d="M${60 - rx} ${y + ry * 0.6} q-2 -${ry * 1.6} ${rx} -${ry * 1.6} q${rx + 2} 0 ${rx} ${ry * 1.6} q-${rx} ${ry * 0.5} -${rx * 2} 0z" fill="${c}" stroke="${OL}" stroke-width="3"/>`;
const hl = (x, y, r = 10) => `<path d="M${x} ${y} q${r * 0.4} -${r} ${r * 1.2} -${r * 1.1}" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".7"/>`;

Object.assign(ENEMY_ART, {
  // ----- C/C++：どの回にも出る雑魚 -----
  // メモリリーク：からだから少しずつしずくがもれていくスライム
  'ccpp|メモリリーク': sprite('leak', `${blob('#60a5fa', 64, 28, 28)}${hl(42, 56)}
<path d="M58 98 q-4 6 0 10 q4 -4 0 -10z M74 100 q-3 5 0 8 q3 -3 0 -8z" fill="#60a5fa" stroke="${OL}" stroke-width="1.8"/><ellipse cx="66" cy="110" rx="12" ry="3" fill="#93c5fd" opacity=".8"/>
${evil(62, 10, '#e0f2fe')}<path d="M52 78 q8 -5 16 0" stroke="${OL}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<g font-family="monospace" font-size="7" font-weight="900" fill="#1e3a8a"></g>`),
  // 未初期化：中身がわからない「？」のつまった箱のモンスター
  'ccpp|未初期化': sprite('uninit', `
<path d="M30 54 l30 -14 l30 14 v40 l-30 14 l-30 -14z" fill="#c4b5fd" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M30 54 l30 14 l30 -14 M60 68 v40" stroke="${OL}" stroke-width="2.5" fill="none"/>
<path d="M30 54 l-6 -16 l30 -10 l6 12z M90 54 l6 -16 l-30 -10 l-6 12z" fill="#ddd6fe" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<g font-size="16" font-weight="900" fill="#fde047" stroke="${OL}" stroke-width="1.2"><text x="54" y="34">?</text><text x="38" y="22" font-size="11">?</text><text x="72" y="24" font-size="12">?</text></g>
${evil(80, 0, '#fde047').replace(/cx="60"/g, 'cx="45"')}<path d="M40 82 q6 -5 12 1 q-6 4 -12 -1z" fill="#fde047" stroke="${OL}" stroke-width="2"/><path d="M80 82 q-6 -5 -12 1 q6 4 12 -1z" fill="#fde047" stroke="${OL}" stroke-width="2"/>
`),
  // セミコロン忘れ：しっぽが「;」の形のバイキン
  'ccpp|セミコロン忘れ': sprite('semi', `
<g stroke="${OL}" stroke-width="3" stroke-linecap="round">${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2, x1 = 60 + Math.cos(a) * 28, y1 = 64 + Math.sin(a) * 26, x2 = 60 + Math.cos(a) * 38, y2 = 64 + Math.sin(a) * 36; return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="3" fill="#a3e635"/>`; }).join('')}</g>
<ellipse cx="60" cy="64" rx="30" ry="28" fill="#84cc16" stroke="${OL}" stroke-width="3"/>${hl(42, 54)}
${evil(60, 10, '#fef9c3')}${grin(74, 10)}
<g transform="translate(98 96)"><circle r="6" fill="#fde047" stroke="${OL}" stroke-width="2"/><path d="M0 12 q4 8 -4 14" stroke="${OL}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M0 12 q4 8 -4 14" stroke="#fde047" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<path d="M84 100 l6 -2" stroke="#ef4444" stroke-width="3"/>`),
  // 型ちがい：形の合わないパズルのピースどうしが無理やりくっついたモンスター
  'ccpp|型ちがい': sprite('typemis', `
<path d="M20 50 h20 q0 -10 8 -10 q8 0 8 10 h8 v20 q10 0 10 8 q0 8 -10 8 v20 h-44z" fill="#f472b6" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M66 44 h34 v54 h-34 v-12 q-8 0 -8 -8 q0 -8 8 -8z" fill="#38bdf8" stroke="${OL}" stroke-width="3" stroke-linejoin="round" transform="rotate(8 82 70)"/>
<text x="30" y="96" font-size="10" font-weight="900" fill="#831843" font-family="monospace">int</text><text x="74" y="96" font-size="9" font-weight="900" fill="#0c4a6e" font-family="monospace" transform="rotate(8 82 70)">3.14</text>
${evil(64, 20, '#fff')}<path d="M48 80 q12 -6 24 0" stroke="${OL}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M60 40 l-4 -8 M60 40 l6 -10" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>`),

  // ----- C/C++：回ごとの雑魚 -----
  // ヘッダ迷子：#include のラベルが取れた段ボール箱のおばけ
  'ccpp|ヘッダ迷子': sprite('header', `
<path d="M28 50 h64 v54 h-64z" fill="#d6a76c" stroke="${OL}" stroke-width="3"/><path d="M28 50 l-8 -14 h64 l16 14 M28 50 l12 -16" fill="#e7c08f" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M44 50 v54 M76 50 v54" stroke="#b07d42" stroke-width="2"/>
<g transform="translate(96 32) rotate(20)"><rect x="-16" y="-7" width="32" height="12" rx="2" fill="#fff" stroke="${OL}" stroke-width="1.8"/><text y="2" text-anchor="middle" font-size="6" font-weight="900" fill="${OL}" font-family="monospace">&lt;iostream&gt;</text></g>
${evil(72, 12, '#fff')}<path d="M50 88 q10 -6 20 0" stroke="${OL}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
`),
  // リンクできん：ちぎれた鎖のヘビ
  'ccpp|リンクできん': sprite('link', `
<g fill="none" stroke="${OL}" stroke-width="8"><ellipse cx="30" cy="88" rx="12" ry="8"/><ellipse cx="48" cy="80" rx="12" ry="8" transform="rotate(-20 48 80)"/><ellipse cx="88" cy="84" rx="12" ry="8" transform="rotate(20 88 84)"/></g>
<g fill="none" stroke="#94a3b8" stroke-width="4.5"><ellipse cx="30" cy="88" rx="12" ry="8"/><ellipse cx="48" cy="80" rx="12" ry="8" transform="rotate(-20 48 80)"/><ellipse cx="88" cy="84" rx="12" ry="8" transform="rotate(20 88 84)"/></g>
<path d="M62 70 l4 6 M70 66 l-2 8 M72 78 l-6 2" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
<path d="M76 70 q2 -26 20 -28 q14 2 14 16 q0 12 -14 14z" fill="#64748b" stroke="${OL}" stroke-width="3"/>
<path d="M90 50 l8 2 M92 56 q4 -3 8 0 q-4 3 -8 0z" stroke="${OL}" stroke-width="2" fill="#fde047"/><path d="M98 66 l8 -2 l-2 4" stroke="#ef4444" stroke-width="2" fill="none"/>
`),
  // 切り捨てスライム：下半分がスパッと切れたスライム。7/2=3
  'ccpp|切り捨てスライム': sprite('truncslime', `
<path d="M28 84 q-2 -46 32 -46 q34 0 32 46z" fill="#a3e635" stroke="${OL}" stroke-width="3"/><path d="M24 84 h72" stroke="${OL}" stroke-width="3"/>
<path d="M34 96 q12 -6 26 0 q14 6 26 0" stroke="#a3e635" stroke-width="5" fill="none" stroke-dasharray="4 6" opacity=".7"/>
${hl(40, 56)}${evil(62, 10, '#fef9c3')}<path d="M50 74 h20" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
<path d="M92 50 l14 -14" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/><path d="M104 38 l6 -6" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
`),
  // イコール1本：= を1本しか持っていない、仮面のピエロ
  'ccpp|イコール1本': sprite('equal1', `
<path d="M30 112 q2 -34 30 -36 q28 2 30 36z" fill="#a855f7" stroke="${OL}" stroke-width="3"/><g fill="#fde047" stroke="${OL}" stroke-width="1.5"><circle cx="60" cy="88" r="4"/><circle cx="60" cy="102" r="4"/></g>
<path d="M34 40 l-8 -16 l18 8 l16 -18 l16 18 l18 -8 l-8 16z" fill="#ef4444" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="26" cy="24" r="4" fill="#fde047" stroke="${OL}" stroke-width="1.5"/><circle cx="94" cy="24" r="4" fill="#fde047" stroke="${OL}" stroke-width="1.5"/>
<ellipse cx="60" cy="56" rx="24" ry="22" fill="#fff" stroke="${OL}" stroke-width="3"/>
${evil(52, 10, '#a855f7')}<path d="M46 66 q14 10 28 0" stroke="${OL}" stroke-width="2.5" fill="#fecaca"/>
<g transform="translate(98 62)"><rect x="-10" y="-3" width="20" height="5" fill="#fde047" stroke="${OL}" stroke-width="1.5"/><path d="M-10 8 h20" stroke="#cbd5e1" stroke-width="5" stroke-dasharray="3 3"/></g>
`),
  // break忘れ：とびらが閉まらず、次の部屋まで走りぬけるドアのモンスター
  'ccpp|break忘れ': sprite('nobreak', `
<rect x="20" y="30" width="44" height="76" rx="3" fill="#78350f" stroke="${OL}" stroke-width="3"/><path d="M26 36 h32 v70 h-32z" fill="#fef3c7"/>
<path d="M26 36 l22 6 v70 l-22 -6z" fill="#b45309" stroke="${OL}" stroke-width="2.5"/>
<g font-family="monospace" font-size="7" font-weight="900" fill="#78350f"></g>
<g stroke="#f97316" stroke-width="3" stroke-linecap="round"><path d="M62 62 h14 M66 72 h16 M62 82 h12"/></g>
<path d="M80 104 q-4 -30 16 -30 q20 0 16 30z" fill="#ef4444" stroke="${OL}" stroke-width="2.5"/><path d="M84 104 l-4 6 M106 104 l6 4" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>
<path d="M88 86 l5 1 M100 86 l5 1" stroke="${OL}" stroke-width="2"/><circle cx="90" cy="89" r="1.6" fill="${OL}"/><circle cx="102" cy="89" r="1.6" fill="${OL}"/><path d="M92 96 q4 3 8 0" stroke="${OL}" stroke-width="1.8" fill="none"/>
<path d="M44 74 q3 -3 6 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  // 無限ループ虫：自分のしっぽを追いかけてぐるぐる回る虫
  'ccpp|無限ループ虫': sprite('loopbug', `
<path d="M60 26 a34 34 0 1 1 -32 22" fill="none" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><path d="M60 26 a34 34 0 1 1 -32 22" fill="none" stroke="#fb923c" stroke-width="11" stroke-linecap="round"/>
<g stroke="#c2410c" stroke-width="2">${Array.from({ length: 8 }, (_, i) => { const a = (-90 + 35 + i * 33) * Math.PI / 180; return `<path d="M${(60 + Math.cos(a) * 28).toFixed(1)} ${(60 + Math.sin(a) * 28).toFixed(1)} L${(60 + Math.cos(a) * 40).toFixed(1)} ${(60 + Math.sin(a) * 40).toFixed(1)}"/>`; }).join('')}</g>
<circle cx="34" cy="38" r="13" fill="#fb923c" stroke="${OL}" stroke-width="3"/><path d="M28 36 l4 1 M38 34 l4 1" stroke="${OL}" stroke-width="2"/><circle cx="31" cy="38" r="2" fill="${OL}"/><circle cx="41" cy="36" r="2" fill="${OL}"/>
<path d="M34 26 q-4 -8 -10 -8 M40 26 q2 -8 8 -10" stroke="${OL}" stroke-width="2" fill="none"/>
<path d="M60 44 a16 16 0 1 1 -2 0" fill="none" stroke="#fde68a" stroke-width="3" stroke-dasharray="4 4"/><path d="M58 40 l4 4 l-5 3" stroke="#fde68a" stroke-width="2.5" fill="none"/>
`),
  // 添字はみ出し：定規の目盛りの外まで足をのばすムカデ
  'ccpp|添字はみ出し': sprite('idxover', `
<rect x="10" y="88" width="80" height="12" fill="#fde68a" stroke="${OL}" stroke-width="2"/><g stroke="${OL}" stroke-width="1.5">${[0, 1, 2, 3, 4].map((i) => `<path d="M${14 + i * 18} 88 v6"/>`).join('')}</g>
<g font-family="monospace" font-size="6" font-weight="900" fill="${OL}">${[0, 1, 2, 3, 4].map((i) => `<text x="${16 + i * 18}" y="99">${i}</text>`).join('')}</g>
<path d="M90 88 h20 v12 h-20" fill="#fecaca" stroke="#ef4444" stroke-width="2" stroke-dasharray="3 2"/><text x="96" y="98" font-size="7" font-weight="900" fill="#ef4444">[5]</text>
<g fill="#22c55e" stroke="${OL}" stroke-width="2.5">${[22, 38, 54, 70].map((x) => `<circle cx="${x}" cy="72" r="9"/>`).join('')}</g>
<g stroke="${OL}" stroke-width="2"><path d="M22 80 v6 M38 80 v6 M54 80 v6 M70 80 v6"/></g>
<path d="M76 72 q16 -2 26 16" stroke="${OL}" stroke-width="3" fill="none"/><circle cx="102" cy="90" r="3" fill="#22c55e" stroke="${OL}" stroke-width="1.5"/>
<circle cx="84" cy="56" r="13" fill="#4ade80" stroke="${OL}" stroke-width="3"/><path d="M78 54 l4 1 M88 54 l4 1" stroke="${OL}" stroke-width="2"/><circle cx="80" cy="57" r="1.8" fill="${OL}"/><circle cx="90" cy="57" r="1.8" fill="${OL}"/><path d="M80 62 q4 3 8 0" stroke="${OL}" stroke-width="1.8" fill="none"/>`),
  // ゼロ番忘れ：0 の形の体で、自分を数え忘れられてすねている
  'ccpp|ゼロ番忘れ': sprite('zero', `
<ellipse cx="60" cy="64" rx="28" ry="38" fill="#fde047" stroke="${OL}" stroke-width="3"/><ellipse cx="60" cy="64" rx="12" ry="22" fill="#fef9c3" stroke="${OL}" stroke-width="2.5"/>
${evil(46, 14, '#fff')}<path d="M48 86 q12 -6 24 0" stroke="${OL}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<g font-family="monospace" font-size="14" font-weight="900" fill="#94a3b8"><text x="94" y="56">1</text><text x="96" y="76">2</text><text x="94" y="96">3</text></g>
<path d="M14 40 q6 -8 14 -2" stroke="#3b82f6" stroke-width="2.5" fill="none"/>`),
  // return忘れ：もどる矢印がとちゅうで迷子になったブーメラン
  'ccpp|return忘れ': sprite('noreturn', `
<path d="M24 60 q36 -40 72 0 l-14 10 q-22 -24 -44 0z" fill="#f59e0b" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M34 54 q26 -22 52 0" stroke="#fde68a" stroke-width="3" fill="none" stroke-linecap="round"/>
${evil(52, 12, '#fff').replace(/y="52"/g, 'y="52"')}<path d="M52 62 q8 -4 16 0" stroke="${OL}" stroke-width="2.2" fill="none"/>
<path d="M20 90 q20 14 40 4 q10 -6 22 4" stroke="#94a3b8" stroke-width="3" fill="none" stroke-dasharray="4 4"/><text x="86" y="102" font-size="14" font-weight="900" fill="#ef4444">?</text>
`),
  // 再帰とまらず：自分の中に自分が入ったつむじ風
  'ccpp|再帰とまらず': sprite('recur', `
<path d="M22 30 q38 -12 76 0 q-6 14 -22 18 q12 6 10 18 q-10 10 -24 10 q6 8 2 16 q-8 6 -16 4 q4 10 -4 16" fill="#a5f3fc" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M34 34 q26 -6 52 0 M44 52 q18 -4 32 2 M50 70 q10 0 18 4" stroke="#0891b2" stroke-width="2" fill="none"/>
${evil(38, 12, '#fff')}<path d="M54 46 q6 3 12 0" stroke="${OL}" stroke-width="2" fill="none"/>
<g transform="translate(60 80) scale(.32)">${''}<path d="M22 30 q38 -12 76 0 q-6 14 -22 18 q12 6 10 18 q-10 10 -24 10" fill="#67e8f9" stroke="${OL}" stroke-width="5"/></g>
`),
  // アドレス迷子：地図のピンが自分の家（アドレス）をさがしてうろうろ
  'ccpp|アドレス迷子': sprite('addr', `
<path d="M60 102 q-28 -30 -28 -52 a28 28 0 0 1 56 0 q0 22 -28 52z" fill="#ef4444" stroke="${OL}" stroke-width="3"/>
<circle cx="60" cy="50" r="15" fill="#fff" stroke="${OL}" stroke-width="2.5"/>${evil(50, 6, '#fde047')}
<path d="M54 58 q6 -3 12 0" stroke="${OL}" stroke-width="2" fill="none"/>
<g font-family="monospace" font-size="9" font-weight="900"></g>
<path d="M22 36 q-6 10 4 16 M98 36 q6 10 -4 16" stroke="#94a3b8" stroke-width="2" fill="none" stroke-dasharray="3 3"/>`),
  // delete二度押し：2回押されて爆発しかけているボタン
  'ccpp|delete二度押し': sprite('dbldel', `
<path d="M60 14 l8 18 l20 -10 l-6 20 l22 2 l-18 12 l14 16 l-22 -2 l2 22 l-18 -14 l-12 18 l-4 -22 l-20 10 l8 -20 l-20 -6 l20 -10 l-12 -18 l22 4z" fill="#fb923c" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<ellipse cx="60" cy="96" rx="30" ry="10" fill="#7f1d1d" stroke="${OL}" stroke-width="3"/><path d="M34 70 v26 h52 v-26z" fill="#b91c1c"/><ellipse cx="60" cy="70" rx="26" ry="10" fill="#ef4444" stroke="${OL}" stroke-width="3"/><path d="M34 70 v24 M86 70 v24" stroke="${OL}" stroke-width="3"/>
<text x="60" y="73" text-anchor="middle" font-size="9" font-weight="900" fill="#fff" font-family="monospace">delete</text>
${evil(54, 12, '#fde047')}<path d="M52 62 q8 4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>
`),
  // ナル文字ぬけ：文字列の最後の \0 がぬけて、どこまでも続く穴
  'ccpp|ナル文字ぬけ': sprite('nonull', `
<ellipse cx="60" cy="92" rx="40" ry="14" fill="#1e1b4b" stroke="${OL}" stroke-width="3"/><ellipse cx="60" cy="94" rx="30" ry="9" fill="#020617"/>
<g font-family="monospace" font-size="11" font-weight="900" fill="#e0e7ff" stroke="${OL}" stroke-width=".6"><text x="16" y="50">'H'</text><text x="40" y="44">'e'</text><text x="64" y="50">'l'</text></g>
<path d="M24 60 q30 -20 56 10 q4 10 -10 16" stroke="#a5b4fc" stroke-width="2" fill="none" stroke-dasharray="3 4"/>
${evil(92, 10, '#c4b5fd')}`),
  // strcpyあふれ：小さなコップから、文字の波があふれ出す
  'ccpp|strcpyあふれ': sprite('strcpy', `
<path d="M34 54 h40 l-4 50 h-32z" fill="#e0f2fe" fill-opacity=".8" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M28 58 q-4 -20 16 -24 q10 -14 26 -4 q20 -6 24 14 q14 10 6 26 q-8 10 -16 4 q-4 20 -18 22 q4 -14 -6 -18 h-24 q-10 0 -8 -20z" fill="#38bdf8" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<g font-family="monospace" font-size="8" font-weight="900" fill="#e0f2fe"><text x="40" y="48">ABCDEF</text></g>
${evil(58, 10, '#fff')}${grin(70, 9)}
<path d="M94 92 q6 6 0 12 M104 88 q8 8 0 18" stroke="#38bdf8" stroke-width="3" fill="none" stroke-linecap="round"/>`),

  // ----- C/C++：回のボス -----
  // 無限ループの主：うずまきの目をした竜巻の王。ぐるぐると永遠に回す
  'ccpp|無限ループの主': sprite('loopking', `
<path d="M14 30 q46 -20 92 0 q-8 16 -28 20 q16 8 12 22 q-14 12 -30 10 q8 10 2 20 q-12 6 -20 2 q4 10 -4 16 q-10 -8 -6 -18 q-12 -4 -12 -16 q-12 -8 -8 -22 q-12 -6 -14 -22z" fill="#818cf8" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M24 34 q36 -12 72 0 M36 54 q22 -6 44 2 M46 74 q12 -2 22 4" stroke="#c7d2fe" stroke-width="3" fill="none"/>
<g fill="none" stroke="#fde047" stroke-width="2.5"><path d="M42 44 m-6 0 a6 6 0 1 1 6 6 a3 3 0 1 1 -2 -4"/><path d="M78 44 m-6 0 a6 6 0 1 1 6 6 a3 3 0 1 1 -2 -4"/></g>
<path d="M30 30 l12 6 M90 30 l-12 6" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
${grin(58, 13)}
<path d="M40 14 l4 -10 l6 8 l6 -10 l6 10 l6 -8 l4 10z" fill="url(#eg-loopking)" stroke="${OL}" stroke-width="2"/>
`, { aura: '#818cf8' }),
  // 添字オーバーラン：配列の箱から8本の足を外まで伸ばす大ダコ
  'ccpp|添字オーバーラン': sprite('overrun', `
<g fill="none" stroke-linecap="round"><g stroke="${OL}" stroke-width="10"><path d="M40 78 q-20 10 -30 30"/><path d="M48 84 q-6 16 -18 24"/><path d="M72 84 q6 16 18 24"/><path d="M80 78 q20 10 30 30"/><path d="M36 70 q-18 0 -30 -10"/><path d="M84 70 q18 0 30 -10"/></g>
<g stroke="#e11d48" stroke-width="6"><path d="M40 78 q-20 10 -30 30"/><path d="M48 84 q-6 16 -18 24"/><path d="M72 84 q6 16 18 24"/><path d="M80 78 q20 10 30 30"/><path d="M36 70 q-18 0 -30 -10"/><path d="M84 70 q18 0 30 -10"/></g></g>
<g fill="#fecdd3">${[[18, 100], [26, 108], [102, 100], [94, 108], [12, 62], [108, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>
<rect x="30" y="76" width="60" height="16" fill="#fde68a" stroke="${OL}" stroke-width="2.5"/><g stroke="${OL}" stroke-width="2"><path d="M42 76 v16 M54 76 v16 M66 76 v16 M78 76 v16"/></g>
<path d="M30 60 q0 -40 30 -40 q30 0 30 40 q0 18 -30 20 q-30 -2 -30 -20z" fill="#f43f5e" stroke="${OL}" stroke-width="3"/>
${evil(52, 12, '#fde047')}${grin(64, 12)}
<g fill="#fda4af"><circle cx="46" cy="32" r="4"/><circle cx="74" cy="30" r="3"/></g>
`, { aura: '#f43f5e' }),
  // 再帰スタック魔人：積み重なった呼び出しの皿の上から立ちのぼる魔人
  'ccpp|再帰スタック魔人': sprite('stackdjinn', `
<g stroke="${OL}" stroke-width="2.5">${[0, 1, 2, 3].map((i) => `<rect x="${32 + i * 2}" y="${100 - i * 9}" width="${56 - i * 4}" height="8" rx="3" fill="${['#a78bfa', '#8b5cf6', '#7c3aed', '#6d28d9'][i]}"/>`).join('')}</g>
<g font-family="monospace" font-size="5.5" font-weight="900" fill="#ede9fe">${[0, 1, 2, 3].map((i) => `<text x="${42 + i * 2}" y="${106 - i * 9}">f(${4 - i})</text>`).join('')}</g>
<path d="M54 74 q-10 -10 0 -20 q-14 -6 -10 -22 q4 -16 16 -16 q12 0 16 16 q4 16 -10 22 q10 10 0 20z" fill="#7c3aed" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M44 46 q-18 -2 -24 -16 q10 4 18 0 M76 46 q18 -2 24 -16 q-10 4 -18 0" fill="#7c3aed" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M48 20 l-6 -12 l12 6z M72 20 l6 -12 l-12 6z" fill="url(#eg-stackdjinn)" stroke="${OL}" stroke-width="2"/>
${evil(32, 9, '#fde047')}${grin(42, 8)}
`, { aura: '#a78bfa' }),
  // ダングリングポインタ：消えた領域を指したままの、骨の指の悪魔
  'ccpp|ダングリングポインタ': sprite('dangling', `
<path d="M86 74 h14 v20 h-14z" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="4 3"/>
<path d="M30 112 q-4 -30 14 -42 h32 q18 12 14 42z" fill="#4c1d95" stroke="${OL}" stroke-width="3"/>
<path d="M76 80 l10 -2 l6 4" stroke="#e5e7eb" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M76 80 l10 -2 l6 4" stroke="${OL}" stroke-width="1" fill="none"/>
<path d="M30 34 l-10 -22 l20 12z M90 34 l10 -22 l-20 12z" fill="#1e1b4b" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M30 50 q0 -26 30 -28 q30 2 30 28 q0 22 -30 26 q-30 -4 -30 -26z" fill="#6d28d9" stroke="${OL}" stroke-width="3"/>
${evil(48, 11, '#f0abfc')}${grin(62, 12)}
<path d="M92 64 l-16 -10 M98 58 l-4 -8" stroke="#f0abfc" stroke-width="2" stroke-dasharray="3 3"/>
`, { aura: '#a21caf' }),
  // ナル文字わすれ：しっぽの先で '\0' を食べてしまうサソリ
  'ccpp|ナル文字わすれ': sprite('nullscorp', `
<path d="M76 80 q22 -6 26 -30 q2 -16 -10 -22" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M76 80 q22 -6 26 -30 q2 -16 -10 -22" fill="none" stroke="#b45309" stroke-width="7" stroke-linecap="round"/>
<path d="M88 26 l-8 -6 l2 10z" fill="#fde047" stroke="${OL}" stroke-width="2"/>
<g transform="translate(78 14)"><circle r="8" fill="#fff" stroke="${OL}" stroke-width="2"/><text y="3" text-anchor="middle" font-size="8" font-weight="900" fill="#dc2626" font-family="monospace">\\0</text></g>
<path d="M30 62 q-16 -8 -20 -24 l10 4 l2 -10 q10 10 8 22 M30 76 q-18 0 -26 10" fill="#b45309" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<g stroke="${OL}" stroke-width="3" stroke-linecap="round"><path d="M40 88 l-8 14 M50 90 l-4 14 M66 90 l4 14 M76 88 l8 14"/></g>
<ellipse cx="56" cy="74" rx="28" ry="18" fill="#d97706" stroke="${OL}" stroke-width="3"/><path d="M42 74 h28 M44 82 h24" stroke="#92400e" stroke-width="2"/>
${evil(66, 9, '#fef08a').replace(/cx="51"/g, 'cx="47"')}${grin(76, 8)}
<g font-family="monospace" font-size="9" font-weight="900" fill="#fde68a"></g>`, { aura: '#f59e0b' }),
});

// 金のレア：金色にかがやくモノに顔。うしろに金の光ときらめき
const sparkle = `<g fill="#fef9c3"><path d="M16 26 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z"/><path d="M102 18 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2z"/><path d="M106 84 l2 4 l4 2 l-4 2 l-2 4 l-2 -4 l-4 -2 l4 -2z"/></g>`;
const smug = (y = 58, dx = 10) => `<path d="M${60 - dx - 6} ${y} q6 -4 12 0" stroke="${OL}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M${60 + dx - 6} ${y} q6 -4 12 0" stroke="${OL}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M${60 - 7} ${y + 9} q7 5 14 0" stroke="${OL}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
const gold = (id, body) => sprite(id, `${sparkle}${body}`, { aura: '#fde047' });

Object.assign(ENEMY_ART, {
  // ----- C/C++：ステージ専用（第1回） -----
  'ccpp|実行形式迷子': sprite('exelost', `
<path d="M22 44 h30 l6 8 h40 v52 h-76z" fill="#fbbf24" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M22 58 h76" stroke="#b45309" stroke-width="2"/>
<g transform="translate(86 34) rotate(16)"><rect x="-10" y="-12" width="20" height="24" rx="2" fill="#fff" stroke="${OL}" stroke-width="2"/><text y="3" text-anchor="middle" font-size="6.5" font-weight="900" fill="#2563eb" font-family="monospace">.exe</text></g>
${evil(76, 12, '#fff')}<path d="M50 92 q10 -5 20 0" stroke="${OL}" stroke-width="2.3" fill="none"/>`),
  'ccpp|金のソースコード': gold('goldsrc', `
<path d="M30 30 h52 q10 0 10 10 v60 q0 8 -8 8 h-54 q-8 0 -8 -8 v-60 q0 -10 8 -10z" fill="url(#eg-goldsrc)" stroke="${OL}" stroke-width="3"/><path d="M30 30 q-10 0 -10 10 v8 h10" fill="#f59e0b" stroke="${OL}" stroke-width="2.5"/>
<g stroke="#92400e" stroke-width="2"><path d="M40 82 h18 M40 90 h28 M40 98 h14"/></g><text x="40" y="76" font-size="7" font-weight="900" fill="#166534" font-family="monospace">// good</text>
${smug(52, 10)}`),
  'ccpp|エンドル忘れ': sprite('noendl', `
<rect x="16" y="40" width="88" height="44" rx="6" fill="#0f172a" stroke="${OL}" stroke-width="3"/><text x="22" y="58" font-size="9" font-weight="900" fill="#4ade80" font-family="monospace">HelloWorldAB</text>
<path d="M104 62 q10 0 10 10" stroke="#4ade80" stroke-width="3" fill="none"/>
<path d="M30 84 q30 30 60 0" fill="#334155" stroke="${OL}" stroke-width="3"/>${evil(94, 10, '#4ade80')}
`),
  'ccpp|main不在': sprite('nomain', `
<path d="M26 98 q-4 -56 34 -60 q38 4 34 60 l-10 -8 l-8 10 l-8 -10 l-8 10 l-8 -10 l-8 10 l-8 -10z" fill="#e2e8f0" fill-opacity=".55" stroke="${OL}" stroke-width="3" stroke-dasharray="6 4" stroke-linejoin="round"/>
${evil(62, 10, '#cbd5e1')}<path d="M52 78 h16" stroke="${OL}" stroke-width="2.2"/>
`),
  'ccpp|金のHello': gold('goldhello', `
<g fill="url(#eg-goldhello)" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round" transform="rotate(-12 60 74)"><rect x="34" y="40" width="10" height="34" rx="5"/><rect x="46" y="32" width="10" height="40" rx="5"/><rect x="58" y="30" width="10" height="42" rx="5"/><rect x="70" y="36" width="10" height="36" rx="5"/><rect x="82" y="62" width="10" height="26" rx="5" transform="rotate(-40 87 75)"/><path d="M32 66 h50 q6 0 6 8 v14 q0 20 -26 20 q-30 0 -30 -22z"/></g>
${smug(76, 9)}<g font-family="monospace" font-size="8" font-weight="900" fill="#fde047"></g>
<path d="M30 60 q-6 -6 -4 -12 M94 54 q8 -4 10 -10" stroke="#fde68a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`),
  // ----- 第2回 -----
  'ccpp|double嫌い': sprite('nodouble', `
<path d="M28 44 l32 -14 l32 14 v40 l-32 14 l-32 -14z" fill="#bae6fd" fill-opacity=".9" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M28 44 l32 14 l32 -14 M60 58 v40" stroke="#0284c7" stroke-width="2" fill="none"/>
${hl(36, 52, 8)}${evil(70, 12, '#fff')}<path d="M50 86 q10 -5 20 0" stroke="${OL}" stroke-width="2.2" fill="none"/>
`),
  'ccpp|cin空振り': sprite('cinmiss', `
<path d="M24 100 q-2 -34 28 -36 q28 2 26 36z" fill="#0ea5e9" stroke="${OL}" stroke-width="3"/>${evil(80, 10, '#fff').replace(/60 -/g, '50 -')}
<path d="M66 70 l30 -46" stroke="#78350f" stroke-width="4" stroke-linecap="round"/><path d="M96 24 q8 30 -2 60" stroke="#e5e7eb" stroke-width="1.5" fill="none"/><path d="M94 84 q-4 6 2 8 q4 -2 2 -6" stroke="#94a3b8" stroke-width="2.5" fill="none"/>
`),
  'ccpp|金の変数': gold('goldvar', `
<path d="M24 50 l20 -18 h52 v52 h-52 z" fill="url(#eg-goldvar)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="38" cy="58" r="6" fill="#fff" stroke="${OL}" stroke-width="2"/>
<text x="68" y="76" text-anchor="middle" font-size="9" font-weight="900" fill="#78350f" font-family="monospace">score</text>${smug(54, 8).replace(/60 -/g, '70 -').replace(/60 \+/g, '70 +')}
<path d="M32 58 q-14 10 -12 30" stroke="#94a3b8" stroke-width="2" fill="none"/>`),
  'ccpp|else迷子': sprite('elselost', `
<path d="M60 108 v-40 M60 68 l-30 -30 M60 68 l30 -30" stroke="#78350f" stroke-width="8" stroke-linecap="round" fill="none"/>
<g transform="translate(30 30)"><rect x="-16" y="-8" width="32" height="14" rx="2" fill="#fde68a" stroke="${OL}" stroke-width="2"/><text y="3" text-anchor="middle" font-size="8" font-weight="900" fill="${OL}" font-family="monospace">if</text></g>
<g transform="translate(90 30)"><rect x="-16" y="-8" width="32" height="14" rx="2" fill="#fde68a" stroke="${OL}" stroke-width="2"/><text y="3" text-anchor="middle" font-size="8" font-weight="900" fill="${OL}" font-family="monospace">else</text></g>
<circle cx="60" cy="74" r="17" fill="#a3e635" stroke="${OL}" stroke-width="3"/><path d="M52 72 l4 1 M64 72 l4 1" stroke="${OL}" stroke-width="2"/><circle cx="53" cy="75" r="1.8" fill="${OL}"/><circle cx="67" cy="75" r="1.8" fill="${OL}"/><path d="M55 82 q5 -3 10 0" stroke="${OL}" stroke-width="2" fill="none"/>
`),
  'ccpp|論理演算こんがら': sprite('logictangle', `
<circle cx="60" cy="68" r="32" fill="#f472b6" stroke="${OL}" stroke-width="3"/>
<g fill="none" stroke="#9d174d" stroke-width="2.5"><path d="M34 54 q26 30 52 0 M32 78 q28 -30 56 0 M44 40 q4 40 32 56 M76 40 q-6 40 -34 56"/></g>
${evil(60, 11, '#fff')}<path d="M98 88 q12 6 10 18" stroke="#f472b6" stroke-width="4" fill="none" stroke-linecap="round"/>
<g font-family="monospace" font-size="10" font-weight="900" fill="#fde047" stroke="${OL}" stroke-width=".5"></g>`),
  'ccpp|金の条件式': gold('goldcond', `
<path d="M60 26 v70 M34 104 h52" stroke="url(#eg-goldcond)" stroke-width="6" stroke-linecap="round"/><path d="M24 44 h72" stroke="url(#eg-goldcond)" stroke-width="5" stroke-linecap="round"/>
<path d="M24 44 l-10 24 h20z M96 44 l-10 24 h20z" fill="url(#eg-goldcond)" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="60" cy="30" r="12" fill="url(#eg-goldcond)" stroke="${OL}" stroke-width="2.5"/>${smug(28, 5)}
<g font-family="monospace" font-size="8" font-weight="900" fill="#78350f"></g>`),
  // ----- 第3回 -----
  'ccpp|case迷子': sprite('caselost', `
<rect x="26" y="44" width="68" height="54" rx="8" fill="#7c3aed" stroke="${OL}" stroke-width="3"/><path d="M48 44 v-8 q0 -6 6 -6 h12 q6 0 6 6 v8" fill="none" stroke="${OL}" stroke-width="3"/>
<g fill="#fde047" stroke="${OL}" stroke-width="1.5"><rect x="30" y="58" width="16" height="8" rx="2"/><rect x="74" y="80" width="16" height="8" rx="2"/></g><g font-size="5.5" font-weight="900" fill="${OL}" font-family="monospace"><text x="32" y="64">case 1</text><text x="76" y="86">case 3</text></g>
${evil(72, 10, '#fff')}<path d="M52 86 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>
`),
  'ccpp|do-while早とちり': sprite('dowhile', `
<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M10 54 h16 M6 66 h14 M12 78 h14"/></g>
<path d="M38 100 l-8 10 M78 100 l10 8" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="60" cy="70" rx="30" ry="32" fill="#f97316" stroke="${OL}" stroke-width="3"/>
${evil(62, 11, '#fff')}<path d="M50 78 q10 6 20 0" stroke="${OL}" stroke-width="2.2" fill="#7f1d1d"/>
<g font-family="monospace" font-size="8" font-weight="900"></g>
`),
  'ccpp|金のswitch': gold('goldswitch', `
<rect x="24" y="34" width="72" height="66" rx="8" fill="url(#eg-goldswitch)" stroke="${OL}" stroke-width="3"/>
<g fill="#78350f">${[0, 1, 2].map((i) => `<rect x="${34 + i * 20}" y="72" width="12" height="20" rx="3"/><circle cx="${40 + i * 20}" cy="${i === 1 ? 76 : 88}" r="5" fill="#fde047" stroke="${OL}" stroke-width="1.5"/>`).join('')}</g>
${smug(52, 10)}`),
  'ccpp|カウンタ暴走': sprite('counter', `
<rect x="24" y="44" width="72" height="44" rx="8" fill="#334155" stroke="${OL}" stroke-width="3"/>
<g font-family="monospace" font-size="20" font-weight="900" fill="#f87171">${['9', '9', '9'].map((t, i) => `<rect x="${32 + i * 20}" y="52" width="16" height="26" rx="2" fill="#0f172a"/><text x="${34 + i * 20}" y="72">${t}</text>`).join('')}</g>
<path d="M36 44 l-4 -12 M84 44 l4 -12" stroke="${OL}" stroke-width="3"/><circle cx="32" cy="30" r="4" fill="#ef4444" stroke="${OL}" stroke-width="1.5"/><circle cx="88" cy="30" r="4" fill="#ef4444" stroke="${OL}" stroke-width="1.5"/>
<path d="M40 88 l-6 16 M80 88 l6 16" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>
`),
  'ccpp|二重ループ迷宮': sprite('nested', `
<g fill="none" stroke-linecap="round"><circle cx="60" cy="62" r="40" stroke="#6366f1" stroke-width="7" stroke-dasharray="40 12"/><circle cx="60" cy="62" r="26" stroke="#a5b4fc" stroke-width="6" stroke-dasharray="22 8"/></g>
<circle cx="60" cy="62" r="14" fill="#4f46e5" stroke="${OL}" stroke-width="3"/>${evil(62, 5, '#fde047')}
<g font-family="monospace" font-size="7" font-weight="900" fill="#c7d2fe"></g>`),
  'ccpp|金のfor': gold('goldfor', `
<path d="M28 60 a32 32 0 1 1 6 22" fill="none" stroke="url(#eg-goldfor)" stroke-width="12" stroke-linecap="round"/><path d="M22 76 l12 8 l4 -14z" fill="url(#eg-goldfor)" stroke="${OL}" stroke-width="2"/>
<circle cx="60" cy="60" r="18" fill="url(#eg-goldfor)" stroke="${OL}" stroke-width="2.5"/>${smug(56, 6)}
<g font-family="monospace" font-size="6.5" font-weight="900" fill="#fde68a"></g>`),
  // ----- 第4回 -----
  'ccpp|初期化もれ': sprite('noinit', `
<path d="M36 40 h48 v6 q8 4 8 14 v40 q0 8 -8 8 h-48 q-8 0 -8 -8 v-40 q0 -10 8 -14z" fill="#e0f2fe" fill-opacity=".85" stroke="${OL}" stroke-width="3"/><rect x="34" y="32" width="52" height="10" rx="3" fill="#94a3b8" stroke="${OL}" stroke-width="2.5"/>
<g font-size="11" font-weight="900" fill="#64748b" font-family="monospace"><text x="40" y="70">?</text><text x="58" y="84">?</text><text x="72" y="66">?</text><text x="48" y="98">?</text></g>
${evil(56, 10, '#fff')}`),
  'ccpp|要素数まちがい': sprite('sizewrong', `
<g transform="rotate(-20 60 70)"><path d="M20 60 h80 l-80 30z" fill="#fde047" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g stroke="${OL}" stroke-width="1.5"><path d="M30 60 v5 M40 60 v5 M50 60 v5 M60 60 v5 M70 60 v5 M80 60 v5"/></g></g>
${evil(72, 8, '#fff').replace(/60 -/g, '46 -').replace(/60 \+/g, '46 +')}
<g font-family="monospace" font-size="9" font-weight="900"></g>`),
  'ccpp|金の配列': gold('goldarr', `
<path d="M14 64 h92 v26 h-92z" fill="url(#eg-goldarr)" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2">${[1, 2, 3, 4].map((i) => `<path d="M${14 + i * 18.4} 64 v26"/>`).join('')}</g>
<g font-family="monospace" font-size="9" font-weight="900" fill="#78350f">${[0, 1, 2, 3, 4].map((i) => `<text x="${20 + i * 18.4}" y="81">${i}</text>`).join('')}</g>
<path d="M30 64 q0 -28 30 -28 q30 0 30 28" fill="url(#eg-goldarr)" stroke="${OL}" stroke-width="3"/>${smug(50, 9)}`),
  'ccpp|二次元迷子': sprite('grid2d', `
<g stroke="${OL}" stroke-width="2">${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${28 + c * 22}" y="${40 + r * 22}" width="22" height="22" fill="${(r + c) % 2 ? '#99f6e4' : '#5eead4'}"/>`).join('')).join('')}</g>
<g font-family="monospace" font-size="7" font-weight="900" fill="#134e4a"></g>
<circle cx="72" cy="84" r="12" fill="#14b8a6" stroke="${OL}" stroke-width="2.5"/><path d="M66 82 l4 1 M74 82 l4 1" stroke="${OL}" stroke-width="2"/><circle cx="68" cy="85" r="1.5" fill="${OL}"/><circle cx="76" cy="85" r="1.5" fill="${OL}"/>
`),
  'ccpp|合計ずれ': sprite('sumoff', `
<circle cx="60" cy="66" r="34" fill="#22c55e" stroke="${OL}" stroke-width="3"/><path d="M60 46 v40 M40 66 h40" stroke="#14532d" stroke-width="8" stroke-linecap="round" opacity=".35"/>
${evil(58, 11, '#fff')}<path d="M50 78 q10 -5 20 0" stroke="${OL}" stroke-width="2.2" fill="none"/>
<g font-family="monospace" font-size="9" font-weight="900"></g>`),
  'ccpp|金のマス目': gold('goldgrid', `
<g stroke="${OL}" stroke-width="2">${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${30 + c * 20}" y="${40 + r * 20}" width="20" height="20" fill="url(#eg-goldgrid)"/>`).join('')).join('')}</g>
<rect x="30" y="40" width="60" height="60" fill="none" stroke="${OL}" stroke-width="3"/><g fill="#78350f" font-size="9" font-weight="900" font-family="monospace">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, i) => `<text x="${36 + (i % 3) * 20}" y="${54 + Math.floor(i / 3) * 20}">${n}</text>`).join('')}</g>
${smug(28, 9)}`),
});

Object.assign(ENEMY_ART, {
  // ----- C/C++：ステージ専用（第5回） -----
  'ccpp|引数迷子': sprite('argslost', `
<path d="M22 50 h76 v46 h-76z" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><path d="M22 50 l38 28 l38 -28" fill="none" stroke="${OL}" stroke-width="2.5"/>
${evil(70, 14, '#fde047').replace(/y="70"/g, 'y="70"')}<path d="M50 88 q10 -4 20 0" stroke="${OL}" stroke-width="2" fill="none"/>
<g font-family="monospace" font-size="8" font-weight="900"></g><path d="M34 40 q24 -10 40 -4" stroke="#94a3b8" stroke-width="2" fill="none" stroke-dasharray="3 3"/>`),
  'ccpp|プロトタイプ忘れ': sprite('noproto', `
<path d="M30 30 h50 l12 12 v66 h-62z" fill="#f8fafc" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M80 30 v12 h12" fill="#e2e8f0" stroke="${OL}" stroke-width="2.5"/>
<rect x="36" y="38" width="38" height="10" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="3 2"/><text x="38" y="46" font-size="6" font-weight="900" fill="#ef4444" font-family="monospace">int f();?</text>
${evil(72, 10, '#93c5fd')}<path d="M52 88 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>
<g stroke="#cbd5e1" stroke-width="2"><path d="M38 98 h40 M38 104 h30"/></g>`),
  'ccpp|金の関数': gold('goldfunc', `
<path d="M26 44 h22 q0 -12 12 -12 q12 0 12 12 h22 v22 q12 0 12 12 q0 12 -12 12 v18 h-68z" fill="url(#eg-goldfunc)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
${smug(64, 10)}<text x="40" y="100" font-size="9" font-weight="900" fill="#78350f" font-family="monospace">f(x)</text>`),
  'ccpp|ビットこぼし': sprite('bitspill', `
<path d="M30 40 h60 l-6 56 q-24 10 -48 0z" fill="#334155" stroke="${OL}" stroke-width="3"/><ellipse cx="60" cy="40" rx="30" ry="8" fill="#475569" stroke="${OL}" stroke-width="3"/>
${evil(64, 12, '#22d3ee')}${grin(78, 9)}
<g font-family="monospace" font-size="11" font-weight="900" fill="#22d3ee"><text x="20" y="28">1</text><text x="36" y="18">0</text><text x="84" y="24">1</text><text x="96" y="40">0</text><text x="98" y="104">1</text><text x="12" y="104">0</text></g>
<g font-family="monospace" font-size="8" font-weight="900" fill="#fde047"></g>`),
  'ccpp|シフト暴走': sprite('shift', `
<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M8 46 h14 M4 60 h16 M8 74 h14"/></g>
<path d="M26 40 h56 l20 24 l-20 24 h-56z" fill="#f97316" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
${evil(62, 12, '#fff').replace(/60 -/g, '54 -').replace(/60 \+/g, '54 +')}<path d="M44 76 q10 4 20 0" stroke="${OL}" stroke-width="2" fill="none"/>
<g font-family="monospace" font-size="10" font-weight="900" fill="#fde047"><text x="36" y="30">&lt;&lt;</text><text x="72" y="30">&gt;&gt;</text></g>`),
  'ccpp|金のビット': gold('goldbit', `
<path d="M50 96 h20 v8 h-20z" fill="#78350f" stroke="${OL}" stroke-width="2"/><path d="M44 86 h32 v10 h-32z" fill="#a16207" stroke="${OL}" stroke-width="2"/>
<path d="M60 22 q26 0 26 26 q0 16 -12 26 v12 h-28 v-12 q-12 -10 -12 -26 q0 -26 26 -26z" fill="url(#eg-goldbit)" stroke="${OL}" stroke-width="3"/>
${smug(50, 8)}`),
  // ----- 第6回 -----
  'ccpp|ヌル参照': sprite('nullref', `
<ellipse cx="60" cy="98" rx="36" ry="10" fill="#020617" stroke="${OL}" stroke-width="3"/>
<path d="M60 86 v-30" stroke="#94a3b8" stroke-width="3" stroke-dasharray="4 3"/>
<path d="M36 52 q-2 -26 24 -28 q26 2 24 28 q-2 16 -24 18 q-22 -2 -24 -18z" fill="#64748b" stroke="${OL}" stroke-width="3"/>
${evil(46, 10, '#f87171')}<path d="M50 60 q10 -4 20 0" stroke="${OL}" stroke-width="2" fill="none"/>
`),
  'ccpp|アスタリスク酔い': sprite('asterisk', `
<g stroke="${OL}" stroke-width="12" stroke-linecap="round"><path d="M60 24 v76 M28 42 l64 40 M92 42 l-64 40"/></g>
<g stroke="#facc15" stroke-width="8" stroke-linecap="round"><path d="M60 24 v76 M28 42 l64 40 M92 42 l-64 40"/></g>
<circle cx="60" cy="62" r="16" fill="#facc15" stroke="${OL}" stroke-width="3"/>
<g fill="none" stroke="${OL}" stroke-width="2"><path d="M50 58 m-3 0 a3 3 0 1 1 3 3"/><path d="M70 58 m-3 0 a3 3 0 1 1 3 3"/></g><path d="M54 68 q6 3 12 -1" stroke="${OL}" stroke-width="2" fill="none"/>
<g font-family="monospace" font-size="9" font-weight="900" fill="#fde68a"></g>`),
  'ccpp|金のアドレス': gold('goldaddr', `
<path d="M60 104 q-26 -28 -26 -50 a26 26 0 0 1 52 0 q0 22 -26 50z" fill="url(#eg-goldaddr)" stroke="${OL}" stroke-width="3"/>
<circle cx="60" cy="54" r="15" fill="#fff7ed" stroke="${OL}" stroke-width="2.5"/>${smug(52, 6)}
`),
  'ccpp|new出しっぱなし': sprite('newleak', `
<path d="M60 84 q4 12 -2 26" stroke="#94a3b8" stroke-width="2" fill="none"/>
<ellipse cx="60" cy="52" rx="30" ry="34" fill="#f472b6" stroke="${OL}" stroke-width="3"/><path d="M56 86 h8 l-4 6z" fill="#f472b6" stroke="${OL}" stroke-width="2"/>${hl(42, 42, 12)}
${evil(52, 11, '#fff')}${grin(66, 11)}
<text x="44" y="24" font-size="10" font-weight="900" fill="#fbcfe8" font-family="monospace">new</text>`),
  'ccpp|delete[]忘れ': sprite('nodelarr', `
<path d="M32 46 h56 l-6 58 h-44z" fill="#64748b" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M26 38 h68 v8 h-68z" fill="#94a3b8" stroke="${OL}" stroke-width="3"/><path d="M52 38 v-6 h16 v6" fill="none" stroke="${OL}" stroke-width="3"/>
${evil(66, 11, '#fde047')}<path d="M50 82 q10 -4 20 0" stroke="${OL}" stroke-width="2" fill="none"/>
<g stroke="${OL}" stroke-width="1.5"><rect x="76" y="22" width="10" height="10" fill="#38bdf8"/><rect x="88" y="22" width="10" height="10" fill="#38bdf8"/><rect x="100" y="22" width="10" height="10" fill="#38bdf8"/></g>
`),
  'ccpp|金のヒープ': gold('goldheap', `
<path d="M10 104 l30 -50 l14 18 l16 -36 l40 68z" fill="url(#eg-goldheap)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M64 46 l6 -10 l6 10 l-6 4z" fill="#fff" stroke="${OL}" stroke-width="1.5"/>
${smug(78, 9)}`),
  // ----- 第8回 -----
  'ccpp|sizeofちがい': sprite('sizeof', `
<rect x="18" y="56" width="84" height="26" rx="3" fill="#fde047" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2"><path d="M39 56 v26 M60 56 v26 M81 56 v26"/></g>
<g font-family="monospace" font-size="10" font-weight="900" fill="${OL}"><text x="24" y="74">A</text><text x="45" y="74">B</text><text x="66" y="74">C</text><text x="84" y="74" fill="#ef4444">\\0</text></g>
<path d="M30 56 q0 -26 30 -26 q30 0 30 26" fill="#f59e0b" stroke="${OL}" stroke-width="3"/>${evil(44, 10, '#fff')}
<g font-family="monospace" font-size="8" font-weight="900"></g>`),
  'ccpp|一文字ちがい': sprite('onechar', `
<g transform="translate(36 64)"><circle r="20" fill="#38bdf8" stroke="${OL}" stroke-width="3"/><text y="7" text-anchor="middle" font-size="18" font-weight="900" fill="#fff" font-family="monospace">'A'</text></g>
<g transform="translate(86 64)"><rect x="-22" y="-20" width="44" height="40" rx="8" fill="#f472b6" stroke="${OL}" stroke-width="3"/><text y="6" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="monospace">"A"</text></g>
<path d="M28 38 l6 2 M44 38 l-6 2 M78 38 l6 2 M94 38 l-6 2" stroke="${OL}" stroke-width="2.4" stroke-linecap="round"/>
<path d="M56 64 h8" stroke="#ef4444" stroke-width="3"/>`),
  'ccpp|金の文字列': gold('goldstr', `
<path d="M12 70 q12 -20 24 0 t24 0 t24 0 t24 0" fill="none" stroke="url(#eg-goldstr)" stroke-width="8" stroke-linecap="round"/>
<g font-family="monospace" font-size="9" font-weight="900" fill="#78350f">${['H', 'i', '!', '\\0'].map((t, i) => `<circle cx="${24 + i * 24}" cy="${i % 2 ? 76 : 64}" r="9" fill="url(#eg-goldstr)" stroke="${OL}" stroke-width="2"/><text x="${24 + i * 24}" y="${(i % 2 ? 76 : 64) + 3}" text-anchor="middle">${t}</text>`).join('')}</g>
<circle cx="60" cy="38" r="14" fill="url(#eg-goldstr)" stroke="${OL}" stroke-width="2.5"/>${smug(36, 5)}`),
  'ccpp|strncpyのこし': sprite('strncpy', `
<path d="M30 84 l40 -40 M40 30 l40 40" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round"/><path d="M30 84 l40 -40 M40 30 l40 40" stroke="${OL}" stroke-width="2" stroke-linecap="round" fill="none"/>
<circle cx="28" cy="88" r="12" fill="none" stroke="#ef4444" stroke-width="6"/><circle cx="84" cy="74" r="12" fill="none" stroke="#ef4444" stroke-width="6"/>
<circle cx="56" cy="56" r="8" fill="#94a3b8" stroke="${OL}" stroke-width="2"/>${evil(40, 10, '#fde047')}
<g font-family="monospace" font-size="8" font-weight="900"></g>`),
  'ccpp|連結しすぎ': sprite('strcat', `
<g fill="none" stroke-width="8">${[[20, 66], [36, 58], [52, 66], [68, 58], [84, 66], [100, 58]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="7" stroke="${OL}" transform="rotate(${i % 2 ? 20 : -20} ${x} ${y})"/>`).join('')}</g>
<g fill="none" stroke-width="4.5">${[[20, 66], [36, 58], [52, 66], [68, 58], [84, 66], [100, 58]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="7" stroke="#a78bfa" transform="rotate(${i % 2 ? 20 : -20} ${x} ${y})"/>`).join('')}</g>
<circle cx="60" cy="88" r="14" fill="#8b5cf6" stroke="${OL}" stroke-width="3"/>${evil(88, 5, '#fde047')}
`),
  'ccpp|金のcstring': gold('goldcstr', `
<g stroke="${OL}" stroke-width="2.5"><rect x="22" y="56" width="18" height="50" fill="url(#eg-goldcstr)"/><rect x="42" y="46" width="18" height="60" fill="#f59e0b"/><rect x="62" y="52" width="18" height="54" fill="url(#eg-goldcstr)"/><rect x="82" y="62" width="16" height="44" fill="#d97706"/></g>
<g font-family="monospace" font-size="5" font-weight="900" fill="#78350f"></g>
<circle cx="60" cy="30" r="14" fill="url(#eg-goldcstr)" stroke="${OL}" stroke-width="2.5"/>${smug(28, 5)}`),
});

// 小さな表（テーブル）と DB の筒
const tbl = (x, y, w, h, c = '#e0f2fe', rows = 3, cols = 3) => `<g stroke="${OL}" stroke-width="2"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${h / (rows + 1)}" rx="3" fill="#38bdf8"/>${Array.from({ length: rows }, (_, i) => `<path d="M${x} ${y + (h / (rows + 1)) * (i + 1)} h${w}"/>`).join('')}${Array.from({ length: cols - 1 }, (_, i) => `<path d="M${x + (w / cols) * (i + 1)} ${y} v${h}"/>`).join('')}</g>`;
const cyl = (x, y, w, h, c = '#38bdf8') => `<g stroke="${OL}" stroke-width="2.5"><path d="M${x} ${y} v${h} a${w / 2} ${w / 6} 0 0 0 ${w} 0 v-${h}" fill="${c}"/><ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2}" ry="${w / 6}" fill="#bae6fd"/><path d="M${x} ${y + h / 2} a${w / 2} ${w / 6} 0 0 0 ${w} 0" fill="none"/></g>`;
const keyShape = (x, y, c = '#fbbf24', r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})" stroke="${OL}" stroke-width="2.5"><circle r="11" fill="${c}"/><circle r="4" fill="#fff"/><path d="M11 -3 h26 v6 h-4 v6 h-5 v-6 h-4 v6 h-5 v-6 h-8z" fill="${c}" stroke-linejoin="round"/></g>`;

Object.assign(ENEMY_ART, {
  // ----- DB：どの回にも出る雑魚 -----
  'db|NULL霊': sprite('dbnull', `
<path d="M30 98 q-6 -58 30 -64 q36 6 30 64 l-8 -8 l-8 10 l-7 -10 l-7 10 l-7 -10 l-8 10 l-7 -10z" fill="#e2e8f0" fill-opacity=".75" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
${evil(56, 10, '#94a3b8')}<ellipse cx="60" cy="74" rx="6" ry="8" fill="#334155" stroke="${OL}" stroke-width="2"/>
<path d="M28 70 q-12 0 -14 10 M92 70 q12 0 14 10" stroke="${OL}" stroke-width="2.5" fill="none"/>`),
  'db|重複レコード': sprite('dup', `
${[0, 1].map((i) => `<g transform="translate(${i * 30} ${i * -4})"><ellipse cx="44" cy="70" rx="22" ry="26" fill="#a78bfa" stroke="${OL}" stroke-width="3"/>${''}<path d="M34 64 l5 1.5 M50 64 l-5 1.5" stroke="${OL}" stroke-width="2.4" stroke-linecap="round"/><circle cx="37" cy="68" r="2" fill="${OL}"/><circle cx="51" cy="68" r="2" fill="${OL}"/><path d="M38 80 q6 4 12 0" stroke="${OL}" stroke-width="2" fill="none"/><rect x="30" y="88" width="28" height="9" rx="2" fill="#ede9fe" stroke="${OL}" stroke-width="1.8"/></g>`).join('')}`),
  'db|ゴミデータ': sprite('garbage', `
<path d="M30 48 h60 l-6 60 h-48z" fill="#78716c" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><rect x="24" y="40" width="72" height="10" rx="3" fill="#a8a29e" stroke="${OL}" stroke-width="3" transform="rotate(-8 60 45)"/>
<g stroke="${OL}" stroke-width="1.5"><rect x="38" y="26" width="12" height="10" fill="#fca5a5" transform="rotate(-20 44 31)"/><rect x="64" y="22" width="12" height="10" fill="#fde047" transform="rotate(15 70 27)"/></g>
${evil(74, 12, '#bef264')}${grin(88, 9)}`),
  'db|文字化け': sprite('mojibake', `
${blob('#f472b6', 66, 30, 30)}
<g font-size="12" font-weight="900" fill="#831843" opacity=".75"><text x="38" y="58">縺</text><text x="66" y="54">繧</text><text x="54" y="96">�</text></g>
<g fill="none" stroke="${OL}" stroke-width="2.2"><path d="M42 72 l8 -4 l-8 -4 M78 72 l-8 -4 l8 -4"/></g><path d="M50 84 q5 -4 10 0 t10 0" stroke="${OL}" stroke-width="2.2" fill="none"/>`),
  'db|全件DELETE魔': sprite('delall', `
<path d="M74 28 q8 -12 18 -10" stroke="#78350f" stroke-width="3" fill="none"/><path d="M90 16 l4 -6 M94 20 l6 -2 M88 12 l-2 -6" stroke="#f97316" stroke-width="2.5" stroke-linecap="round"/>
<circle cx="60" cy="68" r="36" fill="#1f2937" stroke="${OL}" stroke-width="3"/><rect x="64" y="26" width="14" height="10" rx="2" fill="#475569" stroke="${OL}" stroke-width="2"/>
${hl(38, 52, 12)}${evil(64, 12, '#ef4444')}${grin(80, 12)}`),
  'db|迷子の主キー': sprite('lostpk', `
<g transform="translate(-30 -20) scale(1.6)">${keyShape(44, 60, '#fbbf24', -10)}</g>
<circle cx="40" cy="76" r="13" fill="#fbbf24"/><path d="M30 68 l7 3 M50 68 l-7 3" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/><circle cx="34" cy="74" r="2.4" fill="${OL}"/><circle cx="46" cy="74" r="2.4" fill="${OL}"/>
<path d="M35 84 q5 -4 10 0" stroke="${OL}" stroke-width="2.2" fill="none"/><text x="92" y="42" font-size="18" font-weight="900" fill="#fde047">?</text>`),
  // ----- DB：回ごとの雑魚 -----
  'db|INSERT忘れ': sprite('noinsert', `
<path d="M50 108 v-46" stroke="#78350f" stroke-width="6"/><path d="M26 40 h48 q12 0 12 12 v18 h-60z" fill="#3b82f6" stroke="${OL}" stroke-width="3"/><path d="M26 40 q-12 0 -12 12 v18 h12" fill="#1d4ed8" stroke="${OL}" stroke-width="3"/>
<path d="M86 48 v-16 h10 v6 h-6" fill="#ef4444" stroke="${OL}" stroke-width="2"/>${evil(56, 10, '#fff').replace(/60 -/g, '56 -').replace(/60 \+/g, '56 +')}`),
  'db|命令まちがい': sprite('wrongcmd', `
<g stroke="${OL}" stroke-width="2.5">${[['#38bdf8', -18], ['#4ade80', -6], ['#fbbf24', 6], ['#f87171', 18]].map(([c, r], i) => `<rect x="44" y="34" width="32" height="46" rx="4" fill="${c}" transform="rotate(${r} 60 100)"/>`).join('')}</g>
${evil(56, 8, '#fff')}<path d="M52 68 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'db|LIKE迷い': sprite('like', `
<circle cx="52" cy="54" r="28" fill="#e0f2fe" fill-opacity=".8" stroke="${OL}" stroke-width="5"/><path d="M72 74 l24 24" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M72 74 l24 24" stroke="#a16207" stroke-width="7" stroke-linecap="round"/>
${evil(54, 9, '#0ea5e9').replace(/60 -/g, '52 -').replace(/60 \+/g, '52 +')}<text x="44" y="72" font-size="11" font-weight="900" fill="#0369a1">%</text>`),
  'db|BETWEENはみ出し': sprite('between', `
<path d="M14 62 h92" stroke="#94a3b8" stroke-width="4"/><path d="M30 50 v24 M90 50 v24" stroke="${OL}" stroke-width="4"/>
<ellipse cx="96" cy="62" rx="16" ry="20" fill="#fb923c" stroke="${OL}" stroke-width="3"/>${evil(58, 5, '#fff').replace(/60 -/g, '96 -').replace(/60 \+/g, '96 +')}
<path d="M88 72 q8 3 14 -1" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'db|ORDER逆さま': sprite('orderrev', `
<g stroke="${OL}" stroke-width="2.5"><rect x="26" y="34" width="20" height="70" fill="#f472b6"/><rect x="50" y="54" width="20" height="50" fill="#fb923c"/><rect x="74" y="74" width="20" height="30" fill="#facc15"/></g>
<path d="M98 40 v40 l-8 -8 M98 80 l8 -8" stroke="#fde047" stroke-width="3" fill="none" stroke-linecap="round"/>
${evil(48, 0, '#fff').replace(/cx="60"/g, 'cx="36"')}<path d="M30 46 l4 1 M40 46 l-4 1" stroke="${OL}" stroke-width="0"/>
<g transform="translate(36 52)"><circle cx="-4" r="2" fill="${OL}"/><circle cx="4" r="2" fill="${OL}"/><path d="M-4 8 q4 -3 8 0" stroke="${OL}" stroke-width="2" fill="none"/></g>`),
  'db|LIMITかくれんぼ': sprite('limit', `
<rect x="20" y="30" width="80" height="78" rx="6" fill="#64748b" stroke="${OL}" stroke-width="3"/><rect x="20" y="30" width="80" height="26" rx="6" fill="#cbd5e1" stroke="${OL}" stroke-width="3"/>
<circle cx="60" cy="72" r="18" fill="#a78bfa" stroke="${OL}" stroke-width="3"/><path d="M42 66 q18 -8 36 0 l-4 10 q-14 -6 -28 0z" fill="#facc15" stroke="${OL}" stroke-width="2"/>
<path d="M52 84 q8 4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'db|CASEまよい': sprite('casesql', `
<path d="M60 104 v-30 l-24 -24 M60 74 l24 -24 M60 74 v-34" stroke="#78350f" stroke-width="7" stroke-linecap="round" fill="none"/>
<circle cx="60" cy="86" r="16" fill="#22d3ee" stroke="${OL}" stroke-width="3"/>${evil(84, 5, '#fff')}
<g fill="#fde047" stroke="${OL}" stroke-width="2"><circle cx="36" cy="46" r="6"/><circle cx="60" cy="36" r="6"/><circle cx="84" cy="46" r="6"/></g>`),
  'db|NULL伝染': sprite('nullinf', `
<path d="M48 24 h24 v10 l14 46 q4 20 -16 24 h-20 q-20 -4 -16 -24 l14 -46z" fill="#e0f2fe" fill-opacity=".8" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M36 72 q24 -8 48 0 l2 10 q2 16 -16 20 h-20 q-18 -4 -16 -20z" fill="#a3e635"/>
<g fill="#ecfccb"><circle cx="50" cy="84" r="3"/><circle cx="66" cy="90" r="2.5"/></g>${evil(70, 9, '#fff')}`),
  'db|HAVINGまちがい': sprite('havingx', `
<rect x="26" y="30" width="68" height="76" rx="8" fill="#0f766e" stroke="${OL}" stroke-width="3"/><rect x="34" y="38" width="52" height="16" rx="2" fill="#99f6e4" stroke="${OL}" stroke-width="2"/>
<g fill="#5eead4" stroke="${OL}" stroke-width="1.5">${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${36 + c * 17}" y="${62 + r * 13}" width="13" height="9" rx="2"/>`).join('')).join('')}</g>
${evil(46, 10, '#0f766e')}`),
  'db|GROUPはぐれ': sprite('groupstray', `
<g fill="#f8fafc" stroke="${OL}" stroke-width="2">${[[22, 60], [34, 52], [28, 72], [42, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g>
<g fill="#fff" stroke="${OL}" stroke-width="2.5">${[[80, 64], [92, 58], [96, 72], [84, 76], [74, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10"/>`).join('')}</g>
<ellipse cx="86" cy="68" rx="10" ry="12" fill="#334155" stroke="${OL}" stroke-width="2"/><circle cx="82" cy="66" r="2" fill="#fde047"/><circle cx="90" cy="66" r="2" fill="#fde047"/>
<path d="M78 86 v10 M92 86 v10" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`),
  'db|副問合せ複数': sprite('multisub', `
${[[34, 70, '#f472b6'], [60, 62, '#a78bfa'], [86, 70, '#38bdf8']].map(([x, y, c]) => `<g><ellipse cx="${x}" cy="${y}" rx="15" ry="20" fill="${c}" stroke="${OL}" stroke-width="2.5"/><path d="M${x - 7} ${y - 6} l5 1.5 M${x + 7} ${y - 6} l-5 1.5" stroke="${OL}" stroke-width="2"/><circle cx="${x - 5}" cy="${y - 2}" r="1.6" fill="${OL}"/><circle cx="${x + 5}" cy="${y - 2}" r="1.6" fill="${OL}"/></g>`).join('')}
<path d="M14 40 q46 -24 92 0" stroke="#fde047" stroke-width="3" fill="none" stroke-dasharray="4 4"/>`),
  'db|NOT IN罠': sprite('notin', `
<path d="M16 96 h88" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
<path d="M24 96 a36 36 0 0 1 72 0" fill="none" stroke="#94a3b8" stroke-width="5"/><g stroke="#cbd5e1" stroke-width="3">${Array.from({ length: 7 }, (_, i) => { const a = Math.PI + (i + 1) * Math.PI / 8; return `<path d="M${(60 + Math.cos(a) * 36).toFixed(1)} ${(96 + Math.sin(a) * 36).toFixed(1)} l${(Math.cos(a) * -8).toFixed(1)} ${(Math.sin(a) * -8).toFixed(1)}"/>`; }).join('')}</g>
<rect x="48" y="80" width="24" height="12" rx="2" fill="#ef4444" stroke="${OL}" stroke-width="2"/>${evil(72, 10, '#fde047')}`),
  'db|結合条件忘れ': sprite('joinx', `
${tbl(10, 46, 36, 40, '#e0f2fe')}${tbl(74, 46, 36, 40, '#fce7f3')}
<g stroke="#ef4444" stroke-width="2.5" fill="none"><path d="M46 56 l28 22 M46 66 l28 -8 M46 76 l28 4"/></g>
${evil(36, 22, '#fde047')}`),
  'db|あいまい列': sprite('ambigcol', `
<path d="M14 70 q10 -28 30 -22 q8 -18 26 -12 q18 -10 30 8 q16 4 12 22 q-2 18 -22 16 h-56 q-24 -2 -20 -12z" fill="#cbd5e1" fill-opacity=".9" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<g stroke="#94a3b8" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M24 90 h40 M50 98 h50"/></g>${evil(68, 12, '#e2e8f0')}`),
  // ----- DB：回のボス -----
  'db|WHERE忘れ大王': sprite('wherek', `
<path d="M16 110 q4 -36 44 -42 q40 6 44 42z" fill="#1e3a8a" stroke="${OL}" stroke-width="3"/>
<g fill="#60a5fa" stroke="${OL}" stroke-width="1.5" opacity=".9">${[0, 1, 2].map((r) => `<rect x="${32 + r * 4}" y="${84 + r * 8}" width="${56 - r * 8}" height="6" rx="1"/>`).join('')}</g>
<path d="M22 40 l-6 -18 l14 10 M98 40 l6 -18 l-14 10" fill="#1e40af" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="60" cy="52" r="24" fill="#3b82f6" stroke="${OL}" stroke-width="3"/>
<path d="M36 32 l6 -16 l10 10 l8 -14 l8 14 l10 -10 l6 16z" fill="url(#eg-wherek)" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
${evil(50, 10, '#fde047')}${grin(62, 12)}`, { aura: '#3b82f6' }),
  'db|検索の迷宮主': sprite('mazelord', `
<rect x="16" y="22" width="88" height="88" rx="6" fill="#134e4a" stroke="${OL}" stroke-width="3"/>
<g stroke="#5eead4" stroke-width="4" fill="none" stroke-linecap="round"><path d="M26 32 h30 v14 h20 M86 32 v28 h-14 M26 46 v24 h16 v14 M50 60 h14 v24 M76 74 h18 v24 h-30 M26 96 h22"/></g>
<circle cx="60" cy="62" r="18" fill="#0d9488" stroke="${OL}" stroke-width="3"/>${evil(60, 7, '#fde047')}${grin(70, 7)}
<path d="M44 40 l-6 -14 l12 8z M76 40 l6 -14 l-12 8z" fill="url(#eg-mazelord)" stroke="${OL}" stroke-width="2"/>`, { aura: '#14b8a6' }),
  'db|並び替えカオス': sprite('chaos', `
<path d="M20 30 q40 -14 80 0 q-6 14 -24 18 q14 6 10 20 q-12 10 -28 8 q6 10 0 18 q-10 4 -16 0 q2 10 -6 14 q-8 -8 -4 -18 q-12 -4 -10 -16 q-10 -8 -6 -22 q-10 -6 4 -22z" fill="#c084fc" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<g stroke="${OL}" stroke-width="1.5">${[[30, 20, '#fde047'], [90, 26, '#38bdf8'], [16, 60, '#4ade80'], [100, 70, '#fb7185'], [84, 100, '#fde047']].map(([x, y, c], i) => `<rect x="${x}" y="${y}" width="12" height="8" fill="${c}" transform="rotate(${i * 30} ${x + 6} ${y + 4})"/>`).join('')}</g>
${evil(40, 11, '#fde047')}${grin(54, 12)}`, { aura: '#a855f7' }),
  'db|関数キメラ': sprite('chimera', `
<path d="M16 110 q-2 -30 20 -40 h48 q22 10 20 40z" fill="#16a34a" stroke="${OL}" stroke-width="3"/>
${[[30, 50, '#f97316'], [60, 38, '#22c55e'], [90, 50, '#3b82f6']].map(([x, y, c]) => `<g><path d="M${x - 8} ${y - 10} l-4 -10 l9 5z M${x + 8} ${y - 10} l4 -10 l-9 5z" fill="${c}" stroke="${OL}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="15" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M${x - 9} ${y - 4} l6 2 M${x + 9} ${y - 4} l-6 2" stroke="${OL}" stroke-width="2.2"/><circle cx="${x - 5}" cy="${y}" r="2" fill="#fde047"/><circle cx="${x + 5}" cy="${y}" r="2" fill="#fde047"/><path d="M${x - 6} ${y + 7} l3 3 l3 -3 l3 3 l3 -3" stroke="#fff" stroke-width="1.6" fill="none"/></g>`).join('')}`, { aura: '#22c55e' }),
  'db|集計ゴーレム': sprite('sumgolem', `
<path d="M22 66 l-12 6 l-2 18 l12 4 l8 -14z M98 66 l12 6 l2 18 l-12 4 l-8 -14z" fill="#64748b" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M28 108 l-2 -48 l8 -14 h52 l8 14 l-2 48z" fill="#94a3b8" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<g font-size="16" font-weight="900" fill="#fde047" stroke="${OL}" stroke-width=".8"><text x="50" y="92">Σ</text></g>
<path d="M40 44 l4 -22 h32 l4 22z" fill="#cbd5e1" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M46 32 h12 v5 h-12z M62 32 h12 v5 h-12z" fill="#f97316" stroke="${OL}" stroke-width="1.5"/>`, { aura: '#94a3b8' }),
  'db|副問合せの影': sprite('subshadow', `
<path d="M24 108 q-6 -60 36 -70 q42 10 36 70 q-10 -10 -18 0 q-8 -10 -18 0 q-10 -10 -18 0 q-8 -10 -18 0z" fill="#1e1b4b" stroke="${OL}" stroke-width="3"/>
<g fill="none" stroke="#6366f1" stroke-width="3"><path d="M44 56 q-8 14 0 28 M76 56 q8 14 0 28"/><path d="M50 62 q-4 8 0 16 M70 62 q4 8 0 16"/></g>
${evil(46, 10, '#a5b4fc')}`, { aura: '#6366f1' }),
  'db|NULL消しの番人': sprite('nullguard', `
<ellipse cx="60" cy="100" rx="40" ry="10" fill="#020617" stroke="${OL}" stroke-width="3"/>
<path d="M30 96 v-40 q0 -26 30 -26 q30 0 30 26 v40" fill="#334155" stroke="${OL}" stroke-width="3"/>
<path d="M30 60 h60" stroke="#475569" stroke-width="5"/><path d="M22 40 v60 M98 40 v60" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/><path d="M18 40 l4 -10 l4 10 M94 40 l4 -10 l4 10" fill="#cbd5e1" stroke="${OL}" stroke-width="1.5"/>
${evil(46, 11, '#f87171')}${grin(58, 10)}`, { aura: '#ef4444' }),
  'db|ゴールデンインデックス': gold('goldidx', `
<path d="M28 30 h56 q8 0 8 8 v64 h-56 q-8 0 -8 -8z" fill="url(#eg-goldidx)" stroke="${OL}" stroke-width="3"/><path d="M36 102 v-72" stroke="#92400e" stroke-width="2"/>
<g stroke="${OL}" stroke-width="1.5"><rect x="92" y="36" width="10" height="12" fill="#ef4444"/><rect x="92" y="52" width="10" height="12" fill="#38bdf8"/><rect x="92" y="68" width="10" height="12" fill="#4ade80"/></g>
${smug(62, 10).replace(/60 -/g, '64 -').replace(/60 \+/g, '64 +')}`),
});

Object.assign(ENEMY_ART, {
  // ----- DB：ステージ専用（第2回） -----
  'db|テーブル迷子': sprite('tablelost', `${tbl(24, 38, 72, 56, '#e0f2fe', 3, 3)}
<path d="M30 94 l-4 14 M90 94 l4 14" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>${evil(64, 14, '#fde047')}<path d="M52 80 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'db|DBMS居眠り': sprite('dbmssleep', `${cyl(30, 42, 60, 54, '#60a5fa')}
<path d="M44 70 q6 4 12 0 M64 70 q6 4 12 0" stroke="${OL}" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="84" rx="5" ry="3" fill="#1e3a8a"/>
<g font-weight="900" fill="#e0f2fe"><text x="88" y="34" font-size="14">z</text><text x="100" y="22" font-size="10">z</text></g>`),
  'db|金のテーブル': gold('goldtbl', `<g transform="translate(0 0)">${tbl(26, 40, 68, 56, '#fde68a', 3, 3).replace(/#38bdf8/g, '#f59e0b')}</g>${smug(78, 12)}`),
  'db|UPDATE暴走': sprite('updrun', `
<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M4 60 h18 M2 74 h14 M6 88 h16"/></g>
<path d="M22 86 q4 -20 22 -22 l12 -14 h24 l14 16 q14 2 16 20z" fill="#ef4444" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M58 52 h18 l10 12 h-28z" fill="#bae6fd" stroke="${OL}" stroke-width="2"/>
<circle cx="38" cy="88" r="10" fill="#1f2937" stroke="${OL}" stroke-width="2.5"/><circle cx="90" cy="88" r="10" fill="#1f2937" stroke="${OL}" stroke-width="2.5"/>${evil(72, 10, '#fde047').replace(/60 -/g, '46 -').replace(/60 \+/g, '46 +')}`),
  'db|VALUES迷子': sprite('valueslost', `
<path d="M24 50 l36 -14 l36 14 v44 l-36 14 l-36 -14z" fill="#d6a76c" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M24 50 l36 14 l36 -14 M60 64 v44" stroke="${OL}" stroke-width="2.5" fill="none"/>
<g stroke="${OL}" stroke-width="1.5"><rect x="36" y="22" width="10" height="10" fill="#38bdf8" transform="rotate(20 41 27)"/><rect x="62" y="16" width="10" height="10" fill="#f472b6" transform="rotate(-15 67 21)"/><rect x="80" y="26" width="10" height="10" fill="#4ade80"/></g>
${evil(82, 0, '#fff').replace(/cx="60"/g, 'cx="42"')}<path d="M34 80 l5 1 M48 80 l-5 1" stroke="${OL}" stroke-width="0"/>`),
  'db|金の4大命令': gold('gold4', `
<g stroke="${OL}" stroke-width="2.5">${[-24, -8, 8, 24].map((r, i) => `<rect x="46" y="36" width="28" height="44" rx="4" fill="url(#eg-gold4)" transform="rotate(${r} 60 100)"/>`).join('')}</g>
${smug(56, 7)}`),
  // ----- 第3回 -----
  'db|アスタリスク乱用': sprite('starabuse', `
<path d="M60 18 l12 26 l28 4 l-20 20 l6 28 l-26 -14 l-26 14 l6 -28 l-20 -20 l28 -4z" fill="#facc15" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
${evil(58, 9, '#fff')}${grin(70, 8)}<g fill="#fde047"><circle cx="14" cy="96" r="4"/><circle cx="104" cy="96" r="3"/><circle cx="28" cy="108" r="2.5"/></g>`),
  'db|IN迷子': sprite('inlost', `
<path d="M24 58 h72 l-8 46 h-56z" fill="#d97706" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M28 70 h64 M30 82 h60 M32 94 h56" stroke="#92400e" stroke-width="2"/><path d="M36 58 q24 -40 48 0" stroke="${OL}" stroke-width="4" fill="none"/>
<circle cx="60" cy="52" r="12" fill="#a3e635" stroke="${OL}" stroke-width="2.5"/><circle cx="56" cy="51" r="1.8" fill="${OL}"/><circle cx="64" cy="51" r="1.8" fill="${OL}"/><path d="M56 57 q4 2 8 0" stroke="${OL}" stroke-width="1.6" fill="none"/>
<g stroke="${OL}" stroke-width="1.5"><circle cx="16" cy="40" r="7" fill="#f87171"/><circle cx="104" cy="44" r="7" fill="#60a5fa"/></g>`),
  'db|金のWHERE': gold('goldwhere', `
<circle cx="54" cy="54" r="26" fill="#fef9c3" fill-opacity=".8" stroke="url(#eg-goldwhere)" stroke-width="7"/><path d="M74 74 l22 22" stroke="url(#eg-goldwhere)" stroke-width="11" stroke-linecap="round"/><path d="M74 74 l22 22" stroke="${OL}" stroke-width="1.5" fill="none"/>
${smug(52, 8).replace(/60 -/g, '54 -').replace(/60 \+/g, '54 +')}`),
  'db|AND/OR混線': sprite('andor', `
<g fill="none" stroke-linecap="round" stroke-width="5"><path d="M14 40 q30 30 46 20 t46 -20" stroke="#ef4444"/><path d="M14 60 q30 -30 46 0 t46 0" stroke="#3b82f6"/><path d="M14 84 q40 -10 46 -24 t46 24" stroke="#22c55e"/></g>
<rect x="44" y="52" width="32" height="30" rx="6" fill="#334155" stroke="${OL}" stroke-width="3"/>${evil(66, 7, '#fde047')}
<g stroke="${OL}" stroke-width="2"><rect x="8" y="34" width="8" height="12" fill="#fbbf24"/><rect x="104" y="78" width="8" height="12" fill="#fbbf24"/></g>`),
  'db|IS NULL忘れ': sprite('isnull', `
${blob('#e2e8f0', 66, 30, 30)}<path d="M56 46 q0 -10 8 -10 q8 0 8 8 q0 6 -8 8 v6" stroke="#64748b" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
${evil(68, 10, '#94a3b8')}<path d="M52 82 h16" stroke="${OL}" stroke-width="2.2"/>`),
  'db|金の検索': gold('goldsearch', `
<circle cx="60" cy="64" r="34" fill="url(#eg-goldsearch)" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="64" r="24" fill="#fffbeb" stroke="${OL}" stroke-width="2"/>
<path d="M60 44 l6 20 l-6 20 l-6 -20z" fill="#ef4444" stroke="${OL}" stroke-width="1.5"/><path d="M60 64 l6 20 l-6 0z" fill="#3b82f6"/>
${smug(56, 13)}`),
  // ----- 第4回 -----
  'db|DISTINCT忘れ': sprite('nodistinct', `
${[0, 1, 2].map((i) => `<g transform="translate(${i * 24 - 24} ${i % 2 ? 6 : 0})"><path d="M44 96 q-4 -40 16 -42 q20 2 16 42z" fill="#fb7185" stroke="${OL}" stroke-width="2.5"/><path d="M52 70 l4 1 M68 70 l-4 1" stroke="${OL}" stroke-width="2"/><circle cx="54" cy="74" r="1.6" fill="${OL}"/><circle cx="66" cy="74" r="1.6" fill="${OL}"/><path d="M56 82 q4 2 8 0" stroke="${OL}" stroke-width="1.6" fill="none"/></g>`).join('')}`),
  'db|DESC逆走': sprite('desc', `
<path d="M60 108 l-28 -40 h18 v-44 h20 v44 h18z" fill="#f97316" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${evil(46, 7, '#fff')}${grin(58, 6)}
<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M36 30 v-14 M84 30 v-14 M96 46 v-14"/></g>`),
  'db|金の並び順': gold('goldorder', `
<g stroke="${OL}" stroke-width="2.5"><rect x="26" y="78" width="18" height="26" fill="url(#eg-goldorder)"/><rect x="48" y="62" width="18" height="42" fill="url(#eg-goldorder)"/><rect x="70" y="44" width="18" height="60" fill="url(#eg-goldorder)"/></g>
${smug(64, 12).replace(/60 -/g, '57 -').replace(/60 \+/g, '57 +')}`),
  'db|OFFSETずれ': sprite('offset', `
<g stroke="${OL}" stroke-width="2"><rect x="18" y="36" width="56" height="12" rx="2" fill="#cbd5e1" opacity=".6"/><rect x="18" y="52" width="56" height="12" rx="2" fill="#cbd5e1" opacity=".6"/><rect x="32" y="68" width="56" height="12" rx="2" fill="#38bdf8"/><rect x="32" y="84" width="56" height="12" rx="2" fill="#38bdf8"/></g>
<path d="M90 42 q16 8 0 30" stroke="#fde047" stroke-width="3" fill="none"/><path d="M86 70 l4 4 l4 -6" stroke="#fde047" stroke-width="3" fill="none"/>${evil(80, 12, '#fff')}`),
  'db|UNIONかぶり': sprite('union', `
<circle cx="46" cy="62" r="28" fill="#f472b6" fill-opacity=".85" stroke="${OL}" stroke-width="3"/><circle cx="74" cy="62" r="28" fill="#60a5fa" fill-opacity=".85" stroke="${OL}" stroke-width="3"/>
<path d="M60 38 a28 28 0 0 1 0 48 a28 28 0 0 1 0 -48z" fill="#a78bfa" stroke="${OL}" stroke-width="2"/>${evil(60, 18, '#fff')}${grin(74, 8)}`),
  'db|金の集合': gold('goldset', `
<g stroke="${OL}" stroke-width="3"><circle cx="46" cy="58" r="22" fill="url(#eg-goldset)" fill-opacity=".9"/><circle cx="74" cy="58" r="22" fill="url(#eg-goldset)" fill-opacity=".9"/><circle cx="60" cy="80" r="22" fill="url(#eg-goldset)" fill-opacity=".9"/></g>
${smug(64, 8)}`),
});

Object.assign(ENEMY_ART, {
  // ----- DB：ステージ専用（第5回） -----
  'db|文字列連結ミス': sprite('concat', `
<g stroke="${OL}" stroke-width="3"><rect x="14" y="52" width="38" height="26" rx="6" fill="#f472b6"/><rect x="68" y="52" width="38" height="26" rx="6" fill="#60a5fa"/></g>
<path d="M52 60 q8 -10 16 0 M52 70 q8 10 16 0" stroke="#94a3b8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M58 56 l4 -8" stroke="#fde047" stroke-width="3"/>
${evil(64, 26, '#fff')}`),
  'db|ROUNDずれ': sprite('round', `
<circle cx="60" cy="64" r="34" fill="#a3e635" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="64" r="26" fill="none" stroke="#4d7c0f" stroke-width="2" stroke-dasharray="4 4"/>
${evil(58, 11, '#fff')}<path d="M50 76 q10 -5 20 0" stroke="${OL}" stroke-width="2.2" fill="none"/>`),
  'db|金の関数': gold('golddbfn', `
<path d="M32 104 l40 -64" stroke="#78350f" stroke-width="6" stroke-linecap="round"/><path d="M72 40 l4 -12 l4 12 l12 4 l-12 4 l-4 12 l-4 -12 l-12 -4z" fill="url(#eg-golddbfn)" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="44" cy="80" r="14" fill="url(#eg-golddbfn)" stroke="${OL}" stroke-width="2.5"/>${smug(78, 5).replace(/60 -/g, '44 -').replace(/60 \+/g, '44 +')}`),
  'db|日付迷子': sprite('datelost', `
<rect x="24" y="30" width="72" height="72" rx="8" fill="#fff" stroke="${OL}" stroke-width="3"/><rect x="24" y="30" width="72" height="18" rx="8" fill="#ef4444" stroke="${OL}" stroke-width="3"/><path d="M40 24 v14 M80 24 v14" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>
<g fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1">${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${32 + c * 15}" y="${56 + r * 14}" width="11" height="10" rx="2"/>`).join('')).join('')}</g>
${evil(72, 12, '#fde047')}`),
  'db|型変換ミス': sprite('castmiss', `
<path d="M60 30 a32 32 0 1 1 -30 22" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M60 30 a32 32 0 1 1 -30 22" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/><path d="M22 44 l8 10 l8 -10" fill="#38bdf8" stroke="${OL}" stroke-width="2"/>
<circle cx="60" cy="62" r="16" fill="#e0f2fe" stroke="${OL}" stroke-width="2.5"/>${evil(62, 6, '#0ea5e9')}`),
  'db|金のCASE': gold('goldcase', `
<rect x="30" y="38" width="60" height="62" rx="8" fill="url(#eg-goldcase)" stroke="${OL}" stroke-width="3"/>
<g stroke="${OL}" stroke-width="2">${[0, 1, 2].map((i) => `<path d="M${42 + i * 18} 50 v40" stroke="#92400e"/><rect x="${36 + i * 18}" y="${[56, 74, 64][i]}" width="12" height="8" rx="2" fill="#fff7ed"/>`).join('')}</g>${smug(30, 9)}`),
  // ----- 第6回 -----
  'db|COUNTかぞえ違い': sprite('countx', `
<g fill="#f8fafc" stroke="${OL}" stroke-width="2.5">${[[30, 86], [50, 92], [70, 88], [90, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10"/>`).join('')}</g><circle cx="90" cy="84" r="10" fill="#cbd5e1" stroke="${OL}" stroke-width="2.5" stroke-dasharray="3 2"/>
<circle cx="60" cy="48" r="22" fill="#14b8a6" stroke="${OL}" stroke-width="3"/>${evil(46, 8, '#fff')}<path d="M52 58 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>
<path d="M78 56 l10 18" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>`),
  'db|AVGまよい': sprite('avg', `
<path d="M16 100 h88" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2.5"><rect x="22" y="60" width="14" height="40" fill="#60a5fa"/><rect x="42" y="44" width="14" height="56" fill="#60a5fa"/><rect x="62" y="74" width="14" height="26" fill="#60a5fa"/><rect x="82" y="52" width="14" height="48" fill="#cbd5e1" stroke-dasharray="3 2"/></g>
<path d="M16 66 h88" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="6 4"/>${evil(30, 12, '#fde047')}`),
  'db|金の集計': gold('goldsum', `
<path d="M34 54 q-8 -6 -4 -16 h60 q4 10 -4 16 q16 10 16 30 q0 24 -30 24 q-30 0 -30 -24 q0 -20 16 -30z" fill="url(#eg-goldsum)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M40 38 q20 -14 40 0" stroke="#92400e" stroke-width="3" fill="none"/>${smug(76, 11)}`),
  'db|GROUP BY迷子': sprite('groupby', `
<g stroke="${OL}" stroke-width="2.5"><rect x="16" y="56" width="26" height="40" rx="3" fill="#f472b6"/><rect x="47" y="56" width="26" height="40" rx="3" fill="#60a5fa"/><rect x="78" y="56" width="26" height="40" rx="3" fill="#4ade80"/></g>
<g stroke="${OL}" stroke-width="1.5" fill="#fff">${[[22, 64], [30, 76], [52, 66], [62, 80], [86, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
<circle cx="60" cy="34" r="16" fill="#fde047" stroke="${OL}" stroke-width="3"/><circle cx="55" cy="33" r="1.8" fill="${OL}"/><circle cx="65" cy="33" r="1.8" fill="${OL}"/><path d="M55 40 q5 -3 10 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'db|HAVING取り違え': sprite('havingmix', `
<path d="M60 108 v-50" stroke="#78350f" stroke-width="6"/><rect x="22" y="22" width="76" height="40" rx="4" fill="#fde68a" stroke="${OL}" stroke-width="3" transform="rotate(-6 60 42)"/>
${evil(42, 12, '#fff')}<path d="M50 54 q10 -5 20 0" stroke="${OL}" stroke-width="2.2" fill="none"/>`),
  'db|金のグループ': gold('goldgroup', `
<g stroke="${OL}" stroke-width="2.5">${[[38, 70], [60, 62], [82, 70]].map(([x, y]) => `<path d="M${x - 14} ${y + 34} q0 -30 14 -34 q14 4 14 34z" fill="url(#eg-goldgroup)"/><circle cx="${x}" cy="${y - 4}" r="11" fill="url(#eg-goldgroup)"/>`).join('')}</g>
${[38, 60, 82].map((x, i) => smug([66, 58, 66][i], 4).replace(/60 -/g, `${x} -`).replace(/60 \+/g, `${x} +`)).join('')}`),
  // ----- 第7回 -----
  'db|カッコ迷子': sprite('paren', `
<path d="M40 22 q-24 40 0 80" stroke="${OL}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M40 22 q-24 40 0 80" stroke="#a78bfa" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M80 22 q24 40 0 80" stroke="#94a3b8" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="6 6"/>
${evil(60, 10, '#fde047')}<path d="M52 72 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'db|ANY/ALL混同': sprite('anyall', `
<circle cx="40" cy="66" r="22" fill="#38bdf8" stroke="${OL}" stroke-width="3"/><circle cx="80" cy="66" r="22" fill="#f472b6" stroke="${OL}" stroke-width="3"/>
${evil(64, 0, '#fff').replace(/cx="60"/g, 'cx="40"')}<g transform="translate(40 0)"><circle cx="35" cy="62" r="2" fill="${OL}"/><circle cx="45" cy="62" r="2" fill="${OL}"/></g>
<g transform="translate(40 62)"><circle cx="-6" r="2" fill="${OL}"/><circle cx="6" r="2" fill="${OL}"/><path d="M-5 9 q5 -3 10 0" stroke="${OL}" stroke-width="1.8" fill="none"/></g>
<g transform="translate(80 62)"><path d="M-8 -4 l5 2 M8 -4 l-5 2" stroke="${OL}" stroke-width="2"/><path d="M-5 9 q5 3 10 0" stroke="${OL}" stroke-width="1.8" fill="none"/></g>
<path d="M54 40 l12 -12 M66 40 l-12 -12" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>`),
  'db|金の副問合せ': gold('goldsub', `
<ellipse cx="60" cy="62" rx="30" ry="40" fill="url(#eg-goldsub)" stroke="${OL}" stroke-width="3"/><ellipse cx="60" cy="62" rx="20" ry="28" fill="#fef9c3" stroke="#b45309" stroke-width="2"/><ellipse cx="60" cy="62" rx="10" ry="14" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
${smug(56, 8)}`),
  'db|相関迷子': sprite('correl', `
<path d="M30 78 q30 -50 60 0" stroke="#fb923c" stroke-width="4" fill="none" stroke-dasharray="5 4"/>
<circle cx="30" cy="80" r="16" fill="#fb923c" stroke="${OL}" stroke-width="3"/><circle cx="90" cy="80" r="16" fill="#facc15" stroke="${OL}" stroke-width="3"/>
<g transform="translate(30 78)"><circle cx="-5" r="2" fill="${OL}"/><circle cx="5" r="2" fill="${OL}"/></g><g transform="translate(90 78)"><circle cx="-5" r="2" fill="${OL}"/><circle cx="5" r="2" fill="${OL}"/></g>
<path d="M60 30 v-8" stroke="#fde047" stroke-width="3"/>`),
  'db|EXISTS迷い': sprite('exists', `
${blob('#2dd4bf', 66, 30, 30)}<g fill="#fff" stroke="${OL}" stroke-width="2.5"><circle cx="48" cy="60" r="10"/><circle cx="72" cy="60" r="10"/></g><circle cx="50" cy="62" r="4" fill="${OL}"/><circle cx="74" cy="62" r="4" fill="${OL}"/>
<path d="M52 82 q8 -4 16 0" stroke="${OL}" stroke-width="2.2" fill="none"/>`),
  'db|金の入れ子': gold('goldnest', `
<path d="M38 104 q-10 -30 4 -44 q-8 -20 18 -26 q26 6 18 26 q14 14 4 44z" fill="url(#eg-goldnest)" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="48" r="14" fill="#fff7ed" stroke="${OL}" stroke-width="2"/>
<path d="M40 74 q20 8 40 0" stroke="#92400e" stroke-width="2.5" fill="none"/>${smug(46, 5)}`),
  // ----- 第8回 -----
  'db|外部キー迷子': sprite('fklost', `${tbl(64, 50, 44, 44, '#fce7f3', 3, 2)}
<path d="M44 66 q12 -20 24 -4" stroke="#94a3b8" stroke-width="3" fill="none" stroke-dasharray="4 3"/>
<g transform="translate(-6 10) scale(1.1)">${keyShape(30, 60, '#fb923c', 20)}</g><circle cx="27" cy="76" r="1.8" fill="${OL}"/><circle cx="33" cy="76" r="1.8" fill="${OL}"/>`),
  'db|ON忘れ': sprite('noon', `
<path d="M14 54 h30 v-10 q0 -8 8 -8 q8 0 8 8 v10 h12 v28 h-58z" fill="#f472b6" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M76 58 h30 v28 h-30 v-8 q-8 0 -8 -6 q0 -6 8 -6z" fill="#60a5fa" stroke="${OL}" stroke-width="3" stroke-linejoin="round" transform="rotate(10 90 72)"/>
${evil(68, 22, '#fff').replace(/60 -/g, '50 -').replace(/60 \+/g, '50 +')}`),
  'db|金のリレーション': gold('goldrel', `
<path d="M18 80 q12 -20 30 -16 l14 10 q4 6 -2 8 l-10 -4 M102 80 q-12 -20 -30 -16 l-14 10" fill="url(#eg-goldrel)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M44 70 q16 -10 32 0 q-4 16 -16 18 q-12 -2 -16 -18z" fill="url(#eg-goldrel)" stroke="${OL}" stroke-width="3"/>${smug(46, 10)}`),
  'db|RIGHT JOIN迷子': sprite('rightjoin', `
<circle cx="44" cy="64" r="26" fill="#cbd5e1" fill-opacity=".6" stroke="${OL}" stroke-width="2.5" stroke-dasharray="5 3"/><circle cx="76" cy="64" r="26" fill="#22c55e" stroke="${OL}" stroke-width="3"/>
${evil(62, 8, '#fff').replace(/60 -/g, '80 -').replace(/60 \+/g, '80 +')}<path d="M72 76 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>
<path d="M98 30 l10 0 l-4 -4 M108 30 l-4 4" stroke="#fde047" stroke-width="3" fill="none"/>`),
  'db|自己結合迷子': sprite('selfjoin', `
<rect x="54" y="30" width="12" height="72" rx="3" fill="#e2e8f0" stroke="${OL}" stroke-width="2.5"/>
<circle cx="34" cy="66" r="20" fill="#a78bfa" stroke="${OL}" stroke-width="3"/><circle cx="86" cy="66" r="20" fill="#a78bfa" fill-opacity=".6" stroke="${OL}" stroke-width="3"/>
<g transform="translate(34 64)"><path d="M-8 -6 l5 2 M8 -6 l-5 2" stroke="${OL}" stroke-width="2"/><circle cx="-5" cy="-1" r="1.8" fill="${OL}"/><circle cx="5" cy="-1" r="1.8" fill="${OL}"/></g>
<g transform="translate(86 64)"><path d="M-8 -6 l5 2 M8 -6 l-5 2" stroke="${OL}" stroke-width="2"/><circle cx="-5" cy="-1" r="1.8" fill="${OL}"/><circle cx="5" cy="-1" r="1.8" fill="${OL}"/></g>`),
  'db|金のJOIN': gold('goldjoin', `
<g fill="none" stroke-width="9">${[[24, 64], [44, 56], [64, 64], [84, 56], [100, 64]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" stroke="${OL}" transform="rotate(${i % 2 ? 20 : -20} ${x} ${y})"/>`).join('')}</g>
<g fill="none" stroke-width="5">${[[24, 64], [44, 56], [64, 64], [84, 56], [100, 64]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" stroke="url(#eg-goldjoin)" transform="rotate(${i % 2 ? 20 : -20} ${x} ${y})"/>`).join('')}</g>
<circle cx="60" cy="92" r="13" fill="url(#eg-goldjoin)" stroke="${OL}" stroke-width="2.5"/>${smug(90, 5)}`),
});

// UML のクラスの箱（3段）
const umlBox = (x, y, w, h, c = '#fef3c7') => `<g stroke="${OL}" stroke-width="2.5"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><path d="M${x} ${y + h * 0.33} h${w} M${x} ${y + h * 0.66} h${w}"/></g>`;
const stick = (x, y, c = '#fff') => `<g stroke="${OL}" stroke-width="3" stroke-linecap="round" fill="${c}"><circle cx="${x}" cy="${y}" r="7"/><path d="M${x} ${y + 7} v16 M${x - 10} ${y + 13} h20 M${x} ${y + 23} l-8 12 M${x} ${y + 23} l8 12" fill="none"/></g>`;

Object.assign(ENEMY_ART, {
  // ----- 設計：どの回にも出る雑魚 -----
  'sd|仕様あいまい': sprite('vague', `
<path d="M16 76 q8 -30 30 -26 q8 -20 28 -14 q20 -8 28 12 q14 6 8 26 q-4 16 -22 14 h-54 q-22 0 -18 -12z" fill="#e2e8f0" fill-opacity=".85" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
${evil(64, 12, '#cbd5e1')}<path d="M50 80 q5 -4 10 0 t10 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'sd|分析中毒': sprite('analysis', `
${blob('#c084fc', 68, 30, 30)}<g fill="none" stroke="${OL}" stroke-width="2.2"><path d="M44 62 m-5 0 a5 5 0 1 1 5 5 a2.5 2.5 0 1 1 -2 -3"/><path d="M76 62 m-5 0 a5 5 0 1 1 5 5 a2.5 2.5 0 1 1 -2 -3"/></g>
<path d="M52 82 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/><g stroke="#fde047" stroke-width="2.5" stroke-linecap="round"><path d="M36 30 l-6 -8 M60 24 v-10 M84 30 l6 -8"/></g>`),
  'sd|スパゲッティ': sprite('spaghetti', `
<ellipse cx="60" cy="96" rx="40" ry="10" fill="#f8fafc" stroke="${OL}" stroke-width="3"/>
<g fill="none" stroke-linecap="round"><path d="M28 90 q10 -40 30 -20 t20 -20 t14 30 M34 92 q20 -60 40 -10 M50 94 q-10 -40 20 -40 q20 4 10 36" stroke="${OL}" stroke-width="7"/><path d="M28 90 q10 -40 30 -20 t20 -20 t14 30 M34 92 q20 -60 40 -10 M50 94 q-10 -40 20 -40 q20 4 10 36" stroke="#fcd34d" stroke-width="4"/></g>
<g fill="#ef4444" stroke="${OL}" stroke-width="2"><circle cx="46" cy="66" r="8"/><circle cx="74" cy="66" r="8"/></g><circle cx="46" cy="66" r="2" fill="#fff"/><circle cx="74" cy="66" r="2" fill="#fff"/>`),
  'sd|多重度ミス': sprite('multip', `
${umlBox(14, 44, 32, 40)}${umlBox(74, 44, 32, 40)}<path d="M46 64 h28" stroke="${OL}" stroke-width="3"/>
<path d="M50 40 l20 20 M70 40 l-20 20" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>${evil(94, 0, '#fff').replace(/cx="60"/g, 'cx="30"').replace(/cx="60"/g, 'cx="90"')}`),
  'sd|矢印まちがい': sprite('arrowx', `
<path d="M20 90 l50 -50" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path d="M20 90 l50 -50" stroke="#f97316" stroke-width="6" stroke-linecap="round"/><path d="M62 30 l22 0 l0 22z" fill="#fff" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M60 96 h40 l-10 -8 M100 96 l-10 8" stroke="${OL}" stroke-width="3" fill="none" stroke-dasharray="5 3"/>${evil(64, 8, '#fff').replace(/60 -/g, '40 -').replace(/60 \+/g, '40 +')}`),
  'sd|図なし魔': sprite('nodiagram', `
<path d="M34 24 h42 l12 12 v72 h-54z" fill="#f8fafc" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M76 24 v12 h12" fill="#e2e8f0" stroke="${OL}" stroke-width="2.5"/>
${evil(60, 10, '#a855f7')}${grin(76, 10)}<path d="M24 30 l-6 -8 M96 30 l6 -8" stroke="#a855f7" stroke-width="3" stroke-linecap="round"/>`),
  // ----- 設計：回ごとの雑魚 -----
  'sd|カプセルやぶり': sprite('capbreak', `
<g transform="rotate(-20 60 60)"><path d="M26 60 a16 16 0 0 1 16 -16 h18 v32 h-18 a16 16 0 0 1 -16 -16z" fill="#f87171" stroke="${OL}" stroke-width="3"/><path d="M64 44 h14 a16 16 0 0 1 0 32 h-14" fill="#fff" stroke="${OL}" stroke-width="3" transform="translate(10 -6) rotate(14 70 60)"/></g>
<g fill="#fde047" stroke="${OL}" stroke-width="1.2"><circle cx="66" cy="76" r="3"/><circle cx="74" cy="84" r="2.5"/><circle cx="62" cy="88" r="2"/></g>${evil(58, 9, '#fff').replace(/60 -/g, '42 -').replace(/60 \+/g, '42 +')}`),
  'sd|UML迷子': sprite('umllost', `${umlBox(30, 40, 60, 56, '#ddd6fe')}
<path d="M30 96 l-6 12 M90 96 l6 12" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>${evil(52, 12, '#fde047')}<path d="M52 82 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'sd|アクター迷子': sprite('actorlost', `<g transform="translate(-60 -40) scale(2)">${stick(60, 38, '#fde68a')}</g><circle cx="55" cy="36" r="2" fill="${OL}"/><circle cx="65" cy="36" r="2" fill="${OL}"/><path d="M54 30 l4 1.5 M66 30 l-4 1.5" stroke="${OL}" stroke-width="2"/><text x="84" y="34" font-size="18" font-weight="900" fill="#fde047">?</text>`),
  'sd|include逆向き': sprite('includerev', `
<ellipse cx="34" cy="64" rx="24" ry="14" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><ellipse cx="88" cy="64" rx="24" ry="14" fill="#fef3c7" stroke="${OL}" stroke-width="3"/>
<path d="M64 64 h-6 M58 64 l8 -6 M58 64 l8 6" stroke="${OL}" stroke-width="2.5" stroke-dasharray="0" fill="none"/>${evil(64, 0, '#fff').replace(/cx="60"/g, 'cx="34"')}
<g transform="translate(34 62)"><circle cx="-6" r="2" fill="${OL}"/><circle cx="6" r="2" fill="${OL}"/></g><g transform="translate(88 62)"><circle cx="-6" r="2" fill="${OL}"/><circle cx="6" r="2" fill="${OL}"/></g>`),
  'sd|リンク切れ': sprite('linkbreak', `
<g stroke="${OL}" stroke-width="3"><rect x="10" y="50" width="34" height="26" rx="4" fill="#bae6fd"/><rect x="76" y="50" width="34" height="26" rx="4" fill="#bae6fd"/></g>
<path d="M44 63 h10 M66 63 h10" stroke="${OL}" stroke-width="4"/><path d="M54 56 l6 8 l-4 4 l6 8" stroke="#fde047" stroke-width="3" fill="none"/>
<g transform="translate(27 62)"><circle cx="-5" r="2" fill="${OL}"/><circle cx="5" r="2" fill="${OL}"/></g><g transform="translate(93 62)"><circle cx="-5" r="2" fill="${OL}"/><circle cx="5" r="2" fill="${OL}"/></g>`),
  'sd|下線わすれ': sprite('nounder', `
<rect x="20" y="44" width="80" height="34" rx="6" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><path d="M30 86 h60" stroke="#94a3b8" stroke-width="4" stroke-dasharray="6 6"/>${evil(60, 14, '#fff')}`),
  'sd|可視性まちがい': sprite('visib', `
<ellipse cx="60" cy="64" rx="40" ry="26" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="64" r="16" fill="#8b5cf6" stroke="${OL}" stroke-width="2.5"/><circle cx="60" cy="64" r="7" fill="${OL}"/><circle cx="64" cy="60" r="3" fill="#fff"/>
<path d="M20 50 q40 -20 80 0" stroke="${OL}" stroke-width="3" fill="none"/><path d="M28 44 l-4 -8 M44 38 l-2 -8 M76 38 l2 -8 M92 44 l4 -8" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>`),
  'sd|ひし形まちがい': sprite('diamondx', `
<path d="M60 18 l32 40 l-32 40 l-32 -40z" fill="#fff" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M60 58 l32 0 l-32 40 l-32 -40z" fill="#1f2937"/>
${evil(52, 10, '#a855f7')}<path d="M52 72 q8 -4 16 0" stroke="#fff" stroke-width="2" fill="none"/>`),
  'sd|ライフライン切れ': sprite('lifeline', `
<rect x="36" y="20" width="48" height="24" rx="3" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><path d="M60 44 v24 M60 84 v24" stroke="${OL}" stroke-width="3" stroke-dasharray="6 4"/><path d="M54 70 l6 6 l-4 4 l6 6" stroke="#ef4444" stroke-width="3" fill="none"/>
${evil(32, 10, '#fff')}`),
  'sd|非同期まちがい': sprite('async', `
<path d="M20 44 h76 v50 h-76z" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><path d="M20 44 l38 28 l38 -28" fill="none" stroke="${OL}" stroke-width="2.5"/>
<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M100 54 h14 M104 66 h12 M100 78 h14"/></g>${evil(76, 14, '#a855f7')}`),
  'sd|番号ずれ': sprite('numoff', `
<g stroke="${OL}" stroke-width="2.5" font-weight="900" font-size="14">${[[28, 60, '2', '#fda4af'], [60, 44, '1', '#93c5fd'], [92, 66, '3', '#86efac']].map(([x, y, t, c]) => `<circle cx="${x}" cy="${y}" r="16" fill="${c}"/><text x="${x}" y="${y + 5}" text-anchor="middle" fill="${OL}" stroke="none">${t}</text>`).join('')}</g>
<g fill="${OL}"><circle cx="22" cy="52" r="1.8"/><circle cx="34" cy="52" r="1.8"/><circle cx="86" cy="58" r="1.8"/><circle cx="98" cy="58" r="1.8"/></g>`),
  'sd|コネクタ迷子': sprite('connector', `
<path d="M14 64 q12 -20 24 0 t24 0 t24 0 t24 0" stroke="${OL}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M14 64 q12 -20 24 0 t24 0 t24 0 t24 0" stroke="#a78bfa" stroke-width="5" fill="none" stroke-linecap="round"/>
<circle cx="106" cy="64" r="10" fill="#a78bfa" stroke="${OL}" stroke-width="2.5"/><circle cx="103" cy="62" r="1.8" fill="${OL}"/><circle cx="109" cy="62" r="1.8" fill="${OL}"/>`),
  'sd|出口なし': sprite('noexit', `
<rect x="20" y="40" width="80" height="50" rx="20" fill="#fca5a5" stroke="${OL}" stroke-width="3"/><g stroke="#f59e0b" stroke-width="6"><path d="M14 98 l92 -6" /></g><path d="M14 98 l92 -6" stroke="${OL}" stroke-width="1.5" stroke-dasharray="8 8"/>
${evil(62, 14, '#fff')}<path d="M50 78 q10 -5 20 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'sd|ガード無視': sprite('guard', `
<path d="M60 18 l28 12 v26 q0 26 -28 40 q-28 -14 -28 -40 v-26z" fill="#ef4444" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M60 26 l20 8 v20 q0 18 -20 30 q-20 -12 -20 -30 v-20z" fill="#fca5a5"/>
${evil(52, 9, '#fff')}<path d="M50 68 q10 -5 20 0" stroke="${OL}" stroke-width="2.2" fill="none"/>`),
  // ----- 設計：回のボス -----
  'sd|設計図なし魔王': sprite('nodemon', `
<path d="M16 112 q4 -40 44 -46 q40 6 44 46z" fill="#3f6212" stroke="${OL}" stroke-width="3"/>
<g stroke="#a3e635" stroke-width="2" fill="none" opacity=".7"><path d="M30 100 l14 -12 M70 96 l18 -10"/></g>
<path d="M28 34 l-8 -20 l18 10 M92 34 l8 -20 l-18 10" fill="#365314" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M34 54 q0 -28 26 -28 q26 0 26 28 q0 22 -26 26 q-26 -4 -26 -26z" fill="#84cc16" stroke="${OL}" stroke-width="3"/>
<path d="M44 66 l6 4 M74 66 l-6 4" stroke="#365314" stroke-width="2"/>${evil(50, 10, '#fde047')}${grin(62, 11)}
<g transform="translate(96 76) rotate(16)"><rect x="-10" y="-14" width="20" height="26" fill="#bfdbfe" stroke="${OL}" stroke-width="2"/><path d="M-10 -14 l20 26 M10 -14 l-20 26" stroke="#ef4444" stroke-width="3"/></g>`, { aura: '#84cc16' }),
  'sd|境界こわし': sprite('boundary', `
<rect x="14" y="26" width="92" height="78" rx="4" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="14 10"/><g fill="#38bdf8" stroke="${OL}" stroke-width="1.5"><path d="M100 30 l10 -6 l-2 8z"/><path d="M12 96 l-6 8 l10 -2z"/></g>
<path d="M30 56 l-6 -18 l14 10 M90 56 l6 -18 l-14 10" fill="#b91c1c" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M30 74 q0 -30 30 -30 q30 0 30 30 q0 26 -30 30 q-30 -4 -30 -30z" fill="#ef4444" stroke="${OL}" stroke-width="3"/>${evil(70, 11, '#fde047')}${grin(84, 12)}
<path d="M14 80 l-6 -4 M106 60 l8 -2" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`, { aura: '#38bdf8' }),
  'sd|スナップショット幽霊': sprite('snapghost', `
<rect x="16" y="28" width="88" height="70" rx="6" fill="#1e293b" stroke="${OL}" stroke-width="3"/><circle cx="92" cy="38" r="4" fill="#fde047"/>
<path d="M36 92 q-4 -46 24 -50 q28 4 24 50 l-6 -6 l-6 8 l-6 -8 l-6 8 l-6 -8 l-6 8z" fill="#e0e7ff" fill-opacity=".85" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
${evil(62, 9, '#818cf8')}${grin(74, 7)}<path d="M8 20 l14 0 M8 20 l0 14 M112 20 l-14 0 M112 20 l0 14 M8 106 l14 0 M112 106 l-14 0" stroke="#fff" stroke-width="3"/>`, { aura: '#818cf8' }),
  'sd|継承地獄': sprite('inherithell', `
<g stroke="${OL}" stroke-width="2">${[[60, 18], [40, 40], [80, 40], [30, 62], [50, 62], [70, 62], [90, 62]].map(([x, y]) => `<rect x="${x - 9}" y="${y - 6}" width="18" height="12" rx="2" fill="#fca5a5"/>`).join('')}<path d="M60 24 l-20 10 M60 24 l20 10 M40 46 l-10 10 M40 46 l10 10 M80 46 l-10 10 M80 46 l10 10" fill="none"/></g>
<path d="M24 112 q-2 -30 36 -36 q38 6 36 36z" fill="#b91c1c" stroke="${OL}" stroke-width="3"/>
<path d="M34 96 q0 -18 26 -20 q26 2 26 20" fill="#ef4444" stroke="${OL}" stroke-width="3"/>${evil(90, 10, '#fde047')}${grin(100, 10)}
<path d="M30 82 l-10 -10 M90 82 l10 -10" stroke="#f97316" stroke-width="5" stroke-linecap="round"/>`, { aura: '#ef4444' }),
  'sd|待ちぼうけデッドロック': sprite('deadlock', `
<g fill="none" stroke-width="7"><path d="M38 52 v-12 a14 14 0 0 1 28 0 v12" stroke="${OL}"/><path d="M58 52 v-12 a14 14 0 0 1 28 0 v12" stroke="${OL}" transform="translate(0 6)"/></g>
<g fill="none" stroke-width="4"><path d="M38 52 v-12 a14 14 0 0 1 28 0 v12" stroke="#94a3b8"/><path d="M58 52 v-12 a14 14 0 0 1 28 0 v12" stroke="#cbd5e1" transform="translate(0 6)"/></g>
<rect x="24" y="52" width="72" height="54" rx="8" fill="#475569" stroke="${OL}" stroke-width="3"/>${evil(76, 14, '#f87171')}${grin(92, 12)}
<g font-weight="900" fill="#cbd5e1"><text x="96" y="30" font-size="12">z</text><text x="106" y="20" font-size="9">z</text></g>`, { aura: '#64748b' }),
  'sd|番号ちがい伝令': sprite('wrongmsgr', `
<path d="M24 64 q-10 -18 4 -30 q4 12 14 14 M96 64 q10 -18 -4 -30 q-4 12 -14 14" fill="#16a34a" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M36 108 q-6 -40 24 -50 q30 10 24 50z" fill="#22c55e" stroke="${OL}" stroke-width="3"/>
<circle cx="60" cy="44" r="22" fill="#22c55e" stroke="${OL}" stroke-width="3"/><path d="M50 18 l4 -10 l4 10 l4 -10 l4 10" fill="#ef4444" stroke="${OL}" stroke-width="2"/>
${evil(40, 9, '#fde047')}<path d="M56 50 l14 4 l-14 4z" fill="#f59e0b" stroke="${OL}" stroke-width="2"/>
<g transform="translate(60 86)"><rect x="-14" y="-10" width="28" height="20" fill="#fef3c7" stroke="${OL}" stroke-width="2"/><text y="5" text-anchor="middle" font-size="12" font-weight="900" fill="#ef4444">3?</text></g>`, { aura: '#22c55e' }),
  'sd|出口なしステート': sprite('nostate', `
<rect x="24" y="22" width="72" height="88" rx="6" fill="#78350f" stroke="${OL}" stroke-width="3"/><rect x="32" y="30" width="56" height="74" rx="4" fill="#92400e" stroke="${OL}" stroke-width="2.5"/>
<g stroke="#475569" stroke-width="4"><path d="M28 52 h64 M28 82 h64"/></g><circle cx="80" cy="70" r="4" fill="#fbbf24" stroke="${OL}" stroke-width="1.5"/>
${evil(62, 12, '#fde047')}${grin(74, 10)}`, { aura: '#f97316' }),
  'sd|ゴールデンパターン': gold('goldpat', `
<path d="M60 18 l12 22 h24 l-18 16 l8 24 l-26 -14 l-26 14 l8 -24 l-18 -16 h24z" fill="url(#eg-goldpat)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
${umlBox(44, 80, 32, 26, '#fde68a')}${smug(54, 7)}`),
});

Object.assign(ENEMY_ART, {
  // ----- 設計：ステージ専用（第1回） -----
  'sd|クラス迷子': sprite('classlost', `
<path d="M18 46 l42 -22 l42 22z" fill="#e2e8f0" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g stroke="${OL}" stroke-width="2.5" fill="#f1f5f9"><rect x="26" y="50" width="10" height="44"/><rect x="84" y="50" width="10" height="44"/></g><rect x="18" y="94" width="84" height="10" fill="#cbd5e1" stroke="${OL}" stroke-width="3"/>
${evil(68, 11, '#a855f7')}<path d="M52 82 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'sd|継承しすぎ': sprite('toomuchinh', `
<path d="M60 108 v-44" stroke="#78350f" stroke-width="8"/><g fill="#4ade80" stroke="${OL}" stroke-width="2.5">${[[60, 32, 22], [36, 50, 16], [84, 50, 16], [24, 72, 11], [46, 72, 11], [74, 72, 11], [96, 72, 11]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
${evil(32, 9, '#fde047')}<path d="M54 42 q6 -3 12 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'sd|金のオブジェクト': gold('goldobj', `
<rect x="28" y="52" width="64" height="52" rx="4" fill="url(#eg-goldobj)" stroke="${OL}" stroke-width="3"/><rect x="22" y="40" width="76" height="14" rx="3" fill="#ef4444" stroke="${OL}" stroke-width="3"/><path d="M60 40 v64" stroke="#ef4444" stroke-width="8"/>
<path d="M60 40 q-16 -18 -22 -4 q8 6 22 4 q16 -18 22 -4 q-8 6 -22 4" fill="#ef4444" stroke="${OL}" stroke-width="2"/>${smug(76, 14)}`),
  'sd|ポリモ迷子': sprite('polylost', `
<path d="M24 34 q36 -14 72 0 q4 40 -36 64 q-40 -24 -36 -64z" fill="#fff" stroke="${OL}" stroke-width="3"/><path d="M60 26 v70" stroke="${OL}" stroke-width="2"/><path d="M60 30 q34 -10 36 4 q2 36 -36 58z" fill="#a855f7"/>
<path d="M36 48 l12 4 M84 48 l-12 4" stroke="${OL}" stroke-width="2.5"/><path d="M38 56 q5 -4 10 0 M72 56 q5 4 10 0" stroke="${OL}" stroke-width="2.5" fill="none"/>
<path d="M40 74 q8 6 16 0 M66 76 q8 -6 16 0" stroke="${OL}" stroke-width="2.5" fill="none"/>`),
  'sd|図の種類迷子': sprite('diagkinds', `
<g stroke="${OL}" stroke-width="2.5">${umlBox(16, 30, 26, 32, '#bfdbfe')}<ellipse cx="86" cy="44" rx="18" ry="10" fill="#fef3c7"/><rect x="18" y="78" width="26" height="16" rx="8" fill="#bbf7d0"/><path d="M72 76 v30 M98 76 v30" stroke-dasharray="4 3"/></g>
<circle cx="60" cy="64" r="16" fill="#f472b6" stroke="${OL}" stroke-width="3"/><g fill="none" stroke="${OL}" stroke-width="2"><path d="M50 62 m-3 0 a3 3 0 1 1 3 3"/><path d="M70 62 m-3 0 a3 3 0 1 1 3 3"/></g>`),
  'sd|金のUML': gold('golduml', `
<path d="M22 100 l76 -76 l8 8 l-76 76z" fill="url(#eg-golduml)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g stroke="#92400e" stroke-width="2">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${32 + i * 11} ${90 - i * 11} l4 4"/>`).join('')}</g>
<circle cx="60" cy="62" r="14" fill="url(#eg-golduml)" stroke="${OL}" stroke-width="2.5"/>${smug(60, 5)}`),
  // ----- 第2回 -----
  'sd|境界はみ出し': sprite('bndover', `
<rect x="16" y="26" width="70" height="80" rx="4" fill="#e0f2fe" fill-opacity=".4" stroke="#38bdf8" stroke-width="3"/>
<ellipse cx="80" cy="66" rx="26" ry="16" fill="#fef3c7" stroke="${OL}" stroke-width="3"/>${evil(64, 9, '#a855f7').replace(/60 -/g, '80 -').replace(/60 \+/g, '80 +')}`),
  'sd|関連線迷子': sprite('assoclost', `
<path d="M20 80 q20 -40 40 -10 t40 -20" stroke="${OL}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M20 80 q20 -40 40 -10 t40 -20" stroke="#cbd5e1" stroke-width="6" fill="none" stroke-linecap="round"/>
<circle cx="100" cy="50" r="12" fill="#cbd5e1" stroke="${OL}" stroke-width="2.5"/><circle cx="96" cy="48" r="1.8" fill="${OL}"/><circle cx="104" cy="48" r="1.8" fill="${OL}"/><path d="M96 55 q4 -2 8 0" stroke="${OL}" stroke-width="1.6" fill="none"/>`),
  'sd|金のユースケース': gold('golduc', `
<circle cx="60" cy="62" r="38" fill="url(#eg-golduc)" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="62" r="26" fill="#fff7ed" stroke="${OL}" stroke-width="2"/><circle cx="60" cy="62" r="14" fill="url(#eg-golduc)" stroke="${OL}" stroke-width="2"/>${smug(60, 4)}`),
  'sd|extend逆向き': sprite('extendrev', `
<path d="M90 40 q10 40 -30 50 l-20 0" stroke="${OL}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M90 40 q10 40 -30 50 l-20 0" stroke="#f97316" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="10 5"/>
<path d="M30 90 l14 -10 v20z" fill="#f97316" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="90" cy="38" r="16" fill="#f97316" stroke="${OL}" stroke-width="3"/>${evil(36, 6, '#fff').replace(/60 -/g, '90 -').replace(/60 \+/g, '90 +')}`),
  'sd|アクター分身': sprite('actortwins', `<g transform="translate(-44 -30) scale(1.7)">${stick(46, 40, '#fde68a')}</g><g transform="translate(-34 -30) scale(1.7)" opacity=".55">${stick(66, 40, '#fde68a')}</g>`),
  'sd|金のシナリオ': gold('goldscen', `
<path d="M60 36 q-20 -10 -40 0 v62 q20 -10 40 0 q20 -10 40 0 v-62 q-20 -10 -40 0z" fill="url(#eg-goldscen)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M60 36 v62" stroke="${OL}" stroke-width="2.5"/>
<g stroke="#92400e" stroke-width="2"><path d="M28 74 h24 M28 82 h20 M68 74 h24 M68 82 h18"/></g>${smug(56, 18)}`),
  // ----- 第4回 -----
  'sd|スナップ迷子': sprite('snaplost', `
<rect x="20" y="40" width="80" height="58" rx="8" fill="#334155" stroke="${OL}" stroke-width="3"/><rect x="40" y="30" width="24" height="12" rx="3" fill="#475569" stroke="${OL}" stroke-width="2.5"/>
<circle cx="60" cy="69" r="20" fill="#0ea5e9" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="69" r="11" fill="#0c4a6e"/><circle cx="64" cy="65" r="3.5" fill="#fff"/>
<path d="M28 52 l10 3 M92 52 l-10 3" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>`),
  'sd|属性値わすれ': sprite('noattr', `
<path d="M22 50 l20 -18 h52 v52 h-52z" fill="#fde68a" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="36" cy="58" r="5" fill="#fff" stroke="${OL}" stroke-width="2"/>
<path d="M58 70 h28" stroke="#94a3b8" stroke-width="3" stroke-dasharray="4 3"/>${evil(52, 10, '#fff').replace(/60 -/g, '70 -').replace(/60 \+/g, '70 +')}`),
  'sd|金のスナップショット': gold('goldsnap', `
<rect x="20" y="30" width="80" height="70" rx="4" fill="url(#eg-goldsnap)" stroke="${OL}" stroke-width="3"/><rect x="30" y="40" width="60" height="44" fill="#e0f2fe" stroke="${OL}" stroke-width="2"/>
<path d="M30 84 l18 -18 l12 10 l14 -16 l16 24z" fill="#4ade80" stroke="${OL}" stroke-width="1.5"/>${smug(58, 9)}`),
  'sd|リンク迷子': sprite('knot', `
<path d="M20 70 q20 -40 40 -10 q20 30 40 -10 q-6 30 -30 22 q-30 -10 -50 -2z" fill="none" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path d="M20 70 q20 -40 40 -10 q20 30 40 -10 q-6 30 -30 22 q-30 -10 -50 -2z" fill="none" stroke="#fb923c" stroke-width="6" stroke-linecap="round"/>
<circle cx="60" cy="62" r="12" fill="#fb923c" stroke="${OL}" stroke-width="2.5"/><circle cx="56" cy="61" r="1.8" fill="${OL}"/><circle cx="64" cy="61" r="1.8" fill="${OL}"/>`),
  'sd|インスタンス迷子': sprite('instlost', `
<g fill="none" stroke-width="6" stroke-linecap="round"><path d="M44 20 q32 20 0 40 t0 40" stroke="${OL}"/><path d="M76 20 q-32 20 0 40 t0 40" stroke="${OL}"/></g>
<g fill="none" stroke-width="3.5" stroke-linecap="round"><path d="M44 20 q32 20 0 40 t0 40" stroke="#22d3ee"/><path d="M76 20 q-32 20 0 40 t0 40" stroke="#f472b6"/></g>
<g stroke="${OL}" stroke-width="2"><path d="M50 32 h20 M48 50 h24 M48 72 h24 M50 90 h20"/></g>${evil(60, 18, '#fde047')}`),
  'sd|金のインスタンス': gold('goldinst', `
<path d="M60 22 l10 24 l26 4 l-20 18 l6 26 l-22 -14 l-22 14 l6 -26 l-20 -18 l26 -4z" fill="url(#eg-goldinst)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${smug(58, 7)}`),
  // ----- 第5回 -----
  'sd|多重度ずれ': sprite('multioff', `
${umlBox(14, 44, 32, 40, '#bfdbfe')}${umlBox(74, 44, 32, 40, '#fbcfe8')}<path d="M46 64 h28" stroke="${OL}" stroke-width="3"/>
<g font-weight="900" font-size="12" fill="#fde047" stroke="${OL}" stroke-width=".6"><text x="50" y="58">*</text><text x="64" y="58">1</text></g>
<g fill="${OL}"><circle cx="25" cy="73" r="1.8"/><circle cx="35" cy="73" r="1.8"/><circle cx="85" cy="73" r="1.8"/><circle cx="95" cy="73" r="1.8"/></g>`),
  'sd|属性迷子': sprite('attrlost', `
<path d="M34 24 h52 v80 h-52z" fill="#fef9c3" stroke="${OL}" stroke-width="3"/><path d="M34 24 h52 v14 h-52z" fill="#fde047" stroke="${OL}" stroke-width="3"/><g stroke="#cbd5e1" stroke-width="2"><path d="M40 92 h40 M40 98 h30"/></g>
${evil(62, 10, '#a855f7')}<path d="M52 78 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'sd|金のクラス図': gold('goldclassd', `
${umlBox(36, 24, 48, 34, '#fde68a')}${umlBox(14, 76, 36, 30, '#fde68a')}${umlBox(70, 76, 36, 30, '#fde68a')}
<path d="M32 76 v-8 h56 v8 M60 68 v-10" stroke="${OL}" stroke-width="2.5" fill="none"/><path d="M60 58 l-6 8 h12z" fill="#fff" stroke="${OL}" stroke-width="2"/>${smug(40, 9)}`),
  'sd|汎化逆向き': sprite('genrev', `
<path d="M60 102 l-34 -56 h68z" fill="#fff" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M60 46 v-26" stroke="${OL}" stroke-width="3"/>
${evil(62, 11, '#a855f7')}<path d="M52 78 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'sd|依存迷子': sprite('dependlost', `
<path d="M16 88 l70 -50" stroke="${OL}" stroke-width="4" stroke-dasharray="8 6"/><path d="M76 34 l12 2 l-4 12" stroke="${OL}" stroke-width="4" fill="none" stroke-linejoin="round"/>
<circle cx="36" cy="74" r="18" fill="#c4b5fd" stroke="${OL}" stroke-width="3"/>${evil(72, 6, '#fff').replace(/60 -/g, '36 -').replace(/60 \+/g, '36 +')}`),
  'sd|金の継承': gold('goldinh', `
<path d="M24 74 l8 -40 l16 18 l12 -26 l12 26 l16 -18 l8 40z" fill="url(#eg-goldinh)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><rect x="24" y="74" width="72" height="14" rx="3" fill="url(#eg-goldinh)" stroke="${OL}" stroke-width="3"/>
<g fill="#ef4444" stroke="${OL}" stroke-width="1.5"><circle cx="60" cy="81" r="4"/><circle cx="40" cy="81" r="3"/><circle cx="80" cy="81" r="3"/></g>${smug(56, 10)}`),
  // ----- 第6回 -----
  'sd|返事待ち': sprite('waitreply', `
<rect x="30" y="18" width="60" height="10" rx="3" fill="#7c3aed" stroke="${OL}" stroke-width="2.5"/><rect x="30" y="94" width="60" height="10" rx="3" fill="#7c3aed" stroke="${OL}" stroke-width="2.5"/>
<path d="M36 28 h48 q0 22 -16 33 q16 11 16 33 h-48 q0 -22 16 -33 q-16 -11 -16 -33z" fill="#ede9fe" fill-opacity=".85" stroke="${OL}" stroke-width="3"/><path d="M42 94 q4 -12 18 -14 q14 2 18 14z" fill="#a78bfa"/>
${evil(44, 8, '#fff')}<path d="M54 52 h12" stroke="${OL}" stroke-width="2"/>`),
  'sd|活性区間迷子': sprite('activation', `
<path d="M60 18 v92" stroke="${OL}" stroke-width="3" stroke-dasharray="6 4"/><rect x="48" y="36" width="24" height="56" rx="3" fill="#fbbf24" stroke="${OL}" stroke-width="3"/>
${evil(56, 5, '#fff')}<path d="M55 66 q5 -3 10 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'sd|金のシーケンス': gold('goldseq', `
<g stroke="${OL}" stroke-width="2.5"><rect x="16" y="22" width="30" height="16" rx="3" fill="url(#eg-goldseq)"/><rect x="74" y="22" width="30" height="16" rx="3" fill="url(#eg-goldseq)"/></g>
<path d="M31 38 v70 M89 38 v70" stroke="${OL}" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M31 58 h52 l-8 -5 M83 58 l-8 5 M89 82 h-52 l8 -5 M37 82 l8 5" stroke="url(#eg-goldseq)" stroke-width="4" fill="none" stroke-linecap="round"/>
<circle cx="60" cy="70" r="9" fill="url(#eg-goldseq)" stroke="${OL}" stroke-width="2"/>${smug(68, 4)}`),
  'sd|alt迷子': sprite('altlost', `
<rect x="18" y="26" width="84" height="76" rx="4" fill="#ecfccb" fill-opacity=".9" stroke="${OL}" stroke-width="3"/><path d="M18 64 h84" stroke="${OL}" stroke-width="2.5" stroke-dasharray="6 4"/><path d="M18 26 h26 v10 l-6 6 h-20z" fill="#84cc16" stroke="${OL}" stroke-width="2.5"/>
${evil(52, 12, '#a855f7')}<path d="M52 84 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'sd|生成迷子': sprite('createlost', `
<path d="M30 74 q0 -40 30 -46 q30 6 30 46z" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><path d="M28 74 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8" fill="none" stroke="${OL}" stroke-width="2.5"/>
<path d="M30 74 q0 34 30 34 q30 0 30 -34z" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="74" r="14" fill="#fde047" stroke="${OL}" stroke-width="2.5"/>
<circle cx="56" cy="72" r="1.8" fill="${OL}"/><circle cx="64" cy="72" r="1.8" fill="${OL}"/><path d="M57 78 l3 3 l3 -3z" fill="#fb923c"/>`),
  'sd|金の複合フラグメント': gold('goldfrag', `
<g stroke="${OL}" stroke-width="2.5">${[[22, 36], [62, 36], [22, 70], [62, 70]].map(([x, y]) => `<rect x="${x}" y="${y}" width="36" height="30" rx="2" fill="url(#eg-goldfrag)"/>`).join('')}</g>${smug(64, 12)}`),
  // ----- 第7回 -----
  'sd|番号迷子': sprite('numlost', `
<g stroke="${OL}" stroke-width="2.5" font-weight="900" font-size="12">${[[30, 74, '1.1', '#a5b4fc'], [60, 52, '1', '#fde047'], [90, 74, '2', '#a5b4fc']].map(([x, y, t, c]) => `<circle cx="${x}" cy="${y}" r="16" fill="${c}"/><text x="${x}" y="${y + 4}" text-anchor="middle" fill="${OL}" stroke="none">${t}</text>`).join('')}</g>
<g fill="${OL}"><circle cx="54" cy="44" r="1.8"/><circle cx="66" cy="44" r="1.8"/></g>`),
  'sd|リンク切れ伝令': sprite('msgrlost', `
<path d="M30 60 q-14 -16 -6 -30 q10 4 14 16 M90 60 q14 -16 6 -30 q-10 4 -14 16" fill="#94a3b8" stroke="${OL}" stroke-width="2.5"/>
<ellipse cx="60" cy="70" rx="30" ry="26" fill="#cbd5e1" stroke="${OL}" stroke-width="3"/><path d="M52 66 l16 4 l-16 4z" fill="#f59e0b" stroke="${OL}" stroke-width="2"/>
<path d="M40 58 l8 3 M80 58 l-8 3" stroke="${OL}" stroke-width="2.4"/><circle cx="44" cy="64" r="2" fill="${OL}"/><circle cx="76" cy="64" r="2" fill="${OL}"/>`),
  'sd|金のコミュニケーション': gold('goldcomm', `
<path d="M60 96 v-30" stroke="${OL}" stroke-width="5"/><path d="M36 56 a24 24 0 0 1 48 0z" fill="url(#eg-goldcomm)" stroke="${OL}" stroke-width="3"/><path d="M28 104 h64" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>
<g fill="none" stroke="#fde68a" stroke-width="3" stroke-linecap="round"><path d="M88 34 q8 6 0 14 M96 28 q14 12 0 26"/></g>${smug(46, 9)}`),
  'sd|並び順迷子': sprite('orderlost', `
<g stroke="${OL}" stroke-width="2.5">${[[24, 60, '#fda4af'], [48, 40, '#fde047'], [72, 74, '#86efac'], [96, 50, '#93c5fd']].map(([x, y, c]) => `<rect x="${x - 10}" y="${y - 10}" width="20" height="20" rx="4" fill="${c}"/>`).join('')}</g>
<path d="M24 60 L48 40 L72 74 L96 50" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="3 3"/><g fill="${OL}"><circle cx="44" cy="38" r="1.6"/><circle cx="52" cy="38" r="1.6"/></g>`),
  'sd|反復迷子': sprite('repeatlost', `
<path d="M30 60 a30 30 0 1 1 8 20" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M30 60 a30 30 0 1 1 8 20" fill="none" stroke="#2dd4bf" stroke-width="7" stroke-linecap="round"/><path d="M26 74 l12 8 l4 -14z" fill="#2dd4bf" stroke="${OL}" stroke-width="2"/>
<circle cx="60" cy="60" r="14" fill="#2dd4bf" stroke="${OL}" stroke-width="2.5"/>${evil(60, 5, '#fff')}`),
  'sd|金の伝令': gold('goldmsgr', `
<path d="M60 70 q-30 -30 -46 -14 q16 6 22 18 q-10 2 -14 10 q20 4 38 -14 q18 18 38 14 q-4 -8 -14 -10 q6 -12 22 -18 q-16 -16 -46 14z" fill="url(#eg-goldmsgr)" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="60" cy="56" r="14" fill="url(#eg-goldmsgr)" stroke="${OL}" stroke-width="2.5"/>${smug(54, 5)}<path d="M72 58 l8 2 l-8 3z" fill="#f59e0b" stroke="${OL}" stroke-width="1.5"/>`),
  // ----- 第8回 -----
  'sd|トリガ迷子': sprite('triggerlost', `
<path d="M66 14 l-30 50 h22 l-8 44 l36 -58 h-22z" fill="#facc15" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${evil(52, 7, '#fff')}<path d="M54 64 q5 -3 10 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'sd|entry迷子': sprite('entrylost', `
<rect x="30" y="24" width="60" height="84" rx="4" fill="#0ea5e9" stroke="${OL}" stroke-width="3"/><path d="M38 32 h44 v76 h-44z" fill="#0c4a6e"/><path d="M38 32 l30 6 v76 l-30 -6z" fill="#38bdf8" stroke="${OL}" stroke-width="2.5"/>
${evil(60, 0, '#fff').replace(/cx="60"/g, 'cx="52"')}<g transform="translate(52 62)"><circle cx="-5" r="2" fill="${OL}"/><circle cx="5" r="2" fill="${OL}"/><path d="M-4 8 q4 -3 8 0" stroke="${OL}" stroke-width="1.8" fill="none"/></g>`),
  'sd|金のステート': gold('goldstate', `
<rect x="20" y="34" width="80" height="54" rx="22" fill="url(#eg-goldstate)" stroke="${OL}" stroke-width="3"/><path d="M20 60 h80" stroke="#92400e" stroke-width="2"/>${smug(46, 14)}`),
  'sd|遷移ループ': sprite('selfloop', `
<rect x="24" y="56" width="72" height="44" rx="18" fill="#f472b6" stroke="${OL}" stroke-width="3"/>
<path d="M44 56 q-6 -36 16 -36 q22 0 16 36" fill="none" stroke="${OL}" stroke-width="4"/><path d="M70 50 l6 8 l6 -8" fill="none" stroke="${OL}" stroke-width="4"/>${evil(76, 12, '#fff')}`),
  'sd|終了状態迷子': sprite('finallost', `
<circle cx="60" cy="64" r="36" fill="#fff" stroke="${OL}" stroke-width="4"/><circle cx="60" cy="64" r="26" fill="#1f2937" stroke="${OL}" stroke-width="3"/>
${evil(60, 9, '#f87171')}<path d="M52 76 q8 -4 16 0" stroke="#f87171" stroke-width="2" fill="none"/>`),
  'sd|金の遷移': gold('goldtrans', `
<path d="M14 92 q46 -80 92 0" fill="none" stroke="#f87171" stroke-width="6"/><path d="M22 92 q38 -66 76 0" fill="none" stroke="#fde047" stroke-width="6"/><path d="M30 92 q30 -52 60 0" fill="none" stroke="#4ade80" stroke-width="6"/><path d="M38 92 q22 -38 44 0" fill="none" stroke="#60a5fa" stroke-width="6"/>
<circle cx="60" cy="78" r="14" fill="url(#eg-goldtrans)" stroke="${OL}" stroke-width="2.5"/>${smug(76, 5)}`),
});

// 吹き出し・音の波
const bubble = (x, y, w, h, c = '#fff') => `<path d="M${x} ${y} h${w} q6 0 6 6 v${h - 12} q0 6 -6 6 h-${w * 0.6} l-8 8 v-8 h-${w * 0.4 - 8} q-6 0 -6 -6 v-${h - 12} q0 -6 6 -6z" fill="${c}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`;
const waves = (x, y, c = '#fde047', dir = 1) => `<g fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"><path d="M${x} ${y - 6} q${4 * dir} 6 0 12"/><path d="M${x + 8 * dir} ${y - 12} q${8 * dir} 12 0 24"/></g>`;

Object.assign(ENEMY_ART, {
  // ----- TOEIC リスニング：どの回にも出る雑魚 -----
  'toeicL|聞きのがし': sprite('missear', `
<path d="M76 30 q-36 -10 -40 26 q-2 16 10 22 q6 4 4 14 q-2 12 10 14 q14 0 14 -14 q2 -10 8 -14 q14 -10 10 -26 q-4 -16 -16 -22z" fill="#fda4af" stroke="${OL}" stroke-width="3"/><path d="M62 44 q-14 2 -12 16 q2 8 8 8" stroke="#be123c" stroke-width="3" fill="none"/>
${evil(52, 0, '#fff').replace(/cx="60"/g, 'cx="72"')}<path d="M66 50 l5 1.5 M82 50 l-5 1.5" stroke="${OL}" stroke-width="0"/><g transform="translate(74 52)"><circle cx="-5" r="2" fill="${OL}"/><circle cx="5" r="2" fill="${OL}"/></g>
<g stroke="#94a3b8" stroke-width="3" stroke-linecap="round"><path d="M14 40 l12 4 M14 56 h12 M16 72 l10 -4"/></g>`),
  'toeicL|早口モンスター': sprite('fastmon', `
<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M6 50 h18 M2 64 h16 M6 78 h18"/></g>
${blob('#38bdf8', 66, 30, 30)}${evil(62, 11, '#fff')}<path d="M48 76 q12 12 24 0 q-12 4 -24 0z" fill="#7f1d1d" stroke="${OL}" stroke-width="2"/>
${bubble(70, 18, 36, 22, '#fef9c3')}<g stroke="${OL}" stroke-width="2"><path d="M76 26 h24 M76 32 h18"/></g>`),
  'toeicL|似た音トラップ': sprite('similar', `
<path d="M20 98 h80 l-10 -16 h-60z" fill="#78716c" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<g stroke="${OL}" stroke-width="2.5"><path d="M30 82 l6 -46 l18 0 l6 46z" fill="#a8a29e"/><path d="M60 82 l6 -46 l18 0 l6 46z" fill="#a8a29e"/></g>
<path d="M36 50 q9 -8 18 0 M66 50 q9 -8 18 0" stroke="#fde047" stroke-width="2.5" fill="none"/>${waves(98, 52, '#fde047')}
<g fill="${OL}"><circle cx="40" cy="62" r="2"/><circle cx="50" cy="62" r="2"/><circle cx="70" cy="62" r="2"/><circle cx="80" cy="62" r="2"/></g>`),
  'toeicL|集中切れ': sprite('sleepy', `
${blob('#a5b4fc', 66, 30, 28)}<path d="M42 62 q6 4 12 0 M66 62 q6 4 12 0" stroke="${OL}" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="80" rx="6" ry="4" fill="#312e81"/>
<path d="M84 74 q8 0 8 10 q-6 4 -8 -2z" fill="#bfdbfe" stroke="${OL}" stroke-width="1.5"/><g font-weight="900" fill="#e0e7ff"><text x="86" y="40" font-size="14">z</text><text x="98" y="28" font-size="10">z</text></g>`),
  'toeicL|数字まちがい': sprite('numwrong', `
<g stroke="${OL}" stroke-width="3" font-weight="900" font-size="26">${[[32, '1', '#fde047'], [62, '5', '#f472b6']].map(([x, t, c]) => `<rect x="${x - 16}" y="36" width="34" height="52" rx="8" fill="${c}"/><text x="${x + 1}" y="72" text-anchor="middle" fill="${OL}" stroke="none">${t}</text>`).join('')}<rect x="80" y="36" width="34" height="52" rx="8" fill="#cbd5e1" stroke-dasharray="5 3"/><text x="97" y="72" text-anchor="middle" fill="#64748b" stroke="none">0?</text></g>
<g fill="${OL}"><circle cx="26" cy="46" r="1.8"/><circle cx="38" cy="46" r="1.8"/><circle cx="56" cy="46" r="1.8"/><circle cx="68" cy="46" r="1.8"/></g>`),
  'toeicL|言いかえ忍者': sprite('ninjapara', `
<path d="M26 112 q2 -32 34 -36 q32 4 34 36z" fill="#1e293b" stroke="${OL}" stroke-width="3"/>
<circle cx="60" cy="54" r="28" fill="#1e293b" stroke="${OL}" stroke-width="3"/><rect x="34" y="46" width="52" height="16" fill="#f5d0b0" stroke="${OL}" stroke-width="2.5"/>${evil(54, 11, '#111827')}
<path d="M84 44 q14 -6 20 4 q-10 0 -14 6" fill="#ef4444" stroke="${OL}" stroke-width="2"/>
<g transform="translate(98 88) rotate(20)"><path d="M0 -10 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z" fill="#cbd5e1" stroke="${OL}" stroke-width="1.5"/></g>`),
  // ----- 回ごとの雑魚 -----
  'toeicL|being 幽霊': sprite('beingghost', `
<path d="M28 96 q-6 -58 32 -64 q38 6 32 64 l-8 -8 l-8 10 l-8 -10 l-8 10 l-8 -10 l-8 10 l-8 -10z" fill="#e0f2fe" fill-opacity=".8" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
${evil(54, 10, '#7dd3fc')}<ellipse cx="60" cy="72" rx="5" ry="7" fill="#0c4a6e"/>
<rect x="82" y="84" width="22" height="18" rx="2" fill="#78350f" stroke="${OL}" stroke-width="2"/>`),
  'toeicL|着ている状態の影': sprite('wearshadow', `
<path d="M30 40 l14 -10 h32 l14 10 l14 20 l-12 8 l-8 -10 v52 h-48 v-52 l-8 10 l-12 -8z" fill="#475569" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M50 30 l10 12 l10 -12" fill="none" stroke="${OL}" stroke-width="2.5"/>${evil(64, 12, '#fde047')}<path d="M50 82 q10 -5 20 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'toeicL|Yes/No 小僧': sprite('yesno', `
<circle cx="60" cy="64" r="32" fill="#fcd34d" stroke="${OL}" stroke-width="3"/><path d="M28 58 q0 -30 32 -30 q32 0 32 30 q-16 -10 -32 -10 q-16 0 -32 10z" fill="#1f2937" stroke="${OL}" stroke-width="3"/>
${evil(66, 11, '#fff')}${grin(80, 10)}
<g font-weight="900" font-size="13" stroke="${OL}" stroke-width=".6"><text x="6" y="40" fill="#4ade80">○</text><text x="100" y="40" fill="#f87171">×</text></g>`),
  'toeicL|選択疑問ゴブリン': sprite('ororgoblin', `
<path d="M26 40 l-14 -6 l12 18 M94 40 l14 -6 l-12 18" fill="#84cc16" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="60" cy="62" r="30" fill="#84cc16" stroke="${OL}" stroke-width="3"/>${evil(58, 11, '#fde047')}${grin(74, 10)}
<g stroke="${OL}" stroke-width="2"><rect x="10" y="84" width="22" height="16" rx="3" fill="#f87171"/><rect x="88" y="84" width="22" height="16" rx="3" fill="#60a5fa"/></g>`),
  'toeicL|3人目の声': sprite('third', `
${[[26, 70, '#f472b6'], [60, 56, '#a78bfa'], [94, 70, '#38bdf8']].map(([x, y, c], i) => `<g><circle cx="${x}" cy="${y}" r="16" fill="${c}" stroke="${OL}" stroke-width="3"/><circle cx="${x - 5}" cy="${y - 2}" r="2" fill="${OL}"/><circle cx="${x + 5}" cy="${y - 2}" r="2" fill="${OL}"/><ellipse cx="${x}" cy="${y + 7}" rx="${i === 1 ? 5 : 3}" ry="${i === 1 ? 4 : 2}" fill="#7f1d1d"/></g>`).join('')}
${waves(60, 30, '#fde047')}`),
  'toeicL|次の行動ピクシー': sprite('pixie', `
<path d="M48 54 q-26 -26 -32 -6 q10 6 30 12 M72 54 q26 -26 32 -6 q-10 6 -30 12" fill="#bae6fd" fill-opacity=".85" stroke="${OL}" stroke-width="2.5"/>
<ellipse cx="60" cy="72" rx="14" ry="22" fill="#a3e635" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="46" r="14" fill="#a3e635" stroke="${OL}" stroke-width="3"/>${evil(46, 5, '#fff')}
<path d="M84 96 h20 l-6 -6 M104 96 l-6 6" stroke="#fde047" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  'toeicL|アナウンス嵐': sprite('announce', `
<path d="M20 52 h18 l36 -22 v68 l-36 -22 h-18z" fill="#f97316" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M38 52 v24" stroke="${OL}" stroke-width="2.5"/>
${waves(84, 64, '#fde047')}<g transform="translate(18 20)"><path d="M10 0 l-6 12 h8 l-6 12" stroke="#fde047" stroke-width="3" fill="none"/></g>
${evil(62, 0, '#fff').replace(/cx="60"/g, 'cx="52"')}<g transform="translate(52 64)"><circle cx="-6" r="2" fill="${OL}"/><circle cx="6" r="2" fill="${OL}"/></g>`),
  'toeicL|留守電ミミック': sprite('phonemimic', `
<rect x="22" y="40" width="76" height="58" rx="10" fill="#334155" stroke="${OL}" stroke-width="3"/><path d="M30 40 q30 -30 60 0" fill="#475569" stroke="${OL}" stroke-width="3"/>
<path d="M30 70 q30 26 60 0 q-30 8 -60 0z" fill="#7f1d1d" stroke="${OL}" stroke-width="2.5"/><path d="M34 72 l4 6 l4 -5 l4 6 l4 -5 l4 6 l4 -5 l4 6 l4 -5 l4 6 l4 -5 l4 6 l4 -6" fill="none" stroke="#fff" stroke-width="1.6"/>
${evil(58, 14, '#fde047')}<circle cx="88" cy="50" r="4" fill="#ef4444"/>`),
  // ----- 回のボス -----
  'toeicL|写真の番人': sprite('photoguard', `
<rect x="14" y="34" width="92" height="66" rx="10" fill="#1f2937" stroke="${OL}" stroke-width="3"/><rect x="38" y="22" width="30" height="14" rx="3" fill="#374151" stroke="${OL}" stroke-width="2.5"/>
<circle cx="60" cy="67" r="25" fill="#0ea5e9" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="67" r="15" fill="#082f49"/><circle cx="60" cy="67" r="6" fill="#ef4444"/><circle cx="66" cy="61" r="4" fill="#fff"/>
<path d="M30 46 l14 6 M90 46 l-14 6" stroke="#fde047" stroke-width="3" stroke-linecap="round"/><path d="M96 40 l4 -12 l6 10" fill="url(#eg-photoguard)" stroke="${OL}" stroke-width="1.5"/>`, { aura: '#0ea5e9' }),
  'toeicL|応答の門番': sprite('gatekeeper', `
<path d="M14 110 v-60 q0 -34 46 -34 q46 0 46 34 v60z" fill="#78350f" stroke="${OL}" stroke-width="3"/><path d="M28 110 v-56 q0 -24 32 -24 q32 0 32 24 v56z" fill="#451a03" stroke="${OL}" stroke-width="2.5"/>
<g stroke="#a16207" stroke-width="3"><path d="M44 34 v76 M60 30 v80 M76 34 v76"/></g>${evil(58, 14, '#fbbf24')}${grin(74, 13)}`, { aura: '#f59e0b' }),
  'toeicL|会話のうず': sprite('convvortex', `
<path d="M60 64 m-40 0 a40 40 0 1 1 40 40 a28 28 0 1 1 -24 -40 a16 16 0 1 1 20 12" fill="none" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path d="M60 64 m-40 0 a40 40 0 1 1 40 40 a28 28 0 1 1 -24 -40 a16 16 0 1 1 20 12" fill="none" stroke="#818cf8" stroke-width="6" stroke-linecap="round"/>
${bubble(6, 10, 26, 18, '#fbcfe8')}${bubble(88, 14, 26, 18, '#bfdbfe')}${evil(62, 9, '#fde047')}`, { aura: '#818cf8' }),
  'toeicL|ラジオの怪人': sprite('radiomon', `
<path d="M42 32 l-12 -20 M78 32 l12 -20" stroke="${OL}" stroke-width="3"/><circle cx="30" cy="12" r="4" fill="#ef4444"/><circle cx="90" cy="12" r="4" fill="#ef4444"/>
<rect x="16" y="32" width="88" height="68" rx="12" fill="#b45309" stroke="${OL}" stroke-width="3"/><rect x="24" y="40" width="44" height="52" rx="6" fill="#78350f" stroke="${OL}" stroke-width="2"/>
<g fill="#451a03">${[0, 1, 2, 3, 4].map((i) => `<rect x="28" y="${46 + i * 9}" width="36" height="4" rx="2"/>`).join('')}</g>
<circle cx="86" cy="54" r="9" fill="#fde047" stroke="${OL}" stroke-width="2"/><circle cx="86" cy="80" r="7" fill="#fbbf24" stroke="${OL}" stroke-width="2"/>
<path d="M28 50 l14 5 M64 50 l-14 5" stroke="#fde047" stroke-width="3"/><circle cx="36" cy="60" r="3" fill="#fde047"/><circle cx="56" cy="60" r="3" fill="#fde047"/>`, { aura: '#f97316' }),
  'toeicL|金のイヤホン': gold('goldbuds', `
<path d="M38 74 q-4 20 22 30 q26 -10 22 -30" stroke="${OL}" stroke-width="2.5" fill="none"/>
<g stroke="${OL}" stroke-width="3"><rect x="32" y="56" width="10" height="22" rx="5" fill="url(#eg-goldbuds)"/><rect x="78" y="56" width="10" height="22" rx="5" fill="url(#eg-goldbuds)"/><circle cx="37" cy="48" r="17" fill="url(#eg-goldbuds)"/><circle cx="83" cy="48" r="17" fill="url(#eg-goldbuds)"/></g>
<path d="M33 56 q4 3 8 0 M79 56 q4 3 8 0" stroke="${OL}" stroke-width="2" fill="none"/><g fill="none" stroke="${OL}" stroke-width="2.4" stroke-linecap="round"><path d="M31 46 q6 -4 12 0 M77 46 q6 -4 12 0"/></g>`),
  // ----- ステージ専用 -----
  'toeicL|ななめ写真': sprite('tiltphoto', `
<g transform="rotate(-14 60 64)"><rect x="22" y="32" width="76" height="62" rx="3" fill="#fff" stroke="${OL}" stroke-width="3"/><rect x="28" y="38" width="64" height="44" fill="#bae6fd"/><path d="M28 82 l20 -20 l14 12 l12 -10 l18 18z" fill="#4ade80"/></g>
${evil(54, 12, '#fff')}`),
  'toeicL|物だけ写真': sprite('chairphoto', `
<path d="M36 30 h48 v38 h-48z" fill="#b45309" stroke="${OL}" stroke-width="3"/><rect x="30" y="66" width="60" height="12" rx="3" fill="#d97706" stroke="${OL}" stroke-width="3"/><path d="M36 78 v28 M84 78 v28" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>
${evil(48, 11, '#fde047')}<path d="M52 60 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'toeicL|金のカメラ': gold('goldcam', `
<rect x="18" y="40" width="84" height="58" rx="8" fill="url(#eg-goldcam)" stroke="${OL}" stroke-width="3"/><rect x="42" y="28" width="28" height="14" rx="3" fill="url(#eg-goldcam)" stroke="${OL}" stroke-width="2.5"/>
<circle cx="60" cy="70" r="20" fill="#fef9c3" stroke="${OL}" stroke-width="3"/>${smug(68, 7)}`),
  'toeicL|動作まちがい': sprite('actwrong', `
<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M6 60 h16 M10 74 h12"/></g>
<path d="M44 104 l8 -22 l-16 -8 M76 104 l-6 -22 l16 -4" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<ellipse cx="60" cy="62" rx="26" ry="28" fill="#fb923c" stroke="${OL}" stroke-width="3"/>${evil(56, 10, '#fff')}<path d="M52 72 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'toeicL|場所の言いかえ': sprite('placepara', `
<path d="M60 104 q-26 -28 -26 -50 a26 26 0 0 1 52 0 q0 22 -26 50z" fill="#22c55e" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="52" r="14" fill="#fff" stroke="${OL}" stroke-width="2.5"/>${evil(52, 6, '#86efac')}
<path d="M22 30 l12 8 M98 30 l-12 8" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>`),
  'toeicL|金のフィルム': gold('goldfilm', `
<path d="M14 40 h92 v40 h-92z" fill="url(#eg-goldfilm)" stroke="${OL}" stroke-width="3"/><g fill="#78350f">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${18 + i * 13}" y="43" width="7" height="5" rx="1"/><rect x="${18 + i * 13}" y="72" width="7" height="5" rx="1"/>`).join('')}</g>
<rect x="44" y="50" width="32" height="20" fill="#fef9c3" stroke="${OL}" stroke-width="2"/>${smug(58, 6)}`),
  'toeicL|Who の影': sprite('whoshadow', `
<path d="M30 112 q-4 -34 30 -40 q34 6 30 40z" fill="#1e293b" stroke="${OL}" stroke-width="3"/><path d="M26 52 q0 -30 34 -30 q34 0 34 30 l10 4 h-88z" fill="#1e293b" stroke="${OL}" stroke-width="3"/>
<ellipse cx="60" cy="62" rx="22" ry="16" fill="#0f172a" stroke="${OL}" stroke-width="2"/>${evil(60, 8, '#fde047')}`),
  'toeicL|How much 商人': sprite('merchant', `
<path d="M30 104 q-4 -36 30 -40 q34 4 30 40z" fill="#a16207" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="46" r="22" fill="#fcd34d" stroke="${OL}" stroke-width="3"/>
<path d="M36 30 q24 -18 48 0 l-4 6 h-40z" fill="#7c2d12" stroke="${OL}" stroke-width="2.5"/>${evil(46, 8, '#fff')}<path d="M52 56 q8 6 16 0" stroke="${OL}" stroke-width="2" fill="none"/>
<g transform="translate(92 88)"><circle r="12" fill="#facc15" stroke="${OL}" stroke-width="2.5"/><text y="5" text-anchor="middle" font-size="13" font-weight="900" fill="#92400e">$</text></g>`),
  'toeicL|金のマイク': gold('goldmic', `
<path d="M60 76 v24 M44 104 h32" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M40 56 q0 22 20 22 q20 0 20 -22" fill="none" stroke="${OL}" stroke-width="4"/>
<rect x="44" y="20" width="32" height="52" rx="16" fill="url(#eg-goldmic)" stroke="${OL}" stroke-width="3"/>${smug(46, 6)}`),
  'toeicL|提案スルー': sprite('ignoreprop', `
${blob('#f87171', 68, 30, 30)}<path d="M42 62 l12 2 M66 64 l12 -2" stroke="${OL}" stroke-width="3" stroke-linecap="round"/><path d="M50 80 h20" stroke="${OL}" stroke-width="2.5"/>
<path d="M20 36 l14 14 M34 36 l-14 14" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M20 36 l14 14 M34 36 l-14 14" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>`),
  'toeicL|わかりません回答': sprite('dunno', `
<path d="M14 62 l18 -8 l6 10 M106 62 l-18 -8 l-6 10" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
${blob('#c4b5fd', 70, 28, 28)}<path d="M44 62 q5 -4 10 0 M66 62 q5 -4 10 0" stroke="${OL}" stroke-width="2.6" fill="none"/><path d="M52 80 q8 4 16 0" stroke="${OL}" stroke-width="2.2" fill="none"/>
<text x="54" y="34" font-size="18" font-weight="900" fill="#fde047">?</text>`),
  'toeicL|金の受話器': gold('goldphone', `
<path d="M28 34 q-10 10 -4 24 l14 -6 q-4 -8 2 -12z M92 86 q10 -10 4 -24 l-14 6 q4 8 -2 12z" fill="url(#eg-goldphone)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M34 40 q26 -6 52 44" stroke="${OL}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M34 40 q26 -6 52 44" stroke="url(#eg-goldphone)" stroke-width="8" fill="none" stroke-linecap="round"/>
<circle cx="56" cy="58" r="13" fill="url(#eg-goldphone)" stroke="${OL}" stroke-width="2.5"/>${smug(56, 5).replace(/60 -/g, '56 -').replace(/60 \+/g, '56 +')}`),
  'toeicL|予約の会話': sprite('reserve', `
<rect x="22" y="30" width="76" height="74" rx="8" fill="#fff" stroke="${OL}" stroke-width="3"/><rect x="22" y="30" width="76" height="18" rx="8" fill="#38bdf8" stroke="${OL}" stroke-width="3"/>
<circle cx="78" cy="78" r="9" fill="none" stroke="#ef4444" stroke-width="3"/>${evil(66, 12, '#fde047').replace(/60 -/g, '52 -').replace(/60 \+/g, '52 +')}`),
  'toeicL|お店の会話': sprite('shopbag', `
<path d="M28 44 h64 l6 62 h-76z" fill="#ec4899" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M44 44 v-10 q0 -12 16 -12 q16 0 16 12 v10" fill="none" stroke="${OL}" stroke-width="3"/>
${evil(68, 12, '#fff')}${grin(82, 10)}`),
  'toeicL|金の会話': gold('goldtalk', `${bubble(20, 28, 74, 56, 'url(#eg-goldtalk)')}${smug(52, 10).replace(/60 -/g, '57 -').replace(/60 \+/g, '57 +')}`),
  'toeicL|出張の会話': sprite('tripcase', `
<rect x="20" y="42" width="80" height="58" rx="8" fill="#0d9488" stroke="${OL}" stroke-width="3"/><path d="M46 42 v-10 h28 v10" fill="none" stroke="${OL}" stroke-width="3"/><path d="M20 70 h80" stroke="#134e4a" stroke-width="2.5"/>
<g stroke="${OL}" stroke-width="1.5"><rect x="24" y="78" width="16" height="10" fill="#fde047" transform="rotate(-10 32 83)"/></g>${evil(58, 14, '#fff')}`),
  'toeicL|職場の3人': sprite('office3', `
${[[30, '#f87171'], [60, '#60a5fa'], [90, '#4ade80']].map(([x, c], i) => `<g><path d="M${x - 14} 110 q0 -24 14 -26 q14 2 14 26z" fill="${c}" stroke="${OL}" stroke-width="2.5"/><circle cx="${x}" cy="${i === 1 ? 62 : 70}" r="13" fill="${c}" stroke="${OL}" stroke-width="2.5"/><circle cx="${x - 4}" cy="${i === 1 ? 60 : 68}" r="1.8" fill="${OL}"/><circle cx="${x + 4}" cy="${i === 1 ? 60 : 68}" r="1.8" fill="${OL}"/></g>`).join('')}
${bubble(42, 18, 36, 22, '#fff')}`),
  'toeicL|金のヘッドセット': gold('goldheadset', `
<path d="M28 66 q0 -40 32 -40 q32 0 32 40" fill="none" stroke="${OL}" stroke-width="9"/><path d="M28 66 q0 -40 32 -40 q32 0 32 40" fill="none" stroke="url(#eg-goldheadset)" stroke-width="5"/>
<rect x="18" y="58" width="18" height="28" rx="7" fill="url(#eg-goldheadset)" stroke="${OL}" stroke-width="3"/><rect x="84" y="58" width="18" height="28" rx="7" fill="url(#eg-goldheadset)" stroke="${OL}" stroke-width="3"/>
<path d="M28 86 q4 18 24 18" stroke="${OL}" stroke-width="3" fill="none"/><circle cx="54" cy="104" r="4" fill="url(#eg-goldheadset)" stroke="${OL}" stroke-width="1.5"/>${smug(62, 9)}`),
  'toeicL|空港アナウンス': sprite('airport', `
<path d="M10 66 l40 -6 l30 -30 h10 l-14 30 l26 -2 l8 -10 h6 l-4 18 l4 18 h-6 l-8 -10 l-26 -2 l14 30 h-10 l-30 -30 l-40 -6z" fill="#e2e8f0" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
${evil(62, 0, '#fff').replace(/cx="60"/g, 'cx="40"')}<g transform="translate(40 64)"><circle cx="-5" r="2" fill="${OL}"/><circle cx="5" r="2" fill="${OL}"/></g>`),
  'toeicL|天気予報': sprite('weather', `
<circle cx="40" cy="40" r="16" fill="#fde047" stroke="${OL}" stroke-width="3"/>
<path d="M30 80 q0 -22 22 -22 q6 -14 22 -12 q18 2 18 18 q14 2 12 16 z" fill="#94a3b8" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<g stroke="#38bdf8" stroke-width="3" stroke-linecap="round"><path d="M44 90 l-4 10 M60 90 l-4 10 M76 90 l-4 10"/></g>${evil(70, 10, '#fff').replace(/60 -/g, '66 -').replace(/60 \+/g, '66 +')}`),
  'toeicL|金のスピーカー': gold('goldspk', `
<rect x="30" y="22" width="60" height="84" rx="8" fill="url(#eg-goldspk)" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="76" r="18" fill="#78350f" stroke="${OL}" stroke-width="2.5"/><circle cx="60" cy="76" r="8" fill="#a16207"/>
${smug(42, 9)}${waves(96, 70, '#fde68a')}`),
  'toeicL|工場見学ガイド': sprite('factory', `
<path d="M14 104 v-44 l22 -14 v14 l22 -14 v14 l22 -14 v58z" fill="#64748b" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><rect x="84" y="24" width="14" height="80" fill="#475569" stroke="${OL}" stroke-width="3"/>
<path d="M90 20 q-6 -10 4 -14 q10 -2 10 6" fill="#e2e8f0" stroke="${OL}" stroke-width="2"/>${evil(78, 18, '#fde047').replace(/60 -/g, '46 -').replace(/60 \+/g, '46 +')}`),
  'toeicL|社内連絡': sprite('memo', `
<path d="M30 24 h52 l10 10 v74 h-62z" fill="#fef9c3" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="24" r="6" fill="#ef4444" stroke="${OL}" stroke-width="2"/>
<g stroke="#cbd5e1" stroke-width="2.5"><path d="M38 86 h40 M38 94 h30"/></g>${evil(56, 10, '#a78bfa')}<path d="M52 70 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'toeicL|金のラジオ': gold('goldradio', `
<path d="M38 36 l26 -14" stroke="${OL}" stroke-width="3"/><rect x="16" y="36" width="88" height="62" rx="12" fill="url(#eg-goldradio)" stroke="${OL}" stroke-width="3"/>
<circle cx="40" cy="70" r="14" fill="#78350f" stroke="${OL}" stroke-width="2.5"/><rect x="62" y="56" width="32" height="12" rx="3" fill="#fef9c3" stroke="${OL}" stroke-width="2"/>${smug(80, 6).replace(/60 -/g, '78 -').replace(/60 \+/g, '78 +')}`),
});

// 本（ひらいた本）
const book = (x, y, w, h, c = '#fff') => `<path d="M${x + w / 2} ${y + 6} q-${w / 4} -8 -${w / 2} 0 v${h} q${w / 4} -8 ${w / 2} 0 q${w / 4} -8 ${w / 2} 0 v-${h} q-${w / 4} -8 -${w / 2} 0z" fill="${c}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${x + w / 2} ${y + 6} v${h}" stroke="${OL}" stroke-width="2"/>`;

Object.assign(ENEMY_ART, {
  // ----- TOEIC リーディング：どの回にも出る雑魚 -----
  'toeic|三単現のS落とし': sprite('dropS', `
<path d="M30 92 q-20 -10 -6 -30 q14 -18 36 -8 q20 10 34 -8" stroke="${OL}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M30 92 q-20 -10 -6 -30 q14 -18 36 -8 q20 10 34 -8" stroke="#22c55e" stroke-width="9" fill="none" stroke-linecap="round"/>
<circle cx="94" cy="44" r="13" fill="#22c55e" stroke="${OL}" stroke-width="3"/><path d="M88 40 l4 1 M98 40 l4 1" stroke="${OL}" stroke-width="2"/><circle cx="90" cy="44" r="1.8" fill="${OL}"/><circle cx="100" cy="44" r="1.8" fill="${OL}"/><path d="M106 48 l8 2" stroke="#ef4444" stroke-width="2.5"/>
<text x="20" y="108" font-size="16" font-weight="900" fill="#fde047" transform="rotate(20 26 104)">s</text>`),
  'toeic|冠詞まよい': sprite('article', `
<path d="M34 40 h52 l-4 -24 h-44z" fill="#1f2937" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><rect x="22" y="38" width="76" height="8" rx="3" fill="#111827" stroke="${OL}" stroke-width="2.5"/><path d="M38 34 h44" stroke="#ef4444" stroke-width="4"/>
<ellipse cx="60" cy="74" rx="28" ry="28" fill="#e9d5ff" stroke="${OL}" stroke-width="3"/>${evil(70, 10, '#7c3aed')}<path d="M52 86 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'toeic|時制ずれ': sprite('tenseoff', `
<rect x="34" y="18" width="52" height="10" rx="3" fill="#0ea5e9" stroke="${OL}" stroke-width="2.5"/><rect x="34" y="96" width="52" height="10" rx="3" fill="#0ea5e9" stroke="${OL}" stroke-width="2.5"/>
<path d="M40 28 h40 q0 20 -14 30 q14 10 14 30 h-40 q0 -20 14 -30 q-14 -10 -14 -30z" fill="#e0f2fe" fill-opacity=".85" stroke="${OL}" stroke-width="3" transform="rotate(12 60 62)"/>
${evil(46, 7, '#fff')}<path d="M54 54 h12" stroke="${OL}" stroke-width="2"/>`),
  'toeic|スペルミス': sprite('spell', `
<g transform="rotate(-35 60 60)"><rect x="50" y="10" width="20" height="78" fill="#facc15" stroke="${OL}" stroke-width="3"/><rect x="50" y="10" width="20" height="12" fill="#f472b6" stroke="${OL}" stroke-width="3"/><path d="M50 88 l10 18 l10 -18z" fill="#fde68a" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M56 100 l4 6 l4 -6z" fill="${OL}"/></g>
${evil(54, 8, '#fff')}<path d="M18 104 q10 -8 20 0 t20 0" stroke="#ef4444" stroke-width="3" fill="none"/>`),
  'toeic|和製英語': sprite('japlish', `
<circle cx="60" cy="64" r="34" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="64" r="15" fill="#dc2626"/>
${evil(56, 18, '#fde047')}<path d="M48 86 q12 -6 24 0" stroke="${OL}" stroke-width="2.2" fill="none"/>`),
  'toeic|前置詞ふらふら': sprite('kite', `
<path d="M60 18 l28 30 l-28 40 l-28 -40z" fill="#38bdf8" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M60 18 v70 M32 48 h56" stroke="#0369a1" stroke-width="2"/>
<path d="M60 88 q-10 10 0 16 q10 6 -4 14" stroke="${OL}" stroke-width="2" fill="none"/><g fill="#f472b6" stroke="${OL}" stroke-width="1.5"><path d="M56 98 l-6 -4 l2 6z"/><path d="M60 108 l6 -4 l-2 6z"/></g>
${evil(46, 8, '#fff')}`),
  // ----- 回ごとの雑魚 -----
  'toeic|品詞まちがい': sprite('posmix', `
<g stroke="${OL}" stroke-width="2.5">${[[24, 40, '#fde047', 'n'], [58, 30, '#93c5fd', 'v'], [86, 52, '#f9a8d4', 'adj']].map(([x, y, c, t]) => `<rect x="${x - 12}" y="${y - 10}" width="${t.length > 1 ? 30 : 24}" height="20" rx="4" fill="${c}"/>`).join('')}</g>
${blob('#a78bfa', 82, 26, 22)}${evil(80, 9, '#fff')}`),
  'toeic|by-until混同': sprite('byuntil', `
<rect x="22" y="26" width="76" height="76" rx="8" fill="#fff" stroke="${OL}" stroke-width="3"/><rect x="22" y="26" width="76" height="18" rx="8" fill="#f97316" stroke="${OL}" stroke-width="3"/>
<path d="M34 70 h52" stroke="#3b82f6" stroke-width="5" stroke-linecap="round"/><circle cx="86" cy="70" r="6" fill="#ef4444" stroke="${OL}" stroke-width="2"/>${evil(56, 12, '#fde047')}`),
  'toeic|受け身わすれ': sprite('passive', `
<path d="M60 26 a34 34 0 1 1 -32 22" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M60 26 a34 34 0 1 1 -32 22" fill="none" stroke="#14b8a6" stroke-width="7" stroke-linecap="round"/><path d="M20 40 l10 10 l8 -12" fill="#14b8a6" stroke="${OL}" stroke-width="2"/>
<circle cx="60" cy="60" r="16" fill="#14b8a6" stroke="${OL}" stroke-width="3"/>${evil(60, 6, '#fff')}`),
  'toeic|because-of迷子': sprite('becauseof', `
<circle cx="60" cy="62" r="36" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2"><path d="M60 30 v6 M60 88 v6 M28 62 h6 M86 62 h6"/></g>
<path d="M60 62 l-12 -22 l14 18z" fill="#ef4444" stroke="${OL}" stroke-width="1.5"/><path d="M60 62 l12 22 l-14 -18z" fill="#94a3b8" stroke="${OL}" stroke-width="1.5"/><circle cx="60" cy="62" r="4" fill="${OL}"/>
<g fill="${OL}"><circle cx="46" cy="68" r="2"/><circle cx="74" cy="56" r="2"/></g>`),
  'toeic|倒置トラップ': sprite('inversion', `
<g transform="rotate(180 60 62)">${blob('#fb7185', 62, 30, 30)}${evil(60, 11, '#fff')}${grin(74, 10)}</g>`),
  'toeic|関係詞ジャングル': sprite('jungle', `
<g fill="#16a34a" stroke="${OL}" stroke-width="2.5">${[[30, 40, -30], [60, 30, 0], [90, 40, 30], [40, 60, -60], [80, 60, 60]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="9" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>
<path d="M60 108 v-60" stroke="#78350f" stroke-width="8"/><g fill="none" stroke="#65a30d" stroke-width="3"><path d="M30 60 q4 30 -6 50 M90 60 q-4 30 6 50"/></g>${evil(78, 8, '#fde047')}`),
  'toeic|つなぎ言葉まよい': sprite('connective', `
<g fill="none" stroke-width="8">${[[30, 64], [50, 56], [70, 64], [90, 56]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" stroke="${OL}" transform="rotate(${i % 2 ? 20 : -20} ${x} ${y})"/>`).join('')}</g>
<g fill="none" stroke-width="4.5">${[[30, 64], [50, 56], [70, 64], [90, 56]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" stroke="${['#f87171', '#fbbf24', '#4ade80', '#60a5fa'][i]}" transform="rotate(${i % 2 ? 20 : -20} ${x} ${y})"/>`).join('')}</g>
<circle cx="60" cy="90" r="12" fill="#cbd5e1" stroke="${OL}" stroke-width="2.5"/><circle cx="56" cy="89" r="1.6" fill="${OL}"/><circle cx="64" cy="89" r="1.6" fill="${OL}"/>`),
  'toeic|文挿入ゴースト': sprite('insertghost', `
<rect x="16" y="56" width="88" height="44" rx="4" fill="#fff" stroke="${OL}" stroke-width="3"/><g stroke="#cbd5e1" stroke-width="3"><path d="M24 68 h30 M66 68 h30 M24 80 h72 M24 92 h50"/></g><rect x="54" y="62" width="12" height="12" fill="#fde047" stroke="${OL}" stroke-width="1.5"/>
<path d="M44 54 q-4 -36 16 -40 q20 4 16 40 l-5 -4 l-5 6 l-6 -6 l-6 6 l-5 -6z" fill="#e0e7ff" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${evil(32, 7, '#818cf8')}`),
  'toeic|NOT問題の罠': sprite('nottrap', `
<circle cx="60" cy="64" r="36" fill="#fff" stroke="#dc2626" stroke-width="9"/><path d="M36 40 l48 48" stroke="#dc2626" stroke-width="9"/>
${evil(58, 12, '#fde047')}<path d="M50 80 q10 -5 20 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'toeic|言いかえ迷彩': sprite('camopara', `
<path d="M18 70 q8 -32 40 -32 q26 0 34 16 q4 14 -8 24 q-30 8 -66 -8z" fill="#65a30d" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<g fill="#3f6212" opacity=".8"><circle cx="40" cy="56" r="7"/><circle cx="62" cy="50" r="5"/><circle cx="74" cy="66" r="6"/></g><g fill="#a3e635" opacity=".8"><circle cx="52" cy="66" r="5"/><circle cx="82" cy="54" r="4"/></g>
<path d="M18 70 q-8 -10 -2 -22 q10 2 14 12" fill="#65a30d" stroke="${OL}" stroke-width="2.5"/><circle cx="28" cy="58" r="7" fill="#d9f99d" stroke="${OL}" stroke-width="2.5"/><circle cx="30" cy="58" r="3" fill="${OL}"/>
<path d="M76 82 q24 2 26 16 q2 12 -10 12 q-8 0 -8 -8" fill="none" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M76 82 q24 2 26 16 q2 12 -10 12 q-8 0 -8 -8" fill="none" stroke="#65a30d" stroke-width="4" stroke-linecap="round"/>`),
  // ----- 回のボス -----
  'toeic|ボキャ不足ゴーレム': sprite('vocabgolem', `
<path d="M22 66 l-12 6 l-2 18 l12 4 l8 -14z M98 66 l12 6 l2 18 l-12 4 l-8 -14z" fill="#78716c" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M28 108 l-2 -48 l8 -14 h52 l8 14 l-2 48z" fill="#a8a29e" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<g fill="#57534e" stroke="${OL}" stroke-width="1.5">${[[38, 64], [62, 70], [46, 86], [72, 90]].map(([x, y]) => `<rect x="${x}" y="${y}" width="14" height="10" rx="2"/>`).join('')}</g>
<path d="M40 44 l4 -22 h32 l4 22z" fill="#d6d3d1" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M46 32 h12 v5 h-12z M62 32 h12 v5 h-12z" fill="#f87171" stroke="${OL}" stroke-width="1.5"/>`, { aura: '#a8a29e' }),
  'toeic|タイムアウト時計塔': sprite('clocktower', `
<path d="M36 110 v-66 l24 -30 l24 30 v66z" fill="#78350f" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="56" r="18" fill="#fef3c7" stroke="${OL}" stroke-width="3"/>
<path d="M60 56 v-12 M60 56 l10 6" stroke="${OL}" stroke-width="3" stroke-linecap="round"/><g fill="#fde047"><rect x="48" y="84" width="8" height="12"/><rect x="64" y="84" width="8" height="12"/></g>
<path d="M44 40 l10 4 M76 40 l-10 4" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>`, { aura: '#f59e0b' }),
  'toeic|ネイティブの影': sprite('nativeshadow', `
<path d="M24 110 q-4 -66 36 -76 q40 10 36 76 q-10 -10 -18 0 q-8 -10 -18 0 q-10 -10 -18 0 q-8 -10 -18 0z" fill="#312e81" stroke="${OL}" stroke-width="3"/>
${evil(58, 12, '#c4b5fd')}${grin(74, 12)}<g fill="#a5b4fc" opacity=".7"><circle cx="18" cy="30" r="3"/><circle cx="100" cy="24" r="2.5"/></g>`, { aura: '#6366f1' }),
  'toeic|長文の番人': sprite('longguard', `
<path d="M28 18 h64 q8 0 8 8 v88 h-72 q-8 0 -8 -8 v-80 q0 -8 8 -8z" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><rect x="20" y="12" width="80" height="12" rx="6" fill="#a16207" stroke="${OL}" stroke-width="3"/><rect x="20" y="104" width="80" height="12" rx="6" fill="#a16207" stroke="${OL}" stroke-width="3"/>
<g fill="#fde047" stroke="${OL}" stroke-width="1.5">${[0, 1, 2, 3].map((i) => `<rect x="${34 + (i % 2) * 30}" y="${66 + Math.floor(i / 2) * 16}" width="22" height="9"/>`).join('')}</g>${evil(42, 12, '#b45309')}${grin(54, 10)}`, { aura: '#f59e0b' }),
  'toeic|読解の大迷宮': sprite('readmaze', `
<path d="M12 110 v-60 l48 -32 l48 32 v60z" fill="#e2e8f0" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g stroke="${OL}" stroke-width="2.5" fill="#cbd5e1">${[26, 46, 66, 86].map((x) => `<rect x="${x - 4}" y="56" width="10" height="50"/>`).join('')}</g>
<path d="M12 52 h96" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="38" r="10" fill="#475569" stroke="${OL}" stroke-width="2.5"/><circle cx="56" cy="37" r="2" fill="#fde047"/><circle cx="64" cy="37" r="2" fill="#fde047"/>`, { aura: '#94a3b8' }),
  'toeic|ゴールデンスコア': gold('goldscore', `
<path d="M34 22 h52 v84 h-52z" fill="url(#eg-goldscore)" stroke="${OL}" stroke-width="3"/><g stroke="#92400e" stroke-width="2.5"><path d="M42 74 h36 M42 84 h28 M42 94 h32"/></g>
<text x="60" y="66" text-anchor="middle" font-size="16" font-weight="900" fill="#78350f">990</text>${smug(38, 9)}`),
});

Object.assign(ENEMY_ART, {
  // ----- TOEIC リーディング：ステージ専用（第1回） -----
  'toeic|a/an迷い': sprite('aan', `
<g stroke="${OL}" stroke-width="3" font-weight="900" font-size="22"><rect x="14" y="40" width="40" height="44" rx="10" fill="#f87171"/><rect x="66" y="40" width="40" height="44" rx="10" fill="#60a5fa"/></g>
<g font-weight="900" font-size="20" fill="#fff" text-anchor="middle"><text x="34" y="70">a</text><text x="86" y="70">an</text></g><text x="54" y="34" font-size="16" font-weight="900" fill="#fde047">?</text>`),
  'toeic|複数形もれ': sprite('plural', `
<path d="M20 70 q0 -20 18 -22 l20 -6 q8 18 30 18 q14 2 14 16 v8 h-82z" fill="#f97316" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M18 84 h86 v10 h-86z" fill="#fff" stroke="${OL}" stroke-width="3"/>
<path d="M78 70 q10 8 20 6" stroke="#fff" stroke-width="3" fill="none"/>${evil(62, 0, '#fff').replace(/cx="60"/g, 'cx="40"')}<g transform="translate(40 64)"><circle cx="-5" r="2" fill="${OL}"/><circle cx="5" r="2" fill="${OL}"/></g>
<path d="M94 40 l8 -8" stroke="#ef4444" stroke-width="3"/>`),
  'toeic|金の単語帳': gold('goldvocab', `
<circle cx="40" cy="34" r="8" fill="none" stroke="#94a3b8" stroke-width="4"/><g stroke="${OL}" stroke-width="2.5"><rect x="28" y="40" width="64" height="40" rx="4" fill="#fde68a"/><rect x="24" y="46" width="64" height="40" rx="4" fill="url(#eg-goldvocab)"/></g>${smug(64, 10).replace(/60 -/g, '56 -').replace(/60 \+/g, '56 +')}`),
  'toeic|be動詞迷子': sprite('bevb', `
<circle cx="60" cy="64" r="34" fill="#3b82f6" stroke="${OL}" stroke-width="3"/><text x="60" y="56" text-anchor="middle" font-size="16" font-weight="900" fill="#bfdbfe">be</text>
${evil(68, 11, '#fff')}<path d="M52 84 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'toeic|疑問文迷子': sprite('questionlost', `
<path d="M40 44 q0 -24 22 -24 q22 0 22 20 q0 14 -16 20 q-6 4 -6 14 v6" fill="none" stroke="${OL}" stroke-width="17" stroke-linecap="round"/><path d="M40 44 q0 -24 22 -24 q22 0 22 20 q0 14 -16 20 q-6 4 -6 14 v6" fill="none" stroke="#a855f7" stroke-width="11" stroke-linecap="round"/>
<circle cx="62" cy="102" r="9" fill="#a855f7" stroke="${OL}" stroke-width="3"/><circle cx="56" cy="34" r="2" fill="#fff"/><circle cx="70" cy="34" r="2" fill="#fff"/>`),
  'toeic|金のスコア500': gold('gold500', `
<circle cx="60" cy="62" r="34" fill="#d97706" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="62" r="25" fill="#f59e0b" stroke="#92400e" stroke-width="2"/><text x="60" y="76" text-anchor="middle" font-size="16" font-weight="900" fill="#78350f">500</text>
${smug(52, 8)}<path d="M40 92 l-6 20 l10 -6 l6 10 l4 -18 M80 92 l6 20 l-10 -6 l-6 10 l-4 -18" fill="#ef4444" stroke="${OL}" stroke-width="2"/>`),
  // ----- 第2回 -----
  'toeic|動名詞迷い': sprite('gerund', `
<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M6 58 h16 M10 72 h12"/></g>
<path d="M44 104 l8 -22 l-16 -8 M76 104 l-6 -22 l16 -4" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<ellipse cx="60" cy="62" rx="26" ry="28" fill="#4ade80" stroke="${OL}" stroke-width="3"/><text x="60" y="80" text-anchor="middle" font-size="11" font-weight="900" fill="#14532d">-ing</text>${evil(56, 10, '#fff')}`),
  'toeic|不定詞迷い': sprite('infinitive', `
<circle cx="60" cy="62" r="38" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="62" r="28" fill="#ef4444"/><circle cx="60" cy="62" r="18" fill="#fff"/><circle cx="60" cy="62" r="9" fill="#ef4444"/>
<path d="M104 18 l-38 38" stroke="${OL}" stroke-width="4"/><path d="M104 18 l-4 12 M104 18 l-12 4" stroke="${OL}" stroke-width="3"/>${evil(60, 18, '#fde047')}`),
  'toeic|金の動詞': gold('goldverb', `
<path d="M30 92 l34 -34 a16 16 0 1 1 10 10 l-34 34 z" fill="url(#eg-goldverb)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="80" cy="42" r="7" fill="#fef9c3" stroke="${OL}" stroke-width="2"/>${smug(62, 7).replace(/60 -/g, '52 -').replace(/60 \+/g, '52 +')}`),
  'toeic|比較級迷子': sprite('compar', `
<path d="M14 100 h92" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2.5"><rect x="24" y="70" width="20" height="30" fill="#93c5fd"/><rect x="50" y="50" width="20" height="50" fill="#60a5fa"/><rect x="76" y="30" width="20" height="70" fill="#cbd5e1" stroke-dasharray="4 3"/></g>
<path d="M22 66 l70 -42" stroke="#22c55e" stroke-width="3" stroke-dasharray="5 4"/>${evil(66, 0, '#fff').replace(/cx="60"/g, 'cx="60"')}`),
  'toeic|語法迷子': sprite('usage', `
<circle cx="60" cy="62" r="34" fill="#1e3a8a" stroke="${OL}" stroke-width="3"/><path d="M60 32 l8 30 l-8 30 l-8 -30z" fill="#ef4444" stroke="${OL}" stroke-width="2"/><path d="M60 62 l8 30 l-8 0z" fill="#e2e8f0"/>
<g fill="#fde047"><circle cx="44" cy="52" r="3"/><circle cx="76" cy="52" r="3"/></g>`),
  'toeic|金のスコア650': gold('gold650', `
<circle cx="60" cy="62" r="34" fill="#94a3b8" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="62" r="25" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><text x="60" y="76" text-anchor="middle" font-size="16" font-weight="900" fill="#334155">650</text>
${smug(52, 8)}<path d="M40 92 l-6 20 l10 -6 l6 10 l4 -18 M80 92 l6 20 l-10 -6 l-6 10 l-4 -18" fill="#3b82f6" stroke="${OL}" stroke-width="2"/>`),
  // ----- 第3回 -----
  'toeic|仮定法迷子': sprite('crystal', `
<path d="M30 104 h60 l-8 -14 h-44z" fill="#78350f" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="58" r="32" fill="#c4b5fd" fill-opacity=".9" stroke="${OL}" stroke-width="3"/>
<path d="M42 42 q8 -10 20 -10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><text x="60" y="64" text-anchor="middle" font-size="14" font-weight="900" fill="#5b21b6">if…</text>${evil(76, 10, '#fff')}`),
  'toeic|分詞構文迷子': sprite('participle', `
<path d="M0 72 q15 -14 30 0 t30 0 t30 0 t30 0 v48 h-120z" fill="#0ea5e9" stroke="${OL}" stroke-width="3"/><path d="M0 88 q15 -10 30 0 t30 0 t30 0 t30 0" stroke="#bae6fd" stroke-width="3" fill="none"/>
<circle cx="60" cy="56" r="20" fill="#38bdf8" stroke="${OL}" stroke-width="3"/>${evil(54, 7, '#fff')}`),
  'toeic|金の文法書': gold('goldgram', `
<path d="M30 24 h56 q6 0 6 6 v76 h-56 q-6 0 -6 -6z" fill="url(#eg-goldgram)" stroke="${OL}" stroke-width="3"/><path d="M36 106 v-82" stroke="#92400e" stroke-width="3"/><rect x="46" y="40" width="38" height="14" rx="2" fill="#fef9c3" stroke="${OL}" stroke-width="1.5"/>${smug(76, 10).replace(/60 -/g, '64 -').replace(/60 \+/g, '64 +')}`),
  'toeic|難語の霧': sprite('hardfog', `
<path d="M12 74 q8 -30 30 -26 q8 -20 28 -14 q20 -8 28 12 q14 6 10 24 q-4 18 -22 16 h-58 q-20 0 -16 -12z" fill="#cbd5e1" fill-opacity=".9" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<g stroke="#94a3b8" stroke-width="3" stroke-linecap="round"><path d="M18 100 h38 M50 108 h50"/></g>${evil(66, 12, '#e2e8f0')}`),
  'toeic|熟語の迷路': sprite('idiommaze', `
<rect x="18" y="22" width="84" height="84" rx="6" fill="#4c1d95" stroke="${OL}" stroke-width="3"/>
<g stroke="#c4b5fd" stroke-width="4" fill="none" stroke-linecap="round"><path d="M28 32 h28 v14 h18 M92 32 v26 h-14 M28 46 v22 h14 v14 M48 60 h14 v22 M76 72 h16 v24 h-28 M28 96 h22"/></g>
<circle cx="60" cy="62" r="12" fill="#8b5cf6" stroke="${OL}" stroke-width="2.5"/><circle cx="56" cy="61" r="2" fill="#fde047"/><circle cx="64" cy="61" r="2" fill="#fde047"/>`),
  'toeic|金のスコア800': gold('gold800', `
<circle cx="60" cy="62" r="34" fill="url(#eg-gold800)" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="62" r="25" fill="#fde68a" stroke="#b45309" stroke-width="2"/><text x="60" y="76" text-anchor="middle" font-size="16" font-weight="900" fill="#78350f">800</text>
${smug(52, 8)}<path d="M40 92 l-6 20 l10 -6 l6 10 l4 -18 M80 92 l6 20 l-10 -6 l-6 10 l-4 -18" fill="#dc2626" stroke="${OL}" stroke-width="2"/>`),
  // ----- 第6回 -----
  'toeic|時制ちぐはぐ': sprite('tensemix', `
<circle cx="60" cy="62" r="36" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="3" stroke-linecap="round"><path d="M60 62 v-22 M60 62 l18 8 M60 62 l-14 14"/></g><circle cx="60" cy="62" r="4" fill="${OL}"/>
<g fill="${OL}"><circle cx="46" cy="50" r="2.4"/><circle cx="74" cy="50" r="2.4"/></g><path d="M50 40 l8 3 M70 40 l-8 3" stroke="${OL}" stroke-width="2.4"/>`),
  'toeic|代名詞まいご': sprite('pronoun', `
<g stroke="${OL}" stroke-width="3" font-weight="900" font-size="16"><rect x="14" y="44" width="34" height="34" rx="8" fill="#fbbf24"/><rect x="72" y="44" width="34" height="34" rx="8" fill="#a78bfa"/></g>
<g font-weight="900" font-size="15" fill="${OL}" text-anchor="middle"><text x="31" y="66">it</text><text x="89" y="66">they</text></g><path d="M50 60 h20" stroke="#fde047" stroke-width="3" stroke-dasharray="4 3"/><text x="54" y="40" font-size="16" font-weight="900" fill="#fde047">?</text>`),
  'toeic|金の接続詞': gold('goldconj', `
<g fill="none" stroke-width="9">${[[26, 64], [46, 56], [66, 64], [86, 56]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" stroke="${OL}" transform="rotate(${i % 2 ? 20 : -20} ${x} ${y})"/>`).join('')}</g>
<g fill="none" stroke-width="5">${[[26, 64], [46, 56], [66, 64], [86, 56]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" stroke="url(#eg-goldconj)" transform="rotate(${i % 2 ? 20 : -20} ${x} ${y})"/>`).join('')}</g>
<circle cx="60" cy="90" r="12" fill="url(#eg-goldconj)" stroke="${OL}" stroke-width="2.5"/>${smug(88, 4)}`),
  'toeic|段落とばし': sprite('skippara', `
<rect x="26" y="20" width="68" height="88" rx="4" fill="#fff" stroke="${OL}" stroke-width="3"/><g stroke="#cbd5e1" stroke-width="3"><path d="M34 32 h52 M34 40 h44 M34 82 h52 M34 90 h40 M34 98 h48"/></g>
<path d="M30 50 q30 -6 60 0 l-4 22 q-26 6 -52 0z" fill="#fde047" stroke="${OL}" stroke-width="2.5"/>${evil(62, 9, '#fff')}`),
  'toeic|話題ずれ': sprite('offtopic', `
<path d="M24 34 q36 -14 72 0 q4 40 -36 64 q-40 -24 -36 -64z" fill="#f472b6" stroke="${OL}" stroke-width="3"/><path d="M36 50 l12 4 M84 50 l-12 4" stroke="${OL}" stroke-width="2.5"/><path d="M38 58 q5 -4 10 0 M72 58 q5 -4 10 0" stroke="${OL}" stroke-width="2.5" fill="none"/>
<path d="M42 78 q6 -6 14 2 q8 -8 18 -2" stroke="${OL}" stroke-width="2.5" fill="none"/>`),
  'toeic|金の段落': gold('goldpara', `
<rect x="26" y="22" width="68" height="84" rx="4" fill="url(#eg-goldpara)" stroke="${OL}" stroke-width="3"/><g stroke="#92400e" stroke-width="3"><path d="M40 70 h46 M34 78 h52 M34 86 h52 M34 94 h36"/></g>${smug(44, 10)}`),
  // ----- 第7回 -----
  'toeic|チャットの意図': sprite('chatintent', `${bubble(12, 22, 56, 36, '#bfdbfe')}${bubble(54, 62, 56, 36, '#bbf7d0')}
<g fill="${OL}"><circle cx="32" cy="38" r="2.2"/><circle cx="46" cy="38" r="2.2"/><circle cx="74" cy="78" r="2.2"/><circle cx="88" cy="78" r="2.2"/></g><path d="M36 46 q4 -2 8 0 M78 86 q4 2 8 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'toeic|時刻の迷路': sprite('watch', `
<rect x="46" y="12" width="28" height="22" rx="4" fill="#475569" stroke="${OL}" stroke-width="3"/><rect x="46" y="88" width="28" height="22" rx="4" fill="#475569" stroke="${OL}" stroke-width="3"/>
<circle cx="60" cy="61" r="30" fill="#e2e8f0" stroke="${OL}" stroke-width="4"/><g stroke="${OL}" stroke-width="3" stroke-linecap="round"><path d="M60 61 v-18 M60 61 l14 6"/></g>
<g fill="${OL}"><circle cx="48" cy="70" r="2.2"/><circle cx="72" cy="52" r="2.2"/></g>`),
  'toeic|金の付せん': gold('goldsticky', `
<path d="M60 24 l-6 30 h12z" fill="#94a3b8" stroke="${OL}" stroke-width="2"/><circle cx="60" cy="24" r="10" fill="#ef4444" stroke="${OL}" stroke-width="2.5"/>
<rect x="30" y="52" width="60" height="50" rx="3" fill="url(#eg-goldsticky)" stroke="${OL}" stroke-width="3" transform="rotate(-4 60 77)"/>${smug(76, 10)}`),
  'toeic|記事の見出し': sprite('headline', `
<rect x="20" y="26" width="80" height="80" rx="3" fill="#f8fafc" stroke="${OL}" stroke-width="3"/><rect x="28" y="34" width="64" height="16" fill="#1f2937"/><g stroke="#cbd5e1" stroke-width="3"><path d="M28 90 h64 M28 98 h50"/></g>
${evil(68, 12, '#a78bfa')}`),
  'toeic|広告の小さな字': sprite('smallprint', `
<rect x="20" y="22" width="80" height="84" rx="4" fill="#fde047" stroke="${OL}" stroke-width="3"/><text x="60" y="50" text-anchor="middle" font-size="16" font-weight="900" fill="#dc2626">SALE</text>
<g stroke="#a16207" stroke-width="1.2"><path d="M28 92 h64 M28 96 h64 M28 100 h50"/></g><circle cx="78" cy="88" r="12" fill="#e0f2fe" fill-opacity=".8" stroke="${OL}" stroke-width="3"/>${evil(70, 14, '#fff')}`),
  'toeic|金の新聞': gold('goldnews', `
<path d="M22 32 h70 v74 h-70z" fill="url(#eg-goldnews)" stroke="${OL}" stroke-width="3"/><path d="M92 46 h8 v54 q0 6 -8 6" fill="#fde68a" stroke="${OL}" stroke-width="3"/>
<rect x="30" y="40" width="54" height="12" fill="#78350f"/><g stroke="#92400e" stroke-width="2.5"><path d="M30 88 h54 M30 96 h40"/></g>${smug(70, 10).replace(/60 -/g, '57 -').replace(/60 \+/g, '57 +')}`),
});

// 車（横向き）とタイヤ
const car = (x, y, c = '#ef4444', w = 70) => `<g transform="translate(${x} ${y})"><path d="M0 0 q2 -14 16 -16 l10 -12 h${w * 0.4} l12 12 q${w * 0.2} 2 ${w * 0.22} 16 v8 h-${w}z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M28 -26 h${w * 0.36} l9 10 h-${w * 0.36 + 9}z" fill="#bae6fd" stroke="${OL}" stroke-width="2"/><path d="M${w * 0.42} -21 l4 1.5 M${w * 0.42 + 12} -21 l-4 1.5" stroke="${OL}" stroke-width="1.8" stroke-linecap="round"/><circle cx="${w * 0.42 + 2}" cy="-18" r="1.7" fill="${OL}"/><circle cx="${w * 0.42 + 10}" cy="-18" r="1.7" fill="${OL}"/><circle cx="16" cy="8" r="8" fill="#1f2937" stroke="${OL}" stroke-width="2"/><circle cx="${w - 14}" cy="8" r="8" fill="#1f2937" stroke="${OL}" stroke-width="2"/><circle cx="16" cy="8" r="3" fill="#cbd5e1"/><circle cx="${w - 14}" cy="8" r="3" fill="#cbd5e1"/></g>`;
const road = `<path d="M0 100 h120 v20 h-120z" fill="#64748b"/><path d="M6 110 h16 M34 110 h16 M62 110 h16 M90 110 h16" stroke="#fff" stroke-width="3"/>`;

Object.assign(ENEMY_ART, {
  // ----- 免許：どの回にも出る雑魚 -----
  'menkyo|ながらスマホ': sprite('phone', `
<rect x="34" y="20" width="52" height="88" rx="10" fill="#1f2937" stroke="${OL}" stroke-width="3"/><rect x="40" y="30" width="40" height="64" rx="3" fill="#38bdf8"/>
${evil(56, 10, '#fff')}${grin(72, 9)}<g fill="#fde047"><path d="M16 30 l6 6 M14 44 h8 M104 30 l-6 6 M106 44 h-8" stroke="#fde047" stroke-width="3" stroke-linecap="round"/></g>`),
  'menkyo|うっかり信号無視': sprite('runred', `
<rect x="20" y="36" width="80" height="34" rx="12" fill="#1f2937" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2"><circle cx="38" cy="53" r="10" fill="#475569"/><circle cx="60" cy="53" r="10" fill="#fde047"/><circle cx="82" cy="53" r="10" fill="#475569"/></g>
<path d="M60 70 v40" stroke="#64748b" stroke-width="6"/><path d="M56 50 l3 1 M64 50 l-3 1" stroke="${OL}" stroke-width="1.8"/><circle cx="56" cy="55" r="1.6" fill="${OL}"/><circle cx="64" cy="55" r="1.6" fill="${OL}"/>`),
  'menkyo|合図わすれ': sprite('nosignal', `
<rect x="26" y="46" width="68" height="40" rx="14" fill="#fbbf24" stroke="${OL}" stroke-width="3"/><path d="M40 66 h40 l-10 -8 M80 66 l-10 8" stroke="#78350f" stroke-width="4" fill="none" stroke-linecap="round" opacity=".35"/>
${evil(62, 14, '#fff')}<path d="M20 36 l10 8 M100 36 l-10 8" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>`),
  'menkyo|車間つめすぎ': sprite('tailgate', `${road}${car(6, 84, '#60a5fa', 56)}${car(56, 84, '#ef4444', 58)}<path d="M60 64 l6 6 M66 60 l4 8" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
<g transform="translate(92 66)"><path d="M-6 -4 l5 2 M6 -4 l-5 2" stroke="${OL}" stroke-width="2"/></g>`),
  'menkyo|シートベルトはずし': sprite('seatbelt', `
<path d="M26 110 v-50 q0 -24 34 -24 q34 0 34 24 v50z" fill="#475569" stroke="${OL}" stroke-width="3"/><path d="M38 40 l44 70" stroke="#94a3b8" stroke-width="9" stroke-dasharray="14 8"/>
<rect x="70" y="80" width="18" height="12" rx="2" fill="#cbd5e1" stroke="${OL}" stroke-width="2"/>${evil(64, 12, '#fde047')}`),
  'menkyo|あおり運転': sprite('roadrage', `${road}${car(10, 84, '#1f2937', 96)}
<path d="M58 54 l8 -4 M74 54 l-8 -4" stroke="#ef4444" stroke-width="3"/><g stroke="#fde047" stroke-width="3" stroke-linecap="round"><path d="M14 66 l-8 -6 M12 76 h-10"/></g>
<g fill="#ef4444" stroke="${OL}" stroke-width="1.5"><path d="M92 40 l6 -8 l2 10 l8 -4 l-4 10z"/></g>`),
  // ----- 回ごとの雑魚 -----
  'menkyo|標識見落とし': sprite('signmiss', `
<path d="M60 64 v46" stroke="#94a3b8" stroke-width="6"/><circle cx="60" cy="46" r="30" fill="#fff" stroke="#dc2626" stroke-width="8"/><circle cx="60" cy="46" r="30" fill="none" stroke="${OL}" stroke-width="2"/>
${evil(46, 10, '#fde047')}<path d="M52 58 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'menkyo|手信号まよい': sprite('handsig', `
<path d="M14 54 h28 M78 54 h28" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path d="M14 54 h28 M78 54 h28" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="60" cy="66" rx="20" ry="26" fill="#1e40af" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="36" r="14" fill="#1e40af" stroke="${OL}" stroke-width="3"/><path d="M44 30 q16 -16 32 0z" fill="#1e3a8a" stroke="${OL}" stroke-width="2"/>
<circle cx="55" cy="38" r="2" fill="#fde047"/><circle cx="65" cy="38" r="2" fill="#fde047"/>`),
  'menkyo|はみ出しくん': sprite('overline', `
<path d="M0 100 h120 v20 h-120z" fill="#64748b"/><path d="M0 108 h120" stroke="#facc15" stroke-width="4"/>
<ellipse cx="60" cy="74" rx="28" ry="30" fill="#f97316" stroke="${OL}" stroke-width="3"/><path d="M44 104 l-6 8 M76 104 l6 8" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>${evil(70, 10, '#fff')}${grin(84, 9)}`),
  'menkyo|サイレンあわて': sprite('siren', `
<path d="M34 68 q0 -40 26 -40 q26 0 26 40z" fill="#ef4444" stroke="${OL}" stroke-width="3"/><rect x="26" y="68" width="68" height="16" rx="3" fill="#94a3b8" stroke="${OL}" stroke-width="3"/>
<g stroke="#fca5a5" stroke-width="3" stroke-linecap="round"><path d="M20 40 l-8 -6 M100 40 l8 -6 M60 18 v-8"/></g>${evil(52, 10, '#fff')}<path d="M54 62 q6 -6 12 0" stroke="${OL}" stroke-width="2" fill="#7f1d1d"/>`),
  'menkyo|スピード狂': sprite('speedmania', `
<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M2 60 h18 M0 74 h14"/></g>${road}
<path d="M22 92 q4 -16 20 -18 l10 -10 h22 l18 10 q16 2 16 18z" fill="#dc2626" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="94" r="9" fill="#1f2937" stroke="${OL}" stroke-width="2"/><circle cx="92" cy="94" r="9" fill="#1f2937" stroke="${OL}" stroke-width="2"/>
<path d="M60 66 l6 -2 M74 66 l-6 -2" stroke="${OL}" stroke-width="2.4"/><circle cx="62" cy="70" r="1.8" fill="${OL}"/><circle cx="72" cy="70" r="1.8" fill="${OL}"/>`),
  'menkyo|無理な追い越し': sprite('overtake', `${road}${car(4, 92, '#60a5fa', 54)}${car(58, 72, '#f97316', 58)}
<path d="M40 60 q20 -20 40 0" stroke="#fde047" stroke-width="3" fill="none" stroke-dasharray="5 4"/>`),
  'menkyo|飛び出しボール': sprite('ball', `
<circle cx="60" cy="66" r="34" fill="#fff" stroke="${OL}" stroke-width="3"/><path d="M60 46 l14 10 l-6 16 h-16 l-6 -16z" fill="${OL}"/><g stroke="${OL}" stroke-width="2"><path d="M60 46 v-14 M74 56 l14 -4 M68 72 l8 12 M52 72 l-8 12 M46 56 l-14 -4"/></g>
<path d="M40 80 l7 2 M80 80 l-7 2" stroke="${OL}" stroke-width="2.4"/><circle cx="44" cy="85" r="2.2" fill="${OL}"/><circle cx="76" cy="85" r="2.2" fill="${OL}"/><g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M10 60 h14 M6 74 h14"/></g>`),
  'menkyo|迷惑駐車': sprite('badpark', `
<rect x="20" y="20" width="44" height="44" rx="6" fill="#2563eb" stroke="${OL}" stroke-width="3"/><text x="42" y="54" text-anchor="middle" font-size="30" font-weight="900" fill="#fff">P</text><path d="M24 24 l36 36" stroke="#ef4444" stroke-width="6"/>
${car(40, 96, '#a855f7', 72)}<path d="M76 74 l5 2 M90 74 l-5 2" stroke="${OL}" stroke-width="2"/>`),
  'menkyo|ハイビームおばけ': sprite('highbeam', `
<path d="M60 54 l60 -30 v60z" fill="#fef9c3" opacity=".6"/><path d="M28 96 q-6 -56 30 -62 q36 6 30 62 l-8 -8 l-7 10 l-7 -10 l-8 10 l-7 -10 l-8 10 l-7 -10z" fill="#e2e8f0" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<circle cx="48" cy="56" r="9" fill="#fde047" stroke="${OL}" stroke-width="2"/><circle cx="72" cy="56" r="9" fill="#fde047" stroke="${OL}" stroke-width="2"/><ellipse cx="60" cy="76" rx="5" ry="6" fill="#334155"/>`),
  'menkyo|逆走ドライバー': sprite('wrongway', `${road}
<g transform="translate(120 0) scale(-1 1)">${car(20, 90, '#16a34a', 80)}</g><path d="M14 40 h30 l-8 -8 M14 40 l8 8" stroke="#ef4444" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M50 70 l5 -2 M64 70 l-5 -2" stroke="${OL}" stroke-width="2.4"/>`),
  'menkyo|ハイドロすべり': sprite('hydro', `
<path d="M0 92 q15 -8 30 0 t30 0 t30 0 t30 0 v28 h-120z" fill="#38bdf8" stroke="${OL}" stroke-width="2.5"/>
<g transform="rotate(-10 60 70)">${car(24, 78, '#f472b6', 72)}</g><g fill="#bae6fd"><circle cx="16" cy="80" r="4"/><circle cx="104" cy="82" r="3"/></g>`),
  'menkyo|パンク魔': sprite('puncture', `
<circle cx="60" cy="64" r="38" fill="#1f2937" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="64" r="18" fill="#94a3b8" stroke="${OL}" stroke-width="2.5"/><g stroke="#475569" stroke-width="3">${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<path d="M${(60 + Math.cos(a) * 26).toFixed(1)} ${(64 + Math.sin(a) * 26).toFixed(1)} L${(60 + Math.cos(a) * 36).toFixed(1)} ${(64 + Math.sin(a) * 36).toFixed(1)}"/>`; }).join('')}</g>
<path d="M94 50 l14 -8" stroke="#cbd5e1" stroke-width="4"/>${evil(62, 7, '#f87171')}`),
  'menkyo|かげの飛び出し': sprite('shadowdash', `
${car(8, 96, '#64748b', 68)}<path d="M78 104 q-4 -36 20 -40 q20 4 18 40z" fill="#1e293b" stroke="${OL}" stroke-width="3"/><circle cx="94" cy="54" r="12" fill="#1e293b" stroke="${OL}" stroke-width="3"/>
<circle cx="90" cy="54" r="2" fill="#fde047"/><circle cx="98" cy="54" r="2" fill="#fde047"/>`),
  'menkyo|見えない二輪車': sprite('ghostbike', `
<g opacity=".7"><circle cx="30" cy="92" r="16" fill="none" stroke="${OL}" stroke-width="5"/><circle cx="90" cy="92" r="16" fill="none" stroke="${OL}" stroke-width="5"/><path d="M30 92 l20 -30 h20 l20 30 M50 62 l-6 -10 h-10 M70 62 l4 -10 h10" stroke="#94a3b8" stroke-width="5" fill="none" stroke-linejoin="round"/></g>
<circle cx="60" cy="46" r="14" fill="#e2e8f0" fill-opacity=".7" stroke="${OL}" stroke-width="2.5" stroke-dasharray="4 3"/><circle cx="56" cy="45" r="2" fill="${OL}"/><circle cx="64" cy="45" r="2" fill="${OL}"/>`),
  // ----- 回のボス -----
  'menkyo|赤信号の番人': sprite('redguard', `
<path d="M60 84 v28" stroke="#475569" stroke-width="8"/><rect x="30" y="12" width="60" height="76" rx="14" fill="#1f2937" stroke="${OL}" stroke-width="3"/>
<circle cx="60" cy="32" r="12" fill="#ef4444" stroke="${OL}" stroke-width="2"/><circle cx="60" cy="54" r="10" fill="#57534e" stroke="${OL}" stroke-width="2"/><circle cx="60" cy="74" r="10" fill="#57534e" stroke="${OL}" stroke-width="2"/>
<path d="M50 28 l6 2 M70 28 l-6 2" stroke="${OL}" stroke-width="2.4"/><path d="M54 38 q6 -3 12 0" stroke="${OL}" stroke-width="2" fill="none"/>
<path d="M30 30 l-12 -8 M90 30 l12 -8" stroke="#fca5a5" stroke-width="3" stroke-linecap="round"/>`, { aura: '#ef4444' }),
  'menkyo|車線ふさぎ大王': sprite('laneking', `${road}
<rect x="8" y="44" width="64" height="50" rx="4" fill="#64748b" stroke="${OL}" stroke-width="3"/><path d="M72 58 h22 l16 18 v18 h-38z" fill="#f59e0b" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M78 62 h14 l10 12 h-24z" fill="#bae6fd" stroke="${OL}" stroke-width="2"/>
<g fill="#1f2937" stroke="${OL}" stroke-width="2"><circle cx="24" cy="96" r="9"/><circle cx="52" cy="96" r="9"/><circle cx="92" cy="96" r="9"/></g>
<path d="M18 44 l6 -16 l8 10 l8 -14 l8 14 l8 -10 l6 16z" fill="url(#eg-laneking)" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${evil(68, 0, '#fde047').replace(/cx="60"/g, 'cx="40"')}`, { aura: '#f59e0b' }),
  'menkyo|暴走ドリフター': sprite('drifter', `
<path d="M10 104 q50 -30 100 -10" stroke="#475569" stroke-width="14" fill="none"/><g fill="#cbd5e1" opacity=".7"><circle cx="14" cy="88" r="8"/><circle cx="26" cy="78" r="6"/></g>
<g transform="rotate(-16 60 70)">${car(22, 80, '#7c3aed', 78)}</g><path d="M58 50 l6 -2 M72 48 l-6 1" stroke="#fde047" stroke-width="3"/>`, { aura: '#a855f7' }),
  'menkyo|路駐の主': sprite('parkboss', `${road}
${car(14, 92, '#0f766e', 92)}<path d="M38 58 l8 -4 M84 56 l-8 -3" stroke="${OL}" stroke-width="3"/><circle cx="46" cy="62" r="3" fill="#fde047"/><circle cx="76" cy="60" r="3" fill="#fde047"/>
<g transform="translate(96 30)"><circle r="14" fill="#2563eb" stroke="#dc2626" stroke-width="4"/><path d="M-10 -10 l20 20" stroke="#dc2626" stroke-width="4"/></g>`, { aura: '#14b8a6' }),
  'menkyo|霧の高速ゴースト': sprite('fogghost', `
<path d="M10 80 q10 -20 30 -16 q10 -16 30 -10 q20 -6 30 10 q14 4 10 20z" fill="#e2e8f0" opacity=".6"/>
<path d="M28 100 q-6 -60 32 -66 q38 6 32 66 l-8 -8 l-8 10 l-8 -10 l-8 10 l-8 -10 l-8 10 l-8 -10z" fill="#f1f5f9" fill-opacity=".9" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<circle cx="46" cy="58" r="8" fill="#fde047" stroke="${OL}" stroke-width="2"/><circle cx="74" cy="58" r="8" fill="#fde047" stroke="${OL}" stroke-width="2"/>${grin(76, 10)}`, { aura: '#e2e8f0' }),
  'menkyo|事故現場の混乱': sprite('accident', `
<path d="M14 104 h92 l-10 -14 h-72z" fill="#f97316" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g fill="#fff"><path d="M30 104 l8 -14 h8 l-8 14z M54 104 l8 -14 h8 l-8 14z M78 104 l8 -14 h8 l-8 14z"/></g>
<path d="M30 90 l12 -60 h36 l12 60z" fill="#f97316" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M38 70 h44 M42 50 h36" stroke="#fff" stroke-width="7"/>
${evil(60, 9, '#fde047')}${grin(80, 8)}`, { aura: '#f97316' }),
  'menkyo|かもしれない魔王': sprite('maybeking', `
<path d="M16 112 q4 -40 44 -46 q40 6 44 46z" fill="#4c1d95" stroke="${OL}" stroke-width="3"/>
<path d="M28 34 l-8 -22 l18 12 M92 34 l8 -22 l-18 12" fill="#3b0764" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="60" cy="52" r="26" fill="#7c3aed" stroke="${OL}" stroke-width="3"/><path d="M36 30 l6 -16 l10 10 l8 -14 l8 14 l10 -10 l6 16z" fill="url(#eg-maybeking)" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
${evil(50, 11, '#fde047')}${grin(64, 13)}<g transform="translate(96 82)"><path d="M0 -14 l14 24 h-28z" fill="#fde047" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><text y="7" text-anchor="middle" font-size="13" font-weight="900" fill="${OL}">!</text></g>`, { aura: '#7c3aed' }),
  'menkyo|金の若葉マーク': gold('goldwakaba', `
<path d="M60 28 l-26 14 v44 l26 -14z" fill="url(#eg-goldwakaba)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M60 28 l26 14 v44 l-26 -14z" fill="#4ade80" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M60 72 v34" stroke="#78350f" stroke-width="4"/>${smug(54, 13)}`),
});

// 標識（丸・三角・逆三角・ひし形）
const signPole = (inner) => `<path d="M60 70 v40" stroke="#94a3b8" stroke-width="6"/>${inner}`;

Object.assign(ENEMY_ART, {
  // ----- 免許：ステージ専用（第1回） -----
  'menkyo|止まれ無視': sprite('stopx', signPole(`<path d="M20 18 h80 l-40 60z" fill="#dc2626" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M28 22 h64 l-32 48z" fill="none" stroke="#fff" stroke-width="2.5"/>
${evil(38, 10, '#fff')}`)),
  'menkyo|左折可まちがい': sprite('leftok', signPole(`<rect x="28" y="18" width="64" height="48" rx="4" fill="#fff" stroke="${OL}" stroke-width="3"/><path d="M76 54 v-18 h-30 l8 -8 M46 36 l8 8" stroke="#2563eb" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<g fill="${OL}"><circle cx="52" cy="52" r="2"/><circle cx="64" cy="52" r="2"/></g>`)),
  'menkyo|金の信号機': gold('goldlight', `
<path d="M60 84 v24" stroke="${OL}" stroke-width="6"/><rect x="18" y="40" width="84" height="40" rx="14" fill="url(#eg-goldlight)" stroke="${OL}" stroke-width="3"/>
<g stroke="${OL}" stroke-width="2"><circle cx="38" cy="60" r="10" fill="#fef9c3"/><circle cx="60" cy="60" r="10" fill="#fef9c3"/><circle cx="82" cy="60" r="10" fill="#fef9c3"/></g>${smug(58, 0).replace(/M54 58 q6 -4 12 0/, '')}<path d="M55 64 q5 4 10 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'menkyo|ひし形スルー': sprite('diamondsk', `
<path d="M0 90 h120 v30 h-120z" fill="#64748b"/><path d="M60 72 l24 14 l-24 14 l-24 -14z" fill="#fff" stroke="${OL}" stroke-width="2"/>
<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M4 50 h16 M8 64 h14"/></g>${car(30, 64, '#22c55e', 64)}`),
  'menkyo|路側帯ふみこみ': sprite('sidestrip', `
<path d="M0 60 h120 v60 h-120z" fill="#64748b"/><path d="M0 70 h120 M0 76 h120" stroke="#fff" stroke-width="3"/>${car(22, 84, '#f97316', 72)}`),
  'menkyo|金の標識': gold('goldsign', `<path d="M60 74 v34" stroke="${OL}" stroke-width="6"/><circle cx="60" cy="46" r="30" fill="url(#eg-goldsign)" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="46" r="22" fill="none" stroke="#fff" stroke-width="3"/>${smug(44, 8)}`),
  // ----- 第2回 -----
  'menkyo|ウインカーなし': sprite('noblinker', `
<rect x="24" y="44" width="72" height="40" rx="14" fill="#94a3b8" stroke="${OL}" stroke-width="3"/><path d="M28 50 l-12 14 l12 14z M92 50 l12 14 l-12 14z" fill="#475569" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
${evil(62, 14, '#fff')}<path d="M52 76 h16" stroke="${OL}" stroke-width="2"/>`),
  'menkyo|右側通行': sprite('rightside', `<path d="M0 100 h120 v20 h-120z" fill="#64748b"/><path d="M60 100 v20" stroke="#facc15" stroke-width="4"/>${car(56, 92, '#a855f7', 62)}<path d="M20 50 h30 l-8 -8 M50 50 l-8 8" stroke="#ef4444" stroke-width="4" fill="none" stroke-linecap="round"/>`),
  'menkyo|金のウインカー': gold('goldblink', `
<path d="M40 30 l-30 34 l30 34z" fill="url(#eg-goldblink)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M80 30 l30 34 l-30 34z" fill="url(#eg-goldblink)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<circle cx="60" cy="64" r="18" fill="url(#eg-goldblink)" stroke="${OL}" stroke-width="3"/>${smug(62, 6)}`),
  'menkyo|バス専用ふみこみ': sprite('buslane', `
<path d="M0 100 h120 v20 h-120z" fill="#b91c1c"/><path d="M10 40 h96 q6 0 6 6 v48 h-102z" fill="#38bdf8" stroke="${OL}" stroke-width="3"/><g fill="#e0f2fe" stroke="${OL}" stroke-width="2"><rect x="18" y="48" width="18" height="16"/><rect x="40" y="48" width="18" height="16"/><rect x="62" y="48" width="18" height="16"/><rect x="84" y="48" width="18" height="22"/></g>
<g fill="#1f2937" stroke="${OL}" stroke-width="2"><circle cx="30" cy="96" r="9"/><circle cx="92" cy="96" r="9"/></g><path d="M86 56 l5 1 M98 56 l-5 1" stroke="${OL}" stroke-width="2"/>`),
  'menkyo|若葉いじめ': sprite('bully', `${road}${car(4, 92, '#fde047', 54)}${car(52, 84, '#1f2937', 64)}<path d="M52 66 l6 -6 M58 70 l8 -4" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>`),
  'menkyo|金のハンドル': gold('goldwheel', `
<circle cx="60" cy="62" r="36" fill="none" stroke="${OL}" stroke-width="12"/><circle cx="60" cy="62" r="36" fill="none" stroke="url(#eg-goldwheel)" stroke-width="8"/>
<path d="M28 66 h64 M60 66 v30" stroke="${OL}" stroke-width="10"/><path d="M28 66 h64 M60 66 v30" stroke="url(#eg-goldwheel)" stroke-width="6"/><circle cx="60" cy="64" r="14" fill="url(#eg-goldwheel)" stroke="${OL}" stroke-width="2.5"/>${smug(62, 5)}`),
  // ----- 第3回 -----
  'menkyo|空走おくれ': sprite('sleepdrive', `${road}${car(18, 88, '#60a5fa', 84)}<g font-weight="900" fill="#e0e7ff"><text x="82" y="38" font-size="14">z</text><text x="94" y="26" font-size="10">z</text></g>`),
  'menkyo|カーブ突っこみ': sprite('curve', `
<path d="M10 110 q0 -70 70 -80" stroke="#64748b" stroke-width="30" fill="none"/><path d="M10 110 q0 -70 70 -80" stroke="#fff" stroke-width="2.5" fill="none" stroke-dasharray="8 8"/>
<g transform="rotate(-30 70 70)">${car(46, 78, '#ef4444', 60)}</g>`),
  'menkyo|金のスピードメーター': gold('goldmeter', `
<path d="M18 84 a42 42 0 0 1 84 0z" fill="url(#eg-goldmeter)" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2">${Array.from({ length: 7 }, (_, i) => { const a = Math.PI + i * Math.PI / 6; return `<path d="M${(60 + Math.cos(a) * 34).toFixed(1)} ${(84 + Math.sin(a) * 34).toFixed(1)} L${(60 + Math.cos(a) * 40).toFixed(1)} ${(84 + Math.sin(a) * 40).toFixed(1)}"/>`; }).join('')}</g>
<path d="M60 84 l-16 -22" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>${smug(70, 12)}`),
  'menkyo|踏切エンスト': sprite('crossing', `
<path d="M10 90 h100" stroke="#78350f" stroke-width="6"/><path d="M10 100 h100" stroke="#94a3b8" stroke-width="4"/>
<path d="M30 30 l60 30 M90 30 l-60 30" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path d="M30 30 l60 30 M90 30 l-60 30" stroke="#fde047" stroke-width="6" stroke-linecap="round" stroke-dasharray="8 6"/>
<circle cx="60" cy="45" r="12" fill="#ef4444" stroke="${OL}" stroke-width="2.5"/><circle cx="56" cy="44" r="1.8" fill="${OL}"/><circle cx="64" cy="44" r="1.8" fill="${OL}"/>`),
  'menkyo|右折せっかち': sprite('hastyturn', `
<path d="M60 108 v-30 q0 -20 20 -20 h30" stroke="#64748b" stroke-width="26" fill="none"/>
<g transform="rotate(-40 66 74)">${car(36, 84, '#f97316', 58)}</g><g stroke="#fde047" stroke-width="3" stroke-linecap="round"><path d="M20 70 l-8 -4 M22 82 h-10"/></g>`),
  'menkyo|金の踏切': gold('goldbell', `
<path d="M60 22 q-24 0 -26 30 l-6 22 h64 l-6 -22 q-2 -30 -26 -30z" fill="url(#eg-goldbell)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="82" r="7" fill="url(#eg-goldbell)" stroke="${OL}" stroke-width="2"/>${smug(52, 8)}`),
  // ----- 第4回 -----
  'menkyo|横断歩道スルー': sprite('zebrax', `
<path d="M0 60 h120 v60 h-120z" fill="#64748b"/><g fill="#fff">${[0, 1, 2, 3, 4].map((i) => `<rect x="${8 + i * 22}" y="64" width="12" height="40"/>`).join('')}</g>
<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M2 30 h16 M6 44 h14"/></g>${car(24, 56, '#dc2626', 70)}`),
  'menkyo|つえの人見落とし': sprite('canemiss', `
<path d="M0 90 h120 v30 h-120z" fill="#64748b"/>${car(8, 92, '#334155', 66)}<path d="M98 30 l8 60" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M98 30 l8 60" stroke="#ef4444" stroke-width="5" stroke-dasharray="6 10"/>
<text x="64" y="34" font-size="16" font-weight="900" fill="#fde047">!</text>`),
  'menkyo|金の横断歩道': gold('goldzebra', `
<rect x="14" y="40" width="92" height="50" rx="4" fill="#475569" stroke="${OL}" stroke-width="3"/><g fill="url(#eg-goldzebra)" stroke="${OL}" stroke-width="1.5">${[0, 1, 2, 3].map((i) => `<rect x="${22 + i * 22}" y="46" width="12" height="38"/>`).join('')}</g>${smug(64, 0).replace('M54 64 q6 -4 12 0', '')}`),
  'menkyo|消火栓ふさぎ': sprite('hydrant', `
<path d="M38 108 v-56 q0 -22 22 -22 q22 0 22 22 v56z" fill="#ef4444" stroke="${OL}" stroke-width="3"/><rect x="30" y="44" width="60" height="10" rx="3" fill="#b91c1c" stroke="${OL}" stroke-width="2.5"/><path d="M82 70 h12 v12 h-12 M38 70 h-12 v12 h12" fill="#b91c1c" stroke="${OL}" stroke-width="2.5"/>
${evil(74, 9, '#fde047')}<path d="M52 92 q8 -4 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'menkyo|酒気帯び': sprite('drunk', `
<path d="M34 34 h48 v58 q0 12 -12 12 h-24 q-12 0 -12 -12z" fill="#fbbf24" stroke="${OL}" stroke-width="3"/><path d="M82 46 q16 0 16 14 q0 14 -16 14" fill="none" stroke="${OL}" stroke-width="5"/>
<path d="M30 34 q4 -14 16 -10 q6 -10 18 -4 q12 -6 18 6 q6 0 4 8z" fill="#fff" stroke="${OL}" stroke-width="2.5"/>
<g fill="none" stroke="${OL}" stroke-width="2.2"><path d="M46 64 m-4 0 a4 4 0 1 1 4 4"/><path d="M70 64 m-4 0 a4 4 0 1 1 4 4"/></g><path d="M50 82 q8 6 16 0" stroke="${OL}" stroke-width="2" fill="none"/><ellipse cx="40" cy="76" rx="5" ry="3" fill="#ef4444" opacity=".6"/><ellipse cx="78" cy="76" rx="5" ry="3" fill="#ef4444" opacity=".6"/>`),
  'menkyo|金のパーキング': gold('goldpark', `<rect x="24" y="24" width="72" height="72" rx="10" fill="url(#eg-goldpark)" stroke="${OL}" stroke-width="3"/><text x="60" y="80" text-anchor="middle" font-size="44" font-weight="900" fill="#78350f">P</text>${smug(40, 18)}`),
  // ----- 第5回 -----
  'menkyo|合流もたつき': sprite('merge', `<path d="M0 70 h120 v50 h-120z" fill="#64748b"/><path d="M0 96 l60 -8 h60" stroke="#fff" stroke-width="3" stroke-dasharray="8 6"/>${car(8, 102, '#84cc16', 56)}${car(56, 82, '#3b82f6', 60)}`),
  'menkyo|路肩走り': sprite('shoulder', `<path d="M0 80 h120 v40 h-120z" fill="#64748b"/><path d="M0 88 h120" stroke="#fff" stroke-width="3"/><path d="M0 80 h120" stroke="#78716c" stroke-width="10"/>${car(24, 76, '#ef4444', 70)}`),
  'menkyo|金の料金所': gold('goldtoll', `
<path d="M14 52 h92 l-8 -18 h-76z" fill="url(#eg-goldtoll)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g stroke="${OL}" stroke-width="2.5" fill="url(#eg-goldtoll)"><rect x="22" y="52" width="16" height="50"/><rect x="82" y="52" width="16" height="50"/></g>
<path d="M38 70 h44" stroke="#dc2626" stroke-width="5" stroke-dasharray="6 6"/>${smug(42, 14)}`),
  'menkyo|凍結スリップ': sprite('ice', `
<path d="M10 96 h100 l-6 12 h-88z" fill="#bae6fd" stroke="${OL}" stroke-width="2.5"/><g transform="rotate(14 60 70)">${car(24, 84, '#f472b6', 72)}</g><g fill="#fff"><path d="M20 40 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z"/><path d="M100 30 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2z"/></g>`),
  'menkyo|蒸発現象': sprite('vanish', `
<path d="M0 60 l40 -20 v40z M120 60 l-40 -20 v40z" fill="#fef9c3" opacity=".7"/>
<path d="M44 104 q-4 -40 16 -46 q20 6 16 46z" fill="#e2e8f0" fill-opacity=".45" stroke="${OL}" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="60" cy="46" r="12" fill="#e2e8f0" fill-opacity=".45" stroke="${OL}" stroke-width="2.5" stroke-dasharray="4 4"/>
<circle cx="56" cy="46" r="1.8" fill="${OL}"/><circle cx="64" cy="46" r="1.8" fill="${OL}"/>`),
  'menkyo|金のヘッドライト': gold('goldlamp', `
<path d="M70 62 l44 -24 v48z" fill="#fef9c3" opacity=".8"/><circle cx="50" cy="62" r="30" fill="url(#eg-goldlamp)" stroke="${OL}" stroke-width="3"/><circle cx="50" cy="62" r="18" fill="#fffbeb" stroke="${OL}" stroke-width="2"/>${smug(60, 6).replace(/60 -/g, '50 -').replace(/60 \+/g, '50 +')}`),
  // ----- 第6回 -----
  'menkyo|クリープ暴走': sprite('creep', `
<path d="M24 96 q-6 -30 18 -40 q14 -20 36 -10 q22 8 20 30 q6 4 4 20z" fill="#16a34a" stroke="${OL}" stroke-width="3"/><g fill="#4ade80" stroke="#14532d" stroke-width="1.5"><path d="M50 52 l10 6 v10 l-10 6 l-10 -6 v-10z"/><path d="M72 56 l8 5 v8 l-8 5 l-8 -5 v-8z"/></g>
<circle cx="100" cy="82" r="11" fill="#86efac" stroke="${OL}" stroke-width="2.5"/><circle cx="102" cy="80" r="2" fill="${OL}"/><text x="18" y="40" font-size="13" font-weight="900" fill="#fde047">D</text>`),
  'menkyo|フェード現象': sprite('fade', `
<circle cx="60" cy="68" r="34" fill="#94a3b8" stroke="${OL}" stroke-width="3"/><g fill="#475569">${Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<circle cx="${(60 + Math.cos(a) * 24).toFixed(1)}" cy="${(68 + Math.sin(a) * 24).toFixed(1)}" r="3"/>`; }).join('')}</g>
<path d="M40 30 q-6 -14 4 -22 q2 10 8 10 q0 -10 8 -14 q2 12 10 14 q4 -8 10 -6 q-4 10 -2 18" fill="#f97316" stroke="${OL}" stroke-width="2"/>${evil(66, 9, '#fde047')}`),
  'menkyo|金のエンジン': gold('goldgear', `
<g transform="translate(60 64)"><path d="${Array.from({ length: 10 }, (_, i) => { const a1 = (i / 10) * Math.PI * 2, a2 = ((i + 0.5) / 10) * Math.PI * 2; return `${i ? 'L' : 'M'}${(Math.cos(a1) * 38).toFixed(1)} ${(Math.sin(a1) * 38).toFixed(1)} L${(Math.cos(a2) * 30).toFixed(1)} ${(Math.sin(a2) * 30).toFixed(1)}`; }).join(' ')}z" fill="url(#eg-goldgear)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle r="16" fill="#fef9c3" stroke="${OL}" stroke-width="2.5"/></g>${smug(62, 5)}`),
  'menkyo|ひき逃げ未遂': sprite('hitrun', `<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M90 60 h20 M96 74 h18"/></g>${road}<g transform="translate(120 0) scale(-1 1)">${car(30, 90, '#1f2937', 70)}</g><text x="20" y="44" font-size="16" font-weight="900" fill="#ef4444">!</text>`),
  'menkyo|自賠責なし': sprite('noinsur', `
<path d="M32 22 h44 l12 12 v74 h-56z" fill="#fff" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M32 22 h56 v86 h-56z" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 4"/>
${evil(58, 10, '#a78bfa')}<path d="M50 74 q10 -5 20 0" stroke="${OL}" stroke-width="2" fill="none"/><g stroke="#cbd5e1" stroke-width="2.5"><path d="M40 90 h40 M40 98 h30"/></g>`),
  'menkyo|金の車検証': gold('goldcert', `
<path d="M28 26 h64 v76 h-64z" fill="url(#eg-goldcert)" stroke="${OL}" stroke-width="3"/><circle cx="76" cy="86" r="10" fill="#dc2626" stroke="${OL}" stroke-width="2"/><g stroke="#92400e" stroke-width="2.5"><path d="M36 64 h48 M36 72 h36"/></g>${smug(44, 10)}`),
  // ----- 第7回 -----
  'menkyo|ボールの影': sprite('ballshadow', `
<circle cx="60" cy="72" r="26" fill="#a3e635" stroke="${OL}" stroke-width="3"/><path d="M38 60 q22 10 44 0 M38 84 q22 -10 44 0" stroke="#fff" stroke-width="3" fill="none"/>
<path d="M90 28 q-10 -2 -14 8" stroke="${OL}" stroke-width="0"/><g fill="#1e293b" opacity=".75"><circle cx="96" cy="30" r="10"/><path d="M86 70 q0 -30 10 -30 q10 0 10 30z"/></g><circle cx="93" cy="29" r="1.6" fill="#fde047"/><circle cx="99" cy="29" r="1.6" fill="#fde047"/>
${evil(72, 9, '#fff')}`),
  'menkyo|バスのかげ': sprite('busshadow', `
<path d="M6 42 h76 q6 0 6 6 v48 h-82z" fill="#22c55e" stroke="${OL}" stroke-width="3"/><g fill="#dcfce7" stroke="${OL}" stroke-width="2"><rect x="14" y="50" width="18" height="16"/><rect x="36" y="50" width="18" height="16"/><rect x="58" y="50" width="18" height="16"/></g><g fill="#1f2937" stroke="${OL}" stroke-width="2"><circle cx="24" cy="96" r="8"/><circle cx="70" cy="96" r="8"/></g>
<g fill="#1e293b"><circle cx="100" cy="62" r="9"/><path d="M90 100 q0 -30 10 -30 q10 0 10 30z"/></g><circle cx="97" cy="61" r="1.6" fill="#fde047"/><circle cx="103" cy="61" r="1.6" fill="#fde047"/>`),
  'menkyo|金の安全運転': gold('goldtrophy', `
<path d="M40 26 h40 v24 q0 22 -20 24 q-20 -2 -20 -24z" fill="url(#eg-goldtrophy)" stroke="${OL}" stroke-width="3"/><path d="M40 32 q-16 0 -14 14 q2 10 16 10 M80 32 q16 0 14 14 q-2 10 -16 10" fill="none" stroke="${OL}" stroke-width="4"/>
<path d="M54 74 h12 v14 h-12z M42 88 h36 v14 h-36z" fill="url(#eg-goldtrophy)" stroke="${OL}" stroke-width="3"/>${smug(44, 7)}`),
  'menkyo|雨夜のまぼろし': sprite('rainnight', `
<g stroke="#93c5fd" stroke-width="2.5" stroke-linecap="round">${[[14, 20], [34, 30], [90, 18], [104, 40], [24, 60], [100, 76]].map(([x, y]) => `<path d="M${x} ${y} l-4 10"/>`).join('')}</g>
<path d="M40 104 q-4 -44 20 -50 q24 6 20 50z" fill="#334155" fill-opacity=".6" stroke="${OL}" stroke-width="2.5"/><circle cx="60" cy="42" r="14" fill="#334155" fill-opacity=".6" stroke="${OL}" stroke-width="2.5"/>
<circle cx="55" cy="42" r="2" fill="#fde047"/><circle cx="65" cy="42" r="2" fill="#fde047"/>`),
  'menkyo|トラックのかげ': sprite('truckshadow', `${road}
<rect x="4" y="38" width="60" height="56" rx="4" fill="#e2e8f0" stroke="${OL}" stroke-width="3"/><path d="M64 54 h20 l14 18 v22 h-34z" fill="#3b82f6" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<g fill="#1f2937" stroke="${OL}" stroke-width="2"><circle cx="20" cy="96" r="8"/><circle cx="84" cy="96" r="8"/></g><g transform="translate(108 70)"><circle r="8" fill="#1e293b"/><circle cx="-3" r="1.4" fill="#fde047"/><circle cx="3" r="1.4" fill="#fde047"/></g>`),
  'menkyo|金の免許証': gold('goldlicense', `
<rect x="16" y="34" width="88" height="56" rx="6" fill="url(#eg-goldlicense)" stroke="${OL}" stroke-width="3"/><rect x="24" y="44" width="26" height="34" rx="3" fill="#fef9c3" stroke="${OL}" stroke-width="2"/>
<g stroke="#92400e" stroke-width="2.5"><path d="M58 50 h38 M58 60 h30 M58 70 h34"/></g><path d="M30 58 q3 -3 6 0 M40 58 q3 -3 6 0 M32 68 q5 4 10 0" stroke="${OL}" stroke-width="1.8" fill="none"/>`),
});

// ===== 宇宙知識：星空の小物と顔つきの天体（すべてオリジナル） =====
const twinkle = (pts = [[14, 20], [104, 16], [110, 60], [10, 70]]) => `<g fill="#e0e7ff">${pts.map(([x, y], i) => (i % 2 ? `<circle cx="${x}" cy="${y}" r="1.8"/>` : `<path d="M${x} ${y - 5} l1.6 3.4 l3.4 1.6 l-3.4 1.6 l-1.6 3.4 l-1.6 -3.4 l-3.4 -1.6 l3.4 -1.6z"/>`)).join('')}</g>`;
const orb = (cx, cy, r, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${OL}" stroke-width="3"/>${extra}`;
const shine = (cx, cy, r) => `<path d="M${cx - r * 0.6} ${cy - r * 0.2} q${r * 0.1} ${-r * 0.5} ${r * 0.55} ${-r * 0.6}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`;
const crater = (pts) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#000" opacity=".18"/>`).join('');
const legs2 = (y = 98, c = OL) => `<g stroke="${c}" stroke-width="3" stroke-linecap="round"><path d="M48 ${y} l-6 10 M72 ${y} l6 10"/></g>`;
const ringAround = (cx, cy, rx, ry, col, back) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${col}" stroke-width="7" ${back ? 'opacity=".55"' : ''}/>`;

Object.assign(ENEMY_ART, {
  // ----- どこにでも出る雑魚 -----
  'uchu|ちりモンスター': sprite('dustmon', `${twinkle()}<g fill="#a8a29e" stroke="${OL}" stroke-width="2.5"><circle cx="40" cy="74" r="16"/><circle cx="78" cy="74" r="16"/><circle cx="60" cy="60" r="24"/><circle cx="58" cy="88" r="16"/></g><g fill="#78716c"><circle cx="20" cy="90" r="4"/><circle cx="100" cy="92" r="3"/><circle cx="96" cy="40" r="3"/></g>${evil(58, 10)}${grin(72, 10)}`),
  'uchu|スペースデブリン': sprite('debrin', `${twinkle()}<rect x="40" y="48" width="40" height="34" rx="4" fill="#94a3b8" stroke="${OL}" stroke-width="3"/><path d="M40 60 h-26 v10 h26 M80 60 h22 l6 10 h-28" fill="#1d4ed8" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 60 l8 10 M100 60 l-4 10" stroke="#93c5fd" stroke-width="1.5"/><path d="M60 48 v-14" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="32" r="4" fill="#ef4444" stroke="${OL}" stroke-width="2"/><path d="M80 82 l8 10 l-6 2 M42 82 l-6 12" stroke="${OL}" stroke-width="2.5" fill="none"/>${evil(62, 9, '#fde047')}${grin(74, 8)}`),
  'uchu|無重量ふわり': sprite('fuwari', `${twinkle()}<path d="M60 84 q-4 12 4 26" stroke="${OL}" stroke-width="2" fill="none"/>${orb(60, 56, 28, '#f9a8d4', shine(60, 56, 28))}<path d="M54 84 l6 4 l6 -4z" fill="#f472b6" stroke="${OL}" stroke-width="2"/>${evil(54, 10)}<path d="M52 66 q8 6 16 0" stroke="${OL}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`, { shadow: false }),
  'uchu|真空ミュート': sprite('mute', `${twinkle()}<rect x="34" y="36" width="52" height="64" rx="18" fill="#334155" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="56" r="13" fill="#1e293b" stroke="#64748b" stroke-width="3"/><circle cx="60" cy="84" r="8" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/><path d="M92 40 l18 18 M110 40 l-18 18" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>${evil(56, 7, '#fde047')}`),
  'uchu|光年まちがい': sprite('lymiss', `${twinkle()}<rect x="10" y="62" width="100" height="22" rx="4" fill="#fde047" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2">${[22, 34, 46, 58, 70, 82, 94].map((x, i) => `<path d="M${x} 62 v${i % 2 ? 6 : 10}"/>`).join('')}</g><text x="60" y="80" text-anchor="middle" font-size="9" font-weight="900" fill="${OL}">1光年＝時間？</text><circle cx="60" cy="40" r="18" fill="#facc15" stroke="${OL}" stroke-width="3"/>${evil(38, 7)}${grin(46, 7)}${legs2(84)}`),
  'uchu|いん石ころ': sprite('meteo', `${twinkle([[14, 90], [104, 100], [20, 20], [100, 16]])}<path d="M90 30 l26 -20 M84 22 l18 -18 M96 40 l20 -10" stroke="#fb923c" stroke-width="6" stroke-linecap="round" opacity=".8"/><path d="M28 50 q8 -24 36 -20 q30 6 28 34 q-4 28 -34 30 q-34 -2 -30 -44z" fill="#78716c" stroke="${OL}" stroke-width="3"/>${crater([[44, 50, 5], [76, 80, 6], [50, 86, 4]])}${evil(60, 11, '#fb923c')}${grin(74, 10)}`),
  // ----- 回ごとの雑魚 -----
  'uchu|クレーターもぐら': sprite('crmole', `<ellipse cx="60" cy="98" rx="46" ry="14" fill="#cbd5e1" stroke="${OL}" stroke-width="3"/><ellipse cx="60" cy="96" rx="24" ry="7" fill="#475569"/><path d="M38 96 q0 -52 22 -54 q22 2 22 54z" fill="#a16207" stroke="${OL}" stroke-width="3"/><ellipse cx="60" cy="74" rx="9" ry="6" fill="#f9a8d4" stroke="${OL}" stroke-width="2"/><path d="M38 86 l-10 -6 M38 90 l-12 0 M82 86 l10 -6 M82 90 l12 0" stroke="${OL}" stroke-width="2"/>${evil(60, 9)}`),
  'uchu|潮まねき': sprite('shio', `<path d="M4 96 q14 -10 28 0 t28 0 t28 0 t28 0 v20 h-112z" fill="#38bdf8" stroke="${OL}" stroke-width="2.5"/><path d="M30 92 q-4 -40 30 -46 q34 6 30 46z" fill="#0ea5e9" stroke="${OL}" stroke-width="3"/><path d="M30 60 q-20 -6 -18 -24 q12 4 14 16 M90 60 q20 -6 18 -24 q-12 4 -14 16" fill="#0284c7" stroke="${OL}" stroke-width="2.5"/>${orb(100, 16, 9, '#fef9c3')}${evil(66, 10)}${grin(78, 9)}`),
  'uchu|大赤斑うず': sprite('redspot', `${twinkle()}${orb(60, 62, 40, '#fdba74')}<path d="M24 50 q36 -8 72 0 M22 74 q38 8 76 0" stroke="#c2410c" stroke-width="4" fill="none" opacity=".6"/><ellipse cx="60" cy="68" rx="18" ry="11" fill="#dc2626" stroke="${OL}" stroke-width="2.5"/><path d="M48 68 q12 -8 22 0 q-8 6 -16 2" stroke="#fecaca" stroke-width="2" fill="none"/>${evil(48, 12)}`),
  'uchu|よこだおし天王': sprite('yokodaoshi', `${twinkle()}<g transform="rotate(-80 60 60)">${ringAround(60, 60, 50, 10, '#a5f3fc', true)}</g>${orb(60, 60, 28, '#67e8f9', shine(60, 60, 28))}<g transform="rotate(-80 60 60)"><path d="M10 60 a50 10 0 0 0 100 0" fill="none" stroke="#a5f3fc" stroke-width="7"/></g><g transform="rotate(90 60 60)">${evil(56, 9, '#fde047')}</g><path d="M66 50 q6 10 0 20" stroke="${OL}" stroke-width="2.4" fill="none"/>`),
  'uchu|黒点ぼうず': sprite('kokuten', `${orb(60, 62, 36, '#fbbf24', '')}<g fill="#78350f"><ellipse cx="44" cy="48" rx="8" ry="6"/><ellipse cx="76" cy="80" rx="6" ry="5"/><ellipse cx="42" cy="82" rx="4" ry="3"/></g><g stroke="#f59e0b" stroke-width="4" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M${60 + 40 * Math.cos(a * Math.PI / 180)} ${62 + 40 * Math.sin(a * Math.PI / 180)} l${8 * Math.cos(a * Math.PI / 180)} ${8 * Math.sin(a * Math.PI / 180)}"/>`).join('')}</g>${evil(60, 10, '#fef9c3')}${grin(72, 9)}`),
  'uchu|等級あべこべ': sprite('tokyu', `${twinkle()}<path d="M60 18 l12 26 l28 3 l-21 19 l6 28 l-25 -14 l-25 14 l6 -28 l-21 -19 l28 -3z" fill="#e0e7ff" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><text x="22" y="104" font-size="16" font-weight="900" fill="#fde047" stroke="${OL}" stroke-width=".8">6等</text><text x="76" y="104" font-size="10" font-weight="900" fill="#94a3b8">1等</text>${evil(58, 9)}${grin(70, 7)}`),
  'uchu|赤方ずれ': sprite('redshift', `${twinkle()}<g opacity=".45"><circle cx="40" cy="60" r="22" fill="#60a5fa"/></g><g opacity=".7"><circle cx="52" cy="60" r="22" fill="#a78bfa"/></g>${orb(66, 60, 24, '#ef4444', shine(66, 60, 24))}<path d="M94 60 h20 l-6 -6 M114 60 l-6 6" stroke="#fca5a5" stroke-width="3" fill="none" stroke-linecap="round"/><g transform="translate(6 0)">${evil(56, 8)}${grin(68, 7)}</g>`),
  'uchu|星雲もくもく': sprite('seiun', `${twinkle()}<g stroke="${OL}" stroke-width="2.5"><circle cx="38" cy="66" r="20" fill="#c084fc"/><circle cx="82" cy="66" r="20" fill="#f472b6"/><circle cx="60" cy="50" r="24" fill="#a78bfa"/><circle cx="60" cy="80" r="20" fill="#e879f9"/></g><g fill="#fff"><circle cx="44" cy="60" r="2"/><circle cx="84" cy="74" r="2.5"/><circle cx="66" cy="38" r="1.8"/></g>${evil(56, 10, '#fef9c3')}${grin(70, 9)}`, { shadow: false }),
  'uchu|ダークマタ': sprite('darkmata', `${twinkle()}<path d="M24 104 q-4 -60 36 -70 q40 10 36 70 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8z" fill="#1e1b4b" stroke="#6366f1" stroke-width="3" stroke-dasharray="6 4" opacity=".9"/>${evil(62, 11, '#a5b4fc')}<text x="60" y="88" text-anchor="middle" font-size="10" font-weight="900" fill="#a5b4fc">27%</text>`),
  'uchu|ウラシマ時計': sprite('urashima', `${twinkle()}<path d="M36 22 h48 l-20 38 l20 38 h-48 l20 -38z" fill="#fde68a" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="60" r="16" fill="#fff" stroke="${OL}" stroke-width="2.5"/><path d="M60 60 v-10 M60 60 l7 4" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/><path d="M98 30 q10 6 8 18 M20 84 q-10 -6 -8 -18" stroke="#93c5fd" stroke-width="3" fill="none" stroke-linecap="round"/>${evil(32, 8)}${grin(88, 8)}`),
  'uchu|ロケットあまのじゃく': sprite('amanojaku', `${twinkle()}<g transform="rotate(180 60 60)"><path d="M60 14 q20 22 18 60 h-36 q-2 -38 18 -60z" fill="#f1f5f9" stroke="${OL}" stroke-width="3"/><path d="M42 66 l-12 16 h14 M78 66 l12 16 h-14" fill="#ef4444" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 74 q10 24 20 0" fill="#fb923c" stroke="${OL}" stroke-width="2"/></g>${evil(64, 8)}${grin(76, 7)}`),
  'uchu|静止しない衛星': sprite('notgeo', `${twinkle()}<ellipse cx="60" cy="96" rx="30" ry="10" fill="#22c55e" stroke="${OL}" stroke-width="2.5"/><path d="M14 40 q46 -30 92 0" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4" fill="none"/><g transform="translate(78 30) rotate(20)"><rect x="-12" y="-10" width="24" height="20" rx="3" fill="#cbd5e1" stroke="${OL}" stroke-width="2.5"/><rect x="-34" y="-5" width="20" height="10" fill="#2563eb" stroke="${OL}" stroke-width="2"/><rect x="14" y="-5" width="20" height="10" fill="#2563eb" stroke="${OL}" stroke-width="2"/></g><path d="M44 58 l-6 -8 M36 62 l-10 -2" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/><g transform="translate(18 -26)">${evil(56, 5)}</g>`),
  // ----- ボス -----
  'uchu|月影の女王': sprite('tsukikage', `${twinkle()}<path d="M24 112 q2 -36 36 -42 q34 6 36 42z" fill="#312e81" stroke="${OL}" stroke-width="3"/>${orb(60, 50, 30, '#e2e8f0', crater([[46, 40, 5], [72, 62, 6]]))}<path d="M60 20 a30 30 0 0 1 0 60 a22 30 0 0 0 0 -60z" fill="#7f1d1d" opacity=".55"/><path d="M38 24 l6 -16 l8 10 l8 -14 l8 14 l8 -10 l6 16z" fill="url(#eg-tsukikage)" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${evil(50, 11, '#f87171')}${grin(64, 11)}`, { aura: '#ef4444' }),
  'uchu|木星の暴君ジュピタ': sprite('jupita', `${orb(60, 62, 44, '#fdba74')}<g stroke="#9a3412" stroke-width="5" fill="none" opacity=".55"><path d="M18 46 q42 -8 84 0"/><path d="M16 66 q44 8 88 0"/><path d="M22 86 q38 6 76 0"/></g><ellipse cx="80" cy="80" rx="12" ry="7" fill="#dc2626" stroke="${OL}" stroke-width="2"/><path d="M30 26 l-6 -20 l16 12 M90 26 l6 -20 l-16 12" fill="#7c2d12" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${evil(54, 13, '#fde047')}${grin(68, 13)}`, { aura: '#f97316' }),
  'uchu|燃える太陽獣フレアオン': sprite('flareon', `<g fill="#f97316" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round">${Array.from({ length: 12 }, (_, i) => { const a = (i * 30) * Math.PI / 180, b = a + 0.26, c = a - 0.26; return `<path d="M${60 + 34 * Math.cos(c)} ${62 + 34 * Math.sin(c)} L${60 + 54 * Math.cos(a)} ${62 + 54 * Math.sin(a)} L${60 + 34 * Math.cos(b)} ${62 + 34 * Math.sin(b)}z"/>`; }).join('')}</g>${orb(60, 62, 36, '#facc15')}<path d="M20 30 q-10 -10 -4 -24 q8 10 18 10" fill="#ef4444" stroke="${OL}" stroke-width="2.5"/>${evil(58, 12, '#fff7ed')}${grin(72, 13)}`, { aura: '#f97316' }),
  'uchu|ギャラクシードラゴン': sprite('galdragon', `${twinkle()}<path d="M60 62 m-44 0 a44 18 0 1 0 88 0 a44 18 0 1 0 -88 0" fill="#4c1d95" stroke="${OL}" stroke-width="3" transform="rotate(-18 60 62)"/><path d="M24 70 q20 -26 36 -8 q16 18 36 -10" stroke="#c4b5fd" stroke-width="4" fill="none" transform="rotate(-18 60 62)"/><path d="M60 26 q-26 2 -26 30 q0 26 26 28 q26 -2 26 -28 q0 -28 -26 -30z" fill="#7c3aed" stroke="${OL}" stroke-width="3"/><path d="M40 32 l-10 -22 l18 12 M80 32 l10 -22 l-18 12" fill="#ddd6fe" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${evil(52, 11, '#fde047')}${grin(66, 11)}<g fill="#fff"><circle cx="16" cy="96" r="2"/><circle cx="104" cy="34" r="2"/></g>`, { aura: '#8b5cf6' }),
  'uchu|中性子の巨人': sprite('neutron', `${twinkle()}<path d="M60 8 v24 M60 92 v24" stroke="#67e8f9" stroke-width="6" stroke-linecap="round"/><path d="M34 62 q-20 30 -6 46 h64 q14 -16 -6 -46z" fill="#334155" stroke="${OL}" stroke-width="3"/>${orb(60, 54, 26, '#e0f2fe', shine(60, 54, 26))}<g fill="none" stroke="#38bdf8" stroke-width="2"><ellipse cx="60" cy="54" rx="40" ry="10" transform="rotate(25 60 54)"/><ellipse cx="60" cy="54" rx="40" ry="10" transform="rotate(-25 60 54)"/></g>${evil(52, 10, '#0ea5e9')}${grin(64, 10)}`, { aura: '#38bdf8' }),
  'uchu|デブリキング': sprite('debking', `${twinkle()}<path d="M20 108 l8 -48 h64 l8 48z" fill="#64748b" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2.5"><rect x="12" y="62" width="18" height="12" fill="#2563eb" transform="rotate(-20 21 68)"/><rect x="88" y="70" width="20" height="10" fill="#2563eb" transform="rotate(15 98 75)"/><circle cx="100" cy="100" r="6" fill="#94a3b8"/><path d="M14 96 l10 -4 l2 8z" fill="#cbd5e1"/></g>${orb(60, 46, 24, '#94a3b8')}<path d="M38 26 l6 -14 l8 8 l8 -12 l8 12 l8 -8 l6 14z" fill="url(#eg-debking)" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${evil(46, 10, '#ef4444')}${grin(58, 10)}`, { aura: '#64748b' }),
  // ----- レア -----
  'uchu|金の流れ星': gold('goldmeteor', `<path d="M24 92 l50 -40" stroke="#fde68a" stroke-width="10" stroke-linecap="round" opacity=".6"/><path d="M80 18 l9 19 l21 3 l-15 14 l4 21 l-19 -10 l-19 10 l4 -21 l-15 -14 l21 -3z" fill="url(#eg-goldmeteor)" stroke="${OL}" stroke-width="3" stroke-linejoin="round" transform="translate(-14 10)"/>${smug(60, 6)}`),
});

Object.assign(ENEMY_ART, {
  // ----- 宇宙知識：ステージ専用 -----
  'uchu|うさぎもちつき': sprite('mochi', `${twinkle()}<path d="M44 40 q-6 -30 4 -32 q8 2 4 32 M72 40 q2 -30 12 -30 q8 4 -4 32" fill="#f1f5f9" stroke="${OL}" stroke-width="2.5"/><ellipse cx="60" cy="62" rx="26" ry="24" fill="#f1f5f9" stroke="${OL}" stroke-width="3"/><path d="M84 54 l20 -20" stroke="#92400e" stroke-width="6" stroke-linecap="round"/><rect x="96" y="22" width="16" height="12" rx="3" fill="#a16207" stroke="${OL}" stroke-width="2" transform="rotate(-45 104 28)"/><path d="M30 92 h40 l-6 16 h-28z" fill="#78350f" stroke="${OL}" stroke-width="2.5"/><ellipse cx="50" cy="92" rx="16" ry="5" fill="#fff" stroke="${OL}" stroke-width="2"/>${evil(60, 9, '#f87171')}<path d="M56 70 q4 3 8 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'uchu|満ち欠けカメレオン': sprite('chameleon', `${twinkle()}<path d="M20 70 q0 -26 30 -28 q34 0 40 22 q-4 22 -36 24 q-26 0 -34 -18z" fill="#4ade80" stroke="${OL}" stroke-width="3"/><path d="M50 42 a22 22 0 0 1 0 44 a12 22 0 0 0 0 -44z" fill="#1e293b" opacity=".45"/><path d="M90 66 q16 6 14 22 q-8 6 -14 -2 q6 -6 0 -10" fill="none" stroke="${OL}" stroke-width="3"/><circle cx="36" cy="58" r="9" fill="#fef08a" stroke="${OL}" stroke-width="2.5"/><circle cx="38" cy="58" r="3" fill="${OL}"/><path d="M24 74 q8 4 16 0" stroke="${OL}" stroke-width="2.4" fill="none"/>${legs2(90)}`),
  'uchu|金の満月': gold('goldmoon', `${orb(60, 60, 36, 'url(#eg-goldmoon)', crater([[44, 46, 6], [76, 72, 7], [48, 80, 4]]))}${smug(58, 10)}`),
  'uchu|日食かくれんぼ': sprite('nisshoku', `<g stroke="#fde68a" stroke-width="3" opacity=".9">${Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<path d="M${60 + 38 * Math.cos(a)} ${60 + 38 * Math.sin(a)} L${60 + 52 * Math.cos(a)} ${60 + 52 * Math.sin(a)}"/>`; }).join('')}</g><circle cx="60" cy="60" r="36" fill="#fef3c7" opacity=".6"/>${orb(60, 60, 32, '#111827')}${evil(56, 10, '#fde047')}${grin(70, 9)}`),
  'uchu|オーロラゆらら': sprite('aurora', `${twinkle()}<path d="M6 30 q20 20 36 4 t36 6 t38 -4 v40 q-20 10 -38 0 t-36 4 t-36 -6z" fill="#34d399" stroke="${OL}" stroke-width="2.5" opacity=".9"/><path d="M6 58 q20 12 36 2 t36 4 t38 -2" stroke="#a78bfa" stroke-width="6" fill="none"/><path d="M0 100 h120 v20 h-120z" fill="#e2e8f0"/>${evil(50, 12, '#fff')}${grin(62, 9)}`, { shadow: false }),
  'uchu|金の地球儀': gold('goldglobe', `<path d="M60 96 v14 M44 110 h32" stroke="${OL}" stroke-width="4"/><path d="M28 56 a32 32 0 0 0 64 0" fill="none" stroke="#92400e" stroke-width="4"/>${orb(60, 56, 26, 'url(#eg-goldglobe)', '<path d="M44 44 q8 -4 12 4 q-2 8 6 10 M66 64 q8 -2 10 6" stroke="#92400e" stroke-width="3" fill="none"/>')}${smug(54, 9)}`),
  'uchu|リング泥棒': sprite('ringthief', `${twinkle()}${orb(48, 64, 22, '#fcd34d')}<path d="M36 50 q12 -10 24 0" stroke="${OL}" stroke-width="2" fill="none"/><rect x="34" y="56" width="28" height="8" fill="${OL}"/><circle cx="42" cy="60" r="2" fill="#fff"/><circle cx="54" cy="60" r="2" fill="#fff"/><path d="M40 74 q8 4 16 0" stroke="${OL}" stroke-width="2.4" fill="none"/><path d="M72 66 q14 -10 30 -6" stroke="${OL}" stroke-width="3" fill="none"/><ellipse cx="100" cy="52" rx="14" ry="5" fill="none" stroke="#fde68a" stroke-width="5" transform="rotate(-20 100 52)"/>${legs2(86)}`),
  'uchu|火星のさび男': sprite('sabio', `${twinkle()}${orb(60, 60, 32, '#dc2626', crater([[46, 46, 5], [74, 70, 6]]))}<g fill="#92400e" opacity=".7"><circle cx="40" cy="70" r="4"/><circle cx="78" cy="44" r="3"/><circle cx="70" cy="84" r="3"/></g><path d="M86 34 l10 -8 M88 42 l12 -2" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>${evil(56, 11, '#fde047')}${grin(70, 10)}${legs2(92)}`),
  'uchu|金の土星': gold('goldsaturn', `${ringAround(60, 62, 50, 12, '#fde68a', true)}${orb(60, 58, 26, 'url(#eg-goldsaturn)')}<path d="M10 62 a50 12 0 0 0 100 0" fill="none" stroke="#fde68a" stroke-width="7"/><path d="M10 62 a50 12 0 0 0 100 0" fill="none" stroke="${OL}" stroke-width="1.5"/>${smug(54, 9)}`),
  'uchu|ほうき星ほっぺ': sprite('houki', `${twinkle([[10, 100], [100, 100], [104, 20], [14, 16]])}<path d="M74 54 q-30 -10 -66 -40 q20 30 24 40 q-16 4 -28 14 q30 0 70 0z" fill="#bae6fd" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round" opacity=".9"/>${orb(80, 60, 22, '#e0f2fe', shine(80, 60, 22))}<g transform="translate(20 2)">${evil(56, 8)}</g><circle cx="88" cy="70" r="4" fill="#f9a8d4"/><circle cx="72" cy="70" r="4" fill="#f9a8d4"/><path d="M76 72 q4 3 8 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'uchu|流れ星ぼうや': sprite('nagare', `${twinkle()}<path d="M14 100 l44 -40" stroke="#fde68a" stroke-width="12" stroke-linecap="round" opacity=".5"/><path d="M70 22 l9 19 l21 3 l-15 14 l4 21 l-19 -10 l-19 10 l4 -21 l-15 -14 l21 -3z" fill="#fef08a" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g transform="translate(10 -4)">${evil(54, 7)}${grin(64, 6)}</g>`, { shadow: false }),
  'uchu|金のハレー彗星': gold('goldhalley', `<path d="M70 58 q-30 -6 -62 -36 q16 26 18 34 q-14 4 -24 14 q30 0 68 -2z" fill="#fde68a" stroke="${OL}" stroke-width="2.5" opacity=".9"/>${orb(78, 60, 22, 'url(#eg-goldhalley)')}<text x="78" y="96" text-anchor="middle" font-size="10" font-weight="900" fill="#92400e">76年</text><g transform="translate(18 2)">${smug(56, 7)}</g>`),
  'uchu|赤色きょじん': sprite('redgiant', `${twinkle()}${orb(60, 60, 46, '#f87171', shine(60, 60, 46))}<circle cx="60" cy="60" r="38" fill="#ef4444" opacity=".35"/>${evil(54, 14, '#fef9c3')}${grin(72, 14)}`, { aura: '#fca5a5' }),
  'uchu|白色わいせい': sprite('whitedwarf', `${twinkle()}<circle cx="60" cy="70" r="30" fill="#f1f5f9" opacity=".25"/>${orb(60, 72, 14, '#f8fafc', shine(60, 72, 14))}<g transform="translate(0 16)">${evil(54, 5, '#60a5fa')}</g><path d="M56 82 q4 2 8 0" stroke="${OL}" stroke-width="2" fill="none"/><text x="60" y="40" text-anchor="middle" font-size="10" font-weight="900" fill="#e0e7ff">ちいさいけど重い</text>`),
  'uchu|金の恒星': gold('goldstar', `<g stroke="#fde68a" stroke-width="4" stroke-linecap="round">${[0, 60, 120, 180, 240, 300].map((a) => `<path d="M${60 + 34 * Math.cos(a * Math.PI / 180)} ${60 + 34 * Math.sin(a * Math.PI / 180)} l${10 * Math.cos(a * Math.PI / 180)} ${10 * Math.sin(a * Math.PI / 180)}"/>`).join('')}</g>${orb(60, 60, 28, 'url(#eg-goldstar)')}${smug(58, 9)}`),
  'uchu|星座まいご': sprite('seizamaigo', `${twinkle()}<g stroke="#93c5fd" stroke-width="2" fill="none" stroke-dasharray="3 3"><path d="M16 30 L40 22 L62 38 L86 26 L104 48 M62 38 L56 64"/></g><g fill="#fef08a" stroke="${OL}" stroke-width="1.5">${[[16, 30], [40, 22], [62, 38], [86, 26], [104, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>${orb(56, 80, 20, '#fde047')}<text x="80" y="80" font-size="20" font-weight="900" fill="#fde047" stroke="${OL}" stroke-width="1">?</text><g transform="translate(-4 24)">${evil(56, 7)}</g><path d="M50 90 q6 -3 12 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'uchu|北極星ぐるぐる': sprite('polaris', `<g fill="none" stroke="#c7d2fe" stroke-width="2" opacity=".7"><circle cx="60" cy="58" r="20"/><circle cx="60" cy="58" r="32"/><circle cx="60" cy="58" r="44" stroke-dasharray="6 6"/></g><path d="M60 38 l6 12 l14 2 l-10 10 l2 14 l-12 -7 l-12 7 l2 -14 l-10 -10 l14 -2z" fill="#fef08a" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M52 56 q2 -3 4 0 M64 56 q2 -3 4 0" stroke="${OL}" stroke-width="2" fill="none"/><path d="M56 64 q4 3 8 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'uchu|金の織姫': gold('goldorihime', `<path d="M32 108 q4 -40 28 -46 q24 6 28 46z" fill="url(#eg-goldorihime)" stroke="${OL}" stroke-width="3"/><path d="M20 70 q40 -14 80 6" stroke="#bae6fd" stroke-width="5" fill="none"/>${orb(60, 46, 18, '#fde68a')}<path d="M42 38 q18 -22 36 0" fill="#1e293b" stroke="${OL}" stroke-width="2"/>${smug(46, 6)}`),
  'uchu|アンドロメダの使者': sprite('andromeda', `${twinkle()}<g transform="rotate(-30 60 56)"><ellipse cx="60" cy="56" rx="50" ry="16" fill="#c4b5fd" stroke="${OL}" stroke-width="2.5" opacity=".85"/><ellipse cx="60" cy="56" rx="30" ry="9" fill="#a78bfa"/></g>${orb(60, 56, 14, '#fef3c7')}<path d="M40 98 q20 -26 40 0" fill="#6d28d9" stroke="${OL}" stroke-width="2.5"/><g transform="translate(0 -2)">${evil(56, 6, '#7c3aed')}</g><text x="60" y="112" text-anchor="middle" font-size="9" font-weight="900" fill="#e0e7ff">250万光年</text>`),
  'uchu|マゼラン海賊': sprite('magellan', `${twinkle()}<path d="M22 86 h76 l-10 18 h-56z" fill="#92400e" stroke="${OL}" stroke-width="3"/><path d="M60 86 v-56" stroke="${OL}" stroke-width="3"/><path d="M60 32 q28 10 0 46z" fill="#f1f5f9" stroke="${OL}" stroke-width="2.5"/><g fill="#c7d2fe" stroke="${OL}" stroke-width="1.5"><ellipse cx="30" cy="40" rx="12" ry="7"/><ellipse cx="20" cy="62" rx="7" ry="4"/></g><circle cx="44" cy="74" r="10" fill="#fcd34d" stroke="${OL}" stroke-width="2.5"/><path d="M34 70 h20" stroke="${OL}" stroke-width="3"/><path d="M47 70 l-4 6" stroke="${OL}" stroke-width="2"/><circle cx="40" cy="74" r="1.6" fill="${OL}"/>`),
  'uchu|金の天の川': gold('goldmilky', `<path d="M6 92 q30 -30 54 -34 q26 -4 54 -40" stroke="url(#eg-goldmilky)" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M6 92 q30 -30 54 -34 q26 -4 54 -40" stroke="${OL}" stroke-width="2" fill="none" stroke-dasharray="2 10"/>${smug(58, 9)}`),
  'uchu|ボイジャーまいご': sprite('voyager', `${twinkle()}<path d="M60 40 v34" stroke="${OL}" stroke-width="3"/><path d="M34 34 a26 12 0 0 0 52 0z" fill="#e2e8f0" stroke="${OL}" stroke-width="3"/><rect x="48" y="58" width="24" height="18" rx="2" fill="#94a3b8" stroke="${OL}" stroke-width="2.5"/><circle cx="60" cy="67" r="6" fill="#fbbf24" stroke="${OL}" stroke-width="2"/><path d="M72 66 h38 M48 70 l-28 22" stroke="${OL}" stroke-width="2.5"/>${evil(28, 8)}<text x="92" y="104" font-size="18" font-weight="900" fill="#fde047" stroke="${OL}" stroke-width=".8">?</text>`),
  'uchu|ボイド空洞': sprite('void', `<g fill="#c7d2fe">${[[10, 20], [30, 10], [100, 14], [112, 40], [108, 96], [12, 100], [20, 60], [96, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g><circle cx="60" cy="60" r="40" fill="#020617" stroke="#6366f1" stroke-width="3" stroke-dasharray="8 5"/>${evil(54, 12, '#818cf8')}<ellipse cx="60" cy="74" rx="10" ry="6" fill="#1e1b4b" stroke="#6366f1" stroke-width="2"/>`, { shadow: false }),
  'uchu|金の望遠鏡': gold('goldscope', `<g transform="rotate(-30 60 60)"><rect x="20" y="48" width="70" height="22" rx="4" fill="url(#eg-goldscope)" stroke="${OL}" stroke-width="3"/><rect x="88" y="44" width="12" height="30" rx="2" fill="#b45309" stroke="${OL}" stroke-width="2.5"/></g><path d="M56 74 l-14 34 M60 74 l14 34" stroke="${OL}" stroke-width="3"/>${smug(54, 8)}`),
  'uchu|ビッグバンばくはつ': sprite('bigbang', `<path d="M60 8 l10 26 l26 -16 l-10 28 l30 4 l-26 16 l22 22 l-30 -2 l4 30 l-22 -20 l-14 26 l-6 -28 l-28 12 l14 -26 l-28 -10 l28 -10 l-18 -24 l28 6z" fill="#facc15" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="62" r="20" fill="#fb923c" stroke="${OL}" stroke-width="2.5"/>${evil(58, 8, '#fff')}${grin(70, 8)}`, { shadow: false }),
  'uchu|宇宙背景ノイズ': sprite('cmbnoise', `${twinkle()}<rect x="22" y="36" width="76" height="56" rx="10" fill="#475569" stroke="${OL}" stroke-width="3"/><rect x="32" y="44" width="40" height="40" rx="4" fill="#0f172a"/><g fill="#94a3b8">${Array.from({ length: 18 }, (_, i) => `<rect x="${34 + (i * 7) % 36}" y="${46 + ((i * 11) % 36)}" width="3" height="2"/>`).join('')}</g><circle cx="86" cy="54" r="5" fill="#cbd5e1" stroke="${OL}" stroke-width="2"/><circle cx="86" cy="74" r="5" fill="#cbd5e1" stroke="${OL}" stroke-width="2"/><path d="M40 36 l-12 -20 M80 36 l10 -20" stroke="${OL}" stroke-width="2.5"/><g transform="translate(-8 8)">${evil(56, 8, '#4ade80')}</g>`),
  'uchu|金のブラックホール': gold('goldbh', `<ellipse cx="60" cy="62" rx="50" ry="14" fill="none" stroke="url(#eg-goldbh)" stroke-width="10"/>${orb(60, 60, 24, '#0f172a')}<path d="M10 62 a50 14 0 0 0 100 0" fill="none" stroke="url(#eg-goldbh)" stroke-width="10"/><g transform="translate(0 2)">${smug(56, 8).replace(/stroke="#1f2937"/g, 'stroke="#fde68a"')}</g>`),
  'uchu|パルサーちかちか': sprite('pulsar', `${twinkle()}<path d="M60 58 l-30 -50 h20z M60 58 l30 50 h-20z" fill="#a5f3fc" opacity=".8" stroke="${OL}" stroke-width="2"/>${orb(60, 58, 16, '#e0f2fe')}${evil(56, 6, '#0ea5e9')}<path d="M56 64 q4 3 8 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'uchu|重力波ゆらし': sprite('gwave', `${twinkle()}<g fill="none" stroke="#818cf8" stroke-width="3">${[20, 32, 44].map((r) => `<circle cx="60" cy="60" r="${r}" stroke-dasharray="10 6"/>`).join('')}</g>${orb(50, 60, 10, '#1e1b4b')}${orb(70, 60, 10, '#1e1b4b')}<g transform="translate(0 -24)">${evil(56, 8)}</g>${grin(90, 8)}`, { shadow: false }),
  'uchu|金の重力波': gold('goldgw', `<path d="M6 60 q9 -24 18 0 t18 0 t18 0 t18 0 t18 0 t18 0" stroke="url(#eg-goldgw)" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M6 60 q9 -24 18 0 t18 0 t18 0 t18 0 t18 0 t18 0" stroke="${OL}" stroke-width="1.5" fill="none"/>${smug(84, 9)}`),
  'uchu|スプートニクぼうや': sprite('sputnik', `${twinkle()}<g stroke="${OL}" stroke-width="2.5" stroke-linecap="round"><path d="M42 72 l-30 34 M50 78 l-22 30 M78 72 l30 34 M70 78 l22 30"/></g>${orb(60, 58, 24, '#e2e8f0', shine(60, 58, 24))}<path d="M36 58 h48" stroke="#94a3b8" stroke-width="2"/>${evil(52, 8)}<path d="M54 66 q6 4 12 0" stroke="${OL}" stroke-width="2.2" fill="none"/>`),
  'uchu|無重量ねぐせ': sprite('neguse', `${twinkle()}<g stroke="#92400e" stroke-width="4" stroke-linecap="round" fill="none"><path d="M40 40 q-10 -20 -24 -22 M50 34 q-2 -22 -10 -30 M60 32 v-28 M70 34 q4 -22 12 -28 M80 40 q12 -16 26 -16"/></g>${orb(60, 62, 26, '#fed7aa')}${evil(58, 9)}<path d="M52 72 q8 5 16 0" stroke="${OL}" stroke-width="2.4" fill="none"/>`, { shadow: false }),
  'uchu|金のロケット': gold('goldrocket', `<path d="M60 10 q22 24 20 64 h-40 q-2 -40 20 -64z" fill="url(#eg-goldrocket)" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="44" r="8" fill="#bae6fd" stroke="${OL}" stroke-width="2.5"/><path d="M40 62 l-14 20 h16 M80 62 l14 20 h-16" fill="#b45309" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 76 q10 26 20 0" fill="#fb923c" stroke="${OL}" stroke-width="2"/><g transform="translate(0 6)">${smug(54, 6)}</g>`),
  'uchu|宇宙ごはんこぼし': sprite('gohan', `${twinkle()}<path d="M36 80 q-6 -30 24 -40 q30 10 24 40z" fill="#f8fafc" stroke="${OL}" stroke-width="3"/><path d="M36 80 h48 v10 h-48z" fill="#1e293b" stroke="${OL}" stroke-width="2.5"/><g fill="#f8fafc" stroke="${OL}" stroke-width="1.2">${[[20, 40], [96, 30], [104, 70], [16, 90], [90, 100]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="2.5" transform="rotate(30 ${x} ${y})"/>`).join('')}</g>${evil(62, 8)}${grin(72, 7)}`, { shadow: false }),
  'uchu|宇宙酔いぐるぐる': sprite('uchuyoi', `${twinkle()}<path d="M30 108 q4 -30 30 -34 q26 4 30 34z" fill="#f1f5f9" stroke="${OL}" stroke-width="3"/>${orb(60, 50, 28, '#e0f2fe', '')}<circle cx="60" cy="52" r="20" fill="#bbf7d0" stroke="${OL}" stroke-width="2"/><g fill="none" stroke="${OL}" stroke-width="2"><path d="M48 50 a4 4 0 1 1 4 4 a6 6 0 1 1 -6 -6"/><path d="M68 50 a4 4 0 1 1 4 4 a6 6 0 1 1 -6 -6"/></g><path d="M52 64 q4 -4 8 0 t8 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'uchu|金の宇宙服': gold('goldsuit', `<path d="M30 110 q2 -34 30 -38 q28 4 30 38z" fill="url(#eg-goldsuit)" stroke="${OL}" stroke-width="3"/><rect x="50" y="84" width="20" height="14" rx="3" fill="#92400e" stroke="${OL}" stroke-width="2"/>${orb(60, 48, 26, 'url(#eg-goldsuit)')}<rect x="42" y="38" width="36" height="24" rx="10" fill="#1e3a8a" stroke="${OL}" stroke-width="2.5"/><g transform="translate(0 -6)">${smug(56, 7).replace(/stroke="#1f2937"/g, 'stroke="#fde68a"')}</g>`),
});

// ----- C/C++：第9回（参照・スコープ・オーバーロード・テンプレート）・第10回（クラス） -----
const box = (x, y, w, h, c, r = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${OL}" stroke-width="3"/>`;
const mono = (x, y, t, size = 10, col = OL) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="monospace" font-size="${size}" font-weight="900" fill="${col}">${t}</text>`;
Object.assign(ENEMY_ART, {
  // 値渡しの影：本体と、うしろにうすいコピーの影。交換されるのは影だけ
  'ccpp|値渡しの影': sprite('c9copy', `
<g opacity=".45"><ellipse cx="80" cy="66" rx="24" ry="28" fill="#94a3b8" stroke="${OL}" stroke-width="2.5" stroke-dasharray="5 4"/>${mono(80, 92, 'copy', 8, '#334155')}</g>
<ellipse cx="50" cy="72" rx="26" ry="30" fill="#64748b" stroke="${OL}" stroke-width="3"/>
<path d="M28 60 q-12 -4 -14 -16 M72 60 q8 -10 18 -10" stroke="${OL}" stroke-width="2.5" fill="none"/>
<g transform="translate(-10 8)">${evil(56, 8, '#e2e8f0')}</g>${mono(50, 96, 'a', 12, '#f8fafc')}`),
  // シグネチャかぶり：同じ顔・同じ名札の2枚の仮面。戻り値の型だけちがう
  'ccpp|シグネチャかぶり': sprite('c9sig', `
<g transform="rotate(-10 40 62)"><path d="M18 40 q22 -10 44 0 q2 34 -22 48 q-24 -14 -22 -48z" fill="#f472b6" stroke="${OL}" stroke-width="3"/>${mono(40, 32, 'int', 9)}</g>
<g transform="rotate(10 80 62)"><path d="M58 40 q22 -10 44 0 q2 34 -22 48 q-24 -14 -22 -48z" fill="#a78bfa" stroke="${OL}" stroke-width="3"/>${mono(80, 32, 'double', 9)}</g>
<g transform="rotate(-10 40 62)"><path d="M26 54 q5 -4 10 1 q-5 4 -10 -1z M54 54 q-5 -4 -10 1 q5 4 10 -1z" fill="#fde047" stroke="${OL}" stroke-width="2"/><circle cx="31" cy="54" r="1.5" fill="${OL}"/><circle cx="49" cy="54" r="1.5" fill="${OL}"/></g>
<g transform="rotate(10 80 62)"><path d="M66 54 q5 -4 10 1 q-5 4 -10 -1z M94 54 q-5 -4 -10 1 q5 4 10 -1z" fill="#fde047" stroke="${OL}" stroke-width="2"/><circle cx="71" cy="54" r="1.5" fill="${OL}"/><circle cx="89" cy="54" r="1.5" fill="${OL}"/></g>
<path d="M32 74 q8 6 16 0 M72 74 q8 6 16 0" stroke="${OL}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
${mono(60, 108, 'sum(int,int)', 9, '#be185d')}`),
  // セミコロン抜けクラス：レンガの壁（class）の右下に ; が抜けた穴
  'ccpp|セミコロン抜けクラス': sprite('c10semi', `
<g stroke="${OL}" stroke-width="2.5">${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${20 + c * 27 + (r % 2 ? 13 : 0)}" y="${36 + r * 16}" width="27" height="16" fill="${(r + c) % 2 ? '#f97316' : '#fb923c'}"/>`).join('')).join('')}</g>
<rect x="84" y="84" width="22" height="18" fill="#1f2937" stroke="${OL}" stroke-width="2"/>${mono(95, 98, ';', 14, '#ef4444')}
${mono(50, 30, 'class {', 11, '#9a3412')}${evil(56, 11, '#fef08a')}${grin(70, 10)}`),
  // privateのぞき：鍵穴から片目でのぞく小さな泥棒
  'ccpp|privateのぞき': sprite('c10peek', `
${box(26, 30, 60, 74, '#475569', 8)}<circle cx="56" cy="58" r="9" fill="#0f172a"/><path d="M50 62 h12 l-3 18 h-6z" fill="#0f172a"/>
${mono(56, 98, 'private', 9, '#cbd5e1')}
<circle cx="94" cy="60" r="18" fill="#fcd34d" stroke="${OL}" stroke-width="3"/><path d="M76 56 q18 -8 36 0 v6 h-36z" fill="#111827"/>
<circle cx="88" cy="58" r="3" fill="#fff" stroke="${OL}" stroke-width="1.5"/><circle cx="88" cy="58" r="1.4" fill="${OL}"/>
<path d="M86 70 q6 3 10 -1" stroke="${OL}" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  // 多重定義の双子（ボス）：同じ名前を背負った双子の魔物が、リンクの鎖で引っぱり合う
  'ccpp|多重定義の双子': sprite('c9odr', `
<path d="M40 64 h40" stroke="#94a3b8" stroke-width="6" stroke-dasharray="8 4"/>
${[34, 86].map((x, i) => `<g><path d="M${x - 20} 108 q-2 -46 ${20} -54 q22 8 20 54z" fill="${i ? '#7c3aed' : '#dc2626'}" stroke="${OL}" stroke-width="3"/>
<path d="M${x - 14} 40 l-6 -16 l14 10 M${x + 14} 40 l6 -16 l-14 10" fill="#fde047" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="${x}" cy="46" r="16" fill="${i ? '#a78bfa' : '#f87171'}" stroke="${OL}" stroke-width="3"/>
<path d="M${x - 10} 43 q4 -3 8 1 q-4 3 -8 -1z M${x + 10} 43 q-4 -3 -8 1 q4 3 8 -1z" fill="#fef08a" stroke="${OL}" stroke-width="1.6"/>
<path d="M${x - 7} 53 l3 3 l3 -3 l3 3 l3 -3" stroke="${OL}" stroke-width="2" fill="none"/>
${mono(x, 86, 'int x;', 8, '#fff')}</g>`).join('')}
<circle cx="60" cy="64" r="8" fill="#ef4444" stroke="${OL}" stroke-width="2"/>${mono(60, 68, '!', 11, '#fff')}`, { aura: '#a855f7' }),
  // カプセル破りの魔王（ボス）：割れたカプセルからはみ出す角の魔王。手には残高のコイン
  'ccpp|カプセル破りの魔王': sprite('c10boss', `
<path d="M24 84 q0 -28 36 -28 q36 0 36 28 v14 q0 10 -10 10 h-52 q-10 0 -10 -10z" fill="#e5e7eb" stroke="${OL}" stroke-width="3"/>
<path d="M24 84 l12 -6 l8 8 l10 -10 l10 10 l10 -8 l12 6" fill="none" stroke="${OL}" stroke-width="2.5"/>
<path d="M30 56 q-2 -40 30 -42 q32 2 30 42z" fill="#7f1d1d" stroke="${OL}" stroke-width="3"/>
<path d="M36 28 l-12 -18 l20 10 M84 28 l12 -18 l-20 10" fill="#fbbf24" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
${evil(40, 11, '#fde047')}${grin(50, 12)}
<g transform="translate(98 74)"><circle r="12" fill="#facc15" stroke="${OL}" stroke-width="2.5"/>${mono(0, 4, '¥', 12, '#92400e')}</g>
<path d="M86 70 q6 -2 10 0" stroke="${OL}" stroke-width="3"/>${mono(60, 98, 'private', 10, '#dc2626')}`, { aura: '#ef4444' }),
  // ----- ステージ専用（第9回） -----
  'ccpp|参照つけ忘れ': sprite('c9noref', `
<path d="M20 70 q0 -18 18 -18 h14" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M20 70 q0 -18 18 -18 h14" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/>
<path d="M100 70 q0 18 -18 18 h-14" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M100 70 q0 18 -18 18 h-14" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/>
<circle cx="60" cy="70" r="18" fill="#0ea5e9" stroke="${OL}" stroke-width="3"/>${evil(66, 7, '#fff')}
${mono(60, 36, 'int x', 12, '#0369a1')}<path d="M80 26 l8 8 M88 26 l-8 8" stroke="#ef4444" stroke-width="3"/>${mono(84, 46, '&', 10, '#ef4444')}`),
  'ccpp|const破り': sprite('c9const', `
<path d="M60 22 l34 12 v26 q0 30 -34 44 q-34 -14 -34 -44 v-26z" fill="#22c55e" stroke="${OL}" stroke-width="3"/>
<path d="M60 22 l-6 30 l10 10 l-8 22" stroke="${OL}" stroke-width="3" fill="none"/>${mono(60, 98, 'const', 10, '#14532d')}
${evil(56, 14, '#fef08a')}${grin(70, 10)}`),
  'ccpp|金の参照': gold('c9goldref', `
<ellipse cx="60" cy="62" rx="26" ry="34" fill="url(#eg-c9goldref)" stroke="${OL}" stroke-width="3"/><ellipse cx="60" cy="62" rx="18" ry="25" fill="#fffbeb" stroke="#b45309" stroke-width="2"/>
<rect x="54" y="96" width="12" height="14" fill="#b45309" stroke="${OL}" stroke-width="2"/>${smug(56, 6)}${mono(60, 84, 'int&', 9, '#92400e')}`),
  'ccpp|隠蔽ゴースト': sprite('c9hide', `
<path d="M34 100 q-6 -56 26 -62 q32 6 26 62 l-7 -8 l-6 9 l-7 -9 l-6 9 l-7 -9 l-6 9z" fill="#ddd6fe" fill-opacity=".85" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<g opacity=".5">${mono(92, 36, 'x', 14, '#6d28d9')}</g>${mono(60, 86, 'x', 16, '#4c1d95')}
${evil(58, 9, '#a78bfa')}<path d="M18 30 q6 -6 12 0" stroke="${OL}" stroke-width="2" fill="none"/>${mono(26, 24, '::', 10, '#7c3aed')}`),
  'ccpp|テンプレート迷い': sprite('c9tmpl', `
<path d="M40 20 q40 20 0 40 q-40 20 0 40 M80 20 q-40 20 0 40 q40 20 0 40" fill="none" stroke="${OL}" stroke-width="7"/>
<path d="M40 20 q40 20 0 40 q-40 20 0 40" fill="none" stroke="#f472b6" stroke-width="4"/><path d="M80 20 q-40 20 0 40 q40 20 0 40" fill="none" stroke="#38bdf8" stroke-width="4"/>
<circle cx="60" cy="60" r="15" fill="#fde68a" stroke="${OL}" stroke-width="3"/>${evil(58, 5, '#fff')}
${mono(22, 64, 'int', 9, '#be185d')}${mono(100, 64, 'double', 8, '#0369a1')}${mono(60, 114, '?', 12, '#ef4444')}`),
  'ccpp|金のテンプレート': gold('c9goldtmpl', `
<path d="M24 92 l36 -62 l36 62z" fill="url(#eg-c9goldtmpl)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M38 84 h44" stroke="#92400e" stroke-width="2"/>${mono(60, 80, '&lt;Type&gt;', 9, '#78350f')}${smug(62, 7)}`),
  // ----- ステージ専用（第10回） -----
  'ccpp|コンストラクタ忘れ': sprite('c10ctor', `
<path d="M24 104 v-48 h20 v-14 h32 v14 h20 v48z" fill="#facc15" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<path d="M90 18 v26 M90 18 h-30" stroke="${OL}" stroke-width="3"/><path d="M60 18 v10" stroke="${OL}" stroke-width="2"/><rect x="54" y="28" width="12" height="8" fill="#f97316" stroke="${OL}" stroke-width="2"/>
<g fill="#1f2937">${[[34, 66], [52, 66], [70, 66], [86, 66]].map(([x, y]) => `<rect x="${x - 4}" y="${y}" width="8" height="8"/>`).join('')}</g>
${evil(84, 12, '#fff')}${mono(60, 54, 'Account()', 8, '#78350f')}`),
  'ccpp|ドット迷子': sprite('c10dot', `
${[[30, 40], [86, 34], [94, 88], [24, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#1f2937"/>`).join('')}
<circle cx="60" cy="66" r="26" fill="#334155" stroke="${OL}" stroke-width="3"/><circle cx="52" cy="58" r="6" fill="#64748b"/>
${evil(64, 9, '#fde047')}<path d="M52 78 q8 -4 16 0" stroke="#e2e8f0" stroke-width="2" fill="none"/>${mono(60, 112, 'suzuki ? name', 8, '#475569')}`),
  'ccpp|金のインスタンス': gold('c10goldobj', `
<path d="M22 50 l38 -22 l38 22z" fill="url(#eg-c10goldobj)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<rect x="26" y="50" width="68" height="8" fill="#f59e0b" stroke="${OL}" stroke-width="2.5"/>
<g stroke="${OL}" stroke-width="2.5" fill="url(#eg-c10goldobj)"><rect x="32" y="58" width="10" height="36"/><rect x="55" y="58" width="10" height="36"/><rect x="78" y="58" width="10" height="36"/></g>
<rect x="22" y="94" width="76" height="10" fill="#d97706" stroke="${OL}" stroke-width="2.5"/><circle cx="60" cy="42" r="0"/>${smug(76, 7)}`),
  'ccpp|アロー逆走': sprite('c10arrow', `
<path d="M96 60 h-56 l12 -14 M40 60 l12 14" fill="none" stroke="${OL}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M96 60 h-56 l12 -14 M40 60 l12 14" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="88" cy="60" r="16" fill="#f87171" stroke="${OL}" stroke-width="3"/><path d="M80 56 q4 -3 7 1 M96 56 q-4 -3 -7 1" stroke="${OL}" stroke-width="2" fill="none"/><circle cx="84" cy="58" r="1.6" fill="${OL}"/><circle cx="92" cy="58" r="1.6" fill="${OL}"/>
<path d="M82 66 q6 4 12 0" stroke="${OL}" stroke-width="2" fill="none"/>${mono(60, 98, 'p-&gt;', 12, '#b91c1c')}`),
  'ccpp|ヘッダusing': sprite('c10hdr', `
<path d="M30 26 h50 l14 14 v68 h-64z" fill="#fef3c7" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M80 26 v14 h14" fill="#fde68a" stroke="${OL}" stroke-width="2.5"/>
${mono(56, 44, '.h', 11, '#92400e')}<path d="M40 86 q-4 14 -14 18 M60 92 q0 10 -6 16 M78 88 q6 10 16 12" stroke="#a855f7" stroke-width="5" fill="none" stroke-linecap="round"/>
${mono(62, 84, 'using std', 8, '#7e22ce')}${evil(62, 10, '#fde047')}`),
  'ccpp|金のカプセル': gold('c10goldcap', `
<g transform="rotate(-30 60 62)"><path d="M28 62 a16 16 0 0 1 16 -16 h16 v32 h-16 a16 16 0 0 1 -16 -16z" fill="url(#eg-c10goldcap)" stroke="${OL}" stroke-width="3"/>
<path d="M60 46 h16 a16 16 0 0 1 0 32 h-16z" fill="#fff7ed" stroke="${OL}" stroke-width="3"/></g>${smug(58, 8)}`),
});

// ----- データベース 第9回（テーブルの作成・支援機能）・ソフトウェア設計 第9回（アクティビティ図） -----
const grid = (x, y, cols, rows, cw, ch, fill = '#fff') => `<g stroke="${OL}" stroke-width="2">${Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => `<rect x="${x + c * cw}" y="${y + r * ch}" width="${cw}" height="${ch}" fill="${r === 0 ? '#cbd5e1' : fill}"/>`).join('')).join('')}</g>`;
const dia = (x, y, s, c) => `<path d="M${x} ${y - s} L${x + s * 1.3} ${y} L${x} ${y + s} L${x - s * 1.3} ${y}Z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`;
Object.assign(ENEMY_ART, {
  // 制約やぶり：鎖を引きちぎる表
  'db|制約やぶり': sprite('d9break', `${grid(28, 40, 3, 4, 22, 14)}
<path d="M16 60 q-8 6 -2 14 M104 60 q8 6 2 14" stroke="#94a3b8" stroke-width="6" fill="none" stroke-linecap="round"/>
<circle cx="14" cy="80" r="6" fill="none" stroke="#64748b" stroke-width="4"/><circle cx="106" cy="80" r="6" fill="none" stroke="#64748b" stroke-width="4"/>
${evil(60, 9, '#fde047')}${grin(74, 10)}${mono(60, 36, 'NOT NULL', 9, '#dc2626')}<path d="M34 30 l52 0" stroke="#dc2626" stroke-width="2.5"/>`),
  // 親なし外部キー：ちぎれたひもの先に迷子の鍵
  'db|親なし外部キー': sprite('d9orphan', `
<path d="M20 30 q20 30 40 20 q14 -8 22 10" stroke="${OL}" stroke-width="5" fill="none"/><path d="M20 30 q20 30 40 20 q14 -8 22 10" stroke="#fbbf24" stroke-width="2.5" fill="none" stroke-dasharray="5 4"/>
<circle cx="82" cy="74" r="18" fill="#f59e0b" stroke="${OL}" stroke-width="3"/><circle cx="82" cy="74" r="6" fill="#fff" stroke="${OL}" stroke-width="2"/>
<path d="M68 86 l-24 22 M52 100 l6 6 M46 94 l6 6" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>
<g transform="translate(18 2)">${evil(64, 6, '#fff')}</g>${mono(40, 104, 'FK=99', 9, '#b45309')}`),
  // ドロップテーブル大王（ボス）：導火線つきの爆弾の体に、王冠と表
  'db|ドロップテーブル大王': sprite('d9boss', `
<circle cx="60" cy="70" r="36" fill="#1f2937" stroke="${OL}" stroke-width="3"/><path d="M84 40 q10 -14 22 -12" stroke="#a16207" stroke-width="4" fill="none"/>
<circle cx="106" cy="28" r="6" fill="#f97316"/><circle cx="106" cy="28" r="3" fill="#fde047"/>
<path d="M34 34 l6 -16 l10 10 l10 -14 l10 14 l10 -10 l6 16z" fill="#facc15" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
${evil(62, 12, '#ef4444')}${grin(76, 14)}${mono(60, 98, 'DROP', 11, '#f87171')}`, { aura: '#ef4444' }),
  // ステージ
  'db|ダブリUNIQUE': sprite('d9uniq', `
${[38, 82].map((x) => `<g><ellipse cx="${x}" cy="72" rx="20" ry="26" fill="#a5b4fc" stroke="${OL}" stroke-width="3"/>${mono(x, 92, 'a@x', 9, '#312e81')}</g>`).join('')}
<g transform="translate(-22 4)">${evil(60, 6, '#fff')}</g><g transform="translate(22 4)">${evil(60, 6, '#fff')}</g>${mono(60, 36, '=', 18, '#4f46e5')}`),
  'db|NULL押し売り': sprite('d9null', `
<path d="M38 40 h44 l-4 64 h-36z" fill="#e0f2fe" fill-opacity=".8" stroke="${OL}" stroke-width="3"/><rect x="34" y="30" width="52" height="12" rx="3" fill="#94a3b8" stroke="${OL}" stroke-width="2.5"/>
${mono(60, 84, 'NULL', 11, '#0369a1')}${evil(64, 9, '#0ea5e9')}`),
  'db|金の主キー': gold('d9goldkey', `
<circle cx="44" cy="60" r="20" fill="url(#eg-d9goldkey)" stroke="${OL}" stroke-width="3"/><circle cx="44" cy="60" r="7" fill="#fffbeb" stroke="${OL}" stroke-width="2"/>
<path d="M64 60 h40 v10 M90 60 v8" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M64 60 h40 v10 M90 60 v8" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>${smug(84, 6)}`),
  'db|カスケード崩し': sprite('d9cascade', `
${grid(20, 24, 2, 2, 20, 12)}${grid(50, 52, 2, 2, 20, 12)}${grid(80, 80, 1, 2, 20, 12)}
<path d="M14 100 q16 -12 30 0 q16 12 30 0 q16 -12 32 0" stroke="#0ea5e9" stroke-width="6" fill="none" stroke-linecap="round"/>
${evil(46, 7, '#fff').replace(/translate/g, 'translate')}${mono(60, 116, 'CASCADE', 9, '#0369a1')}`),
  'db|オルター迷子': sprite('d9alter', `
<circle cx="60" cy="64" r="34" fill="#fde68a" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="64" r="26" fill="#fff" stroke="${OL}" stroke-width="2"/>
<path d="M60 64 l14 -20 l-8 22z" fill="#ef4444" stroke="${OL}" stroke-width="1.5"/><path d="M60 64 l-14 20 l8 -22z" fill="#94a3b8" stroke="${OL}" stroke-width="1.5"/>
${mono(60, 46, 'ADD', 8, '#92400e')}${mono(60, 92, 'DROP', 8, '#92400e')}<g transform="translate(0 -2)">${evil(66, 5, '#fff')}</g>`),
  'db|金の制約': gold('d9goldrule', `
<rect x="18" y="50" width="84" height="22" rx="3" fill="url(#eg-d9goldrule)" stroke="${OL}" stroke-width="3" transform="rotate(-12 60 61)"/>
<g stroke="#92400e" stroke-width="2" transform="rotate(-12 60 61)">${[28, 38, 48, 58, 68, 78, 88].map((x, i) => `<line x1="${x}" y1="50" x2="${x}" y2="${i % 2 ? 58 : 62}"/>`).join('')}</g>${smug(66, 8)}`),
  // ----- 設計 第9回 -----
  'sd|ガードもれ': sprite('s9guard', `
${dia(60, 54, 22, '#c4b5fd')}<path d="M32 54 h-14 v40 M88 54 h14 v40" stroke="${OL}" stroke-width="3" fill="none"/>
${mono(22, 108, '>', 12, '#6d28d9')}${mono(98, 108, '<', 12, '#6d28d9')}
<path d="M60 76 v24" stroke="#ef4444" stroke-width="3" stroke-dasharray="4 3"/><circle cx="60" cy="106" r="6" fill="#ef4444"/>${mono(60, 110, '=', 9, '#fff')}${evil(56, 8, '#fde047')}`),
  'sd|マージまちがい': sprite('s9merge', `
<rect x="18" y="26" width="30" height="16" rx="7" fill="#fef3c7" stroke="${OL}" stroke-width="2.5"/><rect x="72" y="26" width="30" height="16" rx="7" fill="#fef3c7" stroke="${OL}" stroke-width="2.5"/>
<path d="M33 42 v14 l17 12 M87 42 v14 l-17 12" stroke="${OL}" stroke-width="3" fill="none"/>
${dia(60, 76, 16, '#f9a8d4')}${evil(78, 6, '#fff')}<path d="M60 92 v14" stroke="${OL}" stroke-width="3"/>${mono(60, 118, '?', 12, '#be185d')}`),
  'sd|フォーク・ジョイン双頭竜': sprite('s9boss', `
<rect x="20" y="56" width="80" height="9" fill="#111827"/><rect x="20" y="96" width="80" height="9" fill="#111827"/>
<path d="M40 104 q-4 -30 0 -40 M80 104 q4 -30 0 -40" stroke="#16a34a" stroke-width="14" fill="none" stroke-linecap="round"/>
${[34, 86].map((x, i) => `<g><path d="M${x} 56 q${i ? 8 : -8} -22 0 -34" stroke="#16a34a" stroke-width="12" fill="none" stroke-linecap="round"/>
<ellipse cx="${x}" cy="22" rx="16" ry="12" fill="#22c55e" stroke="${OL}" stroke-width="3"/><path d="M${x - 10} 12 l-4 -10 M${x + 10} 12 l4 -10" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
<path d="M${x - 8} 20 q3 -3 6 1 M${x + 8} 20 q-3 -3 -6 1" stroke="${OL}" stroke-width="2" fill="#fde047"/><path d="M${x - 6} 28 l3 2 l3 -2 l3 2" stroke="${OL}" stroke-width="1.8" fill="none"/></g>`).join('')}
${mono(60, 118, 'fork / join', 9, '#14532d')}`, { aura: '#22c55e' }),
  'sd|名詞アクション': sprite('s9noun', `
<rect x="18" y="42" width="84" height="40" rx="18" fill="#fee2e2" stroke="${OL}" stroke-width="3"/>${mono(60, 68, '在庫', 15, '#991b1b')}
<path d="M86 34 l10 -10 M90 38 l12 -4" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>${evil(58, 9, '#fff').replace(/58/g, '58')}${mono(60, 100, '〜する?', 9, '#b91c1c')}`),
  'sd|開始ノード逆流': sprite('s9back', `
<circle cx="60" cy="42" r="18" fill="#111827"/>${evil(42, 6, '#fde047')}
<path d="M100 104 q2 -50 -20 -58" stroke="${OL}" stroke-width="5" fill="none"/><path d="M100 104 q2 -50 -20 -58" stroke="#f97316" stroke-width="2.5" fill="none"/>
<path d="M88 40 l-8 6 l10 6" stroke="#f97316" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M78 70 l16 16 M94 70 l-16 16" stroke="#ef4444" stroke-width="3"/>`),
  'sd|金のアクション': gold('s9goldact', `
<rect x="16" y="42" width="88" height="40" rx="18" fill="url(#eg-s9goldact)" stroke="${OL}" stroke-width="3"/>${mono(60, 98, '〜する', 10, '#92400e')}${smug(60, 8)}`),
  'sd|パーティション迷子': sprite('s9lane', `
<rect x="10" y="22" width="100" height="88" fill="#fff" stroke="${OL}" stroke-width="2.5"/><path d="M43 22 v88 M76 22 v88 M10 36 h100" stroke="${OL}" stroke-width="2"/>
${mono(26, 33, 'A', 9)}${mono(60, 33, 'B', 9)}${mono(93, 33, 'C', 9)}
<rect x="30" y="58" width="60" height="26" rx="12" fill="#a7f3d0" stroke="${OL}" stroke-width="2.5"/>${evil(70, 5, '#fff')}${mono(60, 102, '?', 12, '#059669')}`),
  'sd|抽象度ちぐはぐ': sprite('s9mix', `
<rect x="16" y="30" width="54" height="40" rx="10" fill="#fde68a" stroke="${OL}" stroke-width="3"/><rect x="58" y="62" width="22" height="12" rx="5" fill="#93c5fd" stroke="${OL}" stroke-width="2"/>
<rect x="84" y="62" width="22" height="12" rx="5" fill="#93c5fd" stroke="${OL}" stroke-width="2"/><rect x="70" y="80" width="22" height="12" rx="5" fill="#93c5fd" stroke="${OL}" stroke-width="2"/>
${evil(46, 8, '#fff').replace(/cx="60"/g, 'cx="43"')}${mono(44, 104, '大', 12, '#92400e')}${mono(86, 106, '小', 9, '#1d4ed8')}`),
  'sd|金のジョイン': gold('s9goldjoin', `
<path d="M34 24 v38 M60 24 v38 M86 24 v38" stroke="${OL}" stroke-width="3"/><rect x="18" y="62" width="84" height="12" fill="url(#eg-s9goldjoin)" stroke="${OL}" stroke-width="3"/>
<path d="M60 74 v24" stroke="${OL}" stroke-width="3"/>${smug(40, 6)}`),
});

// ===== 太陽系（taiyo）：惑星ごとのボス・回の敵・ステージの敵 =====
const pl = (id, cx, cy, r, c1, c2) => `<defs><radialGradient id="tp-${id}" cx="38%" cy="35%" r="70%"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#tp-${id})" stroke="${OL}" stroke-width="3"/>`;
const frown = (y = 70, w = 10) => `<path d="M${60 - w} ${y + 3} q${w} -7 ${w * 2} 0" stroke="${OL}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
const sat = (x, y, c = '#cbd5e1') => `<g transform="translate(${x} ${y})"><rect x="-7" y="-6" width="14" height="12" rx="2" fill="${c}" stroke="${OL}" stroke-width="2.5"/><rect x="-24" y="-4" width="14" height="8" fill="#1d4ed8" stroke="${OL}" stroke-width="2"/><rect x="10" y="-4" width="14" height="8" fill="#1d4ed8" stroke="${OL}" stroke-width="2"/><path d="M0 -6 v-8" stroke="${OL}" stroke-width="2"/><circle cx="0" cy="-15" r="2.5" fill="#fbbf24"/></g>`;
const crown = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 6 L-19 -10 L-8 -2 L0 -14 L8 -2 L19 -10 L16 6 Z" fill="#facc15" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="0" cy="0" r="2.6" fill="#dc2626"/></g>`;
Object.assign(ENEMY_ART, {
  // ---- どこにでも出る ----
  'taiyo|太陽風ぼうず': sprite('t01', `<path d="M8 50 q20 -10 40 0 M8 64 q24 -10 46 0 M8 78 q20 -10 40 0" stroke="#fb923c" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>${blob('#fdba74', 70, 30, 26).replace(/M30/, 'M40')}${evil(64, 10, '#fff')}${grin(78, 9)}`),
  'taiyo|小惑星ごろた': sprite('t02', `<path d="M24 74 q-6 -30 22 -38 q28 -10 44 10 q16 22 -2 42 q-20 18 -48 6 q-16 -6 -16 -20z" fill="#78716c" stroke="${OL}" stroke-width="3"/>${crater([[40, 56, 6], [80, 84, 7], [70, 50, 4]])}${evil(68, 11, '#fde047')}${frown(80, 9)}`),
  'taiyo|ほうき星テール': sprite('t03', `<path d="M70 52 L118 18 L116 40 L120 54 L74 66z" fill="#93c5fd" opacity=".6"/><path d="M70 58 L118 62 L112 80 L72 70z" fill="#c4b5fd" opacity=".5"/>${orb(52, 64, 22, '#e0f2fe')}${shine(52, 64, 22)}<g transform="translate(-8 4)">${evil(60, 8, '#38bdf8')}</g>`, { aura: '#93c5fd' }),
  'taiyo|天文単位メジャー': sprite('t04', `<rect x="12" y="52" width="96" height="22" rx="4" fill="#fde047" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2">${[22, 34, 46, 58, 70, 82, 94].map((x, i) => `<line x1="${x}" y1="52" x2="${x}" y2="${i % 2 ? 60 : 64}"/>`).join('')}</g>${mono(60, 92, '1 AU', 12, '#92400e')}<circle cx="18" cy="40" r="10" fill="#f97316" stroke="${OL}" stroke-width="2.5"/><circle cx="102" cy="40" r="6" fill="#3b82f6" stroke="${OL}" stroke-width="2"/>${evil(40, 9, '#fff').replace(/fill="#fff"/g, 'fill="#fff"')}`),
  'taiyo|スイングバイ小僧': sprite('t05', `${orb(60, 70, 22, '#a78bfa')}<path d="M10 30 q40 0 46 18 q8 30 50 22" stroke="#f472b6" stroke-width="4" fill="none" stroke-dasharray="6 4"/><g transform="translate(100 70) rotate(-10)"><path d="M-10 0 l14 -6 v12z" fill="#e2e8f0" stroke="${OL}" stroke-width="2"/></g>${evil(68, 8, '#fff')}${grin(80, 8)}`),
  'taiyo|軌道だ円': sprite('t06', `<ellipse cx="60" cy="64" rx="48" ry="26" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 4"/>${orb(44, 64, 12, '#fb923c')}${orb(104, 64, 9, '#38bdf8')}<path d="M30 30 q30 -14 60 0" stroke="${OL}" stroke-width="2" fill="none"/>${evil(60, 16, '#fde047').replace(/60 /g, '60 ')}`),
  'taiyo|金の彗星': gold('t07', `<path d="M66 54 L118 22 L116 44 L120 58 L70 68z" fill="#fde68a" opacity=".7"/>${orb(48, 64, 22, 'url(#eg-t07)')}${smug(62, 8).replace(/60 -/g, '48 -')}`),
  // ---- 第1回 水星 ----
  'taiyo|昼夜の寒暖鬼': sprite('t11', `<path d="M60 26 a36 36 0 0 0 0 72z" fill="#f97316" stroke="${OL}" stroke-width="3"/><path d="M60 26 a36 36 0 0 1 0 72z" fill="#60a5fa" stroke="${OL}" stroke-width="3"/>${mono(40, 94, '430', 9, '#7c2d12')}${mono(80, 94, '−180', 9, '#1e3a8a')}${evil(56, 12, '#fff')}${grin(72, 10)}`),
  'taiyo|88日のかけっこ': sprite('t12', `${pl('t12', 56, 58, 24, '#e7e5e4', '#78716c')}<path d="M14 50 h18 M8 62 h22 M16 74 h16" stroke="#a8a29e" stroke-width="4" stroke-linecap="round"/><path d="M50 82 l-8 20 M64 82 l10 18" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><g transform="translate(-4 0)">${evil(54, 9, '#fde047')}</g>${mono(92, 34, '88', 14, '#57534e')}`),
  'taiyo|伝令王メルクリオ': sprite('t13', `${pl('t13', 60, 66, 36, '#e7e5e4', '#57534e')}${crater([[44, 84, 6], [80, 52, 5], [76, 88, 4]])}<path d="M22 40 q-14 -10 -10 -26 q10 10 22 14z M98 40 q14 -10 10 -26 q-10 10 -22 14z" fill="#f8fafc" stroke="${OL}" stroke-width="2.5"/>${crown(60, 28, 0.9)}${evil(62, 12, '#fb923c')}${grin(78, 12)}`, { aura: '#fb923c' }),
  'taiyo|クレーターあばた': sprite('t14', `${pl('t14', 60, 66, 32, '#d6d3d1', '#78716c')}${crater([[44, 56, 7], [74, 82, 8], [80, 54, 4], [50, 86, 4]])}${evil(64, 11, '#fde047')}${frown(78, 8)}`),
  'taiyo|ちぢみじわ': sprite('t15', `${pl('t15', 60, 66, 32, '#e7e5e4', '#a8a29e')}<path d="M32 58 q8 -4 14 2 q8 6 16 -2 q8 -6 16 2 M30 78 q10 -5 18 2 q10 6 20 -2 q6 -4 12 0" stroke="#57534e" stroke-width="2.5" fill="none"/>${evil(66, 10, '#fff')}${frown(82, 8)}`),
  'taiyo|金のカロリス': gold('t16', `${orb(60, 64, 30, 'url(#eg-t16)')}<circle cx="60" cy="64" r="18" fill="none" stroke="#b45309" stroke-width="2.5"/><circle cx="60" cy="64" r="10" fill="none" stroke="#b45309" stroke-width="2"/>${smug(56, 8)}`),
  'taiyo|176日の一日': sprite('t17', `<rect x="26" y="34" width="68" height="64" rx="6" fill="#fff" stroke="${OL}" stroke-width="3"/><rect x="26" y="34" width="68" height="16" rx="6" fill="#ef4444" stroke="${OL}" stroke-width="3"/>${mono(60, 84, '176', 20, '#1f2937')}${evil(62, 12, '#fde047')}`),
  'taiyo|影の氷': sprite('t18', `<path d="M14 100 q20 -50 46 -54 q26 4 46 54z" fill="#334155" stroke="${OL}" stroke-width="3"/><path d="M48 96 l8 -24 l10 14 l8 -18 l8 28z" fill="#bae6fd" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${evil(62, 9, '#7dd3fc')}`),
  'taiyo|金のみお': gold('t19', `${sat(60, 62, 'url(#eg-t19)')}${smug(84, 6)}`),
  // ---- 第2回 金星 ----
  'taiyo|硫酸ぐも': sprite('t21', `<path d="M24 80 q-14 -2 -10 -16 q4 -12 18 -10 q2 -16 20 -18 q16 0 22 14 q16 -6 24 8 q10 18 -8 22z" fill="#fde68a" stroke="${OL}" stroke-width="3"/><path d="M40 86 q-2 10 2 14 M60 86 q-2 12 2 16 M80 86 q-2 10 2 14" stroke="#a3e635" stroke-width="4" stroke-linecap="round"/>${evil(64, 11, '#84cc16')}${grin(76, 8)}`),
  'taiyo|さかさ自転': sprite('t22', `${pl('t22', 60, 64, 28, '#fef3c7', '#d97706')}<path d="M98 50 a40 40 0 0 0 -76 0" stroke="#ef4444" stroke-width="4" fill="none" marker-end=""/><path d="M22 50 l-6 -10 M22 50 l10 -6" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>${evil(62, 10, '#fff')}${frown(76, 8)}`),
  'taiyo|硫酸の女王ヴィーナ': sprite('t23', `${pl('t23', 60, 66, 36, '#fef9c3', '#ca8a04')}<path d="M26 56 q34 -14 68 0 M24 74 q36 -12 72 0" stroke="#fde68a" stroke-width="5" fill="none" opacity=".8"/><path d="M38 34 q22 -22 44 0" fill="#fb7185" stroke="${OL}" stroke-width="2.5"/>${crown(60, 30, 0.9)}${evil(64, 12, '#a3e635')}<path d="M50 80 q10 6 20 0" stroke="${OL}" stroke-width="2.6" fill="#be123c"/>`, { aura: '#facc15' }),
  'taiyo|温室もやし': sprite('t24', `<rect x="22" y="40" width="76" height="60" rx="6" fill="#dcfce7" fill-opacity=".6" stroke="${OL}" stroke-width="3"/><path d="M22 40 l38 -18 l38 18" fill="#bbf7d0" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${mono(60, 92, '460℃', 11, '#b91c1c')}${evil(62, 11, '#f97316')}`),
  'taiyo|90気圧つぶし': sprite('t25', `<rect x="20" y="26" width="80" height="18" rx="4" fill="#64748b" stroke="${OL}" stroke-width="3"/>${mono(60, 40, '90atm', 11, '#fff')}<path d="M30 100 q0 -40 30 -50 q30 10 30 50z" fill="#fca5a5" stroke="${OL}" stroke-width="3"/>${evil(76, 11, '#fff')}${grin(90, 8)}`),
  'taiyo|金の明星': gold('t26', `<path d="M60 22 l10 28 l30 2 l-24 18 l9 30 l-25 -18 l-25 18 l9 -30 l-24 -18 l30 -2z" fill="url(#eg-t26)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${smug(64, 7)}`),
  'taiyo|スーパーローテ': sprite('t27', `${pl('t27', 60, 64, 26, '#fef3c7', '#f59e0b')}<path d="M22 64 a38 18 0 1 0 76 0" stroke="#fb923c" stroke-width="5" fill="none"/><path d="M92 50 l8 12 l-14 2" fill="none" stroke="#fb923c" stroke-width="4" stroke-linecap="round"/>${evil(62, 9, '#fff')}${grin(74, 7)}`),
  'taiyo|満ち欠けヴィーナ': sprite('t28', `<circle cx="60" cy="64" r="30" fill="#fef9c3" stroke="${OL}" stroke-width="3"/><path d="M60 34 a30 30 0 0 0 0 60 a18 30 0 0 1 0 -60z" fill="#1e293b"/>${evil(62, 10, '#facc15')}${frown(78, 8)}`),
  'taiyo|金のあかつき': gold('t29', `${sat(60, 62, 'url(#eg-t29)')}<path d="M24 92 q36 -16 72 0" stroke="#fb923c" stroke-width="3" fill="none"/>${smug(84, 6)}`),
  // ---- 第3回 地球 ----
  'taiyo|オゾンやぶり': sprite('t31', `${pl('t31', 60, 74, 30, '#93c5fd', '#1d4ed8')}<path d="M22 60 a40 40 0 0 1 76 0" stroke="#a5f3fc" stroke-width="6" fill="none" stroke-dasharray="20 8"/><circle cx="74" cy="34" r="8" fill="#0f172a" stroke="${OL}" stroke-width="2"/>${evil(72, 10, '#fde047')}${grin(86, 8)}`),
  'taiyo|プレートずらし': sprite('t32', `<path d="M14 70 l40 -6 l-6 30 l-34 6z" fill="#a16207" stroke="${OL}" stroke-width="3"/><path d="M58 60 l46 -4 l2 32 l-42 10z" fill="#65a30d" stroke="${OL}" stroke-width="3"/><path d="M50 50 l6 8 l-6 4 l8 6" stroke="#ef4444" stroke-width="3" fill="none"/>${evil(46, 14, '#fde047')}`),
  'taiyo|青き守護者テラ': sprite('t33', `${pl('t33', 60, 66, 36, '#7dd3fc', '#1d4ed8')}<path d="M36 52 q10 -8 18 2 q6 10 -6 16 q-14 2 -12 -18z M70 78 q12 -6 20 4 q-6 10 -18 6z" fill="#22c55e" stroke="${OL}" stroke-width="2"/><circle cx="60" cy="66" r="46" fill="none" stroke="#a5f3fc" stroke-width="3" opacity=".7"/>${crown(60, 26, 0.9)}${evil(64, 12, '#fef08a')}${frown(80, 9)}`, { aura: '#38bdf8' }),
  'taiyo|外核うずまき': sprite('t34', `<circle cx="60" cy="64" r="36" fill="#fbbf24" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="64" r="22" fill="#f97316" stroke="${OL}" stroke-width="2.5"/><circle cx="60" cy="64" r="10" fill="#dc2626" stroke="${OL}" stroke-width="2"/><path d="M36 40 q24 -10 48 0" stroke="#ef4444" stroke-width="3" fill="none"/>${evil(60, 12, '#fff')}`),
  'taiyo|オーロラゆらめき': sprite('t35', `<path d="M14 40 q10 30 0 60 h12 q10 -30 0 -60z M40 30 q12 34 0 70 h12 q12 -36 0 -70z M68 34 q12 32 0 66 h12 q12 -34 0 -66z M94 40 q10 30 0 60 h12 q10 -30 0 -60z" fill="#4ade80" opacity=".7"/><path d="M40 30 q12 34 0 70" stroke="#a855f7" stroke-width="3" fill="none"/>${evil(62, 12, '#fff')}${grin(78, 8)}`),
  'taiyo|金のハビタブル': gold('t36', `<path d="M60 22 q26 34 26 54 a26 26 0 0 1 -52 0 q0 -20 26 -54z" fill="url(#eg-t36)" stroke="${OL}" stroke-width="3"/>${smug(76, 8)}`),
  'taiyo|23.4度ななめ': sprite('t37', `${pl('t37', 60, 64, 28, '#93c5fd', '#2563eb')}<path d="M48 22 l24 84" stroke="${OL}" stroke-width="3"/>${mono(94, 30, '23.4°', 11, '#1e40af')}${evil(62, 10, '#fde047')}${frown(76, 8)}`),
  'taiyo|デブリまみれ': sprite('t38', `${sat(60, 46, '#94a3b8')}<path d="M24 80 l10 -6 l4 10z M84 84 l12 -4 l-2 12z M50 96 l10 -4 l2 8z" fill="#64748b" stroke="${OL}" stroke-width="2"/>${evil(72, 10, '#fde047')}${grin(84, 8)}`),
  'taiyo|金のはやぶさ': gold('t39', `<path d="M60 40 l40 20 l-28 4 l-12 30 l-12 -30 l-28 -4z" fill="url(#eg-t39)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${smug(56, 6)}`),
  // ---- 第4回 火星 ----
  'taiyo|さびすなあらし': sprite('t41', `<path d="M20 50 q40 -20 80 0 q-36 4 -56 18 q30 0 46 12 q-30 2 -40 18" stroke="#c2410c" stroke-width="7" fill="none" stroke-linecap="round"/>${evil(56, 10, '#fde047')}${grin(70, 8)}`),
  'taiyo|うすい大気': sprite('t42', `<circle cx="60" cy="62" r="34" fill="#fecaca" fill-opacity=".35" stroke="#fca5a5" stroke-width="2" stroke-dasharray="4 4"/>${mono(60, 98, 'CO₂', 11, '#9a3412')}${evil(60, 10, '#fff')}${frown(74, 8)}`),
  'taiyo|赤き戦神マルス': sprite('t43', `${pl('t43', 60, 66, 36, '#fdba74', '#b91c1c')}<path d="M30 56 q10 -4 16 4 M74 82 q12 -6 18 2" stroke="#7f1d1d" stroke-width="3" fill="none"/><path d="M96 40 l14 -20 M104 22 l8 -2 l-2 8" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="30" r="6" fill="#a8a29e" stroke="${OL}" stroke-width="2"/><circle cx="104" cy="98" r="4" fill="#a8a29e" stroke="${OL}" stroke-width="2"/>${crown(60, 26, 0.9)}${evil(64, 12, '#fde047')}${grin(80, 11)}`, { aura: '#ef4444' }),
  'taiyo|オリンポスやま': sprite('t44', `<path d="M8 100 q30 -10 40 -46 h24 q10 36 40 46z" fill="#c2410c" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="60" cy="54" rx="12" ry="3" fill="#7c2d12"/>${evil(76, 10, '#fde047')}`),
  'taiyo|マリネリス谷底': sprite('t45', `<path d="M6 60 h108 v40 h-108z" fill="#ea580c" stroke="${OL}" stroke-width="3"/><path d="M6 64 q20 10 30 30 q10 -20 24 -10 q14 10 22 -14 q10 18 32 10" fill="#431407" stroke="${OL}" stroke-width="2"/>${evil(46, 14, '#fde047')}`),
  'taiyo|金のフォボス': gold('t46', `<path d="M28 70 q-4 -26 26 -30 q30 -4 40 18 q8 24 -16 30 q-40 10 -50 -18z" fill="url(#eg-t46)" stroke="${OL}" stroke-width="3"/>${crater([[44, 60, 6], [80, 74, 4]])}${smug(62, 8)}`),
  'taiyo|青い夕焼け': sprite('t47', `<path d="M10 90 h100" stroke="#9a3412" stroke-width="12"/><circle cx="60" cy="78" r="16" fill="#e0f2fe" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="78" r="28" fill="#60a5fa" opacity=".35"/>${evil(76, 7, '#1d4ed8')}`),
  'taiyo|極冠ドライアイス': sprite('t48', `${pl('t48', 60, 66, 30, '#fdba74', '#c2410c')}<path d="M40 44 q20 -14 40 0 q-20 8 -40 0z" fill="#f8fafc" stroke="${OL}" stroke-width="2.5"/><path d="M90 30 v16 M82 38 h16 M84 32 l12 12 M96 32 l-12 12" stroke="#e0f2fe" stroke-width="2.5"/>${evil(66, 10, '#fff')}${frown(80, 8)}`),
  'taiyo|金のヘリコプター': gold('t49', `<path d="M18 40 h84 M18 48 h84" stroke="${OL}" stroke-width="3"/><path d="M60 40 v20" stroke="${OL}" stroke-width="3"/><rect x="44" y="60" width="32" height="26" rx="8" fill="url(#eg-t49)" stroke="${OL}" stroke-width="3"/><path d="M48 86 l-6 12 M72 86 l6 12" stroke="${OL}" stroke-width="3"/>${smug(70, 6)}`),
  // ---- 第5回 木星 ----
  'taiyo|大赤斑うずまき': sprite('t51', `<ellipse cx="60" cy="64" rx="44" ry="28" fill="#f87171" stroke="${OL}" stroke-width="3"/><path d="M30 64 a30 18 0 1 0 60 0 a20 10 0 1 0 -40 0" stroke="#7f1d1d" stroke-width="3" fill="none"/>${evil(58, 12, '#fde047')}${grin(74, 9)}`),
  'taiyo|イオの火山っこ': sprite('t52', `${pl('t52', 60, 70, 30, '#fef08a', '#ca8a04')}<path d="M52 40 l8 -24 l8 24z" fill="#ef4444" stroke="${OL}" stroke-width="2.5"/><path d="M44 30 q16 -20 32 0" stroke="#fb923c" stroke-width="3" fill="none"/>${crater([[42, 80, 4], [78, 78, 5]])}${evil(68, 10, '#fff')}${grin(82, 8)}`),
  'taiyo|雷帝ジュピタール': sprite('t53', `${pl('t53', 60, 68, 40, '#fde68a', '#b45309')}<g stroke="#92400e" stroke-width="4" fill="none" opacity=".75"><path d="M22 52 q38 -8 76 0"/><path d="M20 70 q40 -6 80 0"/><path d="M24 88 q36 -6 72 0"/></g><ellipse cx="80" cy="84" rx="9" ry="5" fill="#dc2626" stroke="${OL}" stroke-width="2"/><path d="M102 24 l-10 14 h8 l-10 16" stroke="#facc15" stroke-width="4" fill="none" stroke-linejoin="round"/>${crown(60, 26, 0.95)}${evil(64, 13, '#fef08a')}${grin(78, 12)}`, { aura: '#f59e0b' }),
  'taiyo|しま模様ベルト': sprite('t54', `${pl('t54', 60, 66, 32, '#fde68a', '#d97706')}<g stroke="#92400e" stroke-width="5" opacity=".7"><path d="M30 54 h60"/><path d="M28 70 h64"/><path d="M32 86 h56"/></g>${evil(62, 10, '#fff')}${frown(78, 8)}`),
  'taiyo|エウロパ氷海': sprite('t55', `${pl('t55', 60, 66, 32, '#f1f5f9', '#cbd5e1')}<path d="M34 56 l18 10 l-6 14 M62 44 l10 18 l16 2 M50 86 l20 -8" stroke="#b45309" stroke-width="2" fill="none"/><path d="M30 92 q30 10 60 0" stroke="#38bdf8" stroke-width="4" fill="none"/>${evil(64, 10, '#38bdf8')}`),
  'taiyo|金のガニメデ': gold('t56', `${orb(60, 64, 32, 'url(#eg-t56)')}<path d="M40 52 q10 -6 20 2 M66 80 q10 -4 16 4" stroke="#92400e" stroke-width="2.5" fill="none"/>${smug(62, 8)}`),
  'taiyo|金属水素': sprite('t57', `<circle cx="60" cy="64" r="30" fill="#cbd5e1" stroke="${OL}" stroke-width="3"/><circle cx="52" cy="54" r="8" fill="#fff" opacity=".7"/>${mono(60, 72, 'H', 22, '#334155')}<path d="M100 30 l-10 14 h8 l-10 16" stroke="#facc15" stroke-width="4" fill="none"/>${evil(48, 14, '#fde047')}`),
  'taiyo|彗星キャッチャー': sprite('t58', `<path d="M28 40 q32 50 64 0" fill="none" stroke="${OL}" stroke-width="4"/><path d="M28 40 q32 50 64 0" fill="#fbbf24" opacity=".25"/><g stroke="${OL}" stroke-width="1.5" opacity=".6"><path d="M38 52 l44 0 M44 62 l32 0"/></g><circle cx="86" cy="22" r="7" fill="#e0f2fe" stroke="${OL}" stroke-width="2"/><path d="M92 18 l20 -10" stroke="#93c5fd" stroke-width="4"/>${evil(56, 10, '#fff')}`),
  'taiyo|金のジュノー': gold('t59', `${sat(60, 62, 'url(#eg-t59)')}<path d="M36 62 l-14 -10 M84 62 l14 -10" stroke="#fde047" stroke-width="3"/>${smug(84, 6)}`),
  // ---- 第6回 土星 ----
  'taiyo|環のこおりつぶ': sprite('t61', `<g fill="#e0f2fe" stroke="${OL}" stroke-width="2">${[[24, 60, 6], [40, 70, 4], [92, 58, 5], [80, 74, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><path d="M60 36 l20 18 l-8 26 h-24 l-8 -26z" fill="#bae6fd" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${evil(58, 7, '#0284c7')}`),
  'taiyo|ぷかぷか土星': sprite('t62', `<path d="M6 92 q14 -8 28 0 q14 8 28 0 q14 -8 28 0 q14 8 24 0 v20 h-108z" fill="#38bdf8" stroke="${OL}" stroke-width="2"/>${pl('t62', 60, 64, 24, '#fef3c7', '#d97706')}<ellipse cx="60" cy="66" rx="42" ry="9" fill="none" stroke="#fde68a" stroke-width="5"/>${evil(62, 8, '#fff')}${grin(74, 7)}`),
  'taiyo|環の王サターン': sprite('t63', `<ellipse cx="60" cy="70" rx="56" ry="15" fill="none" stroke="${OL}" stroke-width="9" transform="rotate(-10 60 70)"/><ellipse cx="60" cy="70" rx="56" ry="15" fill="none" stroke="#fde68a" stroke-width="6" transform="rotate(-10 60 70)"/>${pl('t63', 60, 66, 32, '#fef3c7', '#b45309')}<path d="M8 76 a56 15 0 0 0 104 -16" stroke="#fde68a" stroke-width="6" fill="none" transform="rotate(-6 60 70)"/>${crown(60, 30, 0.9)}${evil(62, 12, '#fef08a')}${grin(76, 10)}`, { aura: '#facc15' }),
  'taiyo|タイタンもや': sprite('t64', `${pl('t64', 60, 66, 32, '#fdba74', '#c2410c')}<circle cx="60" cy="66" r="38" fill="#fdba74" opacity=".3"/><path d="M40 86 q10 -6 20 0" stroke="#1e3a8a" stroke-width="5" fill="none"/>${evil(62, 10, '#fff')}`),
  'taiyo|エンケラドス噴水': sprite('t65', `${pl('t65', 60, 74, 28, '#f8fafc', '#cbd5e1')}<path d="M52 46 q-6 -20 -16 -30 M60 46 v-34 M68 46 q6 -20 16 -30" stroke="#7dd3fc" stroke-width="4" fill="none" stroke-linecap="round"/>${evil(72, 9, '#38bdf8')}${grin(86, 7)}`),
  'taiyo|金の六角形': gold('t66', `<path d="M60 28 l30 17 v34 l-30 17 l-30 -17 v-34z" fill="url(#eg-t66)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${smug(60, 8)}`),
  'taiyo|環の消失': sprite('t67', `${pl('t67', 60, 64, 26, '#fef3c7', '#d97706')}<path d="M6 64 h108" stroke="#fde68a" stroke-width="2"/><path d="M6 64 h108" stroke="${OL}" stroke-width="0.8"/>${evil(60, 9, '#fff')}${frown(74, 7)}<text x="96" y="34" font-size="16" font-weight="900" fill="#94a3b8">?</text>`),
  'taiyo|カッシーニの間隙': sprite('t68', `<ellipse cx="60" cy="64" rx="52" ry="16" fill="none" stroke="#fde68a" stroke-width="10"/><ellipse cx="60" cy="64" rx="40" ry="11" fill="none" stroke="#fef3c7" stroke-width="7"/><ellipse cx="60" cy="64" rx="46" ry="13.5" fill="none" stroke="#0f172a" stroke-width="3"/>${evil(64, 12, '#fde047')}`),
  'taiyo|金のカッシーニ': gold('t69', `${sat(60, 56, 'url(#eg-t69)')}<ellipse cx="60" cy="90" rx="36" ry="7" fill="none" stroke="#fde68a" stroke-width="4"/>${smug(78, 6)}`),
  // ---- 第7回 天王星 ----
  'taiyo|よこだおし': sprite('t71', `${pl('t71', 60, 64, 28, '#a5f3fc', '#0e7490')}<ellipse cx="60" cy="64" rx="10" ry="42" fill="none" stroke="#e0f2fe" stroke-width="3"/><path d="M14 64 h92" stroke="${OL}" stroke-width="3"/><g transform="rotate(90 60 62)">${evil(62, 9, '#fff')}</g>`),
  'taiyo|メタンブルー': sprite('t72', `${blob('#60a5fa', 72, 30, 28)}${hl(46, 60, 10)}${mono(60, 98, 'CH₄', 11, '#1e3a8a')}${evil(64, 10, '#fff')}${grin(78, 8)}`),
  'taiyo|横だおしの天空王ウラノス': sprite('t73', `<ellipse cx="60" cy="66" rx="16" ry="54" fill="none" stroke="${OL}" stroke-width="6" transform="rotate(8 60 66)"/><ellipse cx="60" cy="66" rx="16" ry="54" fill="none" stroke="#a5f3fc" stroke-width="3" transform="rotate(8 60 66)"/>${pl('t73', 60, 66, 34, '#cffafe', '#0891b2')}<path d="M60 32 v68" stroke="#e0f2fe" stroke-width="2" opacity=".6"/>${crown(84, 34, 0.8).replace('translate(84 34)', 'translate(86 38) rotate(80)')}${evil(64, 12, '#fef08a')}${grin(80, 10)}`, { aura: '#22d3ee' }),
  'taiyo|42年の夜': sprite('t74', `<path d="M76 30 a34 34 0 1 0 0 68 a26 34 0 0 1 0 -68z" fill="#1e293b" stroke="${OL}" stroke-width="3"/>${mono(70, 72, '42', 16, '#a5f3fc')}${evil(56, 9, '#a5f3fc').replace(/60/g, '56')}`),
  'taiyo|ミランダ断崖': sprite('t75', `<path d="M10 100 v-30 l30 -8 v-30 l20 -4 v42 l50 10 v20z" fill="#94a3b8" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${evil(50, 10, '#fde047')}<path d="M40 32 l20 -4" stroke="#fff" stroke-width="2"/>`),
  'taiyo|金のハーシェル': gold('t76', `<g transform="rotate(-30 60 64)"><rect x="24" y="54" width="72" height="20" rx="6" fill="url(#eg-t76)" stroke="${OL}" stroke-width="3"/><rect x="90" y="50" width="10" height="28" rx="3" fill="#b45309" stroke="${OL}" stroke-width="2.5"/></g><path d="M50 84 l-12 22 M66 84 l10 22" stroke="${OL}" stroke-width="3"/>${smug(56, 6)}`),
  'taiyo|−224℃の冷気': sprite('t77', `${blob('#e0f2fe', 72, 30, 28)}<path d="M92 24 v20 M82 34 h20 M85 27 l14 14 M99 27 l-14 14" stroke="#38bdf8" stroke-width="3"/>${mono(60, 98, '−224', 11, '#0369a1')}${evil(64, 10, '#38bdf8')}${frown(78, 8)}`),
  'taiyo|くらい環': sprite('t78', `<g fill="none" stroke="#475569" stroke-width="2.5">${[24, 32, 40, 48].map((r) => `<ellipse cx="60" cy="64" rx="${r + 4}" ry="${r / 3}"/>`).join('')}</g>${orb(60, 64, 18, '#67e8f9')}<g transform="translate(0 2)">${evil(62, 7, '#fff')}</g>`),
  'taiyo|金のレコード': gold('t79', `<circle cx="60" cy="64" r="34" fill="url(#eg-t79)" stroke="${OL}" stroke-width="3"/><g fill="none" stroke="#b45309" stroke-width="1.2">${[26, 20, 14].map((r) => `<circle cx="60" cy="64" r="${r}"/>`).join('')}</g><circle cx="60" cy="64" r="4" fill="${OL}"/>${smug(46, 9)}`),
  // ---- 第8回 海王星 ----
  'taiyo|超音速の風': sprite('t81', `<path d="M6 44 h60 q14 0 14 -10 q0 -10 -10 -10 M6 64 h84 q14 0 14 10 q0 10 -10 10 M6 84 h50" stroke="#60a5fa" stroke-width="6" fill="none" stroke-linecap="round"/>${evil(54, 12, '#fff')}${grin(70, 8)}`),
  'taiyo|さかまわりトリトン': sprite('t82', `${pl('t82', 60, 66, 28, '#fce7f3', '#be185d')}<path d="M22 50 a40 40 0 0 1 76 0" stroke="#f472b6" stroke-width="4" fill="none"/><path d="M22 50 l-4 -12 M22 50 l12 -2" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/>${evil(64, 9, '#fff')}${frown(78, 7)}`),
  'taiyo|深海の覇者ネプチューン': sprite('t83', `${pl('t83', 56, 68, 36, '#93c5fd', '#1e3a8a')}<path d="M24 60 q32 -8 64 0 M22 80 q34 -8 68 0" stroke="#bfdbfe" stroke-width="3" fill="none" opacity=".6"/><ellipse cx="44" cy="82" rx="8" ry="5" fill="#0f172a"/><g stroke="${OL}" stroke-width="3"><path d="M102 106 v-74" /><path d="M92 40 v-12 M112 40 v-12 M92 40 h20" fill="none"/></g><path d="M102 22 l-3 8 h6z M92 22 l-3 8 h6z M112 22 l-3 8 h6z" fill="#facc15" stroke="${OL}" stroke-width="1.5"/>${crown(56, 30, 0.9)}<g transform="translate(-4 0)">${evil(64, 12, '#fef08a')}${grin(80, 10)}</g>`, { aura: '#3b82f6' }),
  'taiyo|大暗斑': sprite('t84', `<ellipse cx="60" cy="64" rx="40" ry="26" fill="#0f172a" stroke="${OL}" stroke-width="3"/><path d="M28 64 q32 -18 64 0" stroke="#e0e7ff" stroke-width="3" fill="none" opacity=".6"/>${evil(62, 12, '#60a5fa')}`),
  'taiyo|予言の計算': sprite('t85', `<rect x="20" y="30" width="80" height="70" rx="6" fill="#f8fafc" stroke="${OL}" stroke-width="3"/>${mono(60, 54, 'F=Gm/r²', 10, '#1e3a8a')}${mono(60, 72, '1846', 12, '#334155')}<circle cx="94" cy="28" r="10" fill="#3b82f6" stroke="${OL}" stroke-width="2.5"/>${evil(86, 12, '#fde047')}`),
  'taiyo|金のトリトン': gold('t86', `${orb(60, 70, 28, 'url(#eg-t86)')}<path d="M50 42 v-22 M60 42 v-30 M70 42 v-22" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>${smug(68, 8)}`),
  'taiyo|カイパーのこおり': sprite('t87', `<g fill="#e0f2fe" stroke="${OL}" stroke-width="2">${[[18, 50, 6], [34, 80, 5], [92, 44, 5], [100, 82, 6], [72, 96, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><path d="M40 70 q-4 -28 22 -32 q26 2 22 30 q-2 22 -22 22 q-20 0 -22 -20z" fill="#bae6fd" stroke="${OL}" stroke-width="3"/>${evil(64, 9, '#0284c7')}${frown(78, 7)}`),
  'taiyo|オールトのくも': sprite('t88', `<circle cx="60" cy="64" r="44" fill="none" stroke="#c4b5fd" stroke-width="10" opacity=".5" stroke-dasharray="3 6"/><path d="M34 80 q-12 0 -10 -12 q2 -10 14 -8 q2 -14 18 -14 q14 0 18 12 q14 -4 18 8 q6 14 -10 14z" fill="#ede9fe" stroke="${OL}" stroke-width="3"/>${evil(64, 10, '#7c3aed')}`),
  'taiyo|金のボイジャー': gold('t89', `<path d="M60 30 a20 10 0 1 0 0.1 0" fill="url(#eg-t89)" stroke="${OL}" stroke-width="3"/><path d="M60 50 v20 M60 70 l-30 20 M60 70 l30 20 M60 70 v30" stroke="${OL}" stroke-width="3"/><rect x="50" y="62" width="20" height="14" fill="url(#eg-t89)" stroke="${OL}" stroke-width="2.5"/>${smug(36, 6)}`),
});

// ----- データベース 第10回（設計と正規化）・ソフトウェア設計 第10回（パッケージ図） -----
const pkg = (x, y, w, h, c, name) => `<rect x="${x}" y="${y}" width="${Math.max(30, name.length * 7 + 12)}" height="12" fill="${c}" stroke="${OL}" stroke-width="2.5"/><rect x="${x}" y="${y + 12}" width="${w}" height="${h}" fill="${c}" stroke="${OL}" stroke-width="3"/>${mono(x + Math.max(30, name.length * 7 + 12) / 2, y + 10, name, 8)}`;
Object.assign(ENEMY_ART, {
  'db|繰り返し列': sprite('d10rep', `${grid(14, 34, 5, 4, 18, 14)}<path d="M74 40 h36 M74 54 h36 M74 68 h36" stroke="#f97316" stroke-width="3" opacity=".7"/>${evil(64, 10, '#fde047')}${grin(80, 9)}<path d="M96 22 a10 10 0 1 1 -2 -6" stroke="#f97316" stroke-width="3" fill="none"/>`),
  'db|名前の主キー': sprite('d10name', `<path d="M22 46 h56 l20 18 l-20 18 h-56z" fill="#fde68a" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="86" cy="64" r="4" fill="#fff" stroke="${OL}" stroke-width="2"/>${mono(48, 68, '名前', 13, '#92400e')}<g transform="translate(-14 -24)">${evil(64, 8, '#fff')}</g>${mono(48, 100, 'PK?', 11, '#dc2626')}`),
  'db|推移従属の亡霊': sprite('d10boss', `
<path d="M28 108 q-8 -66 32 -76 q40 10 32 76 l-8 -10 l-8 10 l-8 -10 l-8 10 l-8 -10 l-8 10 l-8 -10z" fill="#c4b5fd" fill-opacity=".9" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<g font-family="monospace" font-size="8" font-weight="900" fill="#4c1d95"><text x="20" y="22">PK</text><text x="52" y="16">→ ID</text><text x="86" y="22">→ 名</text></g>
<path d="M30 26 q20 -10 40 0 q16 -8 30 0" stroke="#7c3aed" stroke-width="2" fill="none" stroke-dasharray="3 3"/>
${evil(60, 12, '#fde047')}${grin(76, 11)}`, { aura: '#8b5cf6' }),
  'db|セル結合おばけ': sprite('d10merge', `${grid(18, 34, 4, 4, 21, 16)}<rect x="18" y="50" width="42" height="32" fill="#fecaca" stroke="${OL}" stroke-width="2.5"/>${evil(66, 0, '#ef4444').replace(/cx="60"/g, 'cx="39"')}<g transform="translate(-21 2)">${evil(64, 8, '#fff')}</g>`),
  'db|多対多もつれ': sprite('d10mn', `<g stroke="${OL}" stroke-width="2.5" fill="none">${[[24, 34], [24, 64], [24, 94]].map(([x, y]) => [[96, 34], [96, 64], [96, 94]].map(([a, b]) => `<path d="M${x} ${y} C60 ${y} 60 ${b} ${a} ${b}"/>`).join('')).join('')}</g>${[34, 64, 94].map((y) => `<circle cx="24" cy="${y}" r="7" fill="#93c5fd" stroke="${OL}" stroke-width="2"/><circle cx="96" cy="${y}" r="7" fill="#fca5a5" stroke="${OL}" stroke-width="2"/>`).join('')}${evil(62, 8, '#fde047')}`),
  'db|金の正規形': gold('d10gold', `<path d="M38 30 h44 v14 q0 24 -22 30 q-22 -6 -22 -30z" fill="url(#eg-d10gold)" stroke="${OL}" stroke-width="3"/><path d="M60 74 v14 M44 98 h32 v-10 h-32z" stroke="${OL}" stroke-width="3" fill="url(#eg-d10gold)"/>${mono(60, 52, '3NF', 10, '#92400e')}${smug(62, 7)}`),
  'db|部分従属': sprite('d10part', `<path d="M30 40 h26 v-10 a8 8 0 0 1 16 0 v10 h18 v24 h10 a8 8 0 0 1 0 16 h-10 v24 h-60z" fill="#a7f3d0" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${evil(66, 10, '#fff')}${grin(80, 8)}${mono(60, 116, 'PK(一部)', 9, '#047857')}`),
  'db|更新もれ': sprite('d10miss', `<rect x="22" y="30" width="60" height="76" rx="4" fill="#f8fafc" stroke="${OL}" stroke-width="3"/><path d="M32 46 h40 M32 58 h40 M32 70 h28" stroke="#94a3b8" stroke-width="3"/><path d="M60 70 h14" stroke="#ef4444" stroke-width="3" stroke-dasharray="3 3"/><path d="M84 26 l14 -10 l6 8 l-14 10z" fill="#fbbf24" stroke="${OL}" stroke-width="2"/>${evil(88, 10, '#ef4444').replace(/cx="60"/g, 'cx="52"')}<g transform="translate(-8 0)">${evil(88, 8, '#fde047')}</g>`),
  'db|金のER図': gold('d10goldmap', `<rect x="14" y="34" width="34" height="30" fill="url(#eg-d10goldmap)" stroke="${OL}" stroke-width="2.5"/><rect x="72" y="34" width="34" height="30" fill="url(#eg-d10goldmap)" stroke="${OL}" stroke-width="2.5"/><rect x="43" y="80" width="34" height="26" fill="url(#eg-d10goldmap)" stroke="${OL}" stroke-width="2.5"/><path d="M48 49 h24 M31 64 v26 h12 M89 64 v26 h-12" stroke="${OL}" stroke-width="2.5" fill="none"/>${smug(46, 6)}`),
  // ----- 設計 第10回 -----
  'sd|実線の依存': sprite('s10solid', `${pkg(10, 40, 34, 40, '#e0f2fe', 'ui')}${pkg(76, 40, 34, 40, '#e0f2fe', 'svc')}<path d="M44 72 h30" stroke="${OL}" stroke-width="4"/><path d="M66 66 l8 6 l-8 6" stroke="${OL}" stroke-width="3" fill="none"/><path d="M50 60 l20 -20 M70 60 l-20 -20" stroke="#ef4444" stroke-width="3"/>${evil(100, 12, '#fde047')}`),
  'sd|逆向き矢印': sprite('s10rev', `<path d="M100 64 h-70" stroke="${OL}" stroke-width="5" stroke-dasharray="8 5"/><path d="M40 52 l-14 12 l14 12" stroke="${OL}" stroke-width="4" fill="none" stroke-linejoin="round"/>${orb(84, 64, 18, '#fca5a5')}<g transform="translate(24 0)">${evil(62, 7, '#fff')}</g>${mono(60, 100, '依存先→依存元?', 8, '#b91c1c')}`),
  'sd|循環依存ウロボロス': sprite('s10boss', `
<circle cx="60" cy="64" r="36" fill="none" stroke="${OL}" stroke-width="16"/><circle cx="60" cy="64" r="36" fill="none" stroke="#16a34a" stroke-width="11"/>
<path d="M60 28 m-30 18" stroke="none"/><g stroke="#15803d" stroke-width="2" fill="none">${[0, 45, 90, 135, 180, 225, 270].map((a) => `<path d="M${60 + Math.cos(a * Math.PI / 180) * 36} ${64 + Math.sin(a * Math.PI / 180) * 36} l3 3"/>`).join('')}</g>
<ellipse cx="88" cy="38" rx="16" ry="12" fill="#22c55e" stroke="${OL}" stroke-width="3"/><path d="M80 34 l4 2 M92 34 l-4 2" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/><circle cx="82" cy="36" r="2" fill="#fde047"/><circle cx="94" cy="36" r="2" fill="#fde047"/>
<path d="M76 44 q4 6 10 4" stroke="#dc2626" stroke-width="3" fill="none"/>${mono(60, 70, 'A→B→A', 10, '#14532d')}`, { aura: '#22c55e' }),
  'sd|巨大パッケージ': sprite('s10big', `${pkg(8, 22, 104, 84, '#fde68a', 'ui')}<g fill="#fff" stroke="${OL}" stroke-width="1.5">${[[16, 44], [46, 44], [76, 44], [16, 66], [46, 66], [76, 66], [16, 88], [46, 88], [76, 88]].map(([x, y]) => `<rect x="${x}" y="${y}" width="26" height="14"/>`).join('')}</g>${evil(52, 22, '#ef4444')}`),
  'sd|コロン逆さま': sprite('s10colon', `${mono(60, 56, 'Order::', 14, '#1f2937')}${mono(60, 78, 'domain', 14, '#1f2937')}<path d="M18 92 q42 20 84 0" stroke="#ef4444" stroke-width="3" fill="none"/><path d="M98 86 l6 8 l-10 2" stroke="#ef4444" stroke-width="3" fill="none"/>${evil(28, 14, '#fde047')}`),
  'sd|金のタブ': gold('s10gold', `<rect x="20" y="34" width="40" height="16" fill="url(#eg-s10gold)" stroke="${OL}" stroke-width="3"/><rect x="20" y="50" width="80" height="50" fill="url(#eg-s10gold)" stroke="${OL}" stroke-width="3"/>${mono(40, 46, 'pkg', 9, '#78350f')}${smug(74, 8)}`),
  'sd|フォーム迷子': sprite('s10form', `<rect x="30" y="30" width="60" height="76" rx="4" fill="#fef9c3" stroke="${OL}" stroke-width="3"/><rect x="44" y="24" width="32" height="12" rx="3" fill="#a8a29e" stroke="${OL}" stroke-width="2.5"/><path d="M40 52 h40 M40 66 h40 M40 80 h24" stroke="#ca8a04" stroke-width="3"/>${evil(94, 10, '#fff')}${mono(100, 30, '?', 16, '#ca8a04')}`),
  'sd|影響ドミノ': sprite('s10domino', `${[0, 1, 2, 3].map((i) => `<rect x="${16 + i * 24}" y="${40 + i * 4}" width="16" height="44" rx="3" fill="#f1f5f9" stroke="${OL}" stroke-width="2.5" transform="rotate(${i * 14} ${24 + i * 24} ${84 + i * 4})"/>`).join('')}${evil(52, 18, '#ef4444')}`),
  'sd|金の切り出し': gold('s10goldcut', `<circle cx="36" cy="88" r="12" fill="none" stroke="${OL}" stroke-width="4"/><circle cx="84" cy="88" r="12" fill="none" stroke="${OL}" stroke-width="4"/><path d="M44 80 l40 -54 M76 80 l-40 -54" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M44 80 l40 -54 M76 80 l-40 -54" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>${smug(58, 7)}`),
});

// ===== 恐竜・古生物（kyoryu・エクストラ章 v4.26）：体の型（獣脚類・竜脚類・四足・魚・三葉虫・アンモナイト・翼竜）を組み合わせて描く =====
const dEye = (x, y, col = '#fde047') => `<path d="M${x - 5} ${y} q5 -4 10 0 q-5 4 -10 0z" fill="${col}" stroke="${OL}" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="1.6" fill="${OL}"/><path d="M${x - 6} ${y - 6} l12 3" stroke="${OL}" stroke-width="2.6" stroke-linecap="round"/>`;
const legs = (pts, c, w = 7) => `<path d="${pts}" stroke="${OL}" stroke-width="${w + 3}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pts}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const teeth = (x, y, n = 5) => `<path d="M${x} ${y} ${Array.from({ length: n }, () => 'l2.5 4 l2.5 -4').join(' ')}" stroke="#fff" stroke-width="1.8" fill="#fff" stroke-linejoin="round"/>`;
// 獣脚類（2本足の肉食恐竜）
const thero = (c, c2 = '#fef3c7', extra = '') => `<path d="M42 74 q-24 -4 -38 -22 q8 24 32 32z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
${legs('M48 86 l-6 18 h10 M62 86 l2 18 h10', c)}<ellipse cx="54" cy="76" rx="22" ry="16" fill="${c}" stroke="${OL}" stroke-width="3"/><ellipse cx="58" cy="82" rx="12" ry="7" fill="${c2}" opacity=".8"/>
<path d="M64 72 q0 -28 22 -32 h16 q8 0 8 8 v6 q0 7 -7 7 h-14 q-8 0 -12 12z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${teeth(88, 56, 4)}
<path d="M72 80 l7 4 l2 4" stroke="${OL}" stroke-width="2.5" fill="none" stroke-linecap="round"/>${dEye(98, 47)}${extra}`;
// 竜脚類（首の長い4本足）
const sauro = (c, c2 = '#fef3c7', extra = '') => `<path d="M24 78 q-14 4 -20 18 q14 -2 26 -10z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
${legs('M32 88 v18 M44 90 v16 M62 90 v16 M74 88 v18', c, 8)}<ellipse cx="52" cy="80" rx="30" ry="17" fill="${c}" stroke="${OL}" stroke-width="3"/><ellipse cx="54" cy="88" rx="18" ry="6" fill="${c2}" opacity=".7"/>
<path d="M72 72 q16 -28 26 -50" stroke="${OL}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M72 72 q16 -28 26 -50" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/>
<ellipse cx="102" cy="22" rx="12" ry="8" fill="${c}" stroke="${OL}" stroke-width="3"/>${dEye(103, 19)}${extra}`;
// 首の短い4本足（剣竜・角竜・鎧竜など）
const quad = (c, c2 = '#fef3c7', extra = '', head = '') => `<path d="M28 74 q-16 2 -22 16 q14 0 26 -6z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
${legs('M34 88 v18 M48 90 v16 M64 90 v16 M76 88 v18', c, 8)}${extra}<ellipse cx="54" cy="78" rx="30" ry="18" fill="${c}" stroke="${OL}" stroke-width="3"/><ellipse cx="56" cy="88" rx="18" ry="6" fill="${c2}" opacity=".7"/>
${head}<ellipse cx="92" cy="76" rx="15" ry="11" fill="${c}" stroke="${OL}" stroke-width="3"/>${dEye(94, 72)}<path d="M98 82 h8" stroke="${OL}" stroke-width="2" stroke-linecap="round"/>`;
// 魚
const fishy = (c, c2 = '#e0f2fe', extra = '') => `<path d="M24 64 l-16 -16 v32z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="62" cy="64" rx="38" ry="22" fill="${c}" stroke="${OL}" stroke-width="3"/>
<path d="M50 44 q10 -14 22 -2" fill="${c}" stroke="${OL}" stroke-width="2.5"/><ellipse cx="66" cy="74" rx="22" ry="7" fill="${c2}" opacity=".7"/>${dEye(84, 58)}<path d="M92 72 q6 2 8 -2" stroke="${OL}" stroke-width="2.5" fill="none"/>${extra}`;
// 三葉虫（上から見た形）
const trilo = (c, extra = '') => `<path d="M60 22 q32 2 34 30 q0 30 -10 44 q-12 14 -24 14 q-12 0 -24 -14 q-10 -14 -10 -44 q2 -28 34 -30z" fill="${c}" stroke="${OL}" stroke-width="3"/>
<path d="M50 42 q10 -6 20 0 v56 q-10 6 -20 0z" fill="#000" opacity=".12"/><g stroke="${OL}" stroke-width="1.8" opacity=".55">${[52, 60, 68, 76, 84, 92].map((y) => `<path d="M32 ${y} q28 6 56 0"/>`).join('')}</g>
${dEye(46, 38, '#fff')}${dEye(74, 38, '#fff')}${extra}`;
// アンモナイト
const ammo = (c, extra = '') => `<circle cx="56" cy="62" r="34" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M56 62 m0 -24 a24 24 0 1 1 -22 30 a16 16 0 1 1 18 -20 a8 8 0 1 1 -6 10" fill="none" stroke="${OL}" stroke-width="2.5"/>
<path d="M88 58 q16 4 18 18 q-4 10 -16 6" fill="#fca5a5" stroke="${OL}" stroke-width="2.5"/><path d="M96 84 l-2 12 M102 82 l4 10" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>${dEye(96, 66)}${extra}`;
// 翼竜
const ptero = (c, extra = '') => `<path d="M60 64 L6 40 q14 30 46 32z M60 64 L114 40 q-14 30 -46 32z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
<ellipse cx="60" cy="70" rx="10" ry="16" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M60 56 l28 -10 l-26 2 z" fill="#fde68a" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${dEye(62, 52)}${extra}`;
// 岩のかたまり
const rock = (c, extra = '') => `<path d="M18 96 q-6 -36 18 -50 q20 -14 44 -6 q26 8 24 40 q0 18 -14 22 q-34 8 -72 -6z" fill="${c}" stroke="${OL}" stroke-width="3"/>${extra}`;
const egg = (x, y, s, c) => `<ellipse cx="${x}" cy="${y}" rx="${10 * s}" ry="${13 * s}" fill="${c}" stroke="${OL}" stroke-width="2.5"/>`;
const bone = (x, y, r = 0, c = '#fef9c3') => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-18 -3 h36 v6 h-36z" fill="${c}" stroke="${OL}" stroke-width="2"/><circle cx="-19" cy="-5" r="5" fill="${c}" stroke="${OL}" stroke-width="2"/><circle cx="-19" cy="5" r="5" fill="${c}" stroke="${OL}" stroke-width="2"/><circle cx="19" cy="-5" r="5" fill="${c}" stroke="${OL}" stroke-width="2"/><circle cx="19" cy="5" r="5" fill="${c}" stroke="${OL}" stroke-width="2"/></g>`;
const plates = (c = '#f97316') => `<g fill="${c}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round">${[[32, 66], [44, 60], [56, 58], [68, 60], [78, 66]].map(([x, y]) => `<path d="M${x - 7} ${y + 4} l7 -18 l7 18z"/>`).join('')}</g>`;
const frill = (c = '#f59e0b') => `<circle cx="84" cy="66" r="20" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M96 64 l16 -14 l-10 18z M90 62 l8 -20 l2 20z M104 80 l12 -2 l-10 6z" fill="#fef3c7" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`;
Object.assign(ENEMY_ART, {
  // ---- どこにでも出る ----
  'kyoryu|ころがり三葉虫': sprite('ky01', `<circle cx="60" cy="68" r="34" fill="#a8a29e" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2" fill="none" opacity=".6">${[20, 28, 36].map((r) => `<path d="M${60 - r} 68 a${r} ${r} 0 0 1 ${r * 2} 0"/>`).join('')}</g>${dEye(48, 64, '#fff')}${dEye(72, 64, '#fff')}${grin(80, 8)}<path d="M10 104 q10 -6 20 0 M92 104 q10 -6 20 0" stroke="#a8a29e" stroke-width="3" fill="none"/>`),
  'kyoryu|ぐるぐるアンモ': sprite('ky02', ammo('#fcd34d')),
  'kyoryu|琥珀づめ': sprite('ky03', `<path d="M30 30 q30 -14 60 0 q16 30 0 64 q-30 14 -60 0 q-16 -34 0 -64z" fill="#f59e0b" fill-opacity=".85" stroke="${OL}" stroke-width="3"/><g transform="translate(60 62)"><ellipse rx="10" ry="6" fill="#422006"/><path d="M-4 -4 q-10 -14 -18 -8 M4 -4 q10 -14 18 -8" stroke="#422006" stroke-width="2" fill="#fde68a" fill-opacity=".5"/><path d="M-8 4 l-6 6 M8 4 l6 6 M0 6 v8" stroke="#422006" stroke-width="2"/></g>${hl(40, 46, 10)}${evil(36, 14, '#fff')}`),
  'kyoryu|ちびラプトル': sprite('ky04', thero('#84cc16', '#ecfccb', `<path d="M66 44 q-4 -8 4 -12 M74 40 q0 -10 8 -10" stroke="#16a34a" stroke-width="3" fill="none"/>`)),
  'kyoryu|地層ミルフィーユ': sprite('ky05', `<g stroke="${OL}" stroke-width="2.5">${[['#fde68a', 30], ['#fca5a5', 44], ['#a8a29e', 58], ['#fdba74', 72], ['#78716c', 86]].map(([c, y]) => `<rect x="16" y="${y}" width="88" height="14" fill="${c}"/>`).join('')}</g>${bone(70, 79, -10)}${evil(48, 14, '#fff')}${grin(64, 10)}`),
  'kyoryu|足あとスタンプ': sprite('ky06', `<path d="M40 100 q-6 -30 10 -44 q16 14 10 44z M66 100 q0 -34 20 -46 q10 22 -6 46z M26 100 q-14 -20 -4 -38 q14 10 12 38z" fill="#92400e" stroke="${OL}" stroke-width="3"/>${evil(44, 12, '#fde047')}${grin(60, 10)}`),
  // ---- 回の雑魚 ----
  'kyoryu|ストロマぼうず': sprite('ky11', `<path d="M24 104 q-6 -50 36 -60 q42 10 36 60z" fill="#a16207" stroke="${OL}" stroke-width="3"/><g stroke="#fde68a" stroke-width="2.5" fill="none">${[90, 78, 66].map((y, i) => `<path d="M${30 + i * 4} ${y} q30 -${10 + i * 4} ${60 - i * 8} 0"/>`).join('')}</g><g fill="#22c55e">${[[44, 40], [60, 36], [76, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>${evil(72, 12, '#fff')}`),
  'kyoryu|スノーボールだま': sprite('ky12', `${orb(60, 66, 36, '#e0f2fe')}<path d="M34 50 q12 -8 20 4 q10 -12 22 0 M30 80 q14 6 28 -2 q12 10 28 0" stroke="#7dd3fc" stroke-width="3" fill="none"/>${hl(44, 46, 10)}${evil(64, 12, '#38bdf8')}${frown(82, 9)}<path d="M92 34 v14 M85 41 h14" stroke="#fff" stroke-width="3"/>`),
  'kyoryu|示相サンゴ': sprite('ky13', `<path d="M60 104 v-30 M60 74 q-20 -10 -22 -34 M60 74 q20 -6 24 -32 M60 86 q-28 -2 -34 -20 M60 84 q26 2 32 -16" stroke="${OL}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M60 104 v-30 M60 74 q-20 -10 -22 -34 M60 74 q20 -6 24 -32 M60 86 q-28 -2 -34 -20 M60 84 q26 2 32 -16" stroke="#fb7185" stroke-width="9" fill="none" stroke-linecap="round"/>${evil(64, 12, '#fff')}`),
  'kyoryu|糞石ころり': sprite('ky14', `<path d="M24 100 q-6 -20 20 -24 q-8 -20 16 -26 q-4 -18 14 -20 q2 14 12 20 q18 6 10 26 q22 6 10 24z" fill="#78350f" stroke="${OL}" stroke-width="3"/><path d="M40 82 q20 -6 40 0" stroke="#a16207" stroke-width="2" fill="none"/>${evil(70, 12, '#fde047')}${grin(86, 9)}`),
  'kyoryu|ハルキゲニアさかさ': sprite('ky15', `<g transform="rotate(180 60 66)"><path d="M14 70 q46 -14 92 0" stroke="${OL}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M14 70 q46 -14 92 0" stroke="#f9a8d4" stroke-width="9" fill="none" stroke-linecap="round"/><g stroke="${OL}" stroke-width="3" stroke-linecap="round">${[24, 38, 52, 66, 80, 94].map((x) => `<path d="M${x} 62 l-2 -16"/>`).join('')}</g><g stroke="#f472b6" stroke-width="3" stroke-linecap="round">${[26, 40, 54, 68, 82, 96].map((x) => `<path d="M${x} 72 v12"/>`).join('')}</g></g>${dEye(22, 64, '#fff')}<path d="M70 26 l6 -8 l6 8" stroke="#ef4444" stroke-width="3" fill="none"/>`),
  'kyoryu|オパビニア五つ目': sprite('ky16', `<ellipse cx="58" cy="76" rx="36" ry="16" fill="#c4b5fd" stroke="${OL}" stroke-width="3"/><path d="M92 76 l16 -12 v24z" fill="#a78bfa" stroke="${OL}" stroke-width="2.5"/><path d="M30 70 q-18 -4 -20 -22" stroke="${OL}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M30 70 q-18 -4 -20 -22" stroke="#a78bfa" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M6 44 l8 2 l-2 8" stroke="${OL}" stroke-width="3" fill="none"/><g>${[[40, 52], [52, 44], [64, 42], [76, 46], [58, 56]].map(([x, y]) => `<path d="M${x} 66 v${y - 66}" stroke="${OL}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="5" fill="#fef08a" stroke="${OL}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="1.8" fill="${OL}"/>`).join('')}</g>`),
  'kyoryu|メガネウラ': sprite('ky17', `<g fill="#bae6fd" fill-opacity=".6" stroke="${OL}" stroke-width="2"><path d="M58 50 q-30 -26 -52 -18 q20 18 52 22z M62 50 q30 -26 52 -18 q-20 18 -52 22z M58 58 q-30 4 -48 20 q22 0 48 -14z M62 58 q30 4 48 20 q-22 0 -48 -14z"/></g><path d="M60 46 v62" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><path d="M60 46 v62" stroke="#0ea5e9" stroke-width="5" stroke-linecap="round"/><circle cx="52" cy="40" r="7" fill="#22c55e" stroke="${OL}" stroke-width="2"/><circle cx="68" cy="40" r="7" fill="#22c55e" stroke="${OL}" stroke-width="2"/><path d="M48 36 l8 3 M72 36 l-8 3" stroke="${OL}" stroke-width="2.5"/>`),
  'kyoryu|ディメトロ帆': sprite('ky18', quad('#a16207', '#fde68a', `<path d="M30 70 q4 -46 24 -52 q20 4 26 52z" fill="#f97316" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2">${[38, 46, 54, 62, 70].map((x) => `<path d="M${x} 66 l${(x - 54) * 0.2} -40"/>`).join('')}</g>`)),
  'kyoryu|夜明けのエオラプトル': sprite('ky19', `<circle cx="96" cy="26" r="14" fill="#fdba74" stroke="${OL}" stroke-width="2"/>${thero('#fb923c', '#ffedd5')}`),
  'kyoryu|翼竜もどき': sprite('ky20', ptero('#a78bfa', `<path d="M44 92 q16 10 32 0" stroke="${OL}" stroke-width="2.5" fill="none"/>`)),
  'kyoryu|ステゴのトゲ尾': sprite('ky21', quad('#4d7c0f', '#d9f99d', `${plates()}<g fill="#fef3c7" stroke="${OL}" stroke-width="2" stroke-linejoin="round"><path d="M10 82 l-8 -10 l12 4z M14 88 l-10 2 l8 6z"/></g>`)),
  'kyoryu|胃石ごろごろ': sprite('ky22', `<g stroke="${OL}" stroke-width="3">${[[34, 80, 20, '#cbd5e1'], [74, 76, 24, '#e2e8f0'], [56, 96, 14, '#94a3b8']].map(([x, y, r, c]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.8}" fill="${c}"/>`).join('')}</g>${hl(64, 64, 8)}${evil(74, 14, '#fde047').replace(/cx="60"/g, 'cx="74"')}${grin(86, 8)}`),
  'kyoryu|フリル角竜': sprite('ky23', quad('#65a30d', '#ecfccb', '', frill())),
  'kyoryu|羽毛ラプトル': sprite('ky24', thero('#0ea5e9', '#e0f2fe', `<g fill="#38bdf8" stroke="${OL}" stroke-width="2">${[[66, 76], [72, 82], [44, 68], [36, 70]].map(([x, y]) => `<path d="M${x} ${y} q6 8 0 14 q-6 -6 0 -14z"/>`).join('')}</g><path d="M70 40 q-6 -10 2 -16 q2 8 8 10" fill="#38bdf8" stroke="${OL}" stroke-width="2"/>`)),
  'kyoryu|イリジウムのこな': sprite('ky25', `<g fill="#cbd5e1" stroke="${OL}" stroke-width="2">${[[30, 50, 8], [86, 44, 7], [44, 88, 6], [84, 92, 9], [60, 30, 5]].map(([x, y, r]) => `<path d="M${x} ${y - r} l${r} ${r} l-${r} ${r} l-${r} -${r}z"/>`).join('')}</g>${orb(60, 68, 22, '#e2e8f0')}${mono(60, 72, 'Ir', 14, '#334155')}${evil(58, 8, '#a855f7')}`),
  'kyoryu|衝突の灰': sprite('ky26', `<path d="M18 86 q-14 -4 -8 -18 q6 -10 18 -8 q2 -18 22 -20 q18 0 24 14 q18 -6 26 10 q10 20 -10 24z" fill="#57534e" stroke="${OL}" stroke-width="3"/><g fill="#a8a29e">${[[30, 100], [50, 104], [74, 100], [92, 106]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>${evil(70, 12, '#ef4444')}${frown(84, 9)}`),
  // ---- 回のボス ----
  'kyoryu|酸素の母シアノクイーン': sprite('ky31', `<path d="M20 110 q-4 -50 40 -58 q44 8 40 58z" fill="#a16207" stroke="${OL}" stroke-width="3"/><g stroke="#fde68a" stroke-width="2" fill="none">${[100, 90, 80].map((y) => `<path d="M26 ${y} q34 -12 68 0"/>`).join('')}</g><circle cx="60" cy="46" r="22" fill="#22c55e" stroke="${OL}" stroke-width="3"/><g fill="#bbf7d0" opacity=".8">${[[50, 40], [68, 52], [62, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>${crown(60, 20, 0.9)}${evil(48, 9, '#fef08a')}${grin(58, 8)}<g fill="#e0f2fe" stroke="${OL}" stroke-width="1.5">${[[20, 30, 5], [100, 24, 6], [92, 50, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`, { aura: '#22c55e' }),
  'kyoryu|地層の巨人ストラータ': sprite('ky32', `<g stroke="${OL}" stroke-width="3">${[['#fde68a', 34], ['#fca5a5', 50], ['#a8a29e', 66], ['#fdba74', 82], ['#78716c', 98]].map(([c, y], i) => `<rect x="${28 - i * 2}" y="${y}" width="${64 + i * 4}" height="16" fill="${c}"/>`).join('')}</g><path d="M28 60 l-18 10 l4 18 M92 60 l18 10 l-4 18" stroke="${OL}" stroke-width="7" fill="none" stroke-linecap="round"/>${bone(72, 90, 10)}${evil(42, 13, '#ef4444')}${grin(56, 11)}`, { aura: '#a16207' }),
  'kyoryu|三葉虫の大王トリロバイト': sprite('ky33', `${trilo('#78716c', `<g stroke="${OL}" stroke-width="2.5" stroke-linecap="round">${[56, 70, 84].map((y) => `<path d="M30 ${y} l-14 4 M90 ${y} l14 4"/>`).join('')}</g>${grin(56, 9)}`)}${crown(60, 18, 0.9)}`, { aura: '#a8a29e' }),
  'kyoryu|サーベル獣ゴルゴノプス': sprite('ky34', quad('#b45309', '#fde68a', '', `<path d="M98 82 v14 l3 -12z M88 82 v14 l3 -12z" fill="#fff" stroke="${OL}" stroke-width="1.5"/>`).replace('<ellipse cx="92" cy="76" rx="15" ry="11"', '<ellipse cx="92" cy="74" rx="18" ry="13"'), { aura: '#ef4444' }),
  'kyoryu|月の谷の狩人ヘレラ': sprite('ky35', `<path d="M22 30 a14 14 0 1 0 14 -12 a10 10 0 1 1 -14 12z" fill="#fef08a" stroke="${OL}" stroke-width="2"/>${thero('#9a3412', '#fed7aa')}`, { aura: '#a855f7' }),
  'kyoryu|ジュラの巨竜ブラキオ': sprite('ky36', sauro('#0d9488', '#ccfbf1', `${crown(102, 10, 0.55)}`), { aura: '#14b8a6' }),
  'kyoryu|帆の暴君スピノ': sprite('ky37', `<path d="M38 68 q6 -50 22 -54 q16 6 18 52z" fill="#ef4444" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2">${[44, 52, 60, 68].map((x) => `<path d="M${x} 64 l${(x - 56) * 0.15} -40"/>`).join('')}</g><path d="M2 100 q14 -8 28 0 q14 8 28 0 q14 -8 28 0 q14 8 32 0 v12 h-116z" fill="#38bdf8" opacity=".7"/>${thero('#0f766e', '#ccfbf1').replace('M64 72 q0 -28 22 -32 h16 q8 0 8 8 v6 q0 7 -7 7 h-14 q-8 0 -12 12z', 'M64 72 q0 -28 22 -32 h22 q8 0 8 6 v4 q0 6 -6 6 h-20 q-8 0 -14 14z')}`, { aura: '#ef4444' }),
  'kyoryu|灰の帝王デカン': sprite('ky38', `<path d="M10 108 l30 -60 h40 l30 60z" fill="#44403c" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M40 48 q-6 -20 6 -30 q4 12 14 10 q4 -14 14 -16 q8 16 6 36z" fill="#f97316" stroke="${OL}" stroke-width="2.5"/><path d="M44 66 q10 16 4 40 M74 64 q-6 20 2 42" stroke="#f97316" stroke-width="6" fill="none" stroke-linecap="round"/>${crown(60, 14, 0.8)}${evil(76, 12, '#fde047')}${grin(90, 10)}`, { aura: '#f97316' }),
  'kyoryu|金のアンモナイト': gold('ky39', ammo('url(#eg-ky39)', smug(96, 4).replace(/60 -/g, '96 -'))),
  // ---- ステージの敵（第1〜8回） ----
  'kyoryu|酸素あぶく': sprite('ky41', `<g fill="#e0f2fe" fill-opacity=".8" stroke="${OL}" stroke-width="2.5">${[[60, 64, 26], [30, 40, 10], [96, 36, 8], [92, 92, 9], [24, 88, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>${mono(60, 70, 'O₂', 14, '#0369a1')}${hl(48, 52, 8)}${evil(54, 10, '#38bdf8')}`),
  'kyoryu|ディッキンソニア': sprite('ky42', `<ellipse cx="60" cy="72" rx="44" ry="30" fill="#fdba74" stroke="${OL}" stroke-width="3"/><path d="M60 42 v60" stroke="${OL}" stroke-width="2"/><g stroke="${OL}" stroke-width="1.5" fill="none" opacity=".6">${[-36, -26, -16, -6, 6, 16, 26, 36].map((d) => `<path d="M${60 + d} 46 q${d * 0.2} 26 0 52"/>`).join('')}</g>${evil(66, 14, '#fff')}`),
  'kyoryu|金のストロマトライト': gold('ky43', `<path d="M24 104 q-6 -50 36 -60 q42 10 36 60z" fill="url(#eg-ky43)" stroke="${OL}" stroke-width="3"/><g stroke="#b45309" stroke-width="2" fill="none">${[90, 78, 66].map((y) => `<path d="M30 ${y} q30 -14 60 0"/>`).join('')}</g>${smug(72, 10)}`),
  'kyoryu|46億年どけい': sprite('ky44', `<path d="M36 22 h48 q0 28 -20 40 q20 12 20 40 h-48 q0 -28 20 -40 q-20 -12 -20 -40z" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><path d="M42 98 q4 -14 18 -18 q14 4 18 18z" fill="#a16207"/>${mono(60, 40, '46億', 11, '#92400e')}${evil(54, 10, '#ef4444')}<rect x="32" y="16" width="56" height="8" rx="3" fill="#92400e" stroke="${OL}" stroke-width="2"/><rect x="32" y="100" width="56" height="8" rx="3" fill="#92400e" stroke="${OL}" stroke-width="2"/>`),
  'kyoryu|チバニアン磁石': sprite('ky45', `<path d="M30 30 v40 a30 30 0 0 0 60 0 v-40 h-18 v40 a12 12 0 0 1 -24 0 v-40z" fill="#ef4444" stroke="${OL}" stroke-width="3"/><rect x="30" y="30" width="18" height="14" fill="#e2e8f0" stroke="${OL}" stroke-width="2"/><rect x="72" y="30" width="18" height="14" fill="#e2e8f0" stroke="${OL}" stroke-width="2"/>${mono(39, 41, 'S', 10)}${mono(81, 41, 'N', 10)}<path d="M46 92 l28 -12" stroke="#fde047" stroke-width="3"/>${evil(74, 10, '#fff')}`),
  'kyoryu|金のジルコン': gold('ky46', `<path d="M60 18 l22 22 v40 l-22 22 l-22 -22 v-40z" fill="url(#eg-ky46)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M38 40 h44 M38 80 h44 M60 18 v84" stroke="#b45309" stroke-width="1.5"/>${smug(58, 8)}`),
  'kyoryu|クリーニング針ねずみ': sprite('ky47', `<g stroke="${OL}" stroke-width="3" stroke-linecap="round">${Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.95 + i * 0.13); return `<path d="M54 72 l${Math.cos(a) * 42} ${Math.sin(a) * 42}"/>`; }).join('')}</g>${blob('#a8a29e', 76, 30, 22)}<path d="M84 74 l18 -4" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>${evil(70, 10, '#fff')}${grin(84, 7)}`),
  'kyoryu|置換いし': sprite('ky48', rock('#94a3b8', `${bone(60, 70, 20, '#e2e8f0')}<g fill="#38bdf8" opacity=".7">${[[40, 60], [76, 62], [56, 86]].map(([x, y]) => `<path d="M${x} ${y - 5} l4 5 l-4 5 l-4 -5z"/>`).join('')}</g>${evil(52, 12, '#fde047')}`)),
  'kyoryu|金の琥珀': gold('ky49', `<path d="M30 30 q30 -14 60 0 q16 30 0 64 q-30 14 -60 0 q-16 -34 0 -64z" fill="url(#eg-ky49)" stroke="${OL}" stroke-width="3"/><path d="M48 64 q10 -10 24 0 q-10 8 -24 0z" fill="#92400e"/>${smug(50, 10)}`),
  'kyoryu|C14はかり': sprite('ky50', `<path d="M60 26 v70 M30 40 h60" stroke="${OL}" stroke-width="4"/><path d="M20 40 l-10 26 h30z M100 40 l-10 26 h30z" fill="#fde68a" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><rect x="40" y="94" width="40" height="10" rx="3" fill="#78716c" stroke="${OL}" stroke-width="2"/>${mono(22, 62, '¹⁴C', 9)}${mono(98, 62, '5万', 9)}<circle cx="60" cy="24" r="8" fill="#fca5a5" stroke="${OL}" stroke-width="2"/>${evil(78, 6, '#fff')}`),
  'kyoryu|鍵層の火山灰': sprite('ky51', `<g stroke="${OL}" stroke-width="2.5">${[['#fde68a', 60], ['#f8fafc', 74], ['#a8a29e', 88]].map(([c, y]) => `<rect x="10" y="${y}" width="100" height="14" fill="${c}"/>`).join('')}</g><path d="M40 60 l14 -36 h12 l14 36z" fill="#57534e" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M52 24 q-6 -12 4 -16 q6 8 14 4" fill="#d6d3d1" stroke="${OL}" stroke-width="2"/><path d="M50 78 h-6 l4 -4" stroke="#334155" stroke-width="2" fill="none"/>${evil(46, 7, '#ef4444')}`),
  'kyoryu|金のメガロ': gold('ky52', `${bone(60, 56, -20, 'url(#eg-ky52)')}${bone(60, 82, 20, 'url(#eg-ky52)')}${smug(70, 10)}`),
  'kyoryu|バージェスどろ': sprite('ky53', `${blob('#78350f', 74, 38, 26)}<g fill="#fde68a" opacity=".8"><path d="M40 84 q6 -6 12 0 M70 90 q6 -6 12 0"/><ellipse cx="46" cy="90" rx="6" ry="3"/><ellipse cx="78" cy="96" rx="5" ry="2.5"/></g>${evil(66, 13, '#fde047')}${grin(80, 9)}`),
  'kyoryu|ピカイアにょろ': sprite('ky54', `<path d="M10 80 q20 -24 40 -4 q20 20 40 -4 q12 -12 22 -6" stroke="${OL}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M10 80 q20 -24 40 -4 q20 20 40 -4 q12 -12 22 -6" stroke="#fda4af" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M14 78 q36 -20 96 -12" stroke="#be123c" stroke-width="1.5" fill="none" stroke-dasharray="3 3"/>${dEye(108, 66, '#fff')}`),
  'kyoryu|金の三葉虫': gold('ky55', trilo('url(#eg-ky55)')),
  'kyoryu|無顎のヤツメ': sprite('ky56', `<path d="M110 70 q-30 -20 -60 0 q-20 14 -42 4" stroke="${OL}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M110 70 q-30 -20 -60 0 q-20 14 -42 4" stroke="#78716c" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="14" cy="74" r="9" fill="#7f1d1d" stroke="${OL}" stroke-width="2.5"/><g fill="#fff">${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${14 + Math.cos(i) * 5}" cy="${74 + Math.sin(i) * 5}" r="1.4"/>`).join('')}</g><g fill="${OL}">${[40, 46, 52, 58, 64, 70, 76].map((x) => `<circle cx="${x}" cy="${66 - (x - 40) * 0.05}" r="1.6"/>`).join('')}</g>${dEye(30, 64, '#fde047')}`),
  'kyoryu|ウミサソリ': sprite('ky57', `<path d="M60 96 q-4 -10 0 -20 q4 -10 0 -20" stroke="${OL}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M60 96 q-4 -10 0 -20 q4 -10 0 -20" stroke="#64748b" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="50" rx="22" ry="18" fill="#475569" stroke="${OL}" stroke-width="3"/><path d="M40 40 q-20 -6 -26 -24 l10 4 M80 40 q20 -6 26 -24 l-10 4" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M54 104 l-14 6 M66 104 l14 6" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M36 56 l-16 8 M84 56 l16 8" stroke="${OL}" stroke-width="3"/>${evil(48, 9, '#ef4444')}`),
  'kyoryu|金のシーラカンス': gold('ky58', fishy('url(#eg-ky58)', '#fef3c7', `<path d="M48 84 q-4 12 4 18 M72 86 q4 12 -2 18" stroke="${OL}" stroke-width="3" fill="none"/>`)),
  'kyoryu|ティクターリク': sprite('ky59', `<path d="M4 72 q14 -4 18 6" stroke="${OL}" stroke-width="3" fill="#a3e635"/><path d="M14 74 q10 -22 50 -22 q32 0 44 16 q-14 18 -44 16 q-36 -2 -50 -10z" fill="#84cc16" stroke="${OL}" stroke-width="3"/><path d="M50 84 q-6 14 4 20 l8 -4 M78 82 q4 14 14 16" stroke="${OL}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M50 84 q-6 14 4 20 l8 -4 M78 82 q4 14 14 16" stroke="#65a30d" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M2 108 h116" stroke="#38bdf8" stroke-width="4"/>${dEye(96, 60)}`),
  'kyoryu|羊膜たまご': sprite('ky60', `${egg(60, 68, 2.8, '#fef9c3')}<path d="M44 52 q16 -10 32 0 M38 78 q22 10 44 0" stroke="#fde68a" stroke-width="3" fill="none"/>${hl(46, 48, 10)}${evil(62, 11, '#22c55e')}${grin(78, 8)}`),
  'kyoryu|金のクックソニア': gold('ky61', `<path d="M60 104 v-30 M60 74 q-14 -10 -14 -32 M60 74 q14 -10 14 -32 M60 84 q-24 -6 -28 -26 M60 84 q24 -6 28 -26" stroke="${OL}" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="url(#eg-ky61)" stroke="${OL}" stroke-width="2">${[[46, 38], [74, 38], [32, 54], [88, 54]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="8"/>`).join('')}</g>${smug(96, 6)}`),
  'kyoryu|アースロプレウラ': sprite('ky62', `<g stroke="${OL}" stroke-width="2.5">${Array.from({ length: 7 }, (_, i) => `<rect x="${12 + i * 13}" y="${64 - Math.sin(i) * 6}" width="14" height="22" rx="5" fill="${i % 2 ? '#92400e' : '#b45309'}"/>`).join('')}</g><g stroke="${OL}" stroke-width="2" stroke-linecap="round">${Array.from({ length: 7 }, (_, i) => `<path d="M${18 + i * 13} ${86 - Math.sin(i) * 6} v12"/>`).join('')}</g><circle cx="104" cy="72" r="12" fill="#b45309" stroke="${OL}" stroke-width="2.5"/><path d="M108 60 q6 -10 12 -10 M100 60 q0 -10 -6 -14" stroke="${OL}" stroke-width="2" fill="none"/>${dEye(106, 70, '#fde047')}`),
  'kyoryu|シベリアようがん': sprite('ky63', `<path d="M8 104 q12 -40 30 -30 q10 -30 30 -18 q14 -24 36 -6 q14 10 8 54z" fill="#dc2626" stroke="${OL}" stroke-width="3"/><path d="M20 94 q16 -10 30 0 q16 -12 30 0 q14 -10 26 0" stroke="#fde047" stroke-width="3" fill="none"/>${evil(70, 14, '#fde047')}${grin(84, 11)}`),
  'kyoryu|金の石炭': gold('ky64', rock('url(#eg-ky64)', `<path d="M40 60 l14 10 l-6 14 M72 56 l8 16" stroke="#92400e" stroke-width="2" fill="none"/>${smug(70, 10)}`)),
  'kyoryu|竜盤こし': sprite('ky65', `<path d="M30 50 q30 -24 60 0 l-8 30 h-44z" fill="#fef3c7" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="58" r="8" fill="${OL}"/><path d="M44 80 l-10 26 M76 80 l10 26 M54 80 l-4 24" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M44 80 l-10 26 M76 80 l10 26 M54 80 l-4 24" stroke="#fef3c7" stroke-width="4" stroke-linecap="round"/>${evil(40, 12, '#ef4444')}`),
  'kyoryu|魚竜イルカもどき': sprite('ky66', `<path d="M6 64 l12 -14 v28z" fill="#0284c7" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M16 64 q30 -30 74 -10 l26 8 l-26 4 q-44 22 -74 -2z" fill="#38bdf8" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M52 50 l8 -16 l10 18" fill="#38bdf8" stroke="${OL}" stroke-width="2.5"/><path d="M50 74 l-6 14 l12 -8" fill="#0284c7" stroke="${OL}" stroke-width="2"/>${teeth(94, 62, 3)}${dEye(84, 54, '#fff')}`),
  'kyoryu|金のエオラプトル': gold('ky67', thero('url(#eg-ky67)', '#fef3c7')),
  'kyoryu|コエロフィシスの群れ': sprite('ky68', `<g transform="translate(-20 -10) scale(.7)">${thero('#a3e635', '#ecfccb')}</g><g transform="translate(36 30) scale(.7)">${thero('#65a30d', '#ecfccb')}</g>`),
  'kyoryu|プラテオ首のばし': sprite('ky69', `${sauro('#ca8a04', '#fef3c7').replace("M32 88 v18 M44 90 v16 M62 90 v16 M74 88 v18", "M50 90 v16 M64 90 v16")}`),
  'kyoryu|金のパンゲア': gold('ky70', `${orb(60, 64, 38, '#38bdf8')}<path d="M38 40 q20 -10 34 4 q14 12 6 30 q-10 18 -30 14 q-18 -6 -16 -26 q0 -14 6 -22z" fill="url(#eg-ky70)" stroke="${OL}" stroke-width="2.5"/>${smug(62, 8)}`),
  'kyoryu|ディプロのムチ尾': sprite('ky71', `${sauro('#7c3aed', '#ede9fe').replace('M24 78 q-14 4 -20 18 q14 -2 26 -10z', 'M24 78 q-10 10 -20 8 q-6 -2 -2 -10 q2 6 8 2 q6 -4 14 -10z')}<path d="M4 86 l-2 -6 M8 92 l-4 2" stroke="#ef4444" stroke-width="2"/>`),
  'kyoryu|アロサウルス': sprite('ky72', thero('#b91c1c', '#fecaca', `<path d="M94 38 l4 -6 l4 6" fill="#ef4444" stroke="${OL}" stroke-width="2"/>`)),
  'kyoryu|金の始祖鳥': gold('ky73', `<path d="M60 64 L10 44 q12 26 44 28z M60 64 L110 44 q-12 26 -44 28z" fill="url(#eg-ky73)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M60 76 q-4 20 -22 30 M60 76 q4 18 14 30" stroke="${OL}" stroke-width="3" fill="none"/><ellipse cx="60" cy="68" rx="12" ry="16" fill="url(#eg-ky73)" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="46" r="10" fill="url(#eg-ky73)" stroke="${OL}" stroke-width="3"/><path d="M68 48 l12 2 l-12 4" fill="#fde68a" stroke="${OL}" stroke-width="2"/>${teeth(70, 51, 2)}${smug(44, 4)}`),
  'kyoryu|マメンチ長首': sprite('ky74', `${sauro('#16a34a', '#dcfce7').replace(/M72 72 q16 -28 26 -50/g, 'M72 72 q20 -40 30 -60').replace('cx="102" cy="22"', 'cx="104" cy="12"').replace(dEye(103, 19), dEye(105, 9))}`),
  'kyoryu|ランフォの尾': sprite('ky75', `${ptero('#f97316')}<path d="M60 84 q-10 14 -30 22" stroke="${OL}" stroke-width="3" fill="none"/><path d="M30 106 l-8 -6 l-4 8 l8 6z" fill="#f97316" stroke="${OL}" stroke-width="2"/>${teeth(64, 54, 3)}`),
  'kyoryu|金のブロントサウルス': gold('ky76', sauro('url(#eg-ky76)', '#fef3c7')),
  'kyoryu|アンキロのハンマー': sprite('ky77', quad('#78716c', '#e7e5e4', `<g fill="#a8a29e" stroke="${OL}" stroke-width="2">${[[34, 66], [46, 62], [58, 62], [70, 64], [40, 76], [54, 74], [68, 76]].map(([x, y]) => `<path d="M${x - 5} ${y} l5 -7 l5 7z"/>`).join('')}</g><ellipse cx="6" cy="92" rx="9" ry="7" fill="#57534e" stroke="${OL}" stroke-width="3"/>`)),
  'kyoryu|パキケファロ頭突き': sprite('ky78', `${thero('#0891b2', '#cffafe').replace('M64 72 q0 -28 22 -32 h16 q8 0 8 8 v6 q0 7 -7 7 h-14 q-8 0 -12 12z', 'M64 72 q0 -30 28 -32 q14 -2 18 12 v6 q0 7 -7 7 h-14 q-8 0 -12 12z')}<path d="M82 42 q10 -20 28 0" fill="#e0f2fe" stroke="${OL}" stroke-width="3"/><g fill="#fff" stroke="${OL}" stroke-width="1.5">${[[82, 44], [110, 44], [96, 32]].map(([x, y]) => `<path d="M${x} ${y} l3 -5 l3 5z"/>`).join('')}</g>`),
  'kyoryu|金のパラサウロ': gold('ky79', `${quad('url(#eg-ky79)', '#fef3c7', '', `<path d="M86 70 q-20 -20 -36 -24 q-4 4 2 8 q16 4 30 22z" fill="#fde68a" stroke="${OL}" stroke-width="2.5"/>`)}<path d="M30 40 q-6 -6 -12 -2 M26 32 q-10 -8 -18 0" stroke="#fde047" stroke-width="3" fill="none"/>`),
  'kyoryu|オヴィラプトルの巣': sprite('ky80', `<path d="M14 100 q46 20 92 0 q-6 -16 -46 -16 q-40 0 -46 16z" fill="#a16207" stroke="${OL}" stroke-width="3"/>${egg(36, 88, 0.9, '#e0f2fe')}${egg(56, 90, 0.9, '#e0f2fe')}${egg(78, 88, 0.9, '#e0f2fe')}<path d="M24 82 q-2 -36 36 -40 q38 4 36 40 q-12 -14 -36 -14 q-24 0 -36 14z" fill="#f472b6" stroke="${OL}" stroke-width="3"/><path d="M50 44 q4 -24 20 -26 q10 0 10 10 q-2 10 -12 14" fill="#f472b6" stroke="${OL}" stroke-width="3"/><path d="M60 22 q4 -12 12 -8 q-4 6 -2 12" fill="#ef4444" stroke="${OL}" stroke-width="2"/>${dEye(70, 28)}`),
  'kyoryu|モササウルス': sprite('ky81', `${fishy('#1d4ed8', '#bfdbfe', `${teeth(80, 72, 4)}`).replace(/M24 64 l-16 -16 v32z/, 'M24 64 l-18 -6 l4 20z')}<path d="M44 84 l-8 14 l14 -6 M74 86 l2 14 l8 -10" fill="#1e40af" stroke="${OL}" stroke-width="2.5"/>`),
  'kyoryu|金のティラノの歯': gold('ky82', `<path d="M44 26 h32 q-2 50 -16 76 q-14 -26 -16 -76z" fill="url(#eg-ky82)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M74 34 q-2 30 -12 58" stroke="#b45309" stroke-width="2" fill="none" stroke-dasharray="2 3"/>${smug(46, 7)}`),
  'kyoryu|衝撃石英': sprite('ky83', `<path d="M60 14 l26 26 v44 l-26 26 l-26 -26 v-44z" fill="#e0e7ff" fill-opacity=".9" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g stroke="#6366f1" stroke-width="2">${[36, 46, 56, 66, 76].map((y) => `<path d="M36 ${y} l48 ${12}"/>`).join('')}</g>${evil(56, 10, '#ef4444')}`),
  'kyoryu|メガ津波': sprite('ky84', `<path d="M4 108 q8 -70 60 -84 q40 -6 52 22 q-20 -12 -34 4 q22 4 22 26 q-16 -14 -30 -4 q6 20 30 36z" fill="#0284c7" stroke="${OL}" stroke-width="3"/><path d="M60 26 q30 -6 44 16" stroke="#e0f2fe" stroke-width="4" fill="none" stroke-linecap="round"/>${evil(66, 12, '#fff')}${grin(82, 9)}`),
  'kyoryu|金のスズメ': gold('ky85', `<ellipse cx="58" cy="72" rx="28" ry="22" fill="url(#eg-ky85)" stroke="${OL}" stroke-width="3"/><circle cx="76" cy="52" r="15" fill="url(#eg-ky85)" stroke="${OL}" stroke-width="3"/><path d="M88 52 l12 4 l-12 4z" fill="#f59e0b" stroke="${OL}" stroke-width="2"/><path d="M32 70 l-18 -6 l6 14z" fill="#b45309" stroke="${OL}" stroke-width="2"/><path d="M52 92 v12 M64 92 v12" stroke="${OL}" stroke-width="3"/>${smug(48, 4).replace(/60 -/g, '76 -')}<circle cx="80" cy="50" r="2" fill="${OL}"/>`),
  'kyoryu|メガロドンの歯': sprite('ky86', `<path d="M28 30 h64 l-6 12 q-14 40 -26 62 q-12 -22 -26 -62z" fill="#e7e5e4" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M28 30 h64 v10 h-64z" fill="#78716c" stroke="${OL}" stroke-width="2"/><g stroke="${OL}" stroke-width="1.5">${Array.from({ length: 8 }, (_, i) => `<path d="M${36 + i * 3} ${44 + i * 7} l-3 2 M${84 - i * 3} ${44 + i * 7} l3 2"/>`).join('')}</g>${evil(60, 9, '#ef4444')}`),
  'kyoryu|マンモスの毛': sprite('ky87', `${quad('#92400e', '#fde68a', '', `<path d="M100 80 q14 10 6 26 q-4 -10 -12 -14" fill="none" stroke="#fef3c7" stroke-width="5" stroke-linecap="round"/><path d="M100 80 q14 10 6 26 q-4 -10 -12 -14" fill="none" stroke="${OL}" stroke-width="1.5"/>`)}<g stroke="#78350f" stroke-width="2">${[30, 40, 50, 60, 70].map((x) => `<path d="M${x} 90 l-2 10"/>`).join('')}</g>`),
  'kyoryu|金のドードー': gold('ky88', `<ellipse cx="54" cy="76" rx="30" ry="26" fill="url(#eg-ky88)" stroke="${OL}" stroke-width="3"/><circle cx="74" cy="46" r="14" fill="url(#eg-ky88)" stroke="${OL}" stroke-width="3"/><path d="M84 44 q20 2 18 14 q-6 6 -18 -2z" fill="#fde68a" stroke="${OL}" stroke-width="2.5"/><path d="M26 66 q-10 -10 -4 -20 q6 8 10 6" fill="#fef3c7" stroke="${OL}" stroke-width="2"/><path d="M46 100 v8 M62 100 v8" stroke="${OL}" stroke-width="4"/><circle cx="74" cy="44" r="2.5" fill="${OL}"/>`),
});

// ===== 毒と兵器（doku・エクストラ章 v4.27）：毒・ガス・兵器を「ゆるコワ」の物のモンスターにして描く =====
const flask = (c, extra = '') => `<path d="M48 20 h24 v26 l24 44 q4 14 -10 14 h-52 q-14 0 -10 -14 l24 -44z" fill="#f8fafc" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M36 74 h48 l10 18 q2 8 -8 8 h-52 q-10 0 -8 -8z" fill="${c}"/><rect x="44" y="14" width="32" height="8" rx="3" fill="#94a3b8" stroke="${OL}" stroke-width="2.5"/>${extra}`;
const cloudy = (c, extra = '') => `<path d="M20 86 q-14 -2 -10 -18 q4 -12 18 -10 q2 -20 24 -22 q20 0 26 16 q20 -6 28 12 q10 22 -12 24z" fill="${c}" stroke="${OL}" stroke-width="3"/>${extra}`;
const tankS = (c, extra = '') => `<rect x="14" y="76" width="92" height="22" rx="11" fill="#475569" stroke="${OL}" stroke-width="3"/><g fill="#94a3b8" stroke="${OL}" stroke-width="2">${[26, 42, 58, 74, 90].map((x) => `<circle cx="${x}" cy="87" r="6"/>`).join('')}</g><path d="M22 76 l8 -18 h56 l10 18z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><rect x="40" y="42" width="34" height="18" rx="6" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M74 50 h36" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M74 50 h36" stroke="${c}" stroke-width="4" stroke-linecap="round"/>${extra}`;
const shipS = (c, extra = '') => `<path d="M2 104 q14 -6 28 0 q14 6 28 0 q14 -6 28 0 q14 6 32 0 v14 h-116z" fill="#38bdf8" opacity=".7"/><path d="M10 80 h100 l-12 20 h-76z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><rect x="40" y="58" width="36" height="22" fill="${c}" stroke="${OL}" stroke-width="3"/><rect x="52" y="40" width="12" height="18" fill="${c}" stroke="${OL}" stroke-width="2.5"/><path d="M76 66 h28 M20 72 h20" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>${extra}`;
const jetS = (c, extra = '') => `<path d="M60 14 q8 14 8 34 l40 26 v8 l-40 -10 v22 l12 10 v6 l-20 -6 l-20 6 v-6 l12 -10 v-22 l-40 10 v-8 l40 -26 q0 -20 8 -34z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="60" cy="40" rx="4" ry="9" fill="#7dd3fc" stroke="${OL}" stroke-width="1.5"/>${extra}`;
const propS = (c, extra = '') => `<rect x="14" y="54" width="92" height="12" rx="5" fill="${c}" stroke="${OL}" stroke-width="3"/><ellipse cx="60" cy="66" rx="16" ry="30" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M44 100 h32" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M44 30 h32" stroke="#64748b" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="32" r="4" fill="${OL}"/>${extra}`;
const scrollS = (c = '#fef3c7', extra = '') => `<rect x="26" y="24" width="68" height="80" rx="4" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M20 24 h80 M20 104 h80" stroke="#a16207" stroke-width="8" stroke-linecap="round"/><path d="M36 42 h48 M36 52 h40 M36 62 h44" stroke="#a16207" stroke-width="2"/>${extra}`;
const bombS = (c, extra = '') => `<circle cx="56" cy="70" r="30" fill="${c}" stroke="${OL}" stroke-width="3"/><rect x="64" y="32" width="14" height="12" rx="2" fill="#94a3b8" stroke="${OL}" stroke-width="2.5" transform="rotate(30 71 38)"/><path d="M78 30 q10 -10 6 -20" stroke="#a16207" stroke-width="3" fill="none"/><path d="M84 10 l4 -4 M86 14 l6 0 M82 8 l0 -6" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>${hl(40, 58, 8)}${extra}`;
const skullS = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 4 q-4 -16 10 -16 q14 0 10 16 v6 h-20z" fill="#fff" stroke="${OL}" stroke-width="2"/><circle cx="-4" cy="0" r="3" fill="${OL}"/><circle cx="4" cy="0" r="3" fill="${OL}"/><path d="M-4 10 v-3 M0 10 v-3 M4 10 v-3" stroke="${OL}" stroke-width="1.5"/></g>`;
Object.assign(ENEMY_ART, {
  // ---- どこにでも出る ----
  'doku|どくろラベル': sprite('dk01', `<path d="M22 30 h76 v66 l-38 12 l-38 -12z" fill="#fde047" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${skullS(60, 58, 2)}${evil(40, 14, '#ef4444')}`),
  'doku|まぜるな危険': sprite('dk02', `<path d="M24 44 h28 v56 h-28z" fill="#38bdf8" stroke="${OL}" stroke-width="3"/><path d="M68 44 h28 v56 h-28z" fill="#f472b6" stroke="${OL}" stroke-width="3"/><rect x="30" y="32" width="16" height="12" fill="#e2e8f0" stroke="${OL}" stroke-width="2"/><rect x="74" y="32" width="16" height="12" fill="#e2e8f0" stroke="${OL}" stroke-width="2"/><path d="M52 70 h16" stroke="#ef4444" stroke-width="4"/><path d="M60 62 v16" stroke="#ef4444" stroke-width="4"/><path d="M40 20 q10 -10 20 0 q10 -10 20 0" stroke="#a3e635" stroke-width="3" fill="none"/>${evil(66, 22, '#fff')}`),
  'doku|毒きのこぼうや': sprite('dk03', `<path d="M48 70 h24 v32 q-12 6 -24 0z" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><path d="M16 72 q0 -44 44 -46 q44 2 44 46z" fill="#a855f7" stroke="${OL}" stroke-width="3"/><g fill="#fef08a">${[[36, 50, 6], [62, 40, 7], [84, 56, 5], [52, 62, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>${evil(84, 8, '#fde047')}`),
  'doku|不発弾ころり': sprite('dk04', bombS('#57534e', `${evil(68, 10, '#fde047')}${grin(84, 8)}`)),
  'doku|鉄条網のトゲ': sprite('dk05', `<path d="M8 70 q14 -20 28 0 t28 0 t28 0 t20 -6" stroke="#64748b" stroke-width="5" fill="none"/><g stroke="${OL}" stroke-width="3" stroke-linecap="round">${[22, 50, 78, 102].map((x) => `<path d="M${x - 6} 64 l12 12 M${x + 6} 64 l-12 12"/>`).join('')}</g>${evil(44, 14, '#ef4444')}`),
  'doku|ガスもくもく': sprite('dk06', cloudy('#a3e635', `${evil(66, 12, '#fff')}${grin(80, 9)}`)),
  // ---- 回の雑魚 ----
  'doku|ドクニンジン': sprite('dk11', `<path d="M60 104 v-50" stroke="#15803d" stroke-width="5"/><g fill="#fff" stroke="${OL}" stroke-width="1.5">${[[40, 40], [60, 30], [80, 40], [50, 48], [70, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g><path d="M60 80 q-20 -6 -30 6 M60 70 q20 -6 32 6" stroke="#15803d" stroke-width="4" fill="#22c55e"/><g fill="#7f1d1d">${[[56, 90], [64, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>${evil(60, 10, '#fde047')}`),
  'doku|ヒ素のこな': sprite('dk12', `<path d="M26 98 q34 -46 68 0z" fill="#f8fafc" stroke="${OL}" stroke-width="3"/><g fill="#cbd5e1">${[[40, 90], [56, 82], [70, 92], [62, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>${mono(60, 50, 'As', 16, '#475569')}${evil(84, 10, '#ef4444')}`),
  'doku|塩素のきり': sprite('dk13', cloudy('#d9f99d', `${mono(60, 74, 'Cl', 14, '#3f6212')}${evil(62, 14, '#fde047')}`)),
  'doku|塹壕ねずみ': sprite('dk14', `<path d="M4 96 h112 v14 h-112z" fill="#78350f"/>${blob('#78716c', 80, 26, 20)}<circle cx="44" cy="58" r="8" fill="#a8a29e" stroke="${OL}" stroke-width="2"/><circle cx="76" cy="58" r="8" fill="#a8a29e" stroke="${OL}" stroke-width="2"/><path d="M86 94 q20 4 26 -10" stroke="#fda4af" stroke-width="3" fill="none"/>${evil(74, 10, '#ef4444')}<circle cx="60" cy="84" r="3" fill="#fda4af"/>`),
  'doku|ひみつの申告書': sprite('dk15', scrollS('#f8fafc', `<rect x="34" y="70" width="52" height="16" fill="${OL}"/>${mono(60, 34, '申告', 10, '#475569')}${evil(56, 0, '#fde047')}`)),
  'doku|廃棄タンク': sprite('dk16', `<rect x="30" y="30" width="60" height="72" rx="10" fill="#facc15" stroke="${OL}" stroke-width="3"/><path d="M30 46 h60 M30 86 h60" stroke="${OL}" stroke-width="2.5"/>${skullS(60, 66, 1.3)}${evil(36, 10, '#ef4444').replace(/y="/g, 'y="')}`),
  'doku|不審なふくろ': sprite('dk17', `<path d="M30 46 h60 l6 58 h-72z" fill="#d6d3d1" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M44 46 q0 -20 16 -20 q16 0 16 20" stroke="${OL}" stroke-width="3" fill="none"/><path d="M90 30 l6 -10 M100 36 l10 -4" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>${mono(98, 30, '?', 16, '#ef4444')}${evil(70, 12, '#fde047')}`),
  'doku|除染シャワー': sprite('dk18', `<path d="M60 14 v22 M42 36 h36 l-6 10 h-24z" stroke="${OL}" stroke-width="3" fill="#94a3b8" stroke-linejoin="round"/><g stroke="#38bdf8" stroke-width="3" stroke-linecap="round">${[44, 52, 60, 68, 76].map((x) => `<path d="M${x} 52 l-${(60 - x) * 0.3} 20"/>`).join('')}</g>${blob('#e0f2fe', 92, 26, 14)}${evil(92, 10, '#0284c7')}`),
  'doku|火縄じゅう': sprite('dk19', `<path d="M8 66 h78 l20 -6 v14 l-24 8 h-74z" fill="#92400e" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M8 62 h70" stroke="#57534e" stroke-width="6" stroke-linecap="round"/><path d="M70 82 q-6 16 6 20" stroke="#a16207" stroke-width="3" fill="none"/><circle cx="76" cy="102" r="3" fill="#f97316"/>${evil(52, 22, '#fde047')}`),
  'doku|冷戦の壁': sprite('dk20', `<g stroke="${OL}" stroke-width="2">${[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${12 + c * 24 + (r % 2) * 12}" y="${34 + r * 18}" width="24" height="18" fill="#a8a29e"/>`).join('')).join('')}</g><path d="M30 48 q20 10 40 -4 M50 80 q16 -6 30 4" stroke="#ef4444" stroke-width="3" fill="none"/>${evil(64, 18, '#fde047')}`),
  'doku|キャタピラ虫': sprite('dk21', `<rect x="12" y="62" width="96" height="34" rx="17" fill="#475569" stroke="${OL}" stroke-width="3"/><g fill="#94a3b8" stroke="${OL}" stroke-width="2">${[28, 46, 64, 82, 98].map((x) => `<circle cx="${x > 96 ? 92 : x}" cy="79" r="8"/>`).join('')}</g><g stroke="${OL}" stroke-width="2">${Array.from({ length: 12 }, (_, i) => `<path d="M${16 + i * 8} 62 v-4"/>`).join('')}</g><path d="M92 52 q8 -14 16 -12 M100 54 q12 -6 14 4" stroke="${OL}" stroke-width="2.5" fill="none"/>${evil(46, 26, '#fde047')}`),
  'doku|ソナーぴん': sprite('dk22', `<g stroke="#38bdf8" stroke-width="3" fill="none">${[16, 28, 40].map((r) => `<path d="M${60 + r} 64 a${r} ${r} 0 0 0 0 -${r * 0.01}"/><circle cx="60" cy="64" r="${r}" stroke-dasharray="4 6"/>`).join('')}</g>${orb(60, 64, 12, '#0ea5e9')}${evil(64, 6, '#fff')}`),
  'doku|ソニックブーム': sprite('dk23', `<g stroke="#f97316" stroke-width="4" fill="none">${[18, 30, 42].map((r) => `<path d="M${40 + r} 20 q-${r} 44 0 88"/>`).join('')}</g>${jetS('#94a3b8').replace(/<path d="M60 14/, '<path transform="translate(-22 0) rotate(90 60 60) scale(.6) translate(40 40)" d="M60 14')}${evil(64, 14, '#ef4444')}`),
  'doku|ドッグファイト犬': sprite('dk24', `<path d="M30 50 q-14 -24 6 -30 l10 18z M90 50 q14 -24 -6 -30 l-10 18z" fill="#a16207" stroke="${OL}" stroke-width="3"/>${blob('#d97706', 80, 32, 30)}<path d="M16 62 h88" stroke="#64748b" stroke-width="8" stroke-linecap="round"/><ellipse cx="44" cy="52" rx="10" ry="7" fill="#7dd3fc" stroke="${OL}" stroke-width="2"/><ellipse cx="76" cy="52" rx="10" ry="7" fill="#7dd3fc" stroke="${OL}" stroke-width="2"/>${grin(86, 10)}`),
  'doku|不発の子弾': sprite('dk25', `<g>${[[34, 60], [70, 52], [52, 88], [86, 86]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${12 - i}" fill="#78716c" stroke="${OL}" stroke-width="2.5"/><path d="M${x - 4} ${y - 2} q4 -3 8 0" stroke="#fde047" stroke-width="2" fill="none"/>`).join('')}</g>`),
  'doku|軍拡スパイラル': sprite('dk26', `<path d="M60 64 m0 -6 a6 6 0 1 1 -6 8 a14 14 0 1 1 16 -18 a24 24 0 1 1 -30 28 a34 34 0 1 1 46 -40" stroke="#ef4444" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M90 26 l6 -12 l4 14z" fill="#ef4444"/>${evil(64, 10, '#fde047')}`),
  // ---- 回のボス ----
  'doku|毒草の魔女トリカブト': sprite('dk31', `<path d="M60 108 v-40" stroke="#15803d" stroke-width="6"/><path d="M60 92 q-26 -2 -34 12 M60 84 q26 -2 34 12" stroke="#15803d" stroke-width="5" fill="none"/><g fill="#6d28d9" stroke="${OL}" stroke-width="2.5">${[[60, 30], [40, 46], [80, 46], [50, 64], [70, 64]].map(([x, y]) => `<path d="M${x - 10} ${y + 8} q0 -20 10 -20 q10 0 10 20 q-10 -6 -20 0z"/>`).join('')}</g>${crown(60, 14, 0.8)}${evil(46, 10, '#fde047')}`, { aura: '#8b5cf6' }),
  'doku|毒ガス将軍マスタード': sprite('dk32', `${cloudy('#ca8a04')}<path d="M36 34 h48 l-6 -12 h-36z" fill="#3f6212" stroke="${OL}" stroke-width="3"/><path d="M34 34 h52" stroke="${OL}" stroke-width="4"/>${evil(62, 13, '#ef4444')}${grin(78, 11)}<g fill="#fde047">${[[30, 96], [90, 98]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`, { aura: '#ca8a04' }),
  'doku|申告逃れのブラックボックス': sprite('dk33', `<path d="M24 46 l36 -18 l36 18 v46 l-36 18 l-36 -18z" fill="#111827" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M24 46 l36 18 l36 -18 M60 64 v46" stroke="#4b5563" stroke-width="2"/><path d="M40 88 l8 -6 M72 82 l8 6" stroke="#ef4444" stroke-width="3"/>${evil(62, 13, '#ef4444')}<path d="M48 22 l12 -10 l12 10" stroke="#facc15" stroke-width="3" fill="none"/>`, { aura: '#6b7280' }),
  'doku|地下の毒霧ファントム': sprite('dk34', `<path d="M26 108 q-8 -60 34 -74 q42 14 34 74 l-8 -10 l-8 10 l-8 -10 l-9 10 l-9 -10 l-8 10 l-8 -10z" fill="#bef264" fill-opacity=".85" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><rect x="8" y="16" width="104" height="10" fill="#334155"/><path d="M20 26 v8 M100 26 v8" stroke="#334155" stroke-width="3"/>${evil(64, 12, '#7f1d1d')}${grin(80, 10)}`, { aura: '#84cc16' }),
  'doku|終末時計ドゥームズデイ': sprite('dk35', `${orb(60, 66, 40, '#f8fafc')}<g stroke="${OL}" stroke-width="2">${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<path d="M${60 + Math.cos(a) * 34} ${66 + Math.sin(a) * 34} L${60 + Math.cos(a) * 30} ${66 + Math.sin(a) * 30}"/>`; }).join('')}</g><path d="M60 66 v-28 M60 66 l-6 -26" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>${mono(60, 98, '23:58', 10, '#dc2626')}${evil(72, 13, '#ef4444')}`, { aura: '#ef4444' }),
  'doku|鋼鉄の巨艦ドレッド': sprite('dk36', shipS('#64748b', `${evil(68, 10, '#fde047')}<path d="M56 30 h6 v10 h-6z" fill="#1f2937"/>`), { aura: '#64748b' }),
  'doku|音速の黒鷲ステルス': sprite('dk37', jetS('#1f2937', `<path d="M40 64 l-10 6 M80 64 l10 6" stroke="#ef4444" stroke-width="2"/>${evil(58, 12, '#ef4444')}`), { aura: '#334155' }),
  'doku|軍拡の王アームズレース': sprite('dk38', `<path d="M20 108 v-40 h80 v40z" fill="#7f1d1d" stroke="${OL}" stroke-width="3"/><g fill="#94a3b8" stroke="${OL}" stroke-width="2">${[[30, 60, 20], [46, 52, 28], [62, 44, 36], [78, 52, 28], [94, 60, 20]].map(([x, y, h]) => `<path d="M${x - 5} ${y + h} v-${h} l5 -8 l5 8 v${h}z"/>`).join('')}</g>${crown(60, 22, 1)}${evil(82, 16, '#fde047')}${grin(96, 10)}`, { aura: '#dc2626' }),
  'doku|金の解毒薬': gold('dk39', flask('url(#eg-dk39)', `${mono(60, 92, '+', 18, '#fff')}${smug(56, 8)}`)),
  // ---- ステージの敵 ----
  'doku|水銀のしずく': sprite('dk41', `<path d="M60 22 q30 40 30 58 a30 30 0 0 1 -60 0 q0 -18 30 -58z" fill="#cbd5e1" stroke="${OL}" stroke-width="3"/>${hl(46, 70, 10)}${mono(60, 98, 'Hg', 12, '#334155')}${evil(72, 12, '#ef4444')}`),
  'doku|一酸化炭素のけむり': sprite('dk42', `<path d="M40 108 v-26 h40 v26z" fill="#78716c" stroke="${OL}" stroke-width="3"/>${cloudy('#e5e7eb', `${mono(60, 72, 'CO', 14, '#475569')}${evil(58, 14, '#ef4444')}`).replace('M20 86', 'M20 76')}`),
  'doku|金のジギタリス': gold('dk43', `<path d="M60 108 v-80" stroke="#15803d" stroke-width="5"/><g fill="url(#eg-dk43)" stroke="${OL}" stroke-width="2">${[30, 44, 58, 72].map((y, i) => `<path d="M${60 + (i % 2 ? 4 : -4)} ${y} q${i % 2 ? 20 : -20} 2 ${i % 2 ? 22 : -22} 14 q${i % 2 ? -14 : 14} 4 ${i % 2 ? -22 : 22} -4z"/>`).join('')}</g>${smug(92, 8)}`),
  'doku|毒見の皿': sprite('dk44', `<ellipse cx="60" cy="84" rx="46" ry="16" fill="#f8fafc" stroke="${OL}" stroke-width="3"/><ellipse cx="60" cy="80" rx="30" ry="8" fill="#e2e8f0"/><path d="M40 76 q20 -26 40 0" fill="#f97316" stroke="${OL}" stroke-width="2.5"/><path d="M50 50 q10 -10 20 0" stroke="#a3e635" stroke-width="3" fill="none"/>${evil(64, 10, '#ef4444')}`),
  'doku|黒い銀のさじ': sprite('dk45', `<ellipse cx="60" cy="46" rx="20" ry="26" fill="#1f2937" stroke="${OL}" stroke-width="3"/><path d="M60 72 v36" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>${hl(52, 38, 8)}${evil(46, 8, '#fde047')}`),
  'doku|金のマーシュ管': gold('dk46', `<path d="M30 30 v40 q0 20 20 20 h20 q20 0 20 -20 v-40" stroke="url(#eg-dk46)" stroke-width="10" fill="none"/><path d="M30 30 v40 q0 20 20 20 h20 q20 0 20 -20 v-40" stroke="${OL}" stroke-width="2" fill="none"/>${smug(66, 8)}`),
  'doku|布マスクの亡霊': sprite('dk47', `<path d="M30 108 q-8 -60 30 -70 q38 10 30 70 l-8 -8 l-7 8 l-8 -8 l-7 8 l-7 -8 l-8 8z" fill="#e5e7eb" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><rect x="38" y="62" width="44" height="18" rx="6" fill="#d6d3d1" stroke="${OL}" stroke-width="2"/><path d="M38 66 l-10 -4 M82 66 l10 -4" stroke="${OL}" stroke-width="2"/>${evil(52, 12, '#1f2937')}`),
  'doku|鉄条網のくさり': sprite('dk48', `<g fill="none" stroke="#64748b" stroke-width="5">${[24, 44, 64, 84].map((x) => `<ellipse cx="${x + 6}" cy="64" rx="12" ry="8"/>`).join('')}</g><g stroke="${OL}" stroke-width="2.5">${[30, 50, 70, 90].map((x) => `<path d="M${x} 52 v-8 M${x} 76 v8"/>`).join('')}</g>${evil(40, 16, '#ef4444')}`),
  'doku|金のガスマスク': gold('dk49', `<ellipse cx="60" cy="58" rx="32" ry="36" fill="url(#eg-dk49)" stroke="${OL}" stroke-width="3"/><circle cx="46" cy="52" r="10" fill="#1f2937" stroke="${OL}" stroke-width="2"/><circle cx="74" cy="52" r="10" fill="#1f2937" stroke="${OL}" stroke-width="2"/><rect x="50" y="76" width="20" height="24" rx="6" fill="#a16207" stroke="${OL}" stroke-width="2.5"/><g stroke="${OL}" stroke-width="1.5">${[82, 88, 94].map((y) => `<path d="M50 ${y} h20"/>`).join('')}</g>`),
  'doku|風向きくるり': sprite('dk50', `<path d="M60 20 v86" stroke="${OL}" stroke-width="4"/><path d="M60 26 l40 8 l-40 10z" fill="#ef4444" stroke="${OL}" stroke-width="2.5"/><path d="M14 70 q16 -10 30 0 t30 0 M20 86 q16 -10 30 0" stroke="#a3e635" stroke-width="4" fill="none"/>${evil(54, 18, '#fde047')}`),
  'doku|ホスゲンの影': sprite('dk51', cloudy('#f1f5f9', `<path d="M30 90 q30 10 60 0" stroke="#94a3b8" stroke-width="3" fill="none" stroke-dasharray="4 4"/>${evil(64, 13, '#7c3aed')}${frown(80, 9)}`)),
  'doku|金の議定書': gold('dk52', scrollS('url(#eg-dk52)', `${mono(60, 92, '1925', 11, '#92400e')}${smug(74, 10)}`)),
  'doku|申告もれ': sprite('dk53', `${scrollS('#f8fafc', `<path d="M36 72 h20" stroke="#a16207" stroke-width="2"/>`)}<path d="M70 70 q10 10 0 22 q-10 -12 0 -22z" fill="#38bdf8" stroke="${OL}" stroke-width="2"/>${evil(54, 12, '#ef4444')}`),
  'doku|チャレンジ査察': sprite('dk54', `<circle cx="50" cy="54" r="26" fill="#e0f2fe" fill-opacity=".8" stroke="${OL}" stroke-width="5"/><path d="M68 74 l28 28" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path d="M68 74 l28 28" stroke="#a16207" stroke-width="6" stroke-linecap="round"/>${evil(54, 10, '#0284c7').replace(/60 -/g, '50 -')}`),
  'doku|金の申告ファイル': gold('dk55', `<path d="M24 34 h30 l8 8 h34 v58 h-72z" fill="url(#eg-dk55)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${smug(70, 10)}`),
  'doku|海に捨てた缶': sprite('dk56', `<path d="M2 50 q14 -6 28 0 q14 6 28 0 q14 -6 28 0 q14 6 32 0 v70 h-116z" fill="#0c4a6e" opacity=".85"/><rect x="38" y="62" width="44" height="40" rx="8" fill="#78716c" stroke="${OL}" stroke-width="3" transform="rotate(-12 60 82)"/>${skullS(60, 80, 1)}<g fill="#bae6fd">${[[30, 70], [90, 66], [24, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>${evil(70, 12, '#fde047')}`),
  'doku|デュアルユース': sprite('dk57', `<circle cx="38" cy="64" r="22" fill="#38bdf8" stroke="${OL}" stroke-width="3"/><circle cx="82" cy="64" r="22" fill="#ef4444" stroke="${OL}" stroke-width="3"/><path d="M56 50 q4 -14 8 0 M64 78 q-4 14 -8 0" stroke="${OL}" stroke-width="3" fill="none"/>${mono(38, 68, '民', 14, '#fff')}${mono(82, 68, '軍', 14, '#fff')}${evil(36, 22, '#fde047')}`),
  'doku|金の廃棄証明': gold('dk58', `<rect x="26" y="30" width="68" height="70" rx="6" fill="url(#eg-dk58)" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="58" r="14" fill="#fef3c7" stroke="${OL}" stroke-width="2"/><path d="M52 58 l6 6 l10 -12" stroke="#15803d" stroke-width="4" fill="none"/>${smug(84, 8)}`),
  'doku|ごみ箱のかげ': sprite('dk59', `<path d="M32 40 h56 l-6 66 h-44z" fill="#e2e8f0" fill-opacity=".6" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><rect x="28" y="32" width="64" height="10" rx="3" fill="#94a3b8" stroke="${OL}" stroke-width="2.5"/>${evil(64, 12, '#ef4444')}${grin(80, 8)}`),
  'doku|二次被害': sprite('dk60', `<rect x="14" y="50" width="92" height="40" rx="6" fill="#f8fafc" stroke="${OL}" stroke-width="3"/><rect x="74" y="56" width="26" height="16" fill="#7dd3fc" stroke="${OL}" stroke-width="2"/><path d="M34 70 h20 M44 60 v20" stroke="#ef4444" stroke-width="6"/><g fill="#334155" stroke="${OL}" stroke-width="2"><circle cx="34" cy="94" r="9"/><circle cx="86" cy="94" r="9"/></g>${cloudy('#d9f99d').replace('M20 86', 'M30 46').replace(/q-14 -2 -10 -18/, 'q-8 -2 -6 -10')}${evil(70, 14, '#ef4444')}`),
  'doku|金の科捜研': gold('dk61', `<path d="M50 104 h40 M60 104 v-20 M48 84 h30 l-8 -40 l-16 4z" stroke="${OL}" stroke-width="3" fill="url(#eg-dk61)" stroke-linejoin="round"/><circle cx="66" cy="38" r="8" fill="url(#eg-dk61)" stroke="${OL}" stroke-width="2.5"/>${smug(60, 8).replace(/60 -/g, '40 -')}`),
  'doku|ノビチョクの影': sprite('dk62', `<path d="M24 108 q-4 -60 36 -70 q40 10 36 70z" fill="#1f2937" stroke="${OL}" stroke-width="3"/><rect x="38" y="58" width="44" height="10" rx="4" fill="#111827" stroke="#475569" stroke-width="2"/><path d="M40 36 q20 -20 40 0" fill="#111827" stroke="${OL}" stroke-width="3"/><path d="M28 38 h64" stroke="${OL}" stroke-width="4"/><path d="M50 86 q10 6 20 0" stroke="#ef4444" stroke-width="2.5" fill="none"/>`),
  'doku|うわさ話': sprite('dk63', `<path d="M14 30 h70 q10 0 10 10 v26 q0 10 -10 10 h-40 l-14 14 v-14 h-16 q-10 0 -10 -10 v-26 q0 -10 10 -10z" fill="#fef9c3" stroke="${OL}" stroke-width="3"/><path d="M62 56 h40 q8 0 8 8 v20 q0 8 -8 8 h-6 v10 l-10 -10 h-24 q-8 0 -8 -8 v-20 q0 -8 8 -8z" fill="#fecaca" stroke="${OL}" stroke-width="3"/>${mono(48, 56, '!?', 14, '#ef4444')}${evil(80, 16, '#ef4444').replace(/60 -/g, '82 -')}`),
  'doku|金の検知器': gold('dk64', `<rect x="34" y="30" width="52" height="72" rx="8" fill="url(#eg-dk64)" stroke="${OL}" stroke-width="3"/><rect x="42" y="40" width="36" height="22" rx="3" fill="#14532d" stroke="${OL}" stroke-width="2"/><path d="M46 52 l6 -6 l6 10 l6 -8 l6 6" stroke="#4ade80" stroke-width="2" fill="none"/><path d="M60 30 v-12" stroke="${OL}" stroke-width="3"/>${smug(78, 8)}`),
  'doku|トレビュシェット': sprite('dk65', `<path d="M20 104 l20 -40 l20 40 M30 84 h20" stroke="#92400e" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M40 64 l56 -40" stroke="#a16207" stroke-width="6" stroke-linecap="round"/><rect x="18" y="62" width="20" height="20" fill="#57534e" stroke="${OL}" stroke-width="2.5" transform="rotate(-30 28 72)"/><circle cx="100" cy="20" r="9" fill="#a8a29e" stroke="${OL}" stroke-width="2.5"/>${evil(86, 22, '#ef4444')}`),
  'doku|機関銃ガタガタ': sprite('dk66', `<rect x="24" y="52" width="56" height="22" rx="4" fill="#334155" stroke="${OL}" stroke-width="3"/><path d="M80 60 h30" stroke="${OL}" stroke-width="7" stroke-linecap="round"/><path d="M40 74 l-12 30 M60 74 l12 30" stroke="${OL}" stroke-width="4"/><g fill="#fde047">${[[108, 50], [114, 64], [106, 74]].map(([x, y]) => `<path d="M${x} ${y} l4 -4 l2 6z"/>`).join('')}</g>${evil(62, 8, '#ef4444').replace(/60 -/g, '52 -')}`),
  'doku|金の火薬つぼ': gold('dk67', `<path d="M36 46 q-14 30 6 54 h36 q20 -24 6 -54z" fill="url(#eg-dk67)" stroke="${OL}" stroke-width="3"/><rect x="44" y="36" width="32" height="12" rx="4" fill="#b45309" stroke="${OL}" stroke-width="2.5"/><path d="M60 36 q6 -14 -2 -22" stroke="#a16207" stroke-width="3" fill="none"/>${smug(72, 8)}`),
  'doku|V2ロケット': sprite('dk68', `<path d="M60 12 q14 20 14 54 v26 h-28 v-26 q0 -34 14 -54z" fill="#f8fafc" stroke="${OL}" stroke-width="3"/><path d="M46 70 l-14 22 h14z M74 70 l14 22 h-14z" fill="${OL}"/><path d="M46 40 h28 M46 56 h28" stroke="${OL}" stroke-width="2"/><path d="M50 92 q10 22 20 0" fill="#f97316" stroke="${OL}" stroke-width="2"/>${evil(48, 8, '#ef4444')}`),
  'doku|軍拡くらべ': sprite('dk69', `<path d="M14 104 h92 M14 104 v-80" stroke="${OL}" stroke-width="3"/><rect x="26" y="70" width="16" height="34" fill="#ef4444" stroke="${OL}" stroke-width="2"/><rect x="50" y="56" width="16" height="48" fill="#3b82f6" stroke="${OL}" stroke-width="2"/><rect x="74" y="34" width="16" height="70" fill="#ef4444" stroke="${OL}" stroke-width="2"/><path d="M24 64 l30 -14 l30 -24" stroke="#f97316" stroke-width="3" fill="none"/>${evil(28, 18, '#fde047').replace(/60 -/g, '82 -')}`),
  'doku|金の火縄': gold('dk70', `<path d="M24 92 q20 -40 40 -20 q20 20 36 -30" stroke="url(#eg-dk70)" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M24 92 q20 -40 40 -20 q20 20 36 -30" stroke="${OL}" stroke-width="2" fill="none"/><circle cx="100" cy="42" r="5" fill="#f97316"/>${smug(90, 8)}`),
  'doku|ひし形タンク': sprite('dk71', `<path d="M10 80 l28 -34 h44 l28 34 l-28 20 h-44z" fill="#78716c" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M10 80 l28 -34 h44 l28 34 l-28 20 h-44z" fill="none" stroke="#44403c" stroke-width="6" stroke-dasharray="4 4" transform="scale(.94) translate(4 4)"/><rect x="48" y="54" width="24" height="18" rx="3" fill="#57534e" stroke="${OL}" stroke-width="2"/>${evil(64, 10, '#fde047')}`),
  'doku|重装甲ティーガー': sprite('dk72', tankS('#a8a29e', `${evil(52, 9, '#ef4444').replace(/60 -/g, '57 -')}`)),
  'doku|金の三笠': gold('dk73', shipS('url(#eg-dk73)', smug(70, 8))),
  'doku|弩級ドレッド': sprite('dk74', shipS('#94a3b8', `${evil(70, 10, '#ef4444')}<path d="M80 62 h26 M84 70 h22" stroke="${OL}" stroke-width="4"/>`)),
  'doku|潜水艦の影': sprite('dk75', `<path d="M2 40 q14 -6 28 0 q14 6 28 0 q14 -6 28 0 q14 6 32 0 v80 h-116z" fill="#0c4a6e" opacity=".85"/><ellipse cx="60" cy="80" rx="46" ry="14" fill="#1f2937" stroke="#64748b" stroke-width="3"/><rect x="50" y="56" width="18" height="14" rx="3" fill="#1f2937" stroke="#64748b" stroke-width="2.5"/><path d="M58 56 v-14 h8" stroke="#64748b" stroke-width="3" fill="none"/>${evil(78, 14, '#fde047')}`),
  'doku|金の金曜カレー': gold('dk76', `<ellipse cx="60" cy="78" rx="44" ry="20" fill="#f8fafc" stroke="${OL}" stroke-width="3"/><path d="M28 74 q32 -26 64 0 q-32 14 -64 0z" fill="url(#eg-dk76)" stroke="${OL}" stroke-width="2"/><path d="M36 74 q14 10 30 2" fill="#fff" opacity=".8"/>${smug(52, 10)}`),
  'doku|複葉機ぶんぶん': sprite('dk77', `${propS('#dc2626')}<rect x="14" y="40" width="92" height="10" rx="4" fill="#dc2626" stroke="${OL}" stroke-width="3"/><path d="M30 50 v6 M90 50 v6" stroke="${OL}" stroke-width="2.5"/>${evil(76, 8, '#fde047')}`),
  'doku|プロペラ機の影': sprite('dk78', propS('#57534e', evil(74, 8, '#ef4444'))),
  'doku|金のライトフライヤー': gold('dk79', `<rect x="10" y="44" width="100" height="8" fill="url(#eg-dk79)" stroke="${OL}" stroke-width="2.5"/><rect x="10" y="70" width="100" height="8" fill="url(#eg-dk79)" stroke="${OL}" stroke-width="2.5"/><g stroke="${OL}" stroke-width="2">${[20, 40, 60, 80, 100].map((x) => `<path d="M${x} 52 v18"/>`).join('')}</g>${smug(92, 8)}`),
  'doku|ステルスの影': sprite('dk80', `<path d="M60 26 l52 50 l-20 4 l-32 -14 l-32 14 l-20 -4z" fill="#111827" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>${evil(56, 12, '#ef4444')}<path d="M20 100 h80" stroke="#334155" stroke-width="2" stroke-dasharray="3 5"/>`),
  'doku|空中給油ホース': sprite('dk81', `<path d="M20 30 q30 40 70 50" stroke="${OL}" stroke-width="8" fill="none"/><path d="M20 30 q30 40 70 50" stroke="#64748b" stroke-width="5" fill="none"/><path d="M86 74 l18 6 l-10 14z" fill="#94a3b8" stroke="${OL}" stroke-width="2.5"/><circle cx="96" cy="84" r="4" fill="#fde047"/>${evil(54, 14, '#fde047').replace(/60 -/g, '40 -')}`),
  'doku|金のブルーインパルス': gold('dk82', `${jetS('url(#eg-dk82)')}<path d="M48 104 q-20 10 -36 2 M72 104 q20 10 36 2" stroke="#e0f2fe" stroke-width="4" fill="none"/>${smug(62, 6)}`),
  'doku|地雷もぐら': sprite('dk83', `<path d="M4 80 h112 v40 h-112z" fill="#a16207"/><ellipse cx="60" cy="80" rx="34" ry="10" fill="#57534e" stroke="${OL}" stroke-width="3"/><rect x="52" y="64" width="16" height="10" rx="3" fill="#78716c" stroke="${OL}" stroke-width="2.5"/>${evil(80, 14, '#ef4444')}`),
  'doku|サイバー虫': sprite('dk84', `<rect x="28" y="40" width="64" height="50" rx="10" fill="#0f172a" stroke="${OL}" stroke-width="3"/>${mono(60, 72, '01101', 12, '#22c55e')}<g stroke="${OL}" stroke-width="3" stroke-linecap="round">${[48, 62, 76].map((y) => `<path d="M28 ${y} l-14 -4 M92 ${y} l14 -4"/>`).join('')}</g><path d="M48 40 q-6 -14 -14 -16 M72 40 q6 -14 14 -16" stroke="${OL}" stroke-width="2.5" fill="none"/>${evil(54, 12, '#22c55e')}`),
  'doku|金の地雷探知機': gold('dk85', `<path d="M40 20 l30 64" stroke="${OL}" stroke-width="5"/><ellipse cx="78" cy="96" rx="24" ry="8" fill="url(#eg-dk85)" stroke="${OL}" stroke-width="3"/><rect x="30" y="16" width="20" height="14" rx="3" fill="url(#eg-dk85)" stroke="${OL}" stroke-width="2"/>${smug(56, 8)}`),
  'doku|自律兵器ロボ': sprite('dk86', `<rect x="34" y="30" width="52" height="40" rx="8" fill="#94a3b8" stroke="${OL}" stroke-width="3"/><rect x="40" y="40" width="40" height="14" rx="4" fill="#0f172a"/><circle cx="50" cy="47" r="4" fill="#ef4444"/><circle cx="70" cy="47" r="4" fill="#ef4444"/><rect x="40" y="72" width="40" height="26" rx="4" fill="#64748b" stroke="${OL}" stroke-width="3"/><path d="M60 30 v-12" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="16" r="4" fill="#ef4444"/><path d="M44 98 v10 M76 98 v10" stroke="${OL}" stroke-width="6"/>`),
  'doku|ルールやぶり': sprite('dk87', `${scrollS('#fef3c7')}<path d="M24 30 l72 70" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>${evil(78, 14, '#ef4444')}`),
  'doku|金の条約書': gold('dk88', scrollS('url(#eg-dk88)', `<circle cx="74" cy="88" r="8" fill="#dc2626" stroke="${OL}" stroke-width="2"/>${smug(76, 8).replace(/60 -/g, '50 -')}`)),
});

// ===== 世界大戦（taisen・エクストラ章 v4.32）：戦争の時代の物や出来事を「ゆるコワ」のモンスターにして描く（実在の人物や国旗は描かない） =====
const helmS = (c, y = 58, extra = '') => `<path d="M22 ${y + 8} q0 -40 38 -40 q38 0 38 40z" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M12 ${y + 8} h96 l-6 8 h-84z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${extra}`;
const posterS = (c, extra = '') => `<rect x="24" y="18" width="72" height="88" rx="3" fill="${c}" stroke="${OL}" stroke-width="3"/><path d="M24 18 l8 6 M96 18 l-8 6" stroke="${OL}" stroke-width="2"/>${extra}`;
const clockS = (c, h1, h2, extra = '') => `<circle cx="60" cy="64" r="36" fill="${c}" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2">${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<path d="M${60 + Math.sin(a) * 30} ${64 - Math.cos(a) * 30} L${60 + Math.sin(a) * 34} ${64 - Math.cos(a) * 34}"/>`; }).join('')}</g><path d="M60 64 L${60 + Math.sin(h1) * 18} ${64 - Math.cos(h1) * 18} M60 64 L${60 + Math.sin(h2) * 26} ${64 - Math.cos(h2) * 26}" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>${extra}`;
const chainS = (c) => `<g fill="none" stroke="${OL}" stroke-width="7">${[[22, 74], [42, 64], [62, 74], [82, 64], [100, 74]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="8" transform="rotate(${i % 2 ? -20 : 20} ${x} ${y})"/>`).join('')}</g><g fill="none" stroke="${c}" stroke-width="4">${[[22, 74], [42, 64], [62, 74], [82, 64], [100, 74]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="8" transform="rotate(${i % 2 ? -20 : 20} ${x} ${y})"/>`).join('')}</g>`;
const boatS = (c, extra = '') => `<path d="M2 100 q14 -6 28 0 q14 6 28 0 q14 -6 28 0 q14 6 32 0 v18 h-116z" fill="#38bdf8" opacity=".7"/><path d="M14 74 h92 l-10 26 h-72z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${extra}`;
const paperS = (c, extra = '') => `<path d="M28 18 h50 l16 16 v72 h-66z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M78 18 v16 h16" fill="none" stroke="${OL}" stroke-width="2.5"/><path d="M38 46 h44 M38 56 h44 M38 66 h30" stroke="#94a3b8" stroke-width="2.5"/>${extra}`;
const flower = (x, y, r, c) => `<g fill="${c}" stroke="${OL}" stroke-width="2">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="${x + Math.cos((a * Math.PI) / 180) * r}" cy="${y + Math.sin((a * Math.PI) / 180) * r}" rx="${r * 0.8}" ry="${r * 0.6}" transform="rotate(${a} ${x + Math.cos((a * Math.PI) / 180) * r} ${y + Math.sin((a * Math.PI) / 180) * r})"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="${r * 0.5}" fill="#1f2937"/>`;
Object.assign(ENEMY_ART, {
  // ---- どこにでも出る ----
  'taisen|どろんこ塹壕': sprite('ts01', `<path d="M6 60 h108 v44 h-108z" fill="#78350f" stroke="${OL}" stroke-width="3"/><path d="M16 72 h88 v28 h-88z" fill="#451a03"/><path d="M16 92 q22 -8 44 0 t44 0 v8 h-88z" fill="#a16207" opacity=".7"/><g stroke="#a8a29e" stroke-width="3">${[22, 46, 74, 98].map((x) => `<path d="M${x} 60 v-18"/>`).join('')}</g><path d="M22 46 h76" stroke="#a8a29e" stroke-width="2" stroke-dasharray="4 3"/>${evil(84, 14, '#fde047')}`),
  'taisen|ガタガタ鉄かぶと': sprite('ts02', helmS('#4d7c0f', 58, `${evil(54, 14, '#fde047')}${grin(90, 10)}<path d="M8 104 l8 -6 M112 104 l-8 -6" stroke="${OL}" stroke-width="2.5"/>`)),
  'taisen|配給きっぷ': sprite('ts03', `<rect x="18" y="36" width="84" height="56" rx="4" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><path d="M18 64 h84" stroke="${OL}" stroke-width="2" stroke-dasharray="5 4"/><g fill="#fde68a" stroke="${OL}" stroke-width="1.5">${[28, 48, 68, 88].map((x) => `<rect x="${x - 7}" y="70" width="14" height="16"/>`).join('')}</g>${mono(60, 58, '配給', 12, '#92400e')}${evil(46, 16, '#ef4444')}`),
  'taisen|伝令ラッパ': sprite('ts04', `<path d="M18 66 h46 l34 -24 v52 l-34 -24" fill="#facc15" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="98" cy="68" rx="8" ry="26" fill="#fde68a" stroke="${OL}" stroke-width="3"/><path d="M30 66 q0 16 16 16 h16" stroke="${OL}" stroke-width="3" fill="none"/><path d="M104 40 l10 -8 M108 68 h10 M104 96 l10 8" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>${evil(60, 12, '#ef4444')}`),
  'taisen|プロパガンダ・ポスター': sprite('ts05', posterS('#fde68a', `<path d="M24 76 h72 v30 h-72z" fill="#b91c1c"/>${mono(60, 96, 'JOIN!', 14, '#fff')}<path d="M60 52 l28 -14" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><circle cx="92" cy="36" r="6" fill="#fcd34d" stroke="${OL}" stroke-width="2"/>${evil(40, 14, '#1f2937')}`)),
  'taisen|灯火管制カーテン': sprite('ts06', `<rect x="20" y="18" width="80" height="90" fill="#1e293b" stroke="${OL}" stroke-width="3"/><path d="M20 18 q10 44 0 90 M100 18 q-10 44 0 90" stroke="#334155" stroke-width="4" fill="none"/><path d="M14 18 h92" stroke="#78350f" stroke-width="6" stroke-linecap="round"/><path d="M56 104 l4 -10 l4 10" fill="#fde047" stroke="#fde047" stroke-width="2"/>${evil(58, 14, '#fde047')}`),
  // ---- 回ごとの雑魚 ----
  'taisen|火薬だるバルカン': sprite('ts11', `<path d="M30 34 q30 -8 60 0 v66 q-30 8 -60 0z" fill="#92400e" stroke="${OL}" stroke-width="3"/><path d="M28 50 q32 6 64 0 M28 84 q32 6 64 0" stroke="#57534e" stroke-width="5" fill="none"/><path d="M74 30 q10 -16 24 -14" stroke="#a16207" stroke-width="3" fill="none"/><path d="M98 16 l4 -6 M100 18 l7 -1 M96 14 l-1 -7" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>${evil(66, 12, '#fde047')}${grin(84, 10)}`),
  'taisen|同盟のくさり': sprite('ts12', `${chainS('#94a3b8')}${evil(40, 16, '#ef4444')}`),
  'taisen|ぬかるみブーツ': sprite('ts13', `<path d="M40 22 h32 v54 l30 10 q10 4 8 16 h-74z" fill="#57534e" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M4 100 q30 -10 56 0 q30 10 56 -2 v20 h-112z" fill="#78350f"/><g fill="#a16207">${[[30, 96], [70, 92], [94, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>${evil(50, 10, '#fde047')}`),
  'taisen|砲弾の穴ぼこ': sprite('ts14', `<ellipse cx="60" cy="80" rx="52" ry="24" fill="#78350f" stroke="${OL}" stroke-width="3"/><ellipse cx="60" cy="84" rx="36" ry="14" fill="#1e3a5f"/><path d="M30 84 q30 8 60 0" stroke="#7dd3fc" stroke-width="2" fill="none" opacity=".6"/><g fill="#57534e" stroke="${OL}" stroke-width="2">${[[14, 66], [104, 70], [32, 58], [88, 58]].map(([x, y]) => `<path d="M${x - 6} ${y} l6 -8 l6 8z"/>`).join('')}</g>${evil(84, 14, '#fde047')}`),
  'taisen|ツィンメルマン電報': sprite('ts15', paperS('#f8fafc', `<rect x="34" y="72" width="50" height="10" fill="${OL}"/>${mono(58, 40, 'TELEGRAM', 7, '#475569')}${evil(92, 10, '#ef4444')}`)),
  'taisen|賠償金の山': sprite('ts16', `<g fill="#facc15" stroke="${OL}" stroke-width="2">${[[30, 98], [52, 98], [74, 98], [96, 98], [40, 86], [62, 86], [84, 86], [50, 74], [72, 74], [62, 62]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="5"/>`).join('')}</g><path d="M40 40 h40 l6 18 h-52z" fill="#a16207" stroke="${OL}" stroke-width="3"/>${mono(60, 54, '$$', 12, '#fde68a')}${evil(46, 10, '#ef4444')}`),
  'taisen|暗黒の木曜日': sprite('ts17', `<rect x="16" y="22" width="88" height="80" rx="6" fill="#1e293b" stroke="${OL}" stroke-width="3"/><path d="M24 40 l18 10 l14 -6 l16 24 l12 -4 l14 26" stroke="#ef4444" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M98 90 l-8 0 l6 -8" stroke="#ef4444" stroke-width="4" fill="none"/>${evil(76, 14, '#fde047')}`),
  'taisen|宥和のこうもり傘': sprite('ts18', `<path d="M14 60 q46 -52 92 0 q-8 -6 -15 0 q-8 -6 -16 0 q-7 -6 -15 0 q-8 -6 -16 0 q-7 -6 -15 0 q-8 -6 -15 0z" fill="#1f2937" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M60 60 v38 q0 10 -10 10 q-8 0 -8 -8" stroke="#78350f" stroke-width="5" fill="none" stroke-linecap="round"/>${evil(44, 14, '#fde047')}`),
  'taisen|エニグマ歯車': sprite('ts19', `<g transform="translate(60 64)"><g fill="#94a3b8" stroke="${OL}" stroke-width="3">${Array.from({ length: 10 }, (_, i) => `<rect x="-6" y="-44" width="12" height="12" transform="rotate(${i * 36})"/>`).join('')}<circle r="34"/></g><circle r="12" fill="#475569" stroke="${OL}" stroke-width="2"/></g><g font-family="monospace" font-size="9" font-weight="900" fill="#1e293b">${'ABCDEFGH'.split('').map((c, i) => { const a = (i / 8) * Math.PI * 2; return `<text x="${60 + Math.sin(a) * 24}" y="${67 - Math.cos(a) * 24}" text-anchor="middle">${c}</text>`; }).join('')}</g>${evil(46, 12, '#ef4444')}`),
  'taisen|冬将軍のつらら': sprite('ts20', `<path d="M10 24 h100 v10 h-100z" fill="#e0f2fe" stroke="${OL}" stroke-width="3"/><g fill="#bae6fd" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round">${[[22, 70], [42, 96], [62, 84], [82, 100], [100, 66]].map(([x, y]) => `<path d="M${x - 8} 34 h16 l-8 ${y - 34}z"/>`).join('')}</g><g fill="#fff">${[[30, 104], [70, 108], [96, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>${evil(52, 18, '#0284c7')}`),
  'taisen|南進コンパス': sprite('ts21', `<circle cx="60" cy="64" r="40" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="64" r="32" fill="none" stroke="#a16207" stroke-width="2"/><path d="M60 28 l8 36 l-8 36 l-8 -36z" fill="#94a3b8" stroke="${OL}" stroke-width="2"/><path d="M60 64 l8 0 l-8 36 l-8 -36z" fill="#dc2626" stroke="${OL}" stroke-width="2"/>${mono(60, 22, 'N', 10, '#92400e')}${mono(60, 114, 'S', 10, '#dc2626')}${evil(50, 18, '#ef4444')}`),
  'taisen|飛び石ガエル': sprite('ts22', `<path d="M2 100 q30 -6 58 0 q30 6 58 0 v18 h-116z" fill="#38bdf8" opacity=".7"/><g fill="#a8a29e" stroke="${OL}" stroke-width="2">${[[18, 98], [102, 96]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="6"/>`).join('')}</g><path d="M28 94 q-4 -40 32 -42 q36 2 32 42z" fill="#22c55e" stroke="${OL}" stroke-width="3"/><circle cx="46" cy="54" r="10" fill="#22c55e" stroke="${OL}" stroke-width="3"/><circle cx="74" cy="54" r="10" fill="#22c55e" stroke="${OL}" stroke-width="3"/>${evil(54, 14, '#fde047')}${grin(76, 12)}`),
  'taisen|上陸用ボート': sprite('ts23', boatS('#64748b', `<path d="M14 74 l-6 -26 h20 l6 26z" fill="#94a3b8" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M40 74 v-12 h56 v12" fill="#475569" stroke="${OL}" stroke-width="3"/>${evil(86, 14, '#fde047')}`)),
  'taisen|ちぎれた宣言': sprite('ts24', `<path d="M26 20 h68 v38 l-10 6 l8 6 l-10 6 l12 8 v22 h-68 v-30 l10 -6 l-8 -6 l10 -8 l-12 -6z" fill="#fef3c7" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M36 34 h48 M36 44 h40 M36 92 h44" stroke="#a16207" stroke-width="2.5"/>${evil(64, 14, '#ef4444')}`),
  'taisen|鉄のカーテン': sprite('ts25', `<path d="M10 20 h100" stroke="#57534e" stroke-width="8" stroke-linecap="round"/><path d="M16 24 h88 v84 h-88z" fill="#64748b" stroke="${OL}" stroke-width="3"/><g stroke="#475569" stroke-width="3">${[30, 46, 62, 78, 94].map((x) => `<path d="M${x} 24 v84"/>`).join('')}</g><g fill="#cbd5e1" stroke="${OL}" stroke-width="1.5">${[[30, 40], [62, 40], [94, 40], [30, 96], [62, 96], [94, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>${evil(66, 18, '#ef4444')}`),
  'taisen|拒否権ハンマー': sprite('ts26', `<rect x="20" y="28" width="60" height="32" rx="6" fill="#78350f" stroke="${OL}" stroke-width="3" transform="rotate(-20 50 44)"/><path d="M56 56 l34 50" stroke="#a16207" stroke-width="10" stroke-linecap="round"/><path d="M56 56 l34 50" stroke="${OL}" stroke-width="2" fill="none" opacity=".5"/>${mono(48, 48, 'NO', 14, '#fde68a')}${evil(70, 12, '#fde047').replace(/cy="70"/g, 'cy="70"')}`),
  // ---- 回のボス ----
  'taisen|火薬庫の番人サラエボ': sprite('ts31', `<path d="M22 108 v-56 q38 -30 76 0 v56z" fill="#57534e" stroke="${OL}" stroke-width="3"/><g fill="#92400e" stroke="${OL}" stroke-width="2">${[[38, 96], [60, 96], [82, 96], [49, 78], [71, 78]].map(([x, y]) => `<rect x="${x - 10}" y="${y - 10}" width="20" height="20" rx="3"/>`).join('')}</g><path d="M60 30 q16 -16 28 -6" stroke="#a16207" stroke-width="3" fill="none"/><path d="M88 22 l6 -6 M90 26 h8" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>${crown(60, 30, 0.8)}${evil(56, 16, '#fde047')}`, { aura: '#ef4444' }),
  'taisen|無人地帯の霧ノーマンズランド': sprite('ts32', `<path d="M4 98 h112 v16 h-112z" fill="#78350f"/><g stroke="#57534e" stroke-width="2.5">${[14, 36, 84, 106].map((x) => `<path d="M${x} 98 v-14 M${x - 6} 90 l12 -6"/>`).join('')}</g>${cloudy('#9ca3af', `${evil(62, 14, '#fde047')}${grin(78, 10)}`)}${crown(60, 24, 0.8)}`, { aura: '#64748b' }),
  'taisen|講和の鎖ヴェルサイユ': sprite('ts33', `${chainS('#facc15')}<path d="M34 24 h52 v40 h-52z" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><circle cx="74" cy="54" r="6" fill="#dc2626" stroke="${OL}" stroke-width="2"/>${crown(60, 20, 0.8)}${evil(42, 12, '#ef4444')}`, { aura: '#a16207' }),
  'taisen|恐慌の黒い嵐クラッシュ': sprite('ts34', `<path d="M20 30 q40 -14 80 0 q-14 10 -64 10 q50 6 52 16 q-40 10 -48 8 q40 6 36 18 q-14 10 -22 22 q-2 -12 -8 -18" fill="#334155" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g fill="#86efac" stroke="${OL}" stroke-width="1.5">${[[18, 74], [98, 64], [30, 98], [92, 96]].map(([x, y]) => `<rect x="${x - 8}" y="${y - 4}" width="16" height="8" rx="1" transform="rotate(${x - 50} ${x} ${y})"/>`).join('')}</g>${crown(60, 20, 0.8)}${evil(48, 14, '#fde047')}`, { aura: '#475569' }),
  'taisen|暗号機の番人エニグマ': sprite('ts35', `<rect x="14" y="54" width="92" height="52" rx="4" fill="#78350f" stroke="${OL}" stroke-width="3"/><rect x="22" y="72" width="76" height="28" fill="#1f2937" stroke="${OL}" stroke-width="2"/><g fill="#e2e8f0">${Array.from({ length: 16 }, (_, i) => `<circle cx="${28 + (i % 8) * 9}" cy="${80 + Math.floor(i / 8) * 11}" r="3"/>`).join('')}</g><g fill="#94a3b8" stroke="${OL}" stroke-width="2">${[38, 60, 82].map((x) => `<rect x="${x - 8}" y="36" width="16" height="20" rx="3"/>`).join('')}</g>${crown(60, 20, 0.8)}${evil(46, 16, '#ef4444')}`, { aura: '#a16207' }),
  'taisen|補給切れの密林ジャングル': sprite('ts36', `<path d="M60 108 v-54" stroke="#78350f" stroke-width="8"/><g fill="#15803d" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round">${[-60, -30, 0, 30, 60, 90, 120, 150, 180, 210].map((a) => `<path d="M60 54 q${Math.cos((a * Math.PI) / 180) * 24} ${Math.sin((a * Math.PI) / 180) * 24 - 8} ${Math.cos((a * Math.PI) / 180) * 46} ${Math.sin((a * Math.PI) / 180) * 30}"  fill="none" stroke="#15803d" stroke-width="8" stroke-linecap="round"/>`).join('')}</g><path d="M20 108 q8 -20 20 0 M80 108 q10 -24 22 0" fill="#166534" stroke="${OL}" stroke-width="2"/>${crown(60, 30, 0.8)}${evil(60, 12, '#fde047')}`, { aura: '#16a34a' }),
  'taisen|鋼鉄の大波オーバーロード': sprite('ts37', `<path d="M4 108 q4 -60 50 -70 q40 -6 56 30 q-20 -12 -34 2 q14 4 18 18 q-16 -8 -30 4 q-8 -16 -24 -8 q-14 8 -14 24z" fill="#475569" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M14 92 q20 -30 46 -36 M30 104 q14 -20 34 -24" stroke="#cbd5e1" stroke-width="3" fill="none"/>${crown(60, 26, 0.8)}${evil(56, 14, '#fde047')}${grin(74, 10)}`, { aura: '#0ea5e9' }),
  'taisen|冷戦の巨像コールドウォー': sprite('ts38', `<path d="M28 108 v-66 q0 -18 32 -18 q32 0 32 18 v66z" fill="#cbd5e1" stroke="${OL}" stroke-width="3"/><path d="M60 24 v84" stroke="${OL}" stroke-width="3"/><path d="M28 42 q16 -6 32 0 v66 h-32z" fill="#93c5fd" opacity=".6"/><path d="M60 42 q16 -6 32 0 v66 h-32z" fill="#fca5a5" opacity=".6"/>${evil(56, 14, '#e0f2fe')}<path d="M40 80 h14 M66 80 h14" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>${crown(60, 20, 0.8)}`, { aura: '#38bdf8' }),
  'taisen|金の平和のハト': gold('ts39', `<path d="M24 70 q20 -36 54 -30 q20 4 26 -4 q-2 18 -18 24 q16 6 18 22 q-24 -6 -40 6 q-24 0 -40 -18z" fill="url(#eg-ts39)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M86 40 l12 -4" stroke="#f97316" stroke-width="4" stroke-linecap="round"/><path d="M96 36 q8 -6 14 -2 M98 38 q8 2 10 8" stroke="#16a34a" stroke-width="3" fill="none"/>${smug(54, 10).replace(/60 -/g, '76 -')}`),
  // ---- ステージの敵 ----
  'taisen|号外の新聞': sprite('ts41', `<rect x="18" y="26" width="84" height="74" rx="2" fill="#f8fafc" stroke="${OL}" stroke-width="3"/><rect x="26" y="34" width="68" height="14" fill="${OL}"/>${mono(60, 45, '号外', 11, '#fff')}<path d="M26 58 h32 M26 66 h32 M26 74 h32 M26 82 h32 M26 90 h32" stroke="#94a3b8" stroke-width="2.5"/>${evil(78, 74 - 60, '#ef4444').replace(/cx="(\d+(\.\d+)?)"/g, (m, v) => `cx="${+v + 18}"`)}`),
  'taisen|動員の汽車': sprite('ts42', `<rect x="34" y="44" width="62" height="40" rx="4" fill="#1f2937" stroke="${OL}" stroke-width="3"/><rect x="14" y="58" width="24" height="26" fill="#374151" stroke="${OL}" stroke-width="3"/><path d="M18 58 v-20 h10 v20" fill="#374151" stroke="${OL}" stroke-width="3"/><g fill="#9ca3af" stroke="${OL}" stroke-width="2">${[30, 52, 74, 92].map((x) => `<circle cx="${x}" cy="92" r="9"/>`).join('')}</g><g fill="#d6d3d1" opacity=".8"><circle cx="24" cy="28" r="7"/><circle cx="34" cy="18" r="9"/></g>${evil(64, 14, '#fde047')}`),
  'taisen|金のオリーブ': gold('ts43', `<path d="M24 100 q30 -30 70 -76" stroke="#a16207" stroke-width="4" fill="none"/><g fill="url(#eg-ts43)" stroke="${OL}" stroke-width="2">${[[40, 80, -40], [52, 64, -50], [66, 50, -40], [80, 36, -50], [48, 90, 30], [62, 74, 20], [76, 60, 30]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="5" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g><g fill="#4d7c0f" stroke="${OL}" stroke-width="1.5"><circle cx="34" cy="70" r="5"/><circle cx="90" cy="48" r="5"/></g>${smug(96, 8)}`),
  'taisen|シュリーフェンの地図': sprite('ts44', `<path d="M14 26 l30 -6 l32 8 l30 -6 v80 l-30 6 l-32 -8 l-30 6z" fill="#fef3c7" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M44 20 v80 M76 28 v80" stroke="#d6d3d1" stroke-width="2"/><path d="M84 40 q-50 -6 -54 30 q-2 20 18 28" stroke="#dc2626" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M42 96 l8 4 l-4 -10" fill="none" stroke="#dc2626" stroke-width="4"/>${evil(66, 12, '#1f2937')}`),
  'taisen|火薬のにおい': sprite('ts45', `${cloudy('#d6d3d1', `<g fill="#57534e">${[[34, 76], [52, 70], [74, 78], [90, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>${evil(60, 14, '#f97316')}`)}<path d="M20 104 q10 -6 20 0 t20 0" stroke="#f97316" stroke-width="3" fill="none"/>`),
  'taisen|金のクリスマスキャンドル': gold('ts46', `<rect x="46" y="44" width="28" height="56" rx="4" fill="url(#eg-ts46)" stroke="${OL}" stroke-width="3"/><path d="M60 44 v-6" stroke="${OL}" stroke-width="2"/><path d="M60 38 q-10 -10 0 -24 q10 14 0 24z" fill="#f97316" stroke="${OL}" stroke-width="2"/><path d="M60 34 q-4 -6 0 -12 q4 6 0 12z" fill="#fde047"/><g fill="#16a34a" stroke="${OL}" stroke-width="1.5"><path d="M30 104 l10 -12 l10 12z"/><path d="M70 104 l10 -12 l10 12z"/></g>${smug(70, 6)}`),
  'taisen|鉄条網トゲ丸': sprite('ts47', `<circle cx="60" cy="66" r="34" fill="none" stroke="#64748b" stroke-width="5"/><circle cx="60" cy="66" r="22" fill="none" stroke="#64748b" stroke-width="4"/><g stroke="${OL}" stroke-width="3" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; const x = 60 + Math.cos(a) * 34, y = 66 + Math.sin(a) * 34; return `<path d="M${x - 5} ${y - 5} l10 10 M${x + 5} ${y - 5} l-10 10"/>`; }).join('')}</g>${evil(64, 10, '#ef4444')}`),
  'taisen|マルヌのタクシー': sprite('ts48', `<path d="M14 82 v-20 l14 -4 l10 -18 h40 l10 18 l18 4 v20z" fill="#dc2626" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M42 44 h32 l8 14 h-48z" fill="#bae6fd" stroke="${OL}" stroke-width="2"/><rect x="50" y="30" width="18" height="8" fill="#fde047" stroke="${OL}" stroke-width="2"/><g fill="#1f2937" stroke="${OL}" stroke-width="2"><circle cx="34" cy="84" r="11"/><circle cx="88" cy="84" r="11"/></g><g fill="#9ca3af"><circle cx="34" cy="84" r="4"/><circle cx="88" cy="84" r="4"/></g>${evil(68, 18, '#fde047')}`),
  'taisen|金のポピー': gold('ts49', `<path d="M60 108 v-46" stroke="#15803d" stroke-width="5"/><path d="M60 84 q-18 -2 -22 10" stroke="#15803d" stroke-width="4" fill="none"/>${flower(60, 46, 16, 'url(#eg-ts49)')}${smug(84, 8).replace(/60 -/g, '72 -')}`),
  'taisen|Uボートの潜望鏡': sprite('ts50', `<path d="M2 84 q14 -6 28 0 q14 6 28 0 q14 -6 28 0 q14 6 32 0 v34 h-116z" fill="#0ea5e9" opacity=".7"/><path d="M56 90 v-60 h24 v10 h-14 v50" fill="#64748b" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><rect x="74" y="28" width="12" height="14" rx="2" fill="#1e293b" stroke="${OL}" stroke-width="2"/><circle cx="80" cy="35" r="3" fill="#fde047"/><path d="M30 100 q30 -14 70 0" fill="#475569" stroke="${OL}" stroke-width="3"/>${evil(62, 8, '#fde047')}`),
  'taisen|赤い複葉機': sprite('ts51', `<rect x="10" y="44" width="100" height="10" rx="4" fill="#dc2626" stroke="${OL}" stroke-width="3"/><rect x="14" y="70" width="92" height="10" rx="4" fill="#dc2626" stroke="${OL}" stroke-width="3"/><path d="M30 54 v16 M90 54 v16" stroke="${OL}" stroke-width="2.5"/><ellipse cx="60" cy="64" rx="16" ry="22" fill="#b91c1c" stroke="${OL}" stroke-width="3"/><path d="M48 38 h24" stroke="#9ca3af" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="40" r="4" fill="#57534e" stroke="${OL}" stroke-width="2"/>${evil(62, 8, '#fde047')}`),
  'taisen|金の伝書バト': gold('ts52', `<path d="M26 72 q18 -34 52 -28 q18 4 24 -2 q-4 16 -16 22 q14 6 16 20 q-22 -6 -36 4 q-24 0 -40 -16z" fill="url(#eg-ts52)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><rect x="48" y="84" width="16" height="10" rx="3" fill="#fef3c7" stroke="${OL}" stroke-width="2"/>${smug(54, 8).replace(/60 -/g, '78 -')}`),
  'taisen|反乱の水兵帽': sprite('ts53', `<ellipse cx="60" cy="78" rx="40" ry="14" fill="#1e3a8a" stroke="${OL}" stroke-width="3"/><path d="M28 74 q0 -32 32 -32 q32 0 32 32z" fill="#f8fafc" stroke="${OL}" stroke-width="3"/><path d="M28 70 h64" stroke="#1e3a8a" stroke-width="6"/><path d="M84 76 l14 20 l4 -4 M88 76 l18 14" stroke="#1e3a8a" stroke-width="4" fill="none"/>${evil(60, 14, '#ef4444')}`),
  'taisen|十一時の時計': sprite('ts54', clockS('#fef3c7', (11 / 12) * Math.PI * 2, 0, evil(84, 14, '#ef4444'))),
  'taisen|金の休戦列車': gold('ts55', `<rect x="14" y="40" width="92" height="46" rx="6" fill="url(#eg-ts55)" stroke="${OL}" stroke-width="3"/><g fill="#fef3c7" stroke="${OL}" stroke-width="2">${[28, 50, 72, 94].map((x) => `<rect x="${x - 8}" y="50" width="16" height="14" rx="2"/>`).join('')}</g><g fill="#78350f" stroke="${OL}" stroke-width="2">${[30, 90].map((x) => `<circle cx="${x}" cy="92" r="8"/>`).join('')}</g><path d="M4 102 h112" stroke="#78350f" stroke-width="4"/>${smug(76, 10)}`),
  'taisen|空席の椅子': sprite('ts56', `<path d="M36 20 h48 v50 h-48z" fill="#a16207" stroke="${OL}" stroke-width="3"/><path d="M30 70 h60 v10 h-60z" fill="#92400e" stroke="${OL}" stroke-width="3"/><path d="M34 80 v28 M86 80 v28" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>${mono(60, 46, '?', 22, '#fde68a')}${evil(32, 12, '#fde047')}`),
  'taisen|スペインかぜのくしゃみ': sprite('ts57', `${blob('#a3e635', 72, 30, 26)}<g fill="#bef264" stroke="${OL}" stroke-width="2">${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return `<circle cx="${60 + Math.cos(a) * 34}" cy="${70 + Math.sin(a) * 30}" r="4"/>`; }).join('')}</g><path d="M86 60 l20 -8 M88 70 l22 0 M86 80 l20 8" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>${evil(64, 12, '#fde047')}<ellipse cx="60" cy="82" rx="8" ry="5" fill="#365314"/>`),
  'taisen|金の鏡の間': gold('ts58', `<path d="M34 104 v-60 q0 -26 26 -26 q26 0 26 26 v60z" fill="url(#eg-ts58)" stroke="${OL}" stroke-width="3"/><path d="M42 100 v-54 q0 -18 18 -18 q18 0 18 18 v54z" fill="#e0f2fe" stroke="${OL}" stroke-width="2"/><path d="M48 50 l10 -10 M48 62 l20 -20" stroke="#fff" stroke-width="3" stroke-linecap="round"/>${smug(72, 8)}`),
  'taisen|紙くずマルク': sprite('ts59', `<g fill="#d9f99d" stroke="${OL}" stroke-width="2">${[[20, 96, -10], [44, 100, 8], [70, 98, -6], [92, 96, 12], [34, 84, 14], [60, 86, -8], [84, 84, 4]].map(([x, y, r]) => `<rect x="${x - 14}" y="${y - 7}" width="28" height="14" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g><rect x="30" y="34" width="60" height="32" rx="2" fill="#bef264" stroke="${OL}" stroke-width="3"/>${mono(60, 56, '10¹²', 12, '#365314')}${evil(48, 14, '#ef4444').replace(/cy="48"/g, 'cy="48"')}`),
  'taisen|失業者の行列': sprite('ts60', `<g fill="#475569" stroke="${OL}" stroke-width="2">${[24, 48, 72, 96].map((x, i) => `<circle cx="${x}" cy="${54 + (i % 2) * 2}" r="9"/><path d="M${x - 10} ${104} v-28 q0 -10 10 -10 q10 0 10 10 v28z"/><path d="M${x - 12} ${48 + (i % 2) * 2} h24" stroke="${OL}" stroke-width="3"/>`).join('')}</g>${evil(40, 34, '#fde047').replace(/stroke-width="2.6"/g, 'stroke-width="2"')}`),
  'taisen|金のニューディール': gold('ts61', `<path d="M10 104 l20 -66 h60 l20 66z" fill="url(#eg-ts61)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M30 60 h60 M24 82 h72" stroke="#a16207" stroke-width="2.5"/><path d="M48 104 q12 -12 24 0" fill="#38bdf8" stroke="${OL}" stroke-width="2"/>${smug(48, 10)}`),
  'taisen|満州の線路': sprite('ts62', `<path d="M40 112 l14 -90 M80 112 l-14 -90" stroke="#57534e" stroke-width="5"/><g stroke="#92400e" stroke-width="6">${[100, 82, 66, 52, 40, 30].map((y, i) => `<path d="M${36 + i * 2.4} ${y} h${48 - i * 4.8}"/>`).join('')}</g><path d="M56 70 l8 -6 M58 60 l6 4" stroke="#f97316" stroke-width="3"/>${evil(84, 12, '#fde047')}`),
  'taisen|ズデーテンの地図': sprite('ts63', `<path d="M18 30 h84 v74 h-84z" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><path d="M28 74 q10 -30 34 -24 q24 -12 32 10 q-6 22 -30 20 q-26 10 -36 -6z" fill="#fde68a" stroke="#a16207" stroke-width="2.5"/><path d="M30 70 q8 -24 30 -20" stroke="#dc2626" stroke-width="5" fill="none"/><path d="M78 24 l8 -12" stroke="${OL}" stroke-width="3"/>${evil(92, 12, '#ef4444')}`),
  'taisen|金のメダル': gold('ts64', `<path d="M44 16 l16 30 l16 -30" stroke="#2563eb" stroke-width="10" fill="none"/><circle cx="60" cy="72" r="30" fill="url(#eg-ts64)" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="72" r="20" fill="none" stroke="#a16207" stroke-width="2.5"/>${mono(60, 80, '1', 22, '#a16207')}${smug(64, 12)}`),
  'taisen|ダンケルクの小舟': sprite('ts65', boatS('#a16207', `<path d="M60 74 v-50" stroke="#78350f" stroke-width="4"/><path d="M62 26 l30 40 h-30z" fill="#f8fafc" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${evil(86, 12, '#fde047')}`)),
  'taisen|空襲のサイレン': sprite('ts66', `<path d="M56 106 v-40 h8 v40z" fill="#64748b" stroke="${OL}" stroke-width="2.5"/><ellipse cx="60" cy="50" rx="30" ry="20" fill="#cbd5e1" stroke="${OL}" stroke-width="3"/><g stroke="${OL}" stroke-width="2">${[38, 48, 60, 72, 82].map((x) => `<path d="M${x} 36 v28"/>`).join('')}</g><path d="M16 36 q-8 14 0 28 M8 30 q-10 20 0 40 M104 36 q8 14 0 28 M112 30 q10 20 0 40" stroke="#ef4444" stroke-width="3" fill="none"/>${evil(84, 12, '#fde047')}`),
  'taisen|金のレーダー塔': gold('ts67', `<path d="M50 108 l10 -70 l10 70" fill="none" stroke="url(#eg-ts67)" stroke-width="6"/><path d="M52 90 h16 M54 72 h12 M56 56 h8" stroke="${OL}" stroke-width="2"/><path d="M60 38 l-30 -14 l60 0z" fill="url(#eg-ts67)" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><g stroke="#fde047" stroke-width="2.5" fill="none"><path d="M88 30 q10 10 0 22 M96 24 q16 16 0 34"/></g>${smug(80, 8)}`),
  'taisen|砂漠のキツネ': sprite('ts68', `<path d="M0 104 q40 -14 80 0 q20 6 40 0 v16 h-120z" fill="#fcd34d"/><path d="M84 86 q26 -4 30 -26 q-14 6 -20 2" fill="#f59e0b" stroke="${OL}" stroke-width="2.5"/><path d="M34 46 l-10 -26 l20 14z M86 46 l10 -26 l-20 14z" fill="#f59e0b" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M28 60 q0 -24 32 -24 q32 0 32 24 q-4 30 -32 34 q-28 -4 -32 -34z" fill="#f59e0b" stroke="${OL}" stroke-width="3"/><path d="M40 72 q20 24 40 0 q-20 10 -40 0z" fill="#fff7ed"/>${evil(60, 14, '#1f2937')}<circle cx="60" cy="74" r="3.5" fill="${OL}"/>`),
  'taisen|ブレッチリーの暗号紙': sprite('ts69', paperS('#f8fafc', `<g font-family="monospace" font-size="8" font-weight="900" fill="#1e3a8a">${['QXZRT', 'MKLOP', 'ENIGA'].map((t, i) => `<text x="58" y="${48 + i * 12}" text-anchor="middle">${t}</text>`).join('')}</g>${evil(90, 10, '#ef4444')}`)),
  'taisen|金の命のビザ': gold('ts70', `<rect x="24" y="22" width="72" height="84" rx="4" fill="url(#eg-ts70)" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="52" r="14" fill="none" stroke="#a16207" stroke-width="3"/><path d="M36 76 h48 M36 86 h40 M36 96 h30" stroke="#a16207" stroke-width="2.5"/><circle cx="78" cy="94" r="7" fill="#dc2626" stroke="${OL}" stroke-width="1.5"/>${smug(52, 6)}`),
  'taisen|石油のドラム缶': sprite('ts71', `<path d="M30 30 q30 -10 60 0 v70 q-30 10 -60 0z" fill="#1f2937" stroke="${OL}" stroke-width="3"/><ellipse cx="60" cy="30" rx="30" ry="8" fill="#374151" stroke="${OL}" stroke-width="3"/><path d="M30 54 q30 8 60 0 M30 78 q30 8 60 0" stroke="#4b5563" stroke-width="4" fill="none"/><path d="M76 34 q4 10 0 14 q-4 -4 0 -14z" fill="#111827" stroke="#6b7280" stroke-width="1.5"/>${evil(66, 12, '#fde047')}`),
  'taisen|密林のモスキート': sprite('ts72', `<ellipse cx="66" cy="64" rx="18" ry="10" fill="#57534e" stroke="${OL}" stroke-width="3"/><circle cx="44" cy="58" r="10" fill="#44403c" stroke="${OL}" stroke-width="3"/><path d="M36 60 l-22 10" stroke="${OL}" stroke-width="3" stroke-linecap="round"/><ellipse cx="62" cy="44" rx="16" ry="8" fill="#e0f2fe" stroke="${OL}" stroke-width="2" opacity=".8" transform="rotate(-20 62 44)"/><ellipse cx="80" cy="46" rx="16" ry="8" fill="#e0f2fe" stroke="${OL}" stroke-width="2" opacity=".8" transform="rotate(20 80 46)"/><path d="M58 72 l-8 24 M68 74 l0 26 M78 72 l8 24" stroke="${OL}" stroke-width="2.5"/>${evil(56, 4, '#ef4444').replace(/60 -/g, '44 -')}`),
  'taisen|金の羅針盤': gold('ts73', `<circle cx="60" cy="64" r="38" fill="url(#eg-ts73)" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="64" r="28" fill="#fef9c3" stroke="${OL}" stroke-width="2"/><path d="M60 38 l7 26 l-7 26 l-7 -26z" fill="#a16207" stroke="${OL}" stroke-width="2"/><path d="M60 64 l7 0 l-7 26 l-7 -26z" fill="#dc2626"/>${smug(102, 6)}`),
  'taisen|防空ずきん': sprite('ts74', `<path d="M24 104 q-6 -76 36 -80 q42 4 36 80 q-36 10 -72 0z" fill="#b45309" stroke="${OL}" stroke-width="3"/><path d="M34 96 q-4 -50 26 -54 q30 4 26 54z" fill="#fde7d4" stroke="${OL}" stroke-width="2.5"/><g stroke="#92400e" stroke-width="2" opacity=".6"><path d="M28 50 q32 -10 64 0 M24 74 q36 -8 72 0"/></g>${evil(66, 12, '#1f2937')}`),
  'taisen|疎開のリュック': sprite('ts75', `<path d="M28 40 q0 -16 32 -16 q32 0 32 16 v60 q0 8 -8 8 h-48 q-8 0 -8 -8z" fill="#65a30d" stroke="${OL}" stroke-width="3"/><path d="M28 54 q32 14 64 0 v18 q-32 10 -64 0z" fill="#4d7c0f" stroke="${OL}" stroke-width="2.5"/><rect x="50" y="58" width="20" height="10" rx="2" fill="#a16207" stroke="${OL}" stroke-width="2"/><path d="M40 24 q-4 -14 8 -14 M80 24 q4 -14 -8 -14" stroke="#78350f" stroke-width="4" fill="none"/>${evil(42, 12, '#fde047')}`),
  'taisen|金のひめゆり': gold('ts76', `<path d="M60 108 v-50" stroke="#15803d" stroke-width="5"/><g fill="url(#eg-ts76)" stroke="${OL}" stroke-width="2">${[-50, -20, 20, 50].map((a) => `<path d="M60 58 q${Math.sin((a * Math.PI) / 180) * 20} -30 ${Math.sin((a * Math.PI) / 180) * 30} -40 q-${Math.sin((a * Math.PI) / 180) * 2} 20 -${Math.sin((a * Math.PI) / 180) * 30} 40z"/>`).join('')}</g><ellipse cx="44" cy="90" rx="12" ry="5" fill="#16a34a" stroke="${OL}" stroke-width="2" transform="rotate(-30 44 90)"/>${smug(90, 8).replace(/60 -/g, '74 -')}`),
  'taisen|Dデイの砂浜': sprite('ts77', `<path d="M0 70 q30 -6 60 0 q30 6 60 0 v20 h-120z" fill="#38bdf8" opacity=".8"/><path d="M0 90 q60 -10 120 0 v28 h-120z" fill="#fcd34d" stroke="${OL}" stroke-width="2"/><g stroke="#57534e" stroke-width="5" stroke-linecap="round">${[[30, 100], [70, 96], [100, 104]].map(([x, y]) => `<path d="M${x - 8} ${y} l16 -14 M${x + 8} ${y} l-16 -14"/>`).join('')}</g><path d="M14 40 h92" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 6"/>${evil(52, 18, '#1f2937')}`),
  'taisen|エルベの握手': sprite('ts78', `<path d="M4 74 h40 l14 -6 q8 -2 10 4 l-8 8 h20 q8 0 8 6 q0 6 -8 6 h-30 l-10 6 h-36z" fill="#fde7d4" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M116 74 h-40 l-14 -6 q-8 -2 -10 4" fill="none" stroke="${OL}" stroke-width="3"/><path d="M4 70 h30 v26 h-30z" fill="#65a30d" stroke="${OL}" stroke-width="2.5"/><path d="M116 66 h-36 v14 h36z" fill="#4d7c0f" stroke="${OL}" stroke-width="2.5"/><path d="M0 110 q30 -10 60 0 t60 0" stroke="#38bdf8" stroke-width="5" fill="none"/>${evil(42, 12, '#fde047')}`),
  'taisen|金の自由の鐘': gold('ts79', `<path d="M60 20 v8" stroke="${OL}" stroke-width="4"/><path d="M34 90 q0 -62 26 -62 q26 0 26 62 l8 8 h-68z" fill="url(#eg-ts79)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><circle cx="60" cy="102" r="7" fill="#a16207" stroke="${OL}" stroke-width="2"/><path d="M48 52 l6 6 M52 44 v10" stroke="${OL}" stroke-width="2"/>${smug(70, 8)}`),
  'taisen|玉音のラジオ': sprite('ts80', `<path d="M24 106 v-54 q0 -30 36 -30 q36 0 36 30 v54z" fill="#92400e" stroke="${OL}" stroke-width="3"/><path d="M34 100 v-44 q0 -22 26 -22 q26 0 26 22 v44z" fill="#fde68a" stroke="${OL}" stroke-width="2"/><g stroke="#a16207" stroke-width="2">${[46, 54, 62, 70].map((x) => `<path d="M${x} 40 v58"/>`).join('')}</g><g fill="#78350f" stroke="${OL}" stroke-width="1.5"><circle cx="44" cy="96" r="4"/><circle cx="76" cy="96" r="4"/></g>${evil(64, 12, '#1f2937')}`),
  'taisen|ミズーリの甲板': sprite('ts81', `<path d="M4 76 h112 l-10 24 h-92z" fill="#64748b" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g stroke="#a16207" stroke-width="2">${[20, 34, 48, 62, 76, 90].map((x) => `<path d="M${x} 78 v20"/>`).join('')}</g><rect x="46" y="58" width="28" height="18" fill="#78350f" stroke="${OL}" stroke-width="2.5"/><rect x="50" y="52" width="20" height="8" fill="#f8fafc" stroke="${OL}" stroke-width="2"/><path d="M2 104 q30 -6 58 0 q30 6 58 0 v14 h-116z" fill="#38bdf8" opacity=".7"/>${evil(40, 14, '#fde047')}`),
  'taisen|金の折り鶴': gold('ts82', `<path d="M60 40 l-44 30 l44 -8 l44 8z" fill="url(#eg-ts82)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M60 62 l-14 34 l14 -10 l14 10z" fill="url(#eg-ts82)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M60 40 l20 -18 l4 6" fill="none" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M60 40 l-16 -12" stroke="${OL}" stroke-width="3"/>${smug(54, 10).replace(/60 -/g, '60 -')}`),
  'taisen|ベルリンの空輸便': sprite('ts83', `<g fill="#cbd5e1">${[[20, 96], [42, 104], [70, 98], [96, 104]].map(([x, y]) => `<path d="M${x - 6} ${y - 6} h12 v10 h-12z" stroke="${OL}" stroke-width="1.5"/>`).join('')}</g><rect x="10" y="42" width="100" height="10" rx="4" fill="#94a3b8" stroke="${OL}" stroke-width="3"/><ellipse cx="60" cy="48" rx="34" ry="10" fill="#cbd5e1" stroke="${OL}" stroke-width="3"/><g fill="#475569" stroke="${OL}" stroke-width="2">${[28, 44, 76, 92].map((x) => `<circle cx="${x}" cy="52" r="5"/>`).join('')}</g>${evil(46, 12, '#1f2937')}<path d="M60 58 v20" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 3"/>`),
  'taisen|分断の線': sprite('ts84', `<path d="M10 30 q20 20 40 6 q20 -14 30 14 q10 26 30 18" stroke="#ef4444" stroke-width="6" fill="none" stroke-dasharray="10 6" stroke-linecap="round"/><path d="M10 30 q20 20 40 6 q20 -14 30 14 q10 26 30 18" stroke="${OL}" stroke-width="1.5" fill="none" opacity=".4"/>${evil(78, 16, '#ef4444')}${grin(96, 10)}`),
  'taisen|金のオリーブの冠': gold('ts85', `<g fill="url(#eg-ts85)" stroke="${OL}" stroke-width="2">${Array.from({ length: 12 }, (_, i) => { const a = Math.PI * (0.15 + (i / 11) * 0.7) + (i < 6 ? 0 : 0); const s = i < 6 ? -1 : 1; const t = (i % 6) / 6; const ang = Math.PI / 2 + s * (0.4 + t * 2.2); const x = 60 + Math.cos(ang) * 34, y = 62 + Math.sin(ang) * 34; return `<ellipse cx="${x}" cy="${y}" rx="10" ry="4.5" transform="rotate(${(ang * 180) / Math.PI + 90} ${x} ${y})"/>`; }).join('')}</g>${smug(62, 8)}`),
  'taisen|裁判の小づち': sprite('ts86', `<rect x="22" y="94" width="76" height="12" rx="3" fill="#78350f" stroke="${OL}" stroke-width="3"/><g transform="rotate(-30 60 56)"><rect x="34" y="40" width="52" height="24" rx="5" fill="#92400e" stroke="${OL}" stroke-width="3"/><path d="M60 64 v36" stroke="#a16207" stroke-width="7" stroke-linecap="round"/></g>${evil(54, 10, '#fde047').replace(/cx="(\d+(\.\d+)?)"/g, (m, v) => `cx="${+v - 4}"`)}`),
  'taisen|冷たい握手': sprite('ts87', `<path d="M4 70 h42 l14 -6 q8 -2 10 4 l-8 8 h20 q8 0 8 6 q0 6 -8 6 h-30 l-10 6 h-38z" fill="#bae6fd" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M4 66 h28 v30 h-28z" fill="#3b82f6" stroke="${OL}" stroke-width="2.5"/><path d="M116 62 h-36 v14 h36z" fill="#ef4444" stroke="${OL}" stroke-width="2.5"/><g fill="#e0f2fe">${[[60, 40], [80, 32], [40, 34]].map(([x, y]) => `<path d="M${x} ${y - 6} v12 M${x - 6} ${y} h12" stroke="#7dd3fc" stroke-width="2.5"/>`).join('')}</g>${evil(52, 16, '#0ea5e9').replace(/cy="52"/g, 'cy="52"')}`),
  'taisen|金の平和のとりで': gold('ts88', `<path d="M20 104 v-50 h14 v-10 h10 v10 h10 v-10 h12 v10 h10 v-10 h10 v10 h14 v50z" fill="url(#eg-ts88)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M50 104 v-22 q10 -12 20 0 v22z" fill="#78350f" stroke="${OL}" stroke-width="2"/><path d="M60 44 v-24 l16 6 l-16 6" fill="#f8fafc" stroke="${OL}" stroke-width="2"/>${smug(66, 14)}`),
});

// ===== 世界の神話（shinwa・エクストラ章 v4.33）：神話の怪物・伝承の妖怪・宝物を「ゆるコワ」で描く（神々そのものは敵にしない） =====
const wingS = (x, y, c, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 q-22 -18 -34 -6 q10 2 10 8 q-12 -2 -16 8 q12 0 14 6 q-10 2 -10 10 q16 -6 36 -26z" fill="${c}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`;
const serp = (c, extra = '') => `<path d="M14 100 q20 -30 46 -12 q26 18 40 -14 q10 -26 -10 -38" stroke="${OL}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M14 100 q20 -30 46 -12 q26 18 40 -14 q10 -26 -10 -38" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="86" cy="34" rx="16" ry="12" fill="${c}" stroke="${OL}" stroke-width="3"/>${extra}`;
const potS = (c, extra = '') => `<path d="M40 30 h40 l-4 10 q22 12 20 40 q-2 26 -36 26 q-34 0 -36 -26 q-2 -28 20 -40z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="60" cy="30" rx="22" ry="5" fill="${c}" stroke="${OL}" stroke-width="2.5"/>${extra}`;
const rockS = (c, extra = '') => `<path d="M16 100 l8 -40 l22 -24 l30 4 l24 26 l4 34z" fill="${c}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M46 36 l6 22 l24 -18 M24 60 l28 -2" stroke="${OL}" stroke-width="1.5" fill="none" opacity=".5"/>${extra}`;
Object.assign(ENEMY_ART, {
  // ---- どこにでも出る ----
  'shinwa|ちびゴブリン': sprite('sw01', `<path d="M30 52 l-20 -12 l18 22z M90 52 l20 -12 l-18 22z" fill="#65a30d" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${blob('#84cc16', 72, 30, 30)}${evil(64, 12, '#fde047')}${grin(84, 12)}<path d="M56 70 q4 6 8 0" fill="#4d7c0f" stroke="${OL}" stroke-width="2"/>`),
  'shinwa|風きりハーピー': sprite('sw02', `${wingS(40, 66, '#a16207')}${wingS(80, 66, '#a16207').replace('scale(1)', 'scale(-1 1)')}<ellipse cx="60" cy="74" rx="16" ry="20" fill="#d97706" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="46" r="14" fill="#fde7d4" stroke="${OL}" stroke-width="3"/><path d="M46 42 q14 -18 28 0 q-6 -6 -14 -6 q-8 0 -14 6z" fill="#7c2d12" stroke="${OL}" stroke-width="2"/>${evil(46, 6, '#ef4444')}<path d="M52 94 l-4 10 M68 94 l4 10" stroke="${OL}" stroke-width="3"/>`),
  'shinwa|スパルトイ': sprite('sw03', `<circle cx="60" cy="40" r="18" fill="#f8fafc" stroke="${OL}" stroke-width="3"/><path d="M50 56 h20 v8 h-20z" fill="#f8fafc" stroke="${OL}" stroke-width="2"/><g stroke="#f8fafc" stroke-width="6" stroke-linecap="round"><path d="M60 64 v28 M44 72 h32 M60 92 l-10 16 M60 92 l10 16"/></g><g stroke="${OL}" stroke-width="1.5"><path d="M60 64 v28 M44 72 h32"/></g><circle cx="52" cy="40" r="5" fill="${OL}"/><circle cx="68" cy="40" r="5" fill="${OL}"/><circle cx="52" cy="40" r="1.6" fill="#ef4444"/><circle cx="68" cy="40" r="1.6" fill="#ef4444"/><path d="M84 36 v60" stroke="#a16207" stroke-width="4"/><path d="M80 36 l4 -12 l4 12z" fill="#94a3b8" stroke="${OL}" stroke-width="1.5"/>`),
  'shinwa|ウィル・オ・ウィスプ': sprite('sw04', `<path d="M60 108 q-30 -10 -24 -40 q4 -20 18 -30 q-2 14 6 18 q4 -18 16 -28 q-2 18 8 30 q12 20 -2 40 q-8 10 -22 10z" fill="#67e8f9" stroke="${OL}" stroke-width="3" opacity=".9"/><path d="M60 100 q-14 -8 -10 -24 q4 -10 10 -14 q0 10 6 14 q6 10 0 20 q-2 4 -6 4z" fill="#ecfeff"/>${evil(78, 10, '#0e7490')}`, { aura: '#22d3ee' }),
  'shinwa|バンシー': sprite('sw05', `<path d="M30 104 q-6 -30 4 -56 q8 -24 26 -24 q18 0 26 24 q10 26 4 56 l-8 -8 l-8 8 l-8 -8 l-6 8 l-6 -8 l-8 8 l-8 -8z" fill="#e2e8f0" stroke="${OL}" stroke-width="3" stroke-linejoin="round" opacity=".92"/><path d="M36 52 q24 -30 48 0" stroke="#94a3b8" stroke-width="6" fill="none"/><ellipse cx="50" cy="58" rx="5" ry="7" fill="${OL}"/><ellipse cx="70" cy="58" rx="5" ry="7" fill="${OL}"/><ellipse cx="60" cy="76" rx="6" ry="9" fill="${OL}"/><path d="M50 66 v10 M70 66 v10" stroke="#38bdf8" stroke-width="2"/>`),
  'shinwa|ツチノコ': sprite('sw06', `<path d="M14 84 q0 -26 30 -28 q30 -6 50 8 q16 12 8 22 q-10 8 -40 8 q-30 2 -40 -4 q-8 -2 -8 -6z" fill="#a16207" stroke="${OL}" stroke-width="3"/><g fill="#78350f" opacity=".6">${[[40, 70], [56, 66], [72, 70], [84, 76]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3"/>`).join('')}</g><path d="M14 84 q-8 4 -6 10 q4 4 10 -2" fill="#a16207" stroke="${OL}" stroke-width="2.5"/><path d="M104 76 l10 -2 M104 80 l10 4" stroke="#ef4444" stroke-width="2"/>${evil(66, 22, '#fde047').replace(/cx="(\d+(\.\d+)?)"/g, (m, v) => `cx="${+v + 24}"`)}`),
  // ---- 回ごとの雑魚 ----
  'shinwa|オリンポスの雷雲': sprite('sw11', `${cloudy('#64748b', `${evil(62, 14, '#fde047')}${grin(76, 10)}`)}<path d="M44 92 l-8 16 h10 l-6 12 M76 92 l-6 14 h10 l-4 10" stroke="#fde047" stroke-width="4" fill="none" stroke-linejoin="round"/>`),
  'shinwa|パンドラの小箱': sprite('sw12', `<rect x="28" y="56" width="64" height="44" rx="4" fill="#a16207" stroke="${OL}" stroke-width="3"/><path d="M24 56 l8 -24 h56 l8 24z" fill="#ca8a04" stroke="${OL}" stroke-width="3" stroke-linejoin="round" transform="rotate(-14 24 56)"/><g fill="#a855f7" opacity=".8"><circle cx="40" cy="30" r="6"/><circle cx="58" cy="20" r="5"/><circle cx="80" cy="26" r="7"/></g><circle cx="60" cy="78" r="5" fill="#fde047" stroke="${OL}" stroke-width="2"/>${evil(70, 16, '#fde047').replace(/cy="70"/g, 'cy="70"')}`),
  'shinwa|サイクロプス': sprite('sw13', `${blob('#a8a29e', 74, 34, 34)}<circle cx="60" cy="58" r="16" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="58" r="7" fill="#dc2626"/><circle cx="60" cy="58" r="3" fill="${OL}"/><path d="M40 40 l40 0" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>${grin(86, 14)}`),
  'shinwa|スキュラ': sprite('sw14', `<path d="M2 100 q30 -6 58 0 q30 6 58 0 v18 h-116z" fill="#0ea5e9" opacity=".7"/>${[[24, 0], [44, 1], [76, 1], [96, 0]].map(([x, f]) => `<path d="M${x} 100 q${f ? -10 : 10} -30 ${f ? 4 : -4} -50" stroke="${OL}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M${x} 100 q${f ? -10 : 10} -30 ${f ? 4 : -4} -50" stroke="#a21caf" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('')}<ellipse cx="60" cy="74" rx="22" ry="18" fill="#c026d3" stroke="${OL}" stroke-width="3"/>${evil(70, 10, '#fde047')}${grin(82, 8)}`),
  'shinwa|霜の巨人': sprite('sw15', `${blob('#bae6fd', 76, 34, 34)}<path d="M28 50 l8 -18 l8 14 l8 -18 l8 16 l8 -16 l8 18 l8 -14 l8 18" fill="#e0f2fe" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${evil(66, 14, '#0284c7')}<path d="M44 84 l4 10 l4 -8 l4 8 l4 -8 l4 8 l4 -8 l4 10" fill="#fff" stroke="${OL}" stroke-width="2"/><g fill="#fff">${[[16, 30], [104, 40], [100, 90]].map(([x, y]) => `<path d="M${x} ${y - 6} v12 M${x - 6} ${y} h12" stroke="#fff" stroke-width="2.5"/>`).join('')}</g>`),
  'shinwa|黒いエルフ': sprite('sw16', `<path d="M30 54 l-22 -8 l18 18z M90 54 l22 -8 l-18 18z" fill="#475569" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M36 108 q0 -36 24 -40 q24 4 24 40z" fill="#1e1b4b" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="52" r="22" fill="#475569" stroke="${OL}" stroke-width="3"/><path d="M36 48 q24 -30 48 0 l-8 -4 l-6 6 l-10 -8 l-10 8 l-6 -6z" fill="#0f172a" stroke="${OL}" stroke-width="2"/>${evil(56, 10, '#a78bfa')}<path d="M54 66 q6 3 12 0" stroke="${OL}" stroke-width="2.5" fill="none"/>`),
  'shinwa|包帯ミイラ': sprite('sw17', `<path d="M34 108 v-60 q0 -24 26 -24 q26 0 26 24 v60z" fill="#e7e5e4" stroke="${OL}" stroke-width="3"/><g stroke="#a8a29e" stroke-width="2.5">${[38, 48, 58, 70, 82, 94].map((y, i) => `<path d="M34 ${y} q26 ${i % 2 ? 6 : -6} 52 0"/>`).join('')}</g><rect x="40" y="46" width="40" height="12" fill="#1f2937"/>${evil(52, 10, '#fde047')}<path d="M86 70 q14 -4 20 6" stroke="#e7e5e4" stroke-width="8" stroke-linecap="round" fill="none"/>`),
  'shinwa|ナイルのワニ': sprite('sw18', `<path d="M2 100 q30 -6 58 0 q30 6 58 0 v18 h-116z" fill="#0ea5e9" opacity=".6"/><path d="M10 84 q6 -26 40 -28 h52 q12 2 12 12 q-2 10 -14 10 h-50 q-20 16 -40 6z" fill="#4d7c0f" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M56 78 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6 l4 -6 l4 6" fill="#fff" stroke="${OL}" stroke-width="1.5"/><g fill="#365314">${[[22, 66], [32, 60], [42, 58]].map(([x, y]) => `<path d="M${x - 5} ${y} l5 -6 l5 6z"/>`).join('')}</g><circle cx="60" cy="58" r="6" fill="#fde047" stroke="${OL}" stroke-width="2"/><circle cx="61" cy="58" r="2" fill="${OL}"/>`),
  'shinwa|くさび形の粘土板': sprite('sw19', `<rect x="24" y="22" width="72" height="88" rx="10" fill="#d6a76a" stroke="${OL}" stroke-width="3"/><g fill="#78350f">${Array.from({ length: 18 }, (_, i) => `<path d="M${34 + (i % 6) * 9} ${36 + Math.floor(i / 6) * 12} l6 2 l-6 3z"/>`).join('')}</g>${evil(86, 14, '#ef4444')}`),
  'shinwa|パズズの風': sprite('sw20', `<path d="M24 40 q36 -16 72 0 q-12 8 -56 8 q44 4 46 14 q-34 8 -42 6 q34 4 30 14 q-14 10 -20 20" fill="none" stroke="#a16207" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 40 q36 -16 72 0 q-12 8 -56 8 q44 4 46 14 q-34 8 -42 6 q34 4 30 14 q-14 10 -20 20" fill="none" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/>${evil(40, 10, '#ef4444')}${grin(56, 8)}`),
  'shinwa|ナーガ': sprite('sw21', serp('#0d9488', `${evil(32, 6, '#fde047').replace(/cx="(\d+(\.\d+)?)"/g, (m, v) => `cx="${+v + 26}"`)}<path d="M74 22 q12 -14 24 0 q-6 -4 -12 -4 q-6 0 -12 4z" fill="#14b8a6" stroke="${OL}" stroke-width="2"/><circle cx="86" cy="12" r="4" fill="#fde047" stroke="${OL}" stroke-width="1.5"/>`)),
  'shinwa|饕餮': sprite('sw22', `<rect x="18" y="30" width="84" height="70" rx="10" fill="#4d7c0f" stroke="${OL}" stroke-width="3"/><g fill="none" stroke="#a3e635" stroke-width="3"><path d="M26 40 q10 10 0 20 M94 40 q-10 10 0 20 M30 84 q30 -10 60 0"/></g><path d="M28 50 q10 -16 24 -4 M92 50 q-10 -16 -24 -4" stroke="#365314" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="44" cy="58" r="8" fill="#fde047" stroke="${OL}" stroke-width="2.5"/><circle cx="76" cy="58" r="8" fill="#fde047" stroke="${OL}" stroke-width="2.5"/><circle cx="44" cy="58" r="3" fill="${OL}"/><circle cx="76" cy="58" r="3" fill="${OL}"/>${grin(80, 18)}`),
  'shinwa|いたずら河童': sprite('sw23', `${blob('#22c55e', 76, 30, 30)}<ellipse cx="60" cy="44" rx="20" ry="7" fill="#e0f2fe" stroke="${OL}" stroke-width="2.5"/><path d="M40 46 l-6 -6 M80 46 l6 -6 M46 40 l-2 -8 M74 40 l2 -8" stroke="#15803d" stroke-width="3"/>${evil(64, 12, '#fde047')}<path d="M52 76 l8 6 l8 -6z" fill="#facc15" stroke="${OL}" stroke-width="2"/><path d="M92 92 q10 -24 18 -12 q-2 16 -18 12z" fill="#4ade80" stroke="${OL}" stroke-width="2"/>`),
  'shinwa|一反木綿': sprite('sw24', `<path d="M24 30 q16 -8 30 2 q30 20 50 8 q-6 16 -18 22 q-8 20 6 50 q-22 -10 -26 -36 q-12 -24 -42 -46z" fill="#f8fafc" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${evil(36, 10, '#1f2937').replace(/cx="(\d+(\.\d+)?)"/g, (m, v) => `cx="${+v - 18}"`)}<g stroke="#cbd5e1" stroke-width="2" opacity=".7"><path d="M10 60 h14 M6 74 h12"/></g>`),
  'shinwa|ケルピー': sprite('sw25', `<path d="M2 100 q30 -6 58 0 q30 6 58 0 v18 h-116z" fill="#0284c7" opacity=".7"/><path d="M30 100 q-4 -40 20 -54 l8 -20 q10 -6 24 2 q10 10 2 22 l-14 8 q8 20 0 42z" fill="#475569" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M58 28 q-14 -6 -24 6 q-6 10 -2 22 M52 34 q-8 4 -10 14" stroke="#16a34a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="74" cy="34" r="4" fill="#67e8f9" stroke="${OL}" stroke-width="1.5"/><path d="M84 42 l8 4" stroke="${OL}" stroke-width="2"/>`),
  'shinwa|ジャック・オ・ランタン': sprite('sw26', `<path d="M60 26 v-12 q8 -4 12 2" stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="68" rx="42" ry="38" fill="#f97316" stroke="${OL}" stroke-width="3"/><path d="M40 30 q-6 38 0 76 M80 30 q6 38 0 76" stroke="#c2410c" stroke-width="2.5" fill="none"/><path d="M36 56 l12 -10 l8 12z M84 56 l-12 -10 l-8 12z" fill="#fde047" stroke="${OL}" stroke-width="2"/><path d="M34 76 q26 22 52 0 l-6 6 l-6 -4 l-6 6 l-6 -6 l-6 6 l-6 -6 l-6 4z" fill="#fde047" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`, { aura: '#f97316' }),
  // ---- 回のボス ----
  'shinwa|混沌の渦カオス': sprite('sw31', `<g fill="none" stroke-width="6" stroke-linecap="round"><path d="M60 64 m-40 0 a40 40 0 1 1 20 34" stroke="#7c3aed"/><path d="M60 64 m28 0 a28 28 0 1 1 -14 -24" stroke="#ec4899"/><path d="M60 64 m-16 0 a16 16 0 1 1 8 14" stroke="#22d3ee"/></g>${crown(60, 18, 0.8)}${evil(60, 12, '#fde047')}`, { aura: '#7c3aed' }),
  'shinwa|三つ首の怪物キマイラ': sprite('sw32', `<path d="M92 76 q22 -6 22 -30" stroke="#15803d" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="112" cy="44" rx="7" ry="5" fill="#15803d" stroke="${OL}" stroke-width="2"/><ellipse cx="60" cy="80" rx="36" ry="22" fill="#d97706" stroke="${OL}" stroke-width="3"/><path d="M74 62 l6 -20 l8 18" fill="#e7e5e4" stroke="${OL}" stroke-width="2.5"/><circle cx="84" cy="42" r="9" fill="#e7e5e4" stroke="${OL}" stroke-width="2.5"/><circle cx="40" cy="56" r="22" fill="#b45309" stroke="${OL}" stroke-width="3"/><circle cx="40" cy="58" r="14" fill="#f59e0b" stroke="${OL}" stroke-width="2"/>${evil(54, 6, '#fde047').replace(/cx="(\d+(\.\d+)?)"/g, (m, v) => `cx="${+v - 20}"`)}<path d="M30 66 q-12 0 -20 8 q12 2 20 -2" fill="#f97316" stroke="#dc2626" stroke-width="2"/>${crown(40, 30, 0.7)}`, { aura: '#dc2626' }),
  'shinwa|根をかむ竜ニーズヘッグ': sprite('sw33', `<g stroke="#78350f" stroke-width="8" fill="none" stroke-linecap="round"><path d="M60 0 v30 q-20 10 -40 6 M60 30 q20 10 46 4 M60 30 v14"/></g>${serp('#1f2937', `<path d="M76 30 l-6 -14 l10 8 l4 -12 l4 14" fill="#374151" stroke="${OL}" stroke-width="2"/>${evil(32, 6, '#ef4444').replace(/cx="(\d+(\.\d+)?)"/g, (m, v) => `cx="${+v + 26}"`)}<path d="M74 40 l6 4 l6 -4 l6 4" stroke="#fff" stroke-width="2" fill="none"/>`)}${crown(86, 14, 0.6)}`, { aura: '#4b5563' }),
  'shinwa|心臓を食らうアメミト': sprite('sw34', `<ellipse cx="66" cy="80" rx="36" ry="20" fill="#ca8a04" stroke="${OL}" stroke-width="3"/><g fill="#a16207" stroke="${OL}" stroke-width="2">${[44, 60, 78, 92].map((x) => `<rect x="${x - 6}" y="92" width="12" height="16" rx="4"/>`).join('')}</g><path d="M8 60 q4 -20 30 -20 q18 0 22 14 l-8 10 q-20 8 -44 -4z" fill="#4d7c0f" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M12 62 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5" fill="#fff" stroke="${OL}" stroke-width="1.5"/><circle cx="40" cy="46" r="5" fill="#fde047" stroke="${OL}" stroke-width="2"/><path d="M50 52 q14 -20 28 0" fill="#78350f" stroke="${OL}" stroke-width="2"/>${crown(40, 30, 0.7)}`, { aura: '#ca8a04' }),
  'shinwa|杉の森の番人フンババ': sprite('sw35', `<g fill="#166534" stroke="${OL}" stroke-width="2">${[[14, 100], [106, 96]].map(([x, y]) => `<path d="M${x} ${y} l-12 0 l12 -40 l12 40z"/>`).join('')}</g>${blob('#a16207', 74, 36, 36)}<path d="M28 70 q8 -10 0 -22 M92 70 q-8 -10 0 -22 M36 90 q24 14 48 0" stroke="#78350f" stroke-width="4" fill="none"/>${evil(60, 14, '#fde047')}${grin(80, 16)}${crown(60, 24, 0.8)}`, { aura: '#16a34a' }),
  'shinwa|火焔山の牛魔王': sprite('sw36', `<g fill="#f97316" opacity=".8">${[16, 34, 86, 104].map((x) => `<path d="M${x} 110 q-8 -20 0 -40 q8 20 0 40z"/>`).join('')}</g><path d="M30 44 q-20 -6 -22 -24 q14 10 28 10z M90 44 q20 -6 22 -24 q-14 10 -28 10z" fill="#f5f5f4" stroke="${OL}" stroke-width="2.5"/>${blob('#57534e', 76, 32, 34)}<path d="M44 82 q16 -8 32 0 q0 12 -16 14 q-16 -2 -16 -14z" fill="#a8a29e" stroke="${OL}" stroke-width="2.5"/><circle cx="54" cy="86" r="2.5" fill="${OL}"/><circle cx="66" cy="86" r="2.5" fill="${OL}"/>${evil(64, 14, '#ef4444')}${crown(60, 26, 0.8)}`, { aura: '#ea580c' }),
  'shinwa|大江山の酒呑童子': sprite('sw37', `<path d="M40 40 l-4 -22 l12 14z M80 40 l4 -22 l-12 14z" fill="#fef3c7" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${blob('#dc2626', 76, 32, 34)}<path d="M28 50 q32 -18 64 0 l-6 6 q-26 -12 -52 0z" fill="#1f2937" stroke="${OL}" stroke-width="2"/>${evil(64, 14, '#fde047')}${grin(84, 14)}<path d="M92 84 q14 0 16 12 q-6 10 -16 6z" fill="#f8fafc" stroke="${OL}" stroke-width="2"/><path d="M96 80 v-6 h8 v8" fill="#a16207" stroke="${OL}" stroke-width="1.5"/>`, { aura: '#b91c1c' }),
  'shinwa|沼地の怪物グレンデル': sprite('sw38', `<path d="M4 100 q30 -10 56 0 q30 10 56 -2 v20 h-112z" fill="#365314"/>${blob('#3f6212', 74, 34, 36)}<g fill="#4d7c0f" stroke="${OL}" stroke-width="2">${[[28, 52], [92, 52], [36, 92], [84, 92]].map(([x, y]) => `<path d="M${x - 6} ${y} q6 -10 12 0z"/>`).join('')}</g><path d="M22 74 l-14 14 l4 4 M98 74 l14 14 l-4 4" stroke="${OL}" stroke-width="4" fill="none"/>${evil(62, 14, '#ef4444')}${grin(82, 14)}${crown(60, 24, 0.8)}`, { aura: '#15803d' }),
  'shinwa|金の不死鳥の羽根': gold('sw39', `<path d="M30 104 q10 -60 60 -84 q-6 30 -22 46 q12 -4 18 -12 q-6 24 -26 36 q8 0 14 -6 q-10 18 -44 20z" fill="url(#eg-sw39)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M30 104 q24 -40 54 -76" stroke="#b45309" stroke-width="2.5" fill="none"/><path d="M84 24 q4 -8 10 -10 M88 34 q6 -4 12 -2" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>${smug(70, 6).replace(/60 -/g, '66 -')}`),
  // ---- ステージの敵 ----
  'shinwa|不和のリンゴ': sprite('sw41', `<path d="M60 36 q-30 -8 -40 18 q-8 30 20 50 q10 6 20 0 q10 6 20 0 q28 -20 20 -50 q-10 -26 -40 -18z" fill="#facc15" stroke="${OL}" stroke-width="3"/><path d="M60 36 q2 -14 8 -20" stroke="#78350f" stroke-width="4" fill="none"/><path d="M66 24 q12 -10 22 -2 q-10 8 -22 2z" fill="#16a34a" stroke="${OL}" stroke-width="2"/>${mono(60, 86, 'καλλίστῃ', 8, '#92400e')}${evil(62, 14, '#ef4444')}`),
  'shinwa|ニンフの泉': sprite('sw42', `<ellipse cx="60" cy="96" rx="46" ry="12" fill="#38bdf8" stroke="${OL}" stroke-width="3"/><path d="M48 96 v-30 h24 v30" fill="#e7e5e4" stroke="${OL}" stroke-width="3"/><path d="M36 66 h48 l-6 -8 h-36z" fill="#f5f5f4" stroke="${OL}" stroke-width="2.5"/><path d="M60 58 q-10 -20 -20 -6 M60 58 q10 -20 20 -6 M60 58 v-24" stroke="#7dd3fc" stroke-width="4" fill="none" stroke-linecap="round"/>${evil(82, 12, '#0ea5e9')}`),
  'shinwa|金のアンブロシア': gold('sw43', `${potS('url(#eg-sw43)', `<path d="M42 70 q18 8 36 0" stroke="#a16207" stroke-width="3" fill="none"/>${smug(80, 8)}`)}<path d="M50 30 q-4 -14 6 -18 q6 8 4 18" fill="#fde68a" stroke="${OL}" stroke-width="2"/>`),
  'shinwa|クロノスの大鎌': sprite('sw44', `<path d="M70 108 l-30 -90" stroke="#78350f" stroke-width="7" stroke-linecap="round"/><path d="M40 20 q40 -10 64 22 q-30 -14 -58 -2z" fill="#cbd5e1" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${evil(70, 12, '#ef4444')}`),
  'shinwa|ティターンの岩': sprite('sw45', rockS('#78716c', `${evil(70, 14, '#fde047')}${grin(86, 10)}`)),
  'shinwa|金の竪琴': gold('sw46', `<path d="M36 100 q-14 -50 10 -80 q4 14 -2 26 M84 100 q14 -50 -10 -80 q-4 14 2 26" fill="none" stroke="url(#eg-sw46)" stroke-width="7" stroke-linecap="round"/><path d="M30 100 h60" stroke="url(#eg-sw46)" stroke-width="8" stroke-linecap="round"/><path d="M40 42 h40" stroke="url(#eg-sw46)" stroke-width="6" stroke-linecap="round"/><g stroke="#fef9c3" stroke-width="1.5">${[48, 56, 64, 72].map((x) => `<path d="M${x} 42 v58"/>`).join('')}</g>${smug(70, 10)}`),
  'shinwa|ネメアのライオン': sprite('sw47', `<circle cx="60" cy="64" r="40" fill="#b45309" stroke="${OL}" stroke-width="3"/><g fill="#92400e">${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 6.283; return `<path d="M${60 + Math.cos(a) * 30} ${64 + Math.sin(a) * 30} L${60 + Math.cos(a + 0.2) * 44} ${64 + Math.sin(a + 0.2) * 44} L${60 + Math.cos(a + 0.4) * 30} ${64 + Math.sin(a + 0.4) * 30}z"/>`; }).join('')}</g><circle cx="60" cy="66" r="26" fill="#f59e0b" stroke="${OL}" stroke-width="3"/>${evil(60, 10, '#fde047')}<path d="M54 72 l6 6 l6 -6z" fill="${OL}"/>${grin(84, 10)}`),
  'shinwa|ステュムパリデスの鳥': sprite('sw48', `${wingS(44, 66, '#b45309', 1.1)}${wingS(76, 66, '#b45309', 1.1).replace('scale(1.1)', 'scale(-1.1 1.1)')}<ellipse cx="60" cy="68" rx="16" ry="20" fill="#d97706" stroke="${OL}" stroke-width="3"/><path d="M60 54 l12 6 l-12 4z" fill="#94a3b8" stroke="${OL}" stroke-width="2"/><g stroke="#94a3b8" stroke-width="3" stroke-linecap="round">${[[20, 100], [100, 100], [60, 108]].map(([x, y]) => `<path d="M${x} ${y} l-4 -12"/>`).join('')}</g>${evil(62, 6, '#fde047')}`),
  'shinwa|金の羊毛': gold('sw49', `<g fill="url(#eg-sw49)" stroke="${OL}" stroke-width="2">${[[38, 64], [54, 56], [70, 56], [84, 66], [46, 78], [62, 80], [78, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12"/>`).join('')}</g><path d="M34 46 q-10 -8 -6 -18 q10 2 12 12" fill="url(#eg-sw49)" stroke="${OL}" stroke-width="2"/>${smug(70, 8)}`),
  'shinwa|トロイの木馬': sprite('sw50', `<rect x="24" y="56" width="64" height="30" rx="4" fill="#a16207" stroke="${OL}" stroke-width="3"/><path d="M80 58 l8 -30 h16 l4 14 l-12 4 l-4 14z" fill="#a16207" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g fill="#78350f" stroke="${OL}" stroke-width="2">${[32, 48, 64, 80].map((x) => `<rect x="${x - 4}" y="86" width="8" height="16"/>`).join('')}</g><g fill="#57534e" stroke="${OL}" stroke-width="2">${[28, 84].map((x) => `<circle cx="${x}" cy="106" r="6"/>`).join('')}</g><rect x="44" y="64" width="14" height="10" fill="#1f2937"/>${evil(36, 6, '#fde047').replace(/cx="(\d+(\.\d+)?)"/g, (m, v) => `cx="${+v + 36}"`)}`),
  'shinwa|ラビリンスの石壁': sprite('sw51', `<rect x="14" y="20" width="92" height="88" fill="#d6d3d1" stroke="${OL}" stroke-width="3"/><path d="M14 40 h70 v50 h-50 v-30 h30 v10" fill="none" stroke="#78716c" stroke-width="8"/>${evil(54, 30, '#ef4444')}`),
  'shinwa|金のアリアドネの糸': gold('sw52', `<circle cx="60" cy="72" r="28" fill="url(#eg-sw52)" stroke="${OL}" stroke-width="3"/><g fill="none" stroke="#b45309" stroke-width="2">${[0, 30, 60, 90, 120].map((r) => `<ellipse cx="60" cy="72" rx="28" ry="10" transform="rotate(${r} 60 72)"/>`).join('')}</g><path d="M86 82 q20 10 24 -20 q2 -20 -10 -36" stroke="url(#eg-sw52)" stroke-width="4" fill="none"/>${smug(70, 8)}`),
  'shinwa|ユミルの氷': sprite('sw53', `<path d="M18 100 l10 -60 l20 -16 l30 8 l20 30 l4 38z" fill="#bae6fd" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M30 44 l16 20 M70 34 l-6 24" stroke="#fff" stroke-width="3"/>${evil(72, 12, '#0284c7')}`),
  'shinwa|ルーンの石': sprite('sw54', `<path d="M32 108 q-6 -50 6 -80 q22 -12 44 0 q12 30 6 80z" fill="#a8a29e" stroke="${OL}" stroke-width="3"/><g stroke="#dc2626" stroke-width="3" stroke-linecap="round" fill="none"><path d="M46 40 v24 M46 46 l10 -6"/><path d="M68 40 v24 M68 40 l8 8 l-8 8"/><path d="M54 74 l6 10 l6 -10"/></g>${evil(94, 10, '#fde047')}`),
  'shinwa|金のイズンのリンゴ': gold('sw55', `<path d="M60 42 q-28 -8 -36 16 q-6 26 18 42 q9 5 18 0 q9 5 18 0 q24 -16 18 -42 q-8 -24 -36 -16z" fill="url(#eg-sw55)" stroke="${OL}" stroke-width="3"/><path d="M60 42 q2 -12 8 -18" stroke="#78350f" stroke-width="4" fill="none"/><path d="M66 28 q10 -10 20 -2 q-10 8 -20 2z" fill="#16a34a" stroke="${OL}" stroke-width="2"/>${smug(68, 10)}`),
  'shinwa|フィンブルの吹雪': sprite('sw56', `${cloudy('#e0f2fe', `${evil(60, 14, '#0284c7')}${grin(74, 10)}`)}<g stroke="#fff" stroke-width="3" stroke-linecap="round">${[[24, 100], [50, 106], [76, 98], [98, 108]].map(([x, y]) => `<path d="M${x} ${y - 6} v12 M${x - 6} ${y} h12"/>`).join('')}</g>`),
  'shinwa|爪の船ナグルファル': sprite('sw57', boatS('#57534e', `<path d="M14 74 l-6 -14 l10 4 M106 74 l6 -14 l-10 4" stroke="${OL}" stroke-width="3" fill="none"/><g fill="#f5f5f4" stroke="${OL}" stroke-width="1.5">${[24, 38, 52, 66, 80, 94].map((x) => `<path d="M${x - 4} 86 q4 -8 8 0z"/>`).join('')}</g><path d="M60 74 v-50" stroke="#57534e" stroke-width="4"/><path d="M62 28 h26 v30 h-26z" fill="#7f1d1d" stroke="${OL}" stroke-width="2"/>${evil(42, 8, '#ef4444').replace(/cx="(\d+(\.\d+)?)"/g, (m, v) => `cx="${+v + 15}"`)}`)),
  'shinwa|金のブリーシンガメン': gold('sw58', `<path d="M24 36 q36 70 72 0" fill="none" stroke="url(#eg-sw58)" stroke-width="5"/><g fill="url(#eg-sw58)" stroke="${OL}" stroke-width="1.5">${[0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map((t) => { const x = 24 + 72 * t, y = 36 + 140 * t * (1 - t); return `<circle cx="${x}" cy="${y}" r="5"/>`; }).join('')}</g><path d="M52 80 l8 14 l8 -14 l-8 -8z" fill="#ef4444" stroke="${OL}" stroke-width="2"/>${smug(58, 10)}`),
  'shinwa|スカラベの群れ': sprite('sw59', `${[[36, 78, 0.8], [84, 80, 0.8], [60, 62, 1.1]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="16" ry="20" fill="#0f766e" stroke="${OL}" stroke-width="3"/><path d="M0 -20 v40" stroke="${OL}" stroke-width="2"/><circle cy="-24" r="8" fill="#134e4a" stroke="${OL}" stroke-width="2.5"/><path d="M-16 -6 l-10 -6 M16 -6 l10 -6 M-16 8 l-10 4 M16 8 l10 4" stroke="${OL}" stroke-width="2.5"/></g>`).join('')}<circle cx="60" cy="28" r="10" fill="#facc15" stroke="${OL}" stroke-width="2"/>${evil(40, 6, '#fde047')}`),
  'shinwa|カノプスの壺': sprite('sw60', `${potS('#e7e5e4', `<g stroke="#2563eb" stroke-width="2.5"><path d="M38 74 h44 M40 86 h40"/></g>`)}<ellipse cx="60" cy="26" rx="16" ry="12" fill="#78716c" stroke="${OL}" stroke-width="2.5"/><path d="M48 22 l-6 -12 l10 6 M72 22 l6 -12 l-10 6" fill="#78716c" stroke="${OL}" stroke-width="2"/>${evil(28, 6, '#fde047')}`),
  'shinwa|金のアンク': gold('sw61', `<ellipse cx="60" cy="38" rx="16" ry="20" fill="none" stroke="url(#eg-sw61)" stroke-width="9"/><path d="M60 58 v50 M34 64 h52" stroke="url(#eg-sw61)" stroke-width="10" stroke-linecap="round"/><ellipse cx="60" cy="38" rx="16" ry="20" fill="none" stroke="${OL}" stroke-width="1.5"/>${smug(84, 10)}`),
  'shinwa|ピラミッドの罠': sprite('sw62', `<path d="M8 104 l52 -84 l52 84z" fill="#fcd34d" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><g stroke="#ca8a04" stroke-width="2">${[44, 64, 84].map((y) => `<path d="M${60 - (y - 20) * 0.62} ${y} h${(y - 20) * 1.24}"/>`).join('')}</g><path d="M50 104 v-18 h20 v18" fill="#1f2937"/>${evil(66, 12, '#ef4444')}`),
  'shinwa|砂漠の砂嵐': sprite('sw63', `<path d="M20 34 q40 -14 80 0 q-14 10 -60 10 q46 4 48 14 q-36 10 -44 8 q36 6 32 16 q-14 10 -20 22" fill="#fcd34d" stroke="#ca8a04" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><g fill="#a16207">${[[30, 60], [92, 46], [40, 92], [90, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>${evil(46, 12, '#ef4444')}`),
  'shinwa|金のウジャトの目': gold('sw64', `<path d="M16 60 q44 -36 88 0 q-44 30 -88 0z" fill="#fef9c3" stroke="url(#eg-sw64)" stroke-width="6"/><circle cx="60" cy="60" r="14" fill="url(#eg-sw64)" stroke="${OL}" stroke-width="2"/><circle cx="60" cy="60" r="5" fill="${OL}"/><path d="M52 72 l-6 22 q-2 8 8 6 M70 72 q10 14 22 16" stroke="url(#eg-sw64)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M16 50 q44 -30 88 0" stroke="url(#eg-sw64)" stroke-width="5" fill="none"/>`),
  'shinwa|杉の森の影': sprite('sw65', `<g fill="#14532d" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round">${[[30, 100, 1], [60, 104, 1.3], [92, 100, 1]].map(([x, y, s]) => `<path d="M${x} ${y - 70 * s} l${-22 * s} ${30 * s} h${10 * s} l${-14 * s} ${22 * s} h${10 * s} l${-14 * s} ${18 * s} h${60 * s} l${-14 * s} ${-18 * s} h${10 * s} l${-14 * s} ${-22 * s} h${10 * s}z"/>`).join('')}</g>${evil(66, 12, '#fde047')}`),
  'shinwa|天の牡牛': sprite('sw66', `<path d="M24 46 q-14 -8 -14 -26 q10 10 22 12z M96 46 q14 -8 14 -26 q-10 10 -22 12z" fill="#fde68a" stroke="${OL}" stroke-width="2.5"/>${blob('#1e3a8a', 76, 34, 34)}<g fill="#fde047">${[[34, 50], [86, 54], [44, 96], [80, 92]].map(([x, y]) => `<path d="M${x} ${y - 4} l1.5 3 l3 1 l-3 1 l-1.5 3 l-1.5 -3 l-3 -1 l3 -1z"/>`).join('')}</g><path d="M46 84 q14 -8 28 0 q0 12 -14 12 q-14 0 -14 -12z" fill="#3b82f6" stroke="${OL}" stroke-width="2"/>${evil(66, 14, '#fde047')}`),
  'shinwa|金の若返りの草': gold('sw67', `<path d="M60 108 v-60" stroke="#15803d" stroke-width="5"/><g fill="url(#eg-sw67)" stroke="${OL}" stroke-width="2">${[[46, 62, -40], [74, 56, 40], [44, 82, -30], [76, 78, 30], [60, 40, 0]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="6" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g><g fill="#7dd3fc" opacity=".7"><circle cx="24" cy="94" r="4"/><circle cx="96" cy="90" r="3"/></g>${smug(92, 8).replace(/60 -/g, '60 -')}`),
  'shinwa|洪水の大波': sprite('sw68', `<path d="M4 108 q4 -60 50 -70 q40 -6 56 30 q-20 -12 -34 2 q14 4 18 18 q-16 -8 -30 4 q-8 -16 -24 -8 q-14 8 -14 24z" fill="#0284c7" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M14 92 q20 -30 46 -36" stroke="#bae6fd" stroke-width="3" fill="none"/>${evil(56, 14, '#fff')}${grin(74, 10)}`),
  'shinwa|バベルのれんが': sprite('sw69', `<g stroke="${OL}" stroke-width="2">${[0, 1, 2, 3, 4].map((r) => [0, 1, 2].map((c) => `<rect x="${24 + c * 24 + (r % 2) * 12 - (r % 2 && c === 2 ? 0 : 0)}" y="${28 + r * 16}" width="24" height="16" fill="#c2410c"/>`).join('')).join('')}</g>${evil(66, 14, '#fde047')}${grin(84, 10)}`),
  'shinwa|金のジッグラト': gold('sw70', `<path d="M14 104 h92 v-14 h-10 v-14 h-12 v-14 h-12 v-14 h-24 v14 h-12 v14 h-12 v14 h-10z" fill="url(#eg-sw70)" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M56 104 v-56 h8 v56" stroke="#a16207" stroke-width="2" fill="none"/>${smug(88, 18)}`),
  'shinwa|乳海のうず': sprite('sw71', `<ellipse cx="60" cy="76" rx="50" ry="26" fill="#f8fafc" stroke="${OL}" stroke-width="3"/><g fill="none" stroke="#bae6fd" stroke-width="4">${[38, 26, 14].map((r) => `<ellipse cx="60" cy="76" rx="${r}" ry="${r * 0.5}"/>`).join('')}</g><path d="M60 20 v46" stroke="#78716c" stroke-width="10" stroke-linecap="round"/><path d="M40 40 q20 12 40 0 q-20 18 -40 4" stroke="#0d9488" stroke-width="5" fill="none"/>${evil(78, 16, '#0ea5e9')}`),
  'shinwa|ラークシャサ': sprite('sw72', `<path d="M40 42 l-6 -22 l12 14z M80 42 l6 -22 l-12 14z" fill="#fde68a" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>${blob('#7e22ce', 76, 32, 34)}${evil(64, 14, '#fde047')}${grin(84, 14)}<path d="M50 90 l-4 10 M70 90 l4 10" stroke="#fff" stroke-width="3"/>`),
  'shinwa|金のアムリタ': gold('sw73', potS('url(#eg-sw73)', `<path d="M60 52 q-8 10 0 18 q8 -8 0 -18z" fill="#fef9c3"/>${smug(84, 8)}`)),
  'shinwa|九つの太陽': sprite('sw74', `${[[30, 40], [60, 30], [90, 40], [20, 70], [50, 64], [80, 64], [100, 74], [36, 96], [76, 98]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 4 ? 14 : 9}" fill="#f97316" stroke="${OL}" stroke-width="2"/>`).join('')}${evil(64, 6, '#fde047').replace(/cx="(\d+(\.\d+)?)"/g, (m, v) => `cx="${+v - 10}"`)}`),
  'shinwa|吸いこみ瓢箪': sprite('sw75', `<path d="M60 20 q-12 0 -12 12 q0 10 6 14 q-24 8 -24 34 q0 26 30 26 q30 0 30 -26 q0 -26 -24 -34 q6 -4 6 -14 q0 -12 -12 -12z" fill="#ca8a04" stroke="${OL}" stroke-width="3"/><path d="M60 46 h0" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/><path d="M40 48 q20 6 40 0" stroke="#dc2626" stroke-width="3" fill="none"/>${evil(76, 12, '#fef3c7')}<path d="M52 94 q8 -6 16 0" stroke="${OL}" stroke-width="3" fill="${OL}"/>`),
  'shinwa|金の如意棒': gold('sw76', `<g transform="rotate(-30 60 64)"><rect x="54" y="8" width="12" height="112" rx="4" fill="url(#eg-sw76)" stroke="${OL}" stroke-width="3"/><rect x="52" y="8" width="16" height="14" fill="#dc2626" stroke="${OL}" stroke-width="2"/><rect x="52" y="106" width="16" height="14" fill="#dc2626" stroke="${OL}" stroke-width="2"/></g>${smug(64, 18)}`),
  'shinwa|黄泉の鬼女': sprite('sw77', `<path d="M24 108 q-4 -60 36 -78 q40 18 36 78z" fill="#334155" stroke="${OL}" stroke-width="3"/><circle cx="60" cy="58" r="22" fill="#cbd5e1" stroke="${OL}" stroke-width="3"/><path d="M50 36 l-4 -12 l10 8 M70 36 l4 -12 l-10 8" fill="#fef3c7" stroke="${OL}" stroke-width="2"/>${evil(56, 10, '#ef4444')}${grin(70, 10)}<path d="M38 60 q-10 30 -4 46 M82 60 q10 30 4 46" stroke="#0f172a" stroke-width="6" fill="none" stroke-linecap="round"/>`),
  'shinwa|天岩戸の大岩': sprite('sw78', `<path d="M0 30 h20 v80 h-20z M100 30 h20 v80 h-20z" fill="#57534e"/>${rockS('#a8a29e', `${evil(70, 14, '#fde047')}<path d="M20 30 l-4 -6 M100 30 l4 -6" stroke="#fde047" stroke-width="3"/>`)}<path d="M18 108 l-8 -10 M102 108 l8 -10" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>`),
  'shinwa|金の勾玉': gold('sw79', `<path d="M64 30 q30 0 30 30 q0 34 -40 48 q16 -14 14 -28 q-28 2 -32 -22 q-2 -28 28 -28z" fill="url(#eg-sw79)" stroke="${OL}" stroke-width="3"/><circle cx="64" cy="54" r="7" fill="#fef9c3" stroke="${OL}" stroke-width="2"/>${smug(66, 10).replace(/60 -/g, '66 -')}`),
  'shinwa|因幡のワニ': sprite('sw80', `<path d="M2 96 q30 -6 58 0 q30 6 58 0 v22 h-116z" fill="#0ea5e9" opacity=".7"/><path d="M8 80 q30 -30 84 -12 l20 -10 l-6 20 l6 16 l-20 -8 q-50 14 -84 -6z" fill="#64748b" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/><path d="M50 62 l10 -20 l8 22" fill="#64748b" stroke="${OL}" stroke-width="2.5"/><path d="M14 84 l4 4 l4 -4 l4 4 l4 -4" stroke="#fff" stroke-width="2" fill="none"/>${evil(76, 6, '#fde047').replace(/cx="(\d+(\.\d+)?)"/g, (m, v) => `cx="${+v - 26}"`)}<path d="M56 40 q4 -8 12 -6 q-2 8 -8 10" fill="#fff" stroke="${OL}" stroke-width="1.5"/>`),
  'shinwa|八塩折の酒だる': sprite('sw81', `<path d="M28 32 q32 -8 64 0 v70 q-32 8 -64 0z" fill="#d6a76a" stroke="${OL}" stroke-width="3"/><path d="M26 48 q34 6 68 0 M26 84 q34 6 68 0" stroke="#78350f" stroke-width="5" fill="none"/><rect x="44" y="54" width="32" height="24" fill="#f8fafc" stroke="${OL}" stroke-width="2"/>${mono(60, 72, '酒', 16, '#b91c1c')}${evil(42, 14, '#fde047').replace(/cy="42"/g, 'cy="42"')}`),
  'shinwa|金の打ち出の小づち': gold('sw82', `<rect x="30" y="34" width="54" height="34" rx="8" fill="url(#eg-sw82)" stroke="${OL}" stroke-width="3" transform="rotate(-20 57 51)"/><path d="M60 62 l24 40" stroke="#a16207" stroke-width="8" stroke-linecap="round"/><g fill="#fde047">${[[20, 30], [100, 40], [96, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>${smug(50, 8)}`),
  'shinwa|ケルトの迷い霧': sprite('sw83', `${cloudy('#e2e8f0', `${evil(62, 14, '#16a34a')}`)}<path d="M10 104 q20 -6 40 0 t40 0 t30 -2" stroke="#cbd5e1" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="none" stroke="#16a34a" stroke-width="2.5"><circle cx="60" cy="24" r="8"/><circle cx="52" cy="30" r="8"/><circle cx="68" cy="30" r="8"/></g>`),
  'shinwa|グリーンマン': sprite('sw84', `<g fill="#16a34a" stroke="${OL}" stroke-width="2">${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 6.283; const x = 60 + Math.cos(a) * 36, y = 64 + Math.sin(a) * 36; return `<ellipse cx="${x}" cy="${y}" rx="14" ry="7" transform="rotate(${(a * 180) / 3.1416} ${x} ${y})"/>`; }).join('')}</g><circle cx="60" cy="64" r="26" fill="#4ade80" stroke="${OL}" stroke-width="3"/>${evil(60, 10, '#fde047')}<path d="M48 74 q12 8 24 0" stroke="${OL}" stroke-width="3" fill="none"/><path d="M50 80 q-6 10 -14 14 M70 80 q6 10 14 14" stroke="#15803d" stroke-width="4" fill="none"/>`),
  'shinwa|金の大釜': gold('sw85', `<path d="M20 50 h80 q0 50 -40 50 q-40 0 -40 -50z" fill="url(#eg-sw85)" stroke="${OL}" stroke-width="3"/><ellipse cx="60" cy="50" rx="40" ry="8" fill="#a16207" stroke="${OL}" stroke-width="2.5"/><path d="M14 54 q-8 0 -8 8 M106 54 q8 0 8 8" stroke="${OL}" stroke-width="4" fill="none"/><g fill="#fef3c7" opacity=".8"><circle cx="46" cy="36" r="6"/><circle cx="62" cy="30" r="8"/><circle cx="76" cy="38" r="5"/></g>${smug(70, 10)}`),
  'shinwa|黒曜石の鏡': sprite('sw86', `<circle cx="60" cy="60" r="38" fill="#0f172a" stroke="#a16207" stroke-width="6"/><path d="M40 44 q10 -12 26 -12" stroke="#64748b" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M60 98 v12" stroke="#a16207" stroke-width="6"/>${evil(60, 14, '#a78bfa')}`),
  'shinwa|黄金郷の仮面': sprite('sw87', `<path d="M24 34 q36 -14 72 0 q4 40 -10 60 q-26 20 -52 0 q-14 -20 -10 -60z" fill="#facc15" stroke="${OL}" stroke-width="3"/><path d="M36 54 h16 v6 h-16z M68 54 h16 v6 h-16z" fill="${OL}"/><path d="M56 62 v14 h8" stroke="#a16207" stroke-width="3" fill="none"/><path d="M46 86 h28" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><g fill="#16a34a" stroke="${OL}" stroke-width="1.5">${[30, 46, 62, 78, 92].map((x, i) => `<path d="M${x} ${30 - (i % 2) * 6} q4 -18 0 -24 q-4 6 0 24z"/>`).join('')}</g>`),
  'shinwa|金の羽根かざり': gold('sw88', `<g fill="url(#eg-sw88)" stroke="${OL}" stroke-width="2">${[-50, -25, 0, 25, 50].map((a) => `<path transform="rotate(${a} 60 96)" d="M60 96 q-10 -40 0 -76 q10 36 0 76z"/>`).join('')}</g><path d="M30 96 h60" stroke="#16a34a" stroke-width="8" stroke-linecap="round"/>${smug(96, 14).replace(/y="?96/g, '96')}`),
});

// ===== 第11回（C/C++ クラスの作成・DB 物理設計と支援機能・設計 ケーススタディ） =====
Object.assign(ENEMY_ART, {
  // あいまいコンストラクタ：2つの扉の前で首をかしげる箱
  'ccpp|あいまいコンストラクタ': sprite('c11amb', `${box(10, 30, 34, 60, '#93c5fd', 4)}${box(76, 30, 34, 60, '#fca5a5', 4)}${mono(27, 64, 'Date()', 8)}${mono(93, 64, '=1', 9)}
<circle cx="60" cy="74" r="18" fill="#fde68a" stroke="${OL}" stroke-width="3"/>${evil(72, 7, '#fff')}${mono(60, 46, '??', 14, '#dc2626')}`),
  // イコール未定義：イコール記号の片方が欠けたスライム
  'ccpp|イコール未定義': sprite('c11eq', `${blob('#a5f3fc', 74, 34, 28)}<rect x="38" y="52" width="44" height="8" rx="3" fill="#0e7490" stroke="${OL}" stroke-width="2"/><rect x="38" y="66" width="20" height="8" rx="3" fill="#0e7490" stroke="${OL}" stroke-width="2" stroke-dasharray="4 3"/>${evil(90, 10, '#fde047')}${mono(98, 34, '?', 16, '#dc2626')}`),
  // 名前隠しの影武者（ボス）：同じ n の札を下げた2人の忍び。本物は後ろで薄く消えかけ
  'ccpp|名前隠しの影武者': sprite('c11boss', `<g opacity=".35"><path d="M70 104 q-2 -50 24 -56 q24 6 22 56z" fill="#64748b" stroke="${OL}" stroke-width="2.5"/>${mono(94, 86, 'n', 14, '#fff')}</g>
<path d="M22 108 q-2 -56 32 -64 q34 8 32 64z" fill="#1e293b" stroke="${OL}" stroke-width="3"/><circle cx="54" cy="42" r="20" fill="#1e293b" stroke="${OL}" stroke-width="3"/><rect x="36" y="36" width="36" height="10" fill="#fca5a5" stroke="${OL}" stroke-width="2"/>
<g transform="translate(-6 -8)">${evil(49, 7, '#fde047')}</g><path d="M72 36 q16 -4 24 -14" stroke="#dc2626" stroke-width="4" fill="none" stroke-linecap="round"/>
<rect x="40" y="70" width="28" height="22" rx="3" fill="#fef3c7" stroke="${OL}" stroke-width="2"/>${mono(54, 86, 'n', 14, '#7f1d1d')}${mono(60, 22, 'this->', 9, '#7c3aed')}`, { aura: '#7c3aed' }),
  'ccpp|const違反ハンマー': sprite('c11hammer', `<rect x="54" y="44" width="10" height="60" rx="3" fill="#a16207" stroke="${OL}" stroke-width="2.5" transform="rotate(-30 60 74)"/><rect x="24" y="24" width="52" height="26" rx="5" fill="#94a3b8" stroke="${OL}" stroke-width="3" transform="rotate(-30 50 37)"/>
${mono(48, 42, 'const', 9)}<path d="M84 90 l10 -10 l6 10 l10 -4" stroke="#ef4444" stroke-width="3" fill="none"/>${evil(36, 8, '#fde047').replace(/cy="36"/g, 'cy="36"')}`),
  'ccpp|配列ほしがり': sprite('c11arr', `<g stroke="${OL}" stroke-width="2.5">${[0, 1, 2].map((i) => `<rect x="${18 + i * 30}" y="70" width="26" height="30" rx="3" fill="${i === 1 ? '#fef08a' : '#e2e8f0'}"/>`).join('')}</g>${mono(31, 90, '[0]', 8)}${mono(61, 90, '[1]', 8)}${mono(91, 90, '[2]', 8)}
${orb(60, 42, 20, '#c4b5fd')}${evil(40, 7, '#fff')}<path d="M52 52 q8 6 16 0" stroke="${OL}" stroke-width="2" fill="none"/>`),
  'ccpp|金のコピー': gold('c11gcopy', `<rect x="18" y="34" width="38" height="56" rx="6" fill="url(#eg-c11gcopy)" stroke="${OL}" stroke-width="3"/><rect x="64" y="34" width="38" height="56" rx="6" fill="url(#eg-c11gcopy)" stroke="${OL}" stroke-width="3"/>
${mono(37, 66, 'a', 16, '#92400e')}${mono(83, 66, 'b', 16, '#92400e')}<path d="M54 100 q6 6 12 0" stroke="${OL}" stroke-width="2.5" fill="none"/>${mono(60, 28, 'b = a', 10, '#92400e')}`),
  'ccpp|初期化子わすれ': sprite('c11init', `${box(20, 40, 80, 50, '#bbf7d0', 8)}${mono(60, 62, ': op(d)', 12, '#9ca3af')}<path d="M30 70 h60" stroke="#ef4444" stroke-width="3"/>
<path d="M88 30 l14 -14 M96 30 l6 -6" stroke="${OL}" stroke-width="3"/><circle cx="84" cy="34" r="6" fill="#e5e7eb" stroke="${OL}" stroke-width="2.5"/>${evil(82, 12, '#fde047')}`),
  'ccpp|ストリーム迷子': sprite('c11stream', `<path d="M10 70 q20 -30 40 0 t40 0 t30 -10" stroke="#38bdf8" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M10 70 q20 -30 40 0 t40 0 t30 -10" stroke="#e0f2fe" stroke-width="4" fill="none" stroke-linecap="round"/>
${mono(30, 44, '<<', 12, '#0369a1')}${mono(86, 44, '>>', 12, '#b91c1c')}${orb(60, 90, 14, '#fda4af')}<g transform="translate(0 28)">${evil(60, 5, '#fff')}</g>`),
  'ccpp|金の日付': gold('c11gdate', `<rect x="26" y="28" width="68" height="74" rx="6" fill="#fffbeb" stroke="${OL}" stroke-width="3"/><rect x="26" y="28" width="68" height="20" rx="6" fill="url(#eg-c11gdate)" stroke="${OL}" stroke-width="3"/>
<path d="M40 22 v12 M80 22 v12" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>${mono(60, 84, '1/15', 18, '#b45309')}${smug(62, 8).replace(/stroke="#1f2937"/g, 'stroke="#92400e"').replace(/y="62"/g, '')}`),

  'db|インデックス乱用': sprite('d11abuse', `${book(22, 40, 76, 56, '#fef3c7')}<g fill="#f97316" stroke="${OL}" stroke-width="1.5">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${24 + i * 9}" y="${26 - (i % 3) * 4}" width="6" height="20"/>`).join('')}</g>${evil(70, 12, '#ef4444')}${grin(84, 9)}`),
  'db|うしろ一致': sprite('d11suffix', `${mono(60, 48, "'%明'", 18, '#7c3aed')}<path d="M18 70 h84" stroke="${OL}" stroke-width="3" stroke-dasharray="6 5"/><path d="M94 62 l10 8 l-10 8" stroke="${OL}" stroke-width="3" fill="none"/>
${orb(36, 90, 14, '#ddd6fe')}<g transform="translate(-24 28)">${evil(60, 5, '#fff')}</g>${mono(84, 96, '索引✕', 10, '#dc2626')}`),
  'db|ビュー展開の大蛇': sprite('d11boss', `<path d="M16 100 q20 -30 44 -10 q24 20 44 -10 q10 -20 -6 -34" stroke="${OL}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M16 100 q20 -30 44 -10 q24 20 44 -10 q10 -20 -6 -34" stroke="#16a34a" stroke-width="14" fill="none" stroke-linecap="round"/>
${[[30, 88], [58, 94], [86, 84]].map(([x, y]) => `<rect x="${x - 10}" y="${y - 6}" width="20" height="10" rx="2" fill="#dcfce7" stroke="${OL}" stroke-width="1.5"/>`).join('')}
<ellipse cx="92" cy="40" rx="22" ry="16" fill="#16a34a" stroke="${OL}" stroke-width="3"/><g transform="translate(32 -12)">${evil(50, 6, '#fde047')}</g><path d="M74 50 l-12 6 l12 -2" fill="#dc2626" stroke="${OL}" stroke-width="1.5"/>
${mono(40, 30, 'SELECT…', 10, '#166534')}`, { aura: '#22c55e' }),
  'db|予約語USER': sprite('d11user', `<rect x="18" y="38" width="84" height="40" rx="8" fill="#fee2e2" stroke="${OL}" stroke-width="3"/>${mono(60, 66, 'USER', 20, '#b91c1c')}<path d="M20 36 l80 44" stroke="#dc2626" stroke-width="4"/>${evil(94, 12, '#fde047')}`),
  'db|採番かぶり': sprite('d11dup', `<g transform="rotate(-8 40 60)"><rect x="14" y="36" width="44" height="54" rx="4" fill="#fde68a" stroke="${OL}" stroke-width="3"/>${mono(36, 72, '4', 22, '#92400e')}</g><g transform="rotate(8 80 60)"><rect x="62" y="36" width="44" height="54" rx="4" fill="#fde68a" stroke="${OL}" stroke-width="3"/>${mono(84, 72, '4', 22, '#92400e')}</g>
${evil(26, 14, '#ef4444')}${mono(60, 108, 'MAX+1', 10, '#b91c1c')}`),
  'db|金の索引': gold('d11gidx', `${book(20, 34, 80, 64, '#fffbeb')}<rect x="84" y="26" width="10" height="34" fill="url(#eg-d11gidx)" stroke="${OL}" stroke-width="2"/>${mono(42, 64, 'あ…', 10, '#92400e')}${mono(78, 64, 'ん…', 10, '#92400e')}${smug(80, 10)}`),
  'db|シーケンスもどし': sprite('d11seq', `${box(30, 34, 60, 52, '#cbd5e1', 10)}<rect x="38" y="46" width="44" height="22" rx="3" fill="#0f172a"/>${mono(60, 63, '009', 16, '#4ade80')}
<path d="M28 100 q-14 -10 -6 -26" stroke="#ef4444" stroke-width="4" fill="none"/><path d="M14 80 l8 -8 l4 10" stroke="#ef4444" stroke-width="4" fill="none"/><path d="M14 74 l92 30" stroke="${OL}" stroke-width="3"/>${evil(96, 12, '#fde047').replace(/96/g, '96')}`),
  'db|バックアップ中断': sprite('d11bk', `<rect x="24" y="30" width="72" height="72" rx="6" fill="#3b82f6" stroke="${OL}" stroke-width="3"/><rect x="38" y="30" width="44" height="26" fill="#e2e8f0" stroke="${OL}" stroke-width="2.5"/><rect x="36" y="70" width="48" height="28" rx="3" fill="#f8fafc" stroke="${OL}" stroke-width="2"/>
<rect x="36" y="70" width="22" height="28" fill="#fbbf24" opacity=".8"/>${mono(60, 90, '45%', 11, '#b91c1c')}${evil(46, 12, '#fff').replace(/stroke="#1f2937"/, 'stroke="#1f2937"')}`),
  'db|金のバックアップ': gold('d11gbk', `<rect x="14" y="40" width="40" height="40" rx="5" fill="url(#eg-d11gbk)" stroke="${OL}" stroke-width="3"/><rect x="66" y="40" width="40" height="40" rx="5" fill="url(#eg-d11gbk)" stroke="${OL}" stroke-width="3"/>
<path d="M54 60 h12" stroke="${OL}" stroke-width="3" stroke-dasharray="3 3"/>${mono(34, 66, 'DB', 12, '#92400e')}${mono(86, 66, 'DB', 12, '#92400e')}${smug(96, 10)}`),

  'sd|再提出の分身': sprite('s11dup', `<ellipse cx="44" cy="54" rx="34" ry="16" fill="#ede9fe" stroke="${OL}" stroke-width="3"/>${mono(44, 58, '提出', 11)}<ellipse cx="78" cy="84" rx="36" ry="16" fill="#ede9fe" stroke="${OL}" stroke-width="3" stroke-dasharray="6 4"/>${mono(78, 88, '再提出', 11, '#7c3aed')}
<g transform="translate(-16 -30)">${evil(60, 8, '#fde047')}</g>`),
  'sd|主語なしフロー': sprite('s11nosub', `<rect x="22" y="28" width="76" height="80" rx="4" fill="#f8fafc" stroke="${OL}" stroke-width="3"/>${mono(44, 50, '1. ？は', 9, '#6b7280')}${mono(44, 66, '2. ？は', 9, '#6b7280')}${mono(44, 82, '3. ？は', 9, '#6b7280')}
${orb(92, 92, 16, '#fecaca')}<g transform="translate(32 30)">${evil(60, 5, '#fff')}</g>`),
  'sd|要件の霧の巨人': sprite('s11boss', `<path d="M14 104 q-8 -60 46 -76 q54 16 46 76z" fill="#cbd5e1" fill-opacity=".9" stroke="${OL}" stroke-width="3"/>
<path d="M4 88 q20 -10 40 0 t40 0 t36 0 M2 102 q22 -8 44 0 t40 0 t36 0" stroke="#f1f5f9" stroke-width="8" fill="none" stroke-linecap="round" opacity=".9"/>
${evil(54, 14, '#fde047')}${grin(70, 12)}${mono(28, 30, 'R1', 10, '#475569')}${mono(92, 30, 'R8', 10, '#475569')}`, { aura: '#94a3b8' }),
  'sd|名詞拾いすぎ': sprite('s11noun', `<path d="M26 60 h68 l-8 44 h-52z" fill="#d6b48a" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>${[['学生', 40, 50], ['佐藤', 62, 42], ['科目', 84, 52]].map(([t, x, y]) => `<rect x="${x - 14}" y="${y - 10}" width="28" height="14" rx="3" fill="#fff" stroke="${OL}" stroke-width="2"/>${mono(x, y + 1, t, 8)}`).join('')}
<path d="M54 30 l16 16 M70 30 l-16 16" stroke="#ef4444" stroke-width="3"/>${evil(80, 10, '#fde047')}`),
  'sd|0..1の罠': sprite('s11mult', `<path d="M14 96 h92 l-10 -16 h-72z" fill="#78716c" stroke="${OL}" stroke-width="3"/><path d="M30 80 q30 -50 60 0" stroke="#a8a29e" stroke-width="5" fill="none"/><path d="M30 80 l6 -12 M90 80 l-6 -12 M44 64 l4 -10 M76 64 l-4 -10" stroke="${OL}" stroke-width="3"/>
${mono(60, 40, '0..1', 16, '#b91c1c')}${evil(88, 14, '#fde047')}`),
  'sd|金の要件書': gold('s11greq', `${scrollS('#fffbeb', `${mono(60, 86, 'R1〜R8', 10, '#92400e')}`)}<circle cx="86" cy="94" r="10" fill="url(#eg-s11greq)" stroke="${OL}" stroke-width="2"/>${smug(46, 10)}`),
  'sd|期限切れ提出': sprite('s11late', `<circle cx="56" cy="64" r="34" fill="#fef3c7" stroke="${OL}" stroke-width="3"/><path d="M56 64 v-22 M56 64 l16 10" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M30 28 l-10 -8 M82 28 l10 -8" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>
<rect x="80" y="76" width="30" height="34" rx="3" fill="#fff" stroke="${OL}" stroke-width="2.5"/>${mono(95, 98, 'PDF', 9, '#dc2626')}<g transform="translate(-4 26)">${evil(60, 9, '#ef4444')}</g>`),
  'sd|画面遷移迷子': sprite('s11screen', `${[[14, 30], [70, 30], [42, 76]].map(([x, y]) => `<rect x="${x}" y="${y}" width="36" height="26" rx="8" fill="#e0f2fe" stroke="${OL}" stroke-width="2.5"/>`).join('')}<path d="M50 43 h20 M88 56 l-20 20 M42 89 l-20 -32" stroke="${OL}" stroke-width="2.5"/><path d="M64 38 l6 5 l-6 5" stroke="${OL}" stroke-width="2.5" fill="none"/>
<g transform="translate(0 30)">${evil(60, 7, '#fde047')}</g>${mono(98, 104, '?', 16, '#0284c7')}`),
  'sd|金の概念モデル': gold('s11gcm', `${[[16, 30], [70, 30], [43, 76]].map(([x, y]) => `<rect x="${x}" y="${y}" width="34" height="28" fill="url(#eg-s11gcm)" stroke="${OL}" stroke-width="2.5"/><path d="M${x} ${y + 10} h34" stroke="${OL}" stroke-width="2"/>`).join('')}<path d="M50 44 h20 M60 58 v18" stroke="${OL}" stroke-width="2.5"/>${smug(94, 10)}`),
});

// ===== 第12回（DB トランザクション・設計 ケーススタディ②） =====
Object.assign(ENEMY_ART, {
  'db|ダーティーリーダー': sprite('d12dirty', `<rect x="20" y="40" width="80" height="56" rx="4" fill="#fef9c3" stroke="${OL}" stroke-width="3"/>${mono(60, 64, '(仮)', 12, '#a16207')}${mono(60, 84, '90000', 13, '#b45309')}
<ellipse cx="60" cy="30" rx="34" ry="18" fill="#a3a3a3" stroke="${OL}" stroke-width="3"/><circle cx="48" cy="30" r="7" fill="#fff" stroke="${OL}" stroke-width="2"/><circle cx="72" cy="30" r="7" fill="#fff" stroke="${OL}" stroke-width="2"/><circle cx="49" cy="33" r="3" fill="${OL}"/><circle cx="73" cy="33" r="3" fill="${OL}"/>
<path d="M24 98 l10 -6 M96 98 l-10 -6" stroke="#78716c" stroke-width="4" stroke-linecap="round"/>`),
  'db|ファントム行': sprite('d12phantom', `<rect x="14" y="30" width="70" height="16" fill="#fff" stroke="${OL}" stroke-width="2"/><rect x="14" y="46" width="70" height="16" fill="#fff" stroke="${OL}" stroke-width="2"/>
<g opacity=".6"><rect x="14" y="62" width="70" height="16" fill="#e9d5ff" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4 3"/></g>
<path d="M70 110 q0 -40 22 -44 q22 4 20 44 l-7 -6 l-6 6 l-7 -6 l-7 6 l-7 -6z" fill="#f5f3ff" stroke="${OL}" stroke-width="2.5"/><g transform="translate(32 0)">${evil(86, 6, '#c4b5fd')}</g>${mono(48, 98, 'INSERT', 9, '#7c3aed')}`),
  'db|自動コミットの悪魔': sprite('d12boss', `<path d="M24 104 q-6 -56 36 -66 q42 10 36 66z" fill="#7f1d1d" stroke="${OL}" stroke-width="3"/><path d="M38 44 l-10 -26 l18 16 M82 44 l10 -26 l-18 16" fill="#dc2626" stroke="${OL}" stroke-width="2.5"/>
<circle cx="60" cy="54" r="22" fill="#b91c1c" stroke="${OL}" stroke-width="3"/><g transform="translate(0 4)">${evil(60, 8, '#fde047')}</g>${grin(60, 12)}
<rect x="30" y="78" width="60" height="22" rx="4" fill="#fef2f2" stroke="${OL}" stroke-width="2"/>${mono(60, 94, 'COMMIT;', 11, '#b91c1c')}${mono(14, 30, '⟳', 16, '#fca5a5')}${mono(106, 30, '⟳', 16, '#fca5a5')}`, { aura: '#ef4444' }),
  'db|途中停止ATM': sprite('d12atm', `<rect x="26" y="20" width="68" height="88" rx="6" fill="#cbd5e1" stroke="${OL}" stroke-width="3"/><rect x="36" y="30" width="48" height="30" rx="3" fill="#0f172a"/>${mono(60, 56, '-10000', 10, '#f87171')}
<rect x="40" y="70" width="40" height="6" fill="#475569"/><path d="M50 84 l20 20 M70 84 l-20 20" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>${evil(40, 9, '#fde047')}`),
  'db|表ロック独占王': sprite('d12tlock', `<rect x="14" y="44" width="92" height="56" fill="#fff" stroke="${OL}" stroke-width="3"/><path d="M14 62 h92 M14 80 h92 M46 44 v56" stroke="${OL}" stroke-width="1.5"/>
<rect x="40" y="58" width="40" height="32" rx="4" fill="#f59e0b" stroke="${OL}" stroke-width="3"/><path d="M48 58 v-10 q12 -14 24 0 v10" fill="none" stroke="${OL}" stroke-width="4"/>
<path d="M38 22 l8 10 l6 -14 l8 14 l8 -14 l6 14 l8 -10 v14 h-44z" fill="#fde047" stroke="${OL}" stroke-width="2"/>${evil(60, 8, '#fff').replace(/cy="36"/g, 'cy="36"')}`),
  'db|金のコミット': gold('d12gcommit', `<circle cx="60" cy="62" r="38" fill="url(#eg-d12gcommit)" stroke="${OL}" stroke-width="3"/><path d="M42 62 l12 12 l24 -26" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 62 l12 12 l24 -26" stroke="${OL}" stroke-width="2" fill="none"/>${smug(60, 8)}`),
  'db|NOWAITせっかち': sprite('d12nowait', `${orb(60, 62, 30, '#fda4af')}<g transform="translate(0 4)">${evil(60, 8, '#fff')}</g><path d="M50 78 q10 -6 20 0" stroke="${OL}" stroke-width="2.5" fill="none"/>
<circle cx="96" cy="30" r="14" fill="#fff" stroke="${OL}" stroke-width="2.5"/><path d="M96 30 v-8 M96 30 l6 4" stroke="${OL}" stroke-width="2.5"/><path d="M14 40 l10 4 M12 56 l12 0 M14 72 l10 -4" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>`),
  'db|ロック待ち行列': sprite('d12queue', `${[0, 1, 2].map((i) => `<circle cx="${30 + i * 28}" cy="${62 + (i % 2) * 4}" r="12" fill="${['#93c5fd', '#a7f3d0', '#fde68a'][i]}" stroke="${OL}" stroke-width="2.5"/><path d="M${30 + i * 28} ${74 + (i % 2) * 4} v18" stroke="${OL}" stroke-width="3"/>`).join('')}
<rect x="94" y="46" width="20" height="26" rx="3" fill="#f59e0b" stroke="${OL}" stroke-width="2.5"/><path d="M98 46 v-6 q6 -8 12 0 v6" fill="none" stroke="${OL}" stroke-width="3"/>${mono(58, 30, '待機…', 12, '#64748b')}`),
  'db|金の鍵': gold('d12gkey', `<circle cx="38" cy="60" r="20" fill="url(#eg-d12gkey)" stroke="${OL}" stroke-width="3"/><circle cx="38" cy="60" r="8" fill="#fffbeb" stroke="${OL}" stroke-width="2"/><rect x="56" y="54" width="50" height="12" fill="url(#eg-d12gkey)" stroke="${OL}" stroke-width="2.5"/><path d="M90 66 v12 M100 66 v8" stroke="${OL}" stroke-width="5"/>${mono(80, 40, 'X→Y', 12, '#92400e')}`),

  'sd|画面の抜け道': sprite('s12door', `<rect x="16" y="24" width="42" height="76" rx="3" fill="#bfdbfe" stroke="${OL}" stroke-width="3"/>${mono(37, 60, 'B', 18, '#1e3a8a')}<rect x="80" y="54" width="30" height="40" fill="#fde68a" stroke="${OL}" stroke-width="3"/>${mono(95, 80, 'E', 16, '#92400e')}
<path d="M58 70 q12 -20 22 0" stroke="#dc2626" stroke-width="4" fill="none" stroke-dasharray="5 4"/><path d="M74 66 l6 4 l-6 4" stroke="#dc2626" stroke-width="3" fill="none"/>${evil(37, 12, '#fde047').replace(/cy="36"/g, 'cy="36"')}`),
  'sd|番号まちがい': sprite('s12num', `${box(20, 34, 80, 60, '#e0e7ff', 8)}${mono(60, 58, '1.1.3', 14, '#4338ca')}${mono(60, 82, '→ 1.1.1 ?', 11, '#dc2626')}${evil(24, 12, '#fde047')}`),
  'sd|レイヤ逆流の亡者': sprite('s12boss', `<path d="M22 112 q-4 -46 38 -52 q42 6 38 52z" fill="#3f6212" stroke="${OL}" stroke-width="3"/>
${['ui', 'service', 'domain'].map((t, i) => `<rect x="36" y="${70 + i * 13}" width="48" height="11" rx="2" fill="${['#dbeafe', '#dcfce7', '#fef9c3'][i]}" stroke="${OL}" stroke-width="1.5"/>${mono(60, 79 + i * 13, t, 8, '#334155')}`).join('')}
<path d="M92 104 q14 -24 2 -48" stroke="#dc2626" stroke-width="5" fill="none"/><path d="M86 60 l8 -8 l6 10" stroke="#dc2626" stroke-width="5" fill="none"/>
<circle cx="60" cy="38" r="24" fill="#84cc16" stroke="${OL}" stroke-width="3"/><path d="M44 22 l4 6 M60 15 v7 M74 22 l-4 6" stroke="${OL}" stroke-width="2.5"/>${evil(36, 9, '#fef08a')}<path d="M48 50 q12 -6 24 0 l-4 4 l-4 -3 l-4 3 l-4 -3 l-4 3z" fill="#7f1d1d" stroke="${OL}" stroke-width="1.8"/>`, { aura: '#65a30d' }),
  'sd|使われない操作': sprite('s12unused', `<path d="M30 46 h60 l-6 60 h-48z" fill="#94a3b8" stroke="${OL}" stroke-width="3"/><rect x="24" y="36" width="72" height="10" rx="3" fill="#cbd5e1" stroke="${OL}" stroke-width="2.5"/>
<rect x="40" y="16" width="46" height="18" rx="3" fill="#fff" stroke="${OL}" stroke-width="2" transform="rotate(-12 60 25)"/>${mono(62, 30, '+foo()', 9, '#64748b')}<g transform="translate(0 40)">${evil(60, 8, '#fff')}</g>`),
  'sd|通知二重送り': sprite('s12dup', `<g transform="rotate(-8 44 60)"><rect x="16" y="40" width="54" height="36" rx="3" fill="#fff" stroke="${OL}" stroke-width="3"/><path d="M16 40 l27 20 l27 -20" fill="none" stroke="${OL}" stroke-width="2.5"/></g>
<g transform="rotate(8 80 70)"><rect x="54" y="52" width="54" height="36" rx="3" fill="#fff" stroke="${OL}" stroke-width="3"/><path d="M54 52 l27 20 l27 -20" fill="none" stroke="${OL}" stroke-width="2.5"/></g>${mono(60, 106, 'entry ×2', 11, '#dc2626')}${evil(80, 9, '#ef4444').replace(/cy="36"/g, 'cy="36"')}`),
  'sd|金の設計図': gold('s12gplan', `<rect x="16" y="24" width="88" height="76" rx="4" fill="#1e3a8a" stroke="${OL}" stroke-width="3"/><path d="M28 40 h28 v20 h-28z M64 40 h28 v20 h-28z M46 74 h28 v16 h-28z M56 50 h8 M60 60 v14" stroke="url(#eg-s12gplan)" stroke-width="2.5" fill="none"/>${smug(60, 8).replace(/y="62"/g, '')}`),
  'sd|型なし操作': sprite('s12notype', `${box(18, 36, 84, 56, '#f1f5f9', 6)}${mono(60, 58, 'is_open()', 12)}${mono(60, 80, ': ???', 13, '#dc2626')}${evil(24, 10, '#fde047')}`),
  'sd|alt忘れ': sprite('s12alt', `<path d="M20 30 v80 M100 30 v80" stroke="${OL}" stroke-width="2" stroke-dasharray="5 4"/><path d="M20 50 h80" stroke="${OL}" stroke-width="3"/><path d="M92 44 l8 6 l-8 6" stroke="${OL}" stroke-width="3" fill="none"/>
<rect x="14" y="66" width="92" height="40" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="8 6"/>${mono(34, 80, 'alt?', 11, '#dc2626')}${evil(60, 8, '#fde047').replace(/cy="36"/g, 'cy="94"')}`),
  'sd|金の早見表': gold('s12gsheet', `<rect x="18" y="20" width="84" height="88" rx="4" fill="#fffbeb" stroke="${OL}" stroke-width="3"/>${[0, 1, 2, 3].map((r) => [0, 1].map((c) => `<rect x="${26 + c * 38}" y="${30 + r * 18}" width="32" height="12" rx="2" fill="url(#eg-s12gsheet)" stroke="${OL}" stroke-width="1.5"/>`).join('')).join('')}${smug(60, 8).replace(/y="62"/g, '')}`),
});
