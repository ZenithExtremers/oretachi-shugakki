// 裏ボス「全知のAI」の技カットイン
// 使い方：await zenchiCutin(ZENCHI_SKILLS[0]);
import { ZENCHI_FRAMES } from './zenchi-flicker.js';

export const ZENCHI_SKILLS = [
  { title: '人差し指の煌めき', sub: 'スキルが使えなくなった！', flare: true },
  { title: 'Hang your head', sub: '制限時間とボーナスが半分になった！', flare: false },
  { title: '煌めきショット', sub: '選択肢がひとつ見えなくなった！', flare: true },
  { title: 'オールスターダスト', sub: '', flare: true },
];
const TIP = [0.645, 0.81]; // 立ち絵の中の人差し指の先（割合）
const DUR = 1900;

const CSS = `
.zc{position:fixed;inset:0;z-index:9999;pointer-events:none;overflow:hidden;font-family:inherit}
.zc-dim{position:absolute;inset:0;background:#05030a}
.zc-scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(120,230,255,.07) 0 2px,transparent 2px 5px)}
.zc-band{position:absolute;left:-20%;right:-20%;top:22%;height:56%;transform:skewY(-8deg);
  background:linear-gradient(90deg,rgba(0,40,70,.0),rgba(0,60,100,.85) 25%,rgba(0,90,140,.9) 60%,rgba(0,40,70,.0));
  border-top:3px solid #7ff0ff;border-bottom:3px solid #7ff0ff;box-shadow:0 0 30px #29d4ff,inset 0 0 40px rgba(0,200,255,.4)}
.zc-ai{position:absolute;right:-12%;bottom:18%;width:min(105vw,500px);aspect-ratio:510/525}
.zc-ai img{position:absolute;inset:0;width:100%;height:100%}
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

  const o = { duration: DUR, fill: 'both' };
  const A = (e, k) => e.animate(k, o);
  const anims = [
    A(dim, [{ opacity: 0 }, { opacity: .82, offset: .08 }, { opacity: .82, offset: .88 }, { opacity: 0 }]),
    A(scan, [{ opacity: 0 }, { opacity: 1, offset: .08 }, { opacity: 1, offset: .88 }, { opacity: 0 }]),
    A(band, [{ transform: 'skewY(-8deg) translateX(110%)' }, { transform: 'skewY(-8deg) translateX(0)', offset: .14, easing: 'cubic-bezier(.2,.8,.2,1)' },
      { transform: 'skewY(-8deg) translateX(-3%)', offset: .86 }, { transform: 'skewY(-8deg) translateX(-120%)' }]),
    A(ai, [{ transform: 'translateX(70%) scale(1.15)', opacity: 0 }, { transform: 'translateX(0) scale(1)', opacity: 1, offset: .18, easing: 'cubic-bezier(.15,.9,.25,1)' },
      { transform: 'translateX(-2%) scale(1.03)', opacity: 1, offset: .86 }, { transform: 'translateX(-60%) scale(1.05)', opacity: 0 }]),
    // バグった絵がチラッと出る
    A(gl, [{ opacity: 0 }, { opacity: 1, offset: .10 }, { opacity: 0, offset: .13 }, { opacity: 0, offset: .55 }, { opacity: 1, offset: .56 }, { opacity: 0, offset: .59 },
      { opacity: 0, offset: .80 }, { opacity: 1, offset: .81 }, { opacity: 0, offset: .84 }, { opacity: 0 }]),
    A(ai, [{ filter: 'none' }, { filter: 'none', offset: .55 }, { filter: 'hue-rotate(-40deg) saturate(2)', offset: .56 }, { filter: 'none', offset: .59 }, { filter: 'none' }]),
    A(txt, [{ transform: 'translateX(-40%)', opacity: 0 }, { transform: 'translateX(-40%)', opacity: 0, offset: .22 },
      { transform: 'translateX(4%)', opacity: 1, offset: .30, easing: 'cubic-bezier(.2,.9,.2,1)' }, { transform: 'translateX(0)', opacity: 1, offset: .34 },
      { transform: 'translateX(-1%) skewX(0)', opacity: 1, offset: .56 }, { transform: 'translateX(3%) skewX(-12deg)', opacity: 1, offset: .57 }, { transform: 'translateX(0) skewX(0)', opacity: 1, offset: .60 },
      { transform: 'translateX(0)', opacity: 1, offset: .86 }, { transform: 'translateX(30%)', opacity: 0 }]),
  ];
  if (sub) anims.push(A(sub, [{ opacity: 0, transform: 'skewX(-10deg) translateY(20px)' }, { opacity: 0, transform: 'skewX(-10deg) translateY(20px)', offset: .52 },
    { opacity: 1, transform: 'skewX(-10deg) translateY(0)', offset: .58 }, { opacity: 1, transform: 'skewX(-10deg) translateY(0)', offset: .86 }, { opacity: 0, transform: 'skewX(-10deg) translateY(0)' }]));
  if (skill.flare) {
    anims.push(
      A(flare, [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(0)', opacity: 0, offset: .30 }, { transform: 'scale(1)', opacity: 1, offset: .38 },
        { transform: 'scale(1.6)', opacity: 1, offset: .46 }, { transform: 'scale(9)', opacity: 1, offset: .52, easing: 'ease-in' },
        { transform: 'scale(1.4)', opacity: 1, offset: .62 }, { transform: 'scale(1.6)', opacity: .9, offset: .86 }, { transform: 'scale(.5)', opacity: 0 }]),
      A(star, [{ transform: 'scale(0) rotate(0)', opacity: 0 }, { transform: 'scale(0) rotate(0)', opacity: 0, offset: .34 },
        { transform: 'scale(1) rotate(20deg)', opacity: 1, offset: .44 }, { transform: 'scale(1.8) rotate(45deg)', opacity: 1, offset: .52 },
        { transform: 'scale(.9) rotate(70deg)', opacity: 1, offset: .62 }, { transform: 'scale(1.1) rotate(120deg)', opacity: 1, offset: .86 }, { transform: 'scale(0) rotate(160deg)', opacity: 0 }]),
      A(flash, [{ opacity: 0 }, { opacity: 0, offset: .50 }, { opacity: .8, offset: .52 }, { opacity: 0, offset: .57 }, { opacity: 0 }]),
    );
  } else flash.remove();
  const done = anims[0].finished.then(() => root.remove());
  return { done, root, anims };
}
