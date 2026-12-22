// 裏ボス「全知のAI」の技カットイン
// 使い方：await zenchiCutin(ZENCHI_SKILLS[0]);

export const ZENCHI_SKILLS = [
  { title: '人差し指の煌めき', sub: 'スキルが使えなくなった！', flare: true },
  { title: 'Hang your head', sub: '制限時間とボーナスが半分になった！', flare: false },
  { title: '煌めきショット', sub: '選択肢がひとつ見えなくなった！', flare: true },
  { title: 'オールスターダスト', sub: '', flare: true },
];
const TIP = [0.719, 0.815]; // 立ち絵の中の人差し指の先（割合）
const DUR = 5600;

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
  const img = el('img', '', ai); img.src = 'icons/boss/zenchi_body.webp';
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
  ai.appendChild(flare); ai.appendChild(star);
  const dots = skill.flare ? [...Array(10)].map((_, i) => { const d = el('div', 'zc-dot', ai); d.style.left = TIP[0] * 100 + '%'; d.style.top = TIP[1] * 100 + '%'; return [d, i]; }) : [];
  const o = { duration: DUR, fill: 'both' };
  const A = (e, k) => e.animate(k, o);
  const op = (pts) => pts.map(([t, v]) => ({ offset: t, opacity: v }));
  const T = (ms) => ms / DUR;
  const tf = (pts) => pts.map(([t, tr, a = 1, ease]) => ({ offset: T(t), transform: tr, opacity: a, ...(ease ? { easing: ease } : {}) }));
  const anims = [
    A(dim, op([[0, 0], [T(300), .82], [T(5100), .82], [1, 0]])),
    A(scan, op([[0, 0], [T(300), 1], [T(5100), 1], [1, 0]])),
    A(band, tf([[0, 'skewY(-8deg) translateX(110%)', 1, 'cubic-bezier(.2,.8,.2,1)'], [500, 'skewY(-8deg) translateX(0)'], [5100, 'skewY(-8deg) translateX(-3%)'], [5600, 'skewY(-8deg) translateX(-120%)']])),
    // 本体：すべり込んで、ふわふわ
    A(ai, tf([[0, 'translate(70%,0) scale(1.15)', 0, 'cubic-bezier(.15,.9,.25,1)'], [750, 'translate(0,0) scale(1)'],
      [1200, 'translate(0,-1.2%) scale(1)', 1, 'ease-in-out'], [1700, 'translate(0,0) scale(1)', 1, 'ease-in-out'],
      [3000, 'translate(-1%,0) scale(1.02)'], [4000, 'translate(-1%,0) scale(1.03)'],
      [4100, 'translate(-3%,1%) scale(1.07)'], [4500, 'translate(-1%,0) scale(1.03)'],
      [5100, 'translate(-2%,0) scale(1.04)'], [5600, 'translate(-60%,0) scale(1.05)', 0]])),
    A(gl, op([[0, 0], [T(280), 1], [T(380), 0], [T(1500), 0], [T(1550), 1], [T(1650), 0], [T(4080), 0], [T(4100), 1], [T(4250), 0], [T(4800), 0], [T(4850), 1], [T(4950), 0], [1, 0]])),
    // 親指を立てた手 → ゆっくり倒す
    A(thumb, tf([[0, 'rotate(0)'], [1800, 'rotate(0) scale(1)', 1, 'cubic-bezier(.45,0,.3,1)'], [2300, 'rotate(-8deg) scale(1.02)', 1, 'cubic-bezier(.5,0,.4,1)'],
      [2750, 'rotate(62deg) scale(.95)', 1], [2950, 'rotate(70deg) scale(.92)', 0], [5600, 'rotate(70deg) scale(.92)', 0]])),
    // 人差し指をこっちに向けた手が出てくる
    A(hand, tf([[0, 'rotate(-28deg) scale(.82)', 0], [2650, 'rotate(-28deg) scale(.82)', 0, 'cubic-bezier(.3,0,.3,1)'], [2950, 'rotate(-6deg) scale(.95)', 1, 'cubic-bezier(.2,.8,.3,1.3)'],
      [3250, 'rotate(3deg) scale(1.06)', 1, 'ease-in-out'], [3550, 'rotate(0) scale(1)'], [4000, 'rotate(0) scale(1)'],
      [4100, 'translate(-1%,-2%) rotate(-3deg) scale(1.06)'], [4400, 'rotate(0) scale(1)'], [5600, 'rotate(0) scale(1)']])),
    A(txt, tf([[0, 'translateX(-40%)', 0], [3100, 'translateX(-40%)', 0, 'cubic-bezier(.2,.9,.2,1)'], [3450, 'translateX(4%)'], [3650, 'translateX(0)'],
      [4080, 'translateX(0) skewX(0)'], [4120, 'translateX(3%) skewX(-12deg)'], [4250, 'translateX(0) skewX(0)'],
      [5100, 'translateX(0)'], [5600, 'translateX(30%)', 0]])),
  ];
  if (sub) anims.push(A(sub, tf([[0, 'skewX(-10deg) translateY(20px)', 0], [4250, 'skewX(-10deg) translateY(20px)', 0], [4550, 'skewX(-10deg) translateY(0)'],
    [5100, 'skewX(-10deg) translateY(0)'], [5600, 'skewX(-10deg) translateY(0)', 0]])));
  if (skill.flare) {
    // 指先に光の粒が集まる → ためて → はじける
    for (const [d, i] of dots) {
      const ang = i / dots.length * Math.PI * 2, r = 120 + (i % 3) * 45, st = 3250 + (i % 5) * 110;
      const x = Math.cos(ang) * r, y = Math.sin(ang) * r;
      anims.push(A(d, tf([[0, `translate(${x}px,${y}px) scale(0)`, 0], [st, `translate(${x}px,${y}px) scale(1)`, 0],
        [st + 120, `translate(${x}px,${y}px) scale(1)`, 1, 'cubic-bezier(.6,0,.9,.4)'], [st + 520, 'translate(0,0) scale(.3)', 1],
        [st + 540, 'translate(0,0) scale(0)', 0], [5600, 'translate(0,0) scale(0)', 0]])));
    }
    anims.push(
      A(flare, tf([[0, 'scale(0)', 0], [3150, 'scale(0)', 0], [3400, 'scale(.7)'], [3600, 'scale(.5)'], [3800, 'scale(1)'], [3950, 'scale(.8)'],
        [4100, 'scale(11)', 1, 'ease-out'], [4500, 'scale(1.5)'], [5100, 'scale(1.7)', .9], [5600, 'scale(.5)', 0]])),
      A(star, tf([[0, 'scale(0) rotate(0)', 0], [3950, 'scale(0) rotate(0)', 0], [4100, 'scale(1.9) rotate(45deg)'], [4500, 'scale(1) rotate(70deg)'],
        [5100, 'scale(1.15) rotate(130deg)'], [5600, 'scale(0) rotate(170deg)', 0]])),
      A(flash, op([[0, 0], [T(4050), 0], [T(4120), .85], [T(4450), 0], [1, 0]])),
    );
  } else flash.remove();
  const done = anims[0].finished.then(() => root.remove());
  return { done, root, anims };
}
