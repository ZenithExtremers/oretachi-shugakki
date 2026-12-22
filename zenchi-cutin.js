// 裏ボス「全知のAI」の技カットイン
// 使い方：await zenchiCutin(ZENCHI_SKILLS[0]);
import { ZENCHI_FRAMES } from './zenchi-flicker.js';

export const ZENCHI_SKILLS = [
  { title: '人差し指の煌めき', sub: 'スキルが使えなくなった！', flare: true },
  { title: 'Hang your head', sub: '制限時間とボーナスが半分になった！', flare: false },
  { title: '煌めきショット', sub: '選択肢がひとつ見えなくなった！', flare: true },
  { title: 'オールスターダスト', sub: '', flare: true },
];
const TIP = [0.719, 0.815]; // 立ち絵の中の人差し指の先（割合）
const DUR = 3200;

const CSS = `
.zc{position:fixed;inset:0;z-index:9999;pointer-events:none;overflow:hidden;font-family:inherit}
.zc-dim{position:absolute;inset:0;background:#05030a}
.zc-scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(120,230,255,.07) 0 2px,transparent 2px 5px)}
.zc-band{position:absolute;left:-20%;right:-20%;top:22%;height:56%;transform:skewY(-8deg);
  background:linear-gradient(90deg,rgba(0,40,70,.0),rgba(0,60,100,.85) 25%,rgba(0,90,140,.9) 60%,rgba(0,40,70,.0));
  border-top:3px solid #7ff0ff;border-bottom:3px solid #7ff0ff;box-shadow:0 0 30px #29d4ff,inset 0 0 40px rgba(0,200,255,.4)}
.zc-ai{position:absolute;right:0;bottom:19%;width:min(98vw,520px);aspect-ratio:600/542}
.zc-ai img{position:absolute;inset:0;width:100%;height:100%}
.zc-ai .zc-hand{transform-origin:62% 100%}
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
  const img = el('img', '', ai); img.src = ZENCHI_FRAMES[0];
  const gl = el('img', '', ai); gl.src = ZENCHI_FRAMES[2]; gl.style.opacity = 0;
  const flare = el('div', 'zc-flare', ai), star = el('div', 'zc-star', ai);
  for (const f of [flare, star]) { f.style.left = TIP[0] * 100 + '%'; f.style.top = TIP[1] * 100 + '%'; }
  const txt = el('div', 'zc-txt', root);
  el('div', 'zc-tag', txt).textContent = 'ALL-KNOWING AI';
  const title = el('div', 'zc-title', txt); title.textContent = skill.title;
  const sub = skill.sub ? el('div', 'zc-sub', root) : null; if (sub) sub.textContent = skill.sub;
  const scan = el('div', 'zc-scan', root);
  const flash = el('div', 'zc-flash', root);

  const hand = el('img', 'zc-hand', ai); hand.src = 'icons/boss/zenchi_hand.webp';
  ai.appendChild(flare); ai.appendChild(star);
  const dots = skill.flare ? [...Array(8)].map((_, i) => { const d = el('div', 'zc-dot', ai); d.style.left = TIP[0] * 100 + '%'; d.style.top = TIP[1] * 100 + '%'; return [d, i]; }) : [];
  const o = { duration: DUR, fill: 'both' };
  const A = (e, k) => e.animate(k, o);
  const op = (pts) => pts.map(([t, v]) => ({ offset: t, opacity: v }));
  const anims = [
    A(dim, op([[0, 0], [.05, .82], [.9, .82], [1, 0]])),
    A(scan, op([[0, 0], [.05, 1], [.9, 1], [1, 0]])),
    A(band, [{ offset: 0, transform: 'skewY(-8deg) translateX(110%)' }, { offset: .09, transform: 'skewY(-8deg) translateX(0)', easing: 'cubic-bezier(.2,.8,.2,1)' },
      { offset: .9, transform: 'skewY(-8deg) translateX(-3%)' }, { offset: 1, transform: 'skewY(-8deg) translateX(-120%)' }]),
    // 本体：すべり込んで、ふわふわ
    A(ai, [{ offset: 0, transform: 'translate(70%,0) scale(1.15)', opacity: 0 }, { offset: .12, transform: 'translate(0,0) scale(1)', opacity: 1, easing: 'cubic-bezier(.15,.9,.25,1)' },
      { offset: .2, transform: 'translate(0,-1.5%) scale(1)', opacity: 1 }, { offset: .28, transform: 'translate(0,0) scale(1)', opacity: 1 },
      { offset: .42, transform: 'translate(-1%,0) scale(1.02)', opacity: 1 }, { offset: .6, transform: 'translate(-1%,0) scale(1.02)', opacity: 1 },
      { offset: .62, transform: 'translate(-3%,1%) scale(1.06)', opacity: 1 }, { offset: .7, transform: 'translate(-1%,0) scale(1.03)', opacity: 1 },
      { offset: .9, transform: 'translate(-2%,0) scale(1.04)', opacity: 1 }, { offset: 1, transform: 'translate(-60%,0) scale(1.05)', opacity: 0 }]),
    A(gl, op([[0, 0], [.07, 1], [.09, 0], [.24, 0], [.25, 1], [.27, 0], [.61, 0], [.62, 1], [.65, 0], [.84, 0], [.85, 1], [.87, 0], [1, 0]])),
    // 手：ニュートラル（下にさげた状態）→ 持ちあげて人差し指をこっちに向ける
    A(hand, [{ offset: 0, transform: 'translate(25%,70%) rotate(35deg) scale(.85)', opacity: 0 },
      { offset: .28, transform: 'translate(25%,70%) rotate(35deg) scale(.85)', opacity: 0 },
      { offset: .31, transform: 'translate(18%,45%) rotate(28deg) scale(.88)', opacity: .2, easing: 'cubic-bezier(.3,0,.2,1)' },
      { offset: .39, transform: 'translate(-2%,-4%) rotate(-6deg) scale(1.04)', opacity: 1, easing: 'ease-out' },
      { offset: .43, transform: 'translate(0,0) rotate(0) scale(1)', opacity: 1 },
      { offset: .6, transform: 'translate(0,0) rotate(0) scale(1)', opacity: 1 },
      { offset: .62, transform: 'translate(-1%,-2%) rotate(-3deg) scale(1.05)', opacity: 1 },
      { offset: .68, transform: 'translate(0,0) rotate(0) scale(1)', opacity: 1 },
      { offset: 1, transform: 'translate(0,0) rotate(0) scale(1)', opacity: 1 }]),
    A(txt, [{ offset: 0, transform: 'translateX(-40%)', opacity: 0 }, { offset: .44, transform: 'translateX(-40%)', opacity: 0 },
      { offset: .5, transform: 'translateX(4%)', opacity: 1, easing: 'cubic-bezier(.2,.9,.2,1)' }, { offset: .53, transform: 'translateX(0)', opacity: 1 },
      { offset: .61, transform: 'translateX(0) skewX(0)', opacity: 1 }, { offset: .62, transform: 'translateX(3%) skewX(-12deg)', opacity: 1 }, { offset: .64, transform: 'translateX(0) skewX(0)', opacity: 1 },
      { offset: .9, transform: 'translateX(0)', opacity: 1 }, { offset: 1, transform: 'translateX(30%)', opacity: 0 }]),
  ];
  if (sub) anims.push(A(sub, [{ offset: 0, opacity: 0, transform: 'skewX(-10deg) translateY(20px)' }, { offset: .64, opacity: 0, transform: 'skewX(-10deg) translateY(20px)' },
    { offset: .69, opacity: 1, transform: 'skewX(-10deg) translateY(0)' }, { offset: .9, opacity: 1, transform: 'skewX(-10deg) translateY(0)' }, { offset: 1, opacity: 0, transform: 'skewX(-10deg) translateY(0)' }]));
  if (skill.flare) {
    // 指先に光の粒が集まる → ためて → はじける
    for (const [d, i] of dots) {
      const ang = i / dots.length * Math.PI * 2, r = 130 + (i % 3) * 40, st = .44 + (i % 4) * .02;
      const x = Math.cos(ang) * r, y = Math.sin(ang) * r;
      anims.push(A(d, [{ offset: 0, transform: `translate(${x}px,${y}px) scale(0)`, opacity: 0 },
        { offset: st, transform: `translate(${x}px,${y}px) scale(1)`, opacity: 0 },
        { offset: st + .02, transform: `translate(${x}px,${y}px) scale(1)`, opacity: 1, easing: 'cubic-bezier(.6,0,.9,.4)' },
        { offset: Math.min(st + .1, .6), transform: 'translate(0,0) scale(.3)', opacity: 1 },
        { offset: Math.min(st + .1, .6) + .005, transform: 'translate(0,0) scale(0)', opacity: 0 }, { offset: 1, transform: 'translate(0,0) scale(0)', opacity: 0 }]));
    }
    anims.push(
      A(flare, [{ offset: 0, transform: 'scale(0)', opacity: 0 }, { offset: .43, transform: 'scale(0)', opacity: 0 }, { offset: .47, transform: 'scale(.8)', opacity: 1 },
        { offset: .51, transform: 'scale(.6)', opacity: 1 }, { offset: .55, transform: 'scale(1.2)', opacity: 1 }, { offset: .58, transform: 'scale(.9)', opacity: 1 },
        { offset: .62, transform: 'scale(11)', opacity: 1, easing: 'ease-in' }, { offset: .7, transform: 'scale(1.5)', opacity: 1 },
        { offset: .9, transform: 'scale(1.7)', opacity: .9 }, { offset: 1, transform: 'scale(.5)', opacity: 0 }]),
      A(star, [{ offset: 0, transform: 'scale(0) rotate(0)', opacity: 0 }, { offset: .56, transform: 'scale(0) rotate(0)', opacity: 0 },
        { offset: .62, transform: 'scale(1.9) rotate(45deg)', opacity: 1 }, { offset: .7, transform: 'scale(1) rotate(70deg)', opacity: 1 },
        { offset: .9, transform: 'scale(1.15) rotate(130deg)', opacity: 1 }, { offset: 1, transform: 'scale(0) rotate(170deg)', opacity: 0 }]),
      A(flash, op([[0, 0], [.6, 0], [.62, .85], [.67, 0], [1, 0]])),
    );
  } else flash.remove();
  const done = anims[0].finished.then(() => root.remove());
  return { done, root, anims };
}
