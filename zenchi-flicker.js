// 裏ボス「全知のAI」の立ち絵：バトル中ずっとチラつかせる
// 使い方：const stop = zenchiFlicker(imgEl);  バトルが終わったら stop()
export const ZENCHI_FRAMES = [0, 1, 2, 3].map(i => `icons/boss/zenchi_${i}.webp`);

export function zenchiFlicker(img, { calm = 1 } = {}) {
  ZENCHI_FRAMES.forEach(src => { const p = new Image(); p.src = src; }); // 先読み
  img.src = ZENCHI_FRAMES[0];
  img.style.willChange = 'transform, opacity';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = 0, alive = true;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const rest = () => {
    img.src = ZENCHI_FRAMES[0];
    img.style.transform = ''; img.style.opacity = '';
  };
  const burst = (n) => {
    if (!alive) return;
    if (n <= 0) { rest(); timer = setTimeout(() => burst(2 + (Math.random() * 3 | 0)), rnd(500, 2000) * calm); return; }
    img.src = ZENCHI_FRAMES[1 + (Math.random() * 3 | 0)];
    img.style.transform = `translateX(${rnd(-6, 6).toFixed(1)}px) skewX(${rnd(-2, 2).toFixed(1)}deg)`;
    img.style.opacity = Math.random() < 0.2 ? '0.4' : rnd(0.75, 1).toFixed(2);
    timer = setTimeout(() => burst(n - 1), rnd(50, 90));
  };
  if (!reduce) timer = setTimeout(() => burst(3), 400);
  return () => { alive = false; clearTimeout(timer); rest(); };
}
