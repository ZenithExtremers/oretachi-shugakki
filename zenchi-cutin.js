// 裏ボス「全知のAI」の技カットイン
// 使い方：await zenchiCutin(ZENCHI_SKILLS[0]);

export const ZENCHI_SKILLS = [
  { title: '人差し指の煌めき', sub: 'スキルが使えなくなった！', flare: true },
  { title: 'Hang your head', sub: '制限時間とボーナスが半分になった！', flare: false },
  { title: '煌めきショット', sub: '選択肢がひとつ見えなくなった！', flare: true },
  { title: 'オールスターダスト', sub: '', flare: true },
];
const TIP = [0.719, 0.815]; // 立ち絵の中の人差し指の先（割合）
const DUR = 4900;
// 実演動画から起こした手の動き（8列×7段、55コマ、30fps）
const ROTO = { src: 'icons/boss/zenchi_roto.webp', cols: 8, rows: 7, n: 55, fps: 30, start: 950, box: [0.4067, 0.4982, 0.5933, 0.4926] };

const CSS = `
.zc{position:fixed;inset:0;z-index:9999;pointer-events:none;overflow:hidden;font-family:inherit}
.zc-dim{position:absolute;inset:0;background:#05030a}
.zc-scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(120,230,255,.07) 0 2px,transparent 2px 5px)}
.zc-band{position:absolute;left:-20%;right:-20%;top:22%;height:56%;transform:skewY(-8deg);
  background:linear-gradient(90deg,rgba(0,40,70,.0),rgba(0,60,100,.85) 25%,rgba(0,90,140,.9) 60%,rgba(0,40,70,.0));
  border-top:3px solid #7ff0ff;border-bottom:3px solid #7ff0ff;box-shadow:0 0 30px #29d4ff,inset 0 0 40px rgba(0,200,255,.4)}
.zc-ai{position:absolute;right:0;bottom:19%;width:min(98vw,520px);aspect-ratio:600/542}
.zc-ai img{position:absolute;inset:0;width:100%;height:100%}
.zc-ai .zc-hand{transform-origin:65% 92%}
.zc-roto{position:absolute}
.zc-ai .zc-head{transform-origin:43% 69%}
.zc-lit{position:absolute;width:420px;height:420px;margin:-210px 0 0 -210px;border-radius:50%;mix-blend-mode:screen;background:radial-gradient(circle,rgba(150,240,255,.55),rgba(60,180,255,.18) 40%,transparent 70%)}
.zc-dot{position:absolute;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:#fff;box-shadow:0 0 10px 3px #5fe6ff}
.zc-flare{position:absolute;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;
  background:radial-gradient(circle,#fff 0 18%,rgba(190,250,255,.9) 30%,rgba(60,200,255,.35) 55%,transparent 70%)}
.zc-star{position:absolute;width:260px;height:260px;margin:-130px 0 0 -130px;
  background:conic-gradient(from 0deg,transparent 0 43deg,#fff 45deg,transparent 47deg 133deg,#fff 135deg,transparent 137deg 223deg,#fff 225deg,transparent 227deg 313deg,#fff 315deg,transparent 317deg);
  -webkit-mask:radial-gradient(circle,#000 0 8%,rgba(0,0,0,.6) 30%,transparent 70%);mask:radial-gradient(circle,#000 0 8%,rgba(0,0,0,.6) 30%,transparent 70%)}
.zc-flash{position:absolute;inset:0;background:#e8fdff}
.zc-txt{position:absolute;left:5%;top:27%;width:90%;color:#eaffff;font-weight:900;letter-spacing:.04em;
  text-shadow:-3px 0 #ff2a6a,3px 0 #2af0ff,0 0 18px #29d4ff}
.zc-tag{font-size:13px;letter-spacing:.3em;color:#7ff0ff;text-shadow:0 0 8px #29d4ff;margin-bottom:6px}
.zc-title{font-size:clamp(30px,9vw,52px);line-height:1.1}
.zc-sub{position:absolute;left:5%;bottom:14%;font-size:16px;font-weight:800;color:#fff;
  background:rgba(255,40,90,.85);padding:6px 12px;transform:skewX(-10deg);box-shadow:0 0 16px #ff2a6a}
`;

function el(tag, cls, parent) { const e = document.createElement(tag); if (cls) e.className = cls; parent?.appendChild(e); return e; }

// 戻り値：{ done: Promise, root, anims }（anims はプレビュー用に時間を止めて見るため）
export function zenchiCutin(skill = ZENCHI_SKILLS[0], host = document.body) {
  if (!document.getElementById('zc-css')) { const s = el('style'); s.id = 'zc-css'; s.textContent = CSS; document.head.appendChild(s); }
  const root = el('div', 'zc', host);
  const dim = el('div', 'zc-dim', root);
  const band = el('div', 'zc-band', root);
  const ai = el('div', 'zc-ai', root);
  const head = el('img', 'zc-head', ai); head.src = 'icons/boss/zenchi_head.webp';
  const brain = el('img', 'zc-head', ai); brain.src = 'icons/boss/zenchi_brain.webp';
  const gl = el('img', '', ai); gl.src = 'icons/boss/zenchi_body_g.webp'; gl.style.opacity = 0;
  const flare = el('div', 'zc-flare', ai), star = el('div', 'zc-star', ai);
  for (const f of [flare, star]) { f.style.left = TIP[0] * 100 + '%'; f.style.top = TIP[1] * 100 + '%'; }
  const txt = el('div', 'zc-txt', root);
  el('div', 'zc-tag', txt).textContent = 'ALL-KNOWING AI';
  const title = el('div', 'zc-title', txt); title.textContent = skill.title;
  const sub = skill.sub ? el('div', 'zc-sub', root) : null; if (sub) sub.textContent = skill.sub;
  const scan = el('div', 'zc-scan', root);
  const flash = el('div', 'zc-flash', root);

  const thumb = el('img', 'zc-hand', ai); thumb.src = 'icons/boss/zenchi_thumb.webp';
  const hand = el('img', 'zc-hand', ai); hand.src = 'icons/boss/zenchi_hand.webp';
  const roto = el('canvas', 'zc-roto', ai);
  Object.assign(roto.style, { left: ROTO.box[0] * 100 + '%', top: ROTO.box[1] * 100 + '%', width: ROTO.box[2] * 100 + '%', height: ROTO.box[3] * 100 + '%' });
  const sheet = new Image(); sheet.src = ROTO.src;
  let lastF = -1;
  const drawRoto = () => {
    const t = anims[0].currentTime ?? 0;
    const f = Math.max(0, Math.min(ROTO.n - 1, Math.floor((t - ROTO.start) / 1000 * ROTO.fps)));
    if (f === lastF || !sheet.complete || !sheet.naturalWidth) return;
    const cw = sheet.naturalWidth / ROTO.cols, ch = sheet.naturalHeight / ROTO.rows;
    if (roto.width !== cw) { roto.width = cw; roto.height = ch; }
    const g = roto.getContext('2d'); g.clearRect(0, 0, cw, ch);
    g.drawImage(sheet, (f % ROTO.cols) * cw, Math.floor(f / ROTO.cols) * ch, cw, ch, 0, 0, cw, ch); lastF = f;
  };
  const lit = el('div', 'zc-lit', ai); lit.style.left = TIP[0] * 100 + '%'; lit.style.top = TIP[1] * 100 + '%';
  ai.appendChild(flare); ai.appendChild(star);
  const dots = skill.flare ? [...Array(10)].map((_, i) => { const d = el('div', 'zc-dot', ai); d.style.left = TIP[0] * 100 + '%'; d.style.top = TIP[1] * 100 + '%'; return [d, i]; }) : [];
  const o = { duration: DUR, fill: 'both' };
  const A = (e, k) => e.animate(k, o);
  const op = (pts) => pts.map(([t, v]) => ({ offset: t, opacity: v }));
  const T = (ms) => ms / DUR;
  const tf = (pts) => pts.map(([t, tr, a = 1, ease]) => ({ offset: T(t), transform: tr, opacity: a, ...(ease ? { easing: ease } : {}) }));
  const RE = ROTO.start + ROTO.n / ROTO.fps * 1000; // 手の動きが終わる時刻（約2780ms）
  const anims = [
    A(dim, op([[0, 0], [T(250), .82], [T(4400), .82], [1, 0]])),
    A(scan, op([[0, 0], [T(250), 1], [T(4400), 1], [1, 0]])),
    A(band, tf([[0, 'skewY(-8deg) translateX(110%)', 1, 'cubic-bezier(.2,.8,.2,1)'], [400, 'skewY(-8deg) translateX(0)'], [4400, 'skewY(-8deg) translateX(-3%)'], [4900, 'skewY(-8deg) translateX(-120%)']])),
    A(ai, tf([[0, 'translate(70%,0) scale(1.15)', 0, 'cubic-bezier(.15,.9,.25,1)'], [550, 'translate(0,0) scale(1)', 1, 'ease-in-out'],
      [4400, 'translate(-2%,0) scale(1.03)'], [4900, 'translate(-60%,0) scale(1.05)', 0]])),
    A(gl, op([[0, 0], [T(200), 1], [T(300), 0], [T(940), 0], [T(950), 1], [T(1010), 0], [T(RE - 10), 0], [T(RE), 1], [T(RE + 70), 0],
      [T(3520), 0], [T(3540), 1], [T(3660), 0], [T(4150), 0], [T(4200), 1], [T(4280), 0], [1, 0]])),
    // 頭：呼吸 → 手を出すあいだに指先のほうへ2度かたむく。脳は0.1秒おくれてついてくる
    ...[[head, 0], [brain, 100]].map(([e, lag]) => A(e, tf([[0, 'translateY(0) rotate(0)'], [450 + lag, 'translateY(-0.6%) rotate(0)', 1, 'ease-in-out'],
      [850 + lag, 'translateY(0.2%) rotate(-0.8deg)', 1, 'cubic-bezier(.45,0,.55,1)'], [2500 + lag, 'translateY(0.4%) rotate(2deg)', 1, 'ease-in-out'],
      [3500 + lag, 'translateY(0) rotate(2deg)', 1, 'ease-in-out'], [4100 + lag, 'translateY(-0.4%) rotate(1.6deg)', 1, 'ease-in-out'], [4900, 'translateY(0) rotate(1.8deg)']]))),
    // 親指を立てた手（絵）→ 少し引く予備動作 → 実演から起こした動きに切り替え
    A(thumb, tf([[0, 'translate(0,0) rotate(0) scale(1)'], [650, 'translate(0,0) rotate(0) scale(1)', 1, 'ease-out'],
      [930, 'translate(1.5%,-2%) rotate(5deg) scale(.98)'], [950, 'translate(4%,-2%) rotate(5deg) scale(.98)', 0], [4900, 'translate(4%,-2%) rotate(5deg) scale(.98)', 0]])),
    A(roto, tf([[0, 'translateX(0)', 0], [950, 'translateX(0)', 0], [951, 'translateX(-4%)', 1], [990, 'translateX(3%)', 1], [1020, 'translateX(0)', 1],
      [RE - 30, 'translateX(0)', 1], [RE, 'translateX(-3%)', 0], [4900, 'translateX(0)', 0]])),
    // 人差し指を向けた手（絵）で止まる
    A(hand, tf([[0, 'translate(0,0)', 0], [RE - 30, 'translate(0,0)', 0], [RE, 'translate(4%,0)', 1], [RE + 40, 'translate(-2%,0)', 1], [RE + 80, 'translate(0,0)', 1], [4900, 'translate(0,0)', 1]])),
    A(lit, tf([[0, 'scale(.3)', 0], [2850, 'scale(.3)', 0], [3450, 'scale(.9)', .8], [3570, 'scale(1.4)', 1], [3900, 'scale(1)', .6], [4400, 'scale(1)', .5], [4900, 'scale(1)', 0]])),
    A(txt, tf([[0, 'translateX(-40%)', 0], [2300, 'translateX(-40%)', 0, 'cubic-bezier(.2,.9,.2,1)'], [2650, 'translateX(0)'],
      [3520, 'translateX(0) skewX(0)'], [3560, 'translateX(3%) skewX(-12deg)'], [3680, 'translateX(0) skewX(0)'],
      [4400, 'translateX(0)'], [4900, 'translateX(30%)', 0]])),
  ];
  if (sub) anims.push(A(sub, tf([[0, 'skewX(-10deg) translateY(20px)', 0], [3680, 'skewX(-10deg) translateY(20px)', 0], [3930, 'skewX(-10deg) translateY(0)'],
    [4400, 'skewX(-10deg) translateY(0)'], [4900, 'skewX(-10deg) translateY(0)', 0]])));
  if (skill.flare) {
    for (const [d, i] of dots) {
      const ang = i / dots.length * Math.PI * 2, r = 120 + (i % 3) * 45, st = 2850 + (i % 5) * 70;
      const x = Math.cos(ang) * r, y = Math.sin(ang) * r;
      anims.push(A(d, tf([[0, `translate(${x}px,${y}px) scale(0)`, 0], [st, `translate(${x}px,${y}px) scale(1)`, 0],
        [st + 100, `translate(${x}px,${y}px) scale(1)`, 1, 'cubic-bezier(.6,0,.9,.4)'], [st + 360, 'translate(0,0) scale(.3)', 1],
        [st + 380, 'translate(0,0) scale(0)', 0], [4900, 'translate(0,0) scale(0)', 0]])));
    }
    anims.push(
      A(flare, tf([[0, 'scale(0)', 0], [2800, 'scale(0)', 0], [3000, 'scale(.7)'], [3150, 'scale(.5)'], [3330, 'scale(1)'], [3440, 'scale(.8)'],
        [3550, 'scale(11)', 1, 'ease-out'], [3880, 'scale(1.5)'], [4400, 'scale(1.7)', .9], [4900, 'scale(.5)', 0]])),
      A(star, tf([[0, 'scale(0) rotate(0)', 0], [3440, 'scale(0) rotate(0)', 0], [3550, 'scale(1.9) rotate(45deg)'], [3880, 'scale(1) rotate(70deg)'],
        [4400, 'scale(1.15) rotate(120deg)'], [4900, 'scale(0) rotate(160deg)', 0]])),
      A(flash, op([[0, 0], [T(3500), 0], [T(3560), .85], [T(3860), 0], [1, 0]])),
    );
  } else { flash.remove(); lit.remove(); }
  let raf = 0; const loop = () => { drawRoto(); raf = requestAnimationFrame(loop); }; loop();
  const done = anims[0].finished.then(() => { cancelAnimationFrame(raf); root.remove(); });
  return { done, root, anims, draw: drawRoto };
}
