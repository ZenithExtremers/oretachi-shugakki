// 単語の4択で「ほかの選択肢が明らかにちがう」をなくす：答えと似た形の選択肢を選ぶ
// c：出題する単語 [単語, 意味, 回…]、pool：ハズレ候補の単語、flip：意味→単語で出す、deckId：手書きのまちがい（word-wrongs.js）を探す単語帳
import WRONGS, { RIVALS } from './word-wrongs.js';

const UNIT = /(光年|万?km|cm|mm|kg|メートル|バイト|ビット|時速|分の1|℃|%|倍|歳|日|年|度|秒|分|時間|個|点|回|人|m)/;
const feat = (t) => {
  const s = String(t);
  return {
    num: /[0-9０-９]/.test(s), unit: (s.match(UNIT) || [])[1] || '', year: /^[0-9]{4}年/.test(s), yaku: /^約/.test(s),
    latin: /^[\x20-\x7E]+$/.test(s), paren: /（/.test(s), len: s.length,
  };
};
const score = (a, b, sameLec) =>
  (a.num === b.num ? 3 : 0) + (a.unit && a.unit === b.unit ? 4 : 0) + (a.year === b.year ? (a.year ? 4 : 0.5) : -2) + (a.latin === b.latin ? 3 : -3)
  + (a.yaku === b.yaku ? 1 : 0) + (a.paren === b.paren ? 0.5 : 0) - Math.abs(a.len - b.len) / 6 + (sameLec ? 1.5 : 0) + Math.random() * 1.2;

export function pickWrong(c, pool, flip, deckId, n = 3) {
  const side = flip ? 0 : 1;
  const hand = !flip && WRONGS[`${deckId}|${c[0]}`];
  if (hand) return [...hand].sort(() => Math.random() - 0.5).slice(0, n);
  const f = feat(c[side]), seen = new Set([String(c[side])]);
  const cand = [];
  // まぎらわしいグループ（x++ と ++x など）の仲間は必ず先に入れる
  const grp = (RIVALS[deckId] || []).filter((g) => g.includes(c[0])).flat();
  const rivals = pool.filter((x) => x[0] !== c[0] && grp.includes(x[0])).sort(() => Math.random() - 0.5);
  const first = [];
  for (const x of rivals) { const t = String(x[side]); if (!seen.has(t) && first.length < n) { seen.add(t); first.push(t); } }
  for (const x of pool) {
    if (x === c || x[0] === c[0]) continue;
    const t = String(x[side]); if (seen.has(t)) continue; seen.add(t);
    cand.push([score(f, feat(t), String(x[2]) === String(c[2])), t]);
  }
  return [...first, ...cand.sort((p, q) => q[0] - p[0]).slice(0, n - first.length).map((p) => p[1])];
}
