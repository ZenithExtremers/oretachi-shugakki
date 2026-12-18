// ヒマコロシ「冒険」— 問題に答えてバグ（敵）と戦うクイズRPG
// 主人公はアプリのアイコンの人。仲間はガチャで集めて育てる。キャラ・敵・物語はすべてオリジナル。
// 雑魚戦：単語帳（data/hima-words.js）の4択 ／ ボス戦：本編のその回の5択（コード・図つき）
// 保存は ヒマコロシの S.rpg（キー oretachi:hima）
import { bgm } from './bgm.js';
import { ENEMIES } from './enemies.js';
import { STAGE } from './enemies-stage.js';
import { CHAR_ART, MID_ART, LAST_ART } from './charart.js';
import { ENEMY_ART } from './enemyart.js';
import { pickWrong } from './data/distract.js';
import { CHAR_PROF } from './charprof.js';
// 敵のオリジナルイラスト：絵がある敵は、絵文字のかわりに SVG を使う（キーは「科目|名前」）
for (const [sj, E] of Object.entries(ENEMIES)) {
  const fix = (a) => { const k = `${sj}|${a[0]}`; if (ENEMY_ART[k]) a[1] = ENEMY_ART[k]; };
  E.common.forEach(fix); Object.values(E.lec).forEach((l) => l.forEach(fix)); Object.values(E.boss).forEach(fix); fix(E.rare);
  for (const tris of Object.values(STAGE[sj] || {})) tris.forEach((tri) => tri.forEach(fix));
}

/* ---------- データ ---------- */
// 仲間。subj が一致するステージでは攻撃力×1.5（'all' はどこでも×1.2）
// スキル：heal（HP回復 pow割合）／dmg（攻撃力×pow のダメージ）／time（制限時間+pow秒）／guard（次の pow 回の被ダメ半分）／hint（不正解の選択肢を2つ消す）
export const CHARS = {
  owl: { name: 'フクロウ', icon: 'owl', rar: 2, subj: 'all', hp: 70, atk: 14, skill: { kind: 'heal', pow: 0.3, cost: 3, name: 'ホーホーの歌' } },
  piyo: { name: 'ピヨ', icon: '🐣', rar: 1, subj: 'ccpp', hp: 50, atk: 10, skill: { kind: 'heal', pow: 0.15, cost: 3, name: 'ぴよぴよ' } },
  chu: { name: 'チュー', icon: '🐭', rar: 1, subj: 'ccpp', hp: 45, atk: 12, skill: { kind: 'dmg', pow: 2, cost: 3, name: 'かじりつく' } },
  kero: { name: 'ケロ', icon: '🐸', rar: 1, subj: 'db', hp: 55, atk: 10, skill: { kind: 'dmg', pow: 2, cost: 3, name: 'ケロケロ砲' } },
  mimi: { name: 'ミミ', icon: '🐰', rar: 1, subj: 'db', hp: 50, atk: 11, skill: { kind: 'heal', pow: 0.15, cost: 3, name: 'にんじん' } },
  maimai: { name: 'マイマイ', icon: '🐌', rar: 1, subj: 'sd', hp: 65, atk: 8, skill: { kind: 'time', pow: 5, cost: 3, name: 'のんびり' } },
  kame: { name: 'カメキチ', icon: '🐢', rar: 1, subj: 'sd', hp: 70, atk: 8, skill: { kind: 'guard', pow: 2, cost: 3, name: 'こうらガード' } },
  pen: { name: 'ペン', icon: '🐧', rar: 2, subj: 'ccpp', hp: 70, atk: 16, skill: { kind: 'time', pow: 8, cost: 3, name: 'ひんやり' } },
  tora: { name: 'トラ', icon: '🐯', rar: 2, subj: 'ccpp', hp: 75, atk: 20, skill: { kind: 'dmg', pow: 3, cost: 4, name: 'ツメの一撃' } },
  konko: { name: 'コンコ', icon: '🦊', rar: 2, subj: 'db', hp: 70, atk: 19, skill: { kind: 'dmg', pow: 3, cost: 4, name: 'きつね火' } },
  kuma: { name: 'クマ', icon: '🐻', rar: 2, subj: 'db', hp: 95, atk: 14, skill: { kind: 'guard', pow: 3, cost: 3, name: 'どっしり' } },
  panda: { name: 'パンダ先輩', icon: '🐼', rar: 2, subj: 'sd', hp: 85, atk: 15, skill: { kind: 'heal', pow: 0.35, cost: 4, name: 'ささの差し入れ' } },
  // v4.10.0 で追加：C/C++・DB・設計がどれも ★3・★★3・★★★2 になるように
  debugten: { name: 'デバッグてんとう', icon: '🐞', rar: 1, subj: 'ccpp', hp: 50, atk: 11, skill: { kind: 'weaken', pow: 3, cost: 3, name: 'バグ報告' } },
  inko: { name: 'インデックスインコ', icon: '🦜', rar: 1, subj: 'db', hp: 48, atk: 11, skill: { kind: 'expup', pow: 1.5, cost: 3, name: '索引で効率化' } },
  yadokari: { name: 'カプセル化ヤドカリ', icon: '🦀', rar: 1, subj: 'sd', hp: 60, atk: 9, skill: { kind: 'guard', pow: 2, cost: 3, name: 'こうらに隠れる' } },
  hebi: { name: '再帰ヘビ', icon: '🐍', rar: 2, subj: 'ccpp', hp: 70, atk: 18, skill: { kind: 'dot', pow: 1.5, cost: 4, name: '再帰呼び出し' } },
  azarashi: { name: 'ジョイン・アザラシ', icon: '🦭', rar: 2, subj: 'db', hp: 80, atk: 15, skill: { kind: 'shield', pow: 1, cost: 3, name: 'LEFT JOIN' } },
  kangaroo: { name: '継承カンガルー', icon: '🦘', rar: 2, subj: 'sd', hp: 75, atk: 17, skill: { kind: 'copy', pow: 1, cost: 4, name: '継承' } },
  tako: { name: 'ポリモーフィ・タコ', icon: '🐙', rar: 2, subj: 'sd', hp: 72, atk: 17, skill: { kind: 'poly', pow: 4, cost: 4, name: '多態性' } },
  gc: { name: 'ガベージコレクタ', icon: '🦝', rar: 3, subj: 'ccpp', hp: 125, atk: 26, skill: { kind: 'revive', pow: 0.3, cost: 5, name: 'メモリ回収' } },
  zou: { name: 'トランザクション象', icon: '🐘', rar: 3, subj: 'db', hp: 140, atk: 24, skill: { kind: 'rollback', pow: 1, cost: 4, name: 'ロールバック' } },
  taka: { name: 'デザインパターン鷹', icon: '🦅', rar: 3, subj: 'sd', hp: 105, atk: 30, skill: { kind: 'triple', pow: 3, cost: 4, name: 'シングルトン' } },
  // v4.11.0：TOEIC ガチャ（リスニング・リーディング得意）と免許ガチャ。gacha でどのガチャから出るかを決める（なし＝秋学期ガチャ、'all'＝全部）
  echo: { name: 'エコーコウモリ', icon: '🦇', rar: 1, subj: 'toeicL', gacha: 'toeic', hp: 48, atk: 11, skill: { kind: 'time', pow: 6, cost: 3, name: 'こだま' } },
  dictat: { name: 'ディクテーション猫', icon: '🐱', rar: 1, subj: 'toeicL', gacha: 'toeic', hp: 50, atk: 10, skill: { kind: 'hint', pow: 2, cost: 3, name: '書き取り' } },
  risu: { name: 'ナチュラルスピード・リス', icon: '🐿️', rar: 1, subj: 'toeicL', gacha: 'toeic', hp: 46, atk: 11, skill: { kind: 'coin', pow: 1.5, cost: 3, name: 'ためこみ' } },
  iruka: { name: 'イントネーション・イルカ', icon: '🐬', rar: 2, subj: 'toeicL', gacha: 'toeic', hp: 80, atk: 15, skill: { kind: 'heal', pow: 0.3, cost: 4, name: 'なめらかな抑揚' } },
  chamele: { name: 'パラフレーズ・カメレオン', icon: '🦎', rar: 2, subj: 'toeicL', gacha: 'toeic', hp: 64, atk: 15, skill: { kind: 'reflect', pow: 0.5, cost: 2, name: '言いかえ返し' } },
  kurage: { name: 'サウンドウェーブ・クラゲ', icon: '🪼', rar: 2, subj: 'toeicL', gacha: 'toeic', hp: 70, atk: 18, skill: { kind: 'dot', pow: 1.5, cost: 4, name: '音の波' } },
  ookami: { name: '同時通訳オオカミ', icon: '🐺', rar: 3, subj: 'toeicL', gacha: 'toeic', hp: 115, atk: 29, skill: { kind: 'dmg', pow: 5, cost: 5, name: '同時通訳' } },
  kujaku: { name: '発音クジャク', icon: '🦚', rar: 3, subj: 'toeicL', gacha: 'toeic', hp: 120, atk: 27, skill: { kind: 'drain', pow: 3, cost: 4, name: '美しい発音' } },
  hachi: { name: 'スキミング・ハチ', icon: '🐝', rar: 1, subj: 'toeic', gacha: 'toeic', hp: 46, atk: 12, skill: { kind: 'time', pow: 6, cost: 3, name: '飛ばし読み' } },
  harine: { name: 'スキャニング・ハリネズミ', icon: '🦔', rar: 1, subj: 'toeic', gacha: 'toeic', hp: 52, atk: 10, skill: { kind: 'hint', pow: 2, cost: 3, name: '拾い読み' } },
  hamu: { name: '単語帳ハムスター', icon: '🐹', rar: 1, subj: 'toeic', gacha: 'toeic', hp: 48, atk: 11, skill: { kind: 'expup', pow: 1.5, cost: 3, name: '単語の積み上げ' } },
  gorira: { name: '文法ゴリラ', icon: '🦍', rar: 2, subj: 'toeic', gacha: 'toeic', hp: 90, atk: 14, skill: { kind: 'guard', pow: 3, cost: 3, name: '文法の守り' } },
  hitsuji: { name: '品詞ヒツジ', icon: '🐑', rar: 2, subj: 'toeic', gacha: 'toeic', hp: 78, atk: 15, skill: { kind: 'heal', pow: 0.3, cost: 4, name: 'ふわふわ品詞' } },
  kirin: { name: '長文キリン', icon: '🦒', rar: 2, subj: 'toeic', gacha: 'toeic', hp: 74, atk: 17, skill: { kind: 'triple', pow: 2, cost: 3, name: 'ロングリーチ' } },
  chita: { name: '速読チーター', icon: '🐆', rar: 3, subj: 'toeic', gacha: 'toeic', hp: 110, atk: 30, skill: { kind: 'dmg', pow: 5, cost: 5, name: '速読ダッシュ' } },
  raion: { name: '語彙ライオン', icon: '🦁', rar: 3, subj: 'toeic', gacha: 'toeic', hp: 122, atk: 27, skill: { kind: 'drain', pow: 3, cost: 4, name: 'ボキャブラ・ロア' } },
  hiyoko: { name: 'ひよこドライバー', icon: '🐤', rar: 1, subj: 'menkyo', gacha: 'menkyo', hp: 52, atk: 10, skill: { kind: 'guard', pow: 2, cost: 3, name: '安全運転' } },
  ebi: { name: 'シグナル・ロブスター', icon: '🦞', rar: 1, subj: 'menkyo', gacha: 'menkyo', hp: 48, atk: 11, skill: { kind: 'time', pow: 6, cost: 3, name: '赤信号ストップ' } },
  kamo: { name: '合流カモ', icon: '🦆', rar: 1, subj: 'menkyo', gacha: 'menkyo', hp: 50, atk: 10, skill: { kind: 'heal', pow: 0.15, cost: 3, name: 'ゆずりあい' } },
  hakusen: { name: '白線ドッグ', icon: '🐕', rar: 2, subj: 'menkyo', gacha: 'menkyo', hp: 80, atk: 15, skill: { kind: 'shield', pow: 1, cost: 3, name: '車線キープ' } },
  shirokuma: { name: '雪道シロクマ', icon: '🐻‍❄️', rar: 2, subj: 'menkyo', gacha: 'menkyo', hp: 92, atk: 14, skill: { kind: 'weaken', pow: 3, cost: 3, name: 'スタッドレス' } },
  uma: { name: '馬力ウマ', icon: '🐴', rar: 2, subj: 'menkyo', gacha: 'menkyo', hp: 70, atk: 19, skill: { kind: 'dmg', pow: 3, cost: 4, name: '馬力' } },
  bison: { name: 'ブレーキ・バイソン', icon: '🦬', rar: 3, subj: 'menkyo', gacha: 'menkyo', hp: 135, atk: 25, skill: { kind: 'reflect', pow: 0.5, cost: 3, name: '急ブレーキ' } },
  tora2: { name: 'ハイウェイ・タイガー', icon: '🐅', rar: 3, subj: 'menkyo', gacha: 'menkyo', hp: 108, atk: 30, skill: { kind: 'triple', pow: 3, cost: 4, name: '追い越し車線' } },
  // ガチャ限定の★★★★（そのガチャだけから出る）
  // 宇宙ガチャ（v4.22.0）
  tsukiusa: { name: '月うさぎ', icon: '🐇', rar: 1, subj: 'uchu', gacha: 'uchu', hp: 52, atk: 10, skill: { kind: 'heal', pow: 0.15, cost: 3, name: 'おもちの差し入れ' } },
  ryusei: { name: '流星ネズミ', icon: '🐭', rar: 1, subj: 'uchu', gacha: 'uchu', hp: 45, atk: 12, skill: { kind: 'dmg', pow: 2, cost: 3, name: '流れ星アタック' } },
  eisei: { name: '衛星バト', icon: '🕊️', rar: 1, subj: 'uchu', gacha: 'uchu', hp: 48, atk: 11, skill: { kind: 'time', pow: 6, cost: 3, name: '軌道計算' } },
  kaseigani: { name: '火星ガニ', icon: '🦀', rar: 2, subj: 'uchu', gacha: 'uchu', hp: 88, atk: 14, skill: { kind: 'shield', pow: 1, cost: 3, name: 'さびたこうら' } },
  aurorafox: { name: 'オーロラぎつね', icon: '🦊', rar: 2, subj: 'uchu', gacha: 'uchu', hp: 76, atk: 16, skill: { kind: 'weaken', pow: 3, cost: 3, name: 'オーロラの幻' } },
  rocketpen: { name: 'ロケットペンギン', icon: '🐧', rar: 2, subj: 'uchu', gacha: 'uchu', hp: 70, atk: 19, skill: { kind: 'dmg', pow: 3, cost: 4, name: '発射！' } },
  dosei: { name: '土星ネコ', icon: '🐈', rar: 3, subj: 'uchu', gacha: 'uchu', hp: 110, atk: 30, skill: { kind: 'triple', pow: 3, cost: 4, name: 'リングの三連撃' } },
  bhkame: { name: 'ブラックホール・ガメ', icon: '🐢', rar: 3, subj: 'uchu', gacha: 'uchu', hp: 140, atk: 24, skill: { kind: 'reflect', pow: 0.5, cost: 3, name: '重力のこうら' } },
  // 宇宙ガチャ限定の★★★★（欠片では交換できない）
  chaos: { name: 'カオス', icon: '🌀', rar: 4, subj: null, gacha: 'uchu', gLimited: true, hp: 120, atk: 30, chaos: true, skill: { kind: 'chaos', pow: 1, cost: 3, name: '混沌の一手' }, prof: '何もかもがでたらめな混沌そのもの。HPも攻撃もバトルのたびに×0.5〜×2.0で変わる。スキルを使うと、次の問題はまちがえても攻撃されず、正解と同じように攻撃する。宇宙ガチャ限定。' },
  cosmos: { name: 'コスモス', icon: '✨', rar: 4, subj: 'uchu', gacha: 'uchu', gLimited: true, hp: 120, atk: 28, cosmos: true, skill: { kind: 'harmony', pow: 1, cost: 4, name: '宇宙の調和' }, prof: 'カオスと対になる、秩序の化身。HPも攻撃もバトルでは仲間全員の平均になる。スキルで全員のHPを全快にし、ゲージをいちばん多い仲間にそろえる。宇宙ガチャ限定。' },
  asteroid: { name: 'アステロイド・バレット', icon: '☄️', rar: 4, subj: null, gacha: 'uchu', gLimited: true, hp: 110, atk: 32, skill: { kind: 'belt', pow: 3, cost: 4, name: '小惑星帯' }, prof: '小惑星を弾にする撃ち手。スキルを使うと、次の3問は正解するたびに小惑星が敵全員に降りそそぐ。宇宙ガチャ限定。' },
  // v4.31.0：恐竜ガチャ・毒と兵器ガチャ（★〜★★★は8体ずつ、★★★★はガチャ限定3体ずつ。共通の★★★★は出ない）
  mogura: { name: '化石ほりモグラ', icon: '⛏️', rar: 1, subj: 'kyoryu', gacha: 'kyoryu', hp: 50, atk: 10, skill: { kind: 'hint', pow: 2, cost: 3, name: '発掘' } },
  sanyou: { name: 'まるまり三葉虫', icon: '🪲', rar: 1, subj: 'kyoryu', gacha: 'kyoryu', hp: 54, atk: 10, skill: { kind: 'guard', pow: 2, cost: 3, name: 'まるまる' } },
  compso: { name: 'ちびコンプソ', icon: '🦎', rar: 1, subj: 'kyoryu', gacha: 'kyoryu', hp: 45, atk: 12, skill: { kind: 'dmg', pow: 2, cost: 3, name: 'すばしっこ噛み' } },
  ptera: { name: '滑空プテラノドン', icon: '🪽', rar: 2, subj: 'kyoryu', gacha: 'kyoryu', hp: 70, atk: 17, skill: { kind: 'triple', pow: 2, cost: 3, name: '急降下' } },
  stego: { name: 'ステゴサウルス', icon: '🦕', rar: 2, subj: 'kyoryu', gacha: 'kyoryu', hp: 88, atk: 14, skill: { kind: 'shield', pow: 1, cost: 3, name: '背中の板' } },
  futaba: { name: 'フタバスズキリュウ', icon: '🌊', rar: 2, subj: 'kyoryu', gacha: 'kyoryu', hp: 78, atk: 15, skill: { kind: 'heal', pow: 0.3, cost: 4, name: '波のりの歌' } },
  raptor: { name: 'ヴェロキラプトル', icon: '🦖', rar: 3, subj: 'kyoryu', gacha: 'kyoryu', hp: 112, atk: 30, skill: { kind: 'drain', pow: 3, cost: 4, name: '群れの狩り' } },
  ankylo: { name: 'アンキロサウルス', icon: '🔨', rar: 3, subj: 'kyoryu', gacha: 'kyoryu', hp: 140, atk: 24, skill: { kind: 'reflect', pow: 0.5, cost: 3, name: 'しっぽのハンマー' } },
  evolution: { name: 'エボリューション', icon: '🧬', rar: 4, subj: 'kyoryu', gacha: 'kyoryu', gLimited: true, hp: 118, atk: 29, skill: { kind: 'evolve', pow: 0.25, cost: 4, name: '進化の枝分かれ' }, prof: '生きものが長い時間をかけて姿を変えてきた「進化」の化身。使うたびに仲間全員がひと回り強くなる。恐竜ガチャ限定。' },
  fossil: { name: 'フォッシル', icon: '🦴', rar: 4, subj: null, gacha: 'kyoryu', gLimited: true, hp: 125, atk: 28, skill: { kind: 'fossil', pow: 2, cost: 4, name: '時を閉じこめる' }, prof: '何千万年もの時間を石の中に閉じこめた「化石」の化身。敵の時間を止めて、考える時間を作る。恐竜ガチャ限定。' },
  extinct: { name: 'エクスティンクション', icon: '🌋', rar: 4, subj: null, gacha: 'kyoryu', gLimited: true, hp: 108, atk: 33, skill: { kind: 'extinct', pow: 3, cost: 5, name: '大絶滅' }, prof: '地球の歴史で何度も起きた「大絶滅」の化身。弱った敵を一気に消し去る。恐竜ガチャ限定。' },
  hato: { name: '伝書バト', icon: '🕊️', rar: 1, subj: 'doku', gacha: 'doku', hp: 48, atk: 11, skill: { kind: 'time', pow: 6, cost: 3, name: '伝令' } },
  kanaria: { name: '見張りカナリア', icon: '🐦', rar: 1, subj: 'doku', gacha: 'doku', hp: 46, atk: 11, skill: { kind: 'hint', pow: 2, cost: 3, name: '異変のさえずり' } },
  tanchinezu: { name: '地雷探知ネズミ', icon: '🐀', rar: 1, subj: 'doku', gacha: 'doku', hp: 52, atk: 10, skill: { kind: 'guard', pow: 2, cost: 3, name: 'かぎ分け' } },
  kyugoken: { name: '救護犬', icon: '🐕‍🦺', rar: 2, subj: 'doku', gacha: 'doku', hp: 80, atk: 15, skill: { kind: 'heal', pow: 0.3, cost: 4, name: '救急かばん' } },
  maskfuku: { name: '防毒マスクのフクロウ', icon: '🦉', rar: 2, subj: 'doku', gacha: 'doku', hp: 84, atk: 14, skill: { kind: 'shield', pow: 1, cost: 3, name: '防毒マスク' } },
  angoomu: { name: '暗号オウム', icon: '🦜', rar: 2, subj: 'doku', gacha: 'doku', hp: 70, atk: 17, skill: { kind: 'weaken', pow: 3, cost: 3, name: 'かく乱の暗号' } },
  sousai: { name: '装甲サイ', icon: '🛡️', rar: 3, subj: 'doku', gacha: 'doku', hp: 125, atk: 30, skill: { kind: 'dmg', pow: 5, cost: 5, name: 'キャタピラ突進' } },
  sensui: { name: '潜水シャチ', icon: '🐋', rar: 3, subj: 'doku', gacha: 'doku', hp: 115, atk: 28, skill: { kind: 'triple', pow: 3, cost: 4, name: '浮上の一撃' } },
  antidote: { name: 'アンチドート', icon: '🧪', rar: 4, subj: 'doku', gacha: 'doku', gLimited: true, hp: 125, atk: 27, skill: { kind: 'antidote', pow: 0.4, cost: 4, name: '解毒と免疫' }, prof: 'どんな毒にも効く薬を探し続ける「解毒剤」の化身。毒を消し、しばらく体を守る。毒と兵器ガチャ限定。' },
  deterrence: { name: 'デテランス', icon: '🏰', rar: 4, subj: null, gacha: 'doku', gLimited: true, hp: 135, atk: 26, skill: { kind: 'deter', pow: 3, cost: 4, name: '抑止の構え' }, prof: '「攻撃すれば、やり返される」と思わせて争いを防ぐ「抑止」の化身。手を出した敵には必ず返す。毒と兵器ガチャ限定。' },
  treaty: { name: 'トリーティー', icon: '📜', rar: 4, subj: null, gacha: 'doku', gLimited: true, hp: 115, atk: 30, skill: { kind: 'treaty', pow: 3, cost: 4, name: '不平等条約' }, prof: '国と国が約束を交わした「条約」の化身。相手にだけ不利な条約を結ばせ、手出しできないまま一方的に攻める。毒と兵器ガチャ限定。' },
  // v4.32.0：世界大戦ガチャ（★〜★★★は8体、★★★★はガチャ限定3体。共通の★★★★は出ない）
  denreiken: { name: '伝令犬', icon: '🐕', rar: 1, subj: 'taisen', gacha: 'taisen', hp: 50, atk: 11, skill: { kind: 'time', pow: 6, cost: 3, name: '伝令ダッシュ' } },
  kabutogame: { name: '鉄かぶとガメ', icon: '🐢', rar: 1, subj: 'taisen', gacha: 'taisen', hp: 54, atk: 10, skill: { kind: 'guard', pow: 2, cost: 3, name: 'かぶとの守り' } },
  rappausagi: { name: 'ラッパうさぎ', icon: '🐇', rar: 1, subj: 'taisen', gacha: 'taisen', hp: 46, atk: 12, skill: { kind: 'dmg', pow: 2, cost: 3, name: '起床ラッパ' } },
  morsekitsu: { name: 'モールス・キツツキ', icon: '🐦', rar: 2, subj: 'taisen', gacha: 'taisen', hp: 70, atk: 17, skill: { kind: 'weaken', pow: 3, cost: 3, name: 'ツー・トン妨害' } },
  meisaiyamori: { name: '迷彩ヤモリ', icon: '🦎', rar: 2, subj: 'taisen', gacha: 'taisen', hp: 84, atk: 14, skill: { kind: 'shield', pow: 1, cost: 3, name: '迷彩' } },
  hokyupeli: { name: '補給ペリカン', icon: '🧺', rar: 2, subj: 'taisen', gacha: 'taisen', hp: 78, atk: 15, skill: { kind: 'heal', pow: 0.3, cost: 4, name: '補給の荷' } },
  resshazou: { name: '装甲列車ゾウ', icon: '🐘', rar: 3, subj: 'taisen', gacha: 'taisen', hp: 140, atk: 24, skill: { kind: 'reflect', pow: 0.5, cost: 3, name: '装甲の壁' } },
  kyukowashi: { name: '急降下ワシ', icon: '🦅', rar: 3, subj: 'taisen', gacha: 'taisen', hp: 112, atk: 30, skill: { kind: 'triple', pow: 3, cost: 4, name: '急降下' } },
  mobilize: { name: 'モビライゼーション', icon: '📯', rar: 4, subj: 'taisen', gacha: 'taisen', gLimited: true, hp: 120, atk: 29, skill: { kind: 'mobilize', pow: 1, cost: 4, name: '総動員令' }, prof: '国じゅうの人と物を戦争に集める「総動員」の化身。号令ひとつで仲間全員を奮い立たせる。世界大戦ガチャ限定。' },
  logistics: { name: 'ロジスティクス', icon: '🚂', rar: 4, subj: null, gacha: 'taisen', gLimited: true, hp: 130, atk: 27, skill: { kind: 'supply', pow: 3, cost: 4, name: '補給線' }, prof: '食料も薬も燃料も前線へ届け続ける「補給線」の化身。「戦いは補給で決まる」が口ぐせ。世界大戦ガチャ限定。' },
  armistice: { name: 'アーミスティス', icon: '🏳️', rar: 4, subj: null, gacha: 'taisen', gLimited: true, hp: 115, atk: 30, skill: { kind: 'armistice', pow: 2, cost: 4, name: '停戦合意' }, prof: '戦いを止める約束「停戦」の化身。11月11日11時の鐘の音を胸にしまっている。世界大戦ガチャ限定。' },
  // v4.33.0：神話ガチャ（★〜★★★は8体、★★★★はガチャ限定3体。共通の★★★★は出ない）
  pixie: { name: 'ピクシー', icon: '🧚', rar: 1, subj: 'shinwa', gacha: 'shinwa', hp: 46, atk: 11, skill: { kind: 'hint', pow: 2, cost: 3, name: '妖精の道しるべ' } },
  troll: { name: 'いしころトロール', icon: '🪨', rar: 1, subj: 'shinwa', gacha: 'shinwa', hp: 54, atk: 10, skill: { kind: 'guard', pow: 2, cost: 3, name: 'こけむした守り' } },
  basilisk: { name: 'ちびバジリスク', icon: '🐍', rar: 1, subj: 'shinwa', gacha: 'shinwa', hp: 45, atk: 12, skill: { kind: 'dmg', pow: 2, cost: 3, name: 'にらみつけ' } },
  unicorn: { name: 'ユニコーン', icon: '🦄', rar: 2, subj: 'shinwa', gacha: 'shinwa', hp: 78, atk: 15, skill: { kind: 'heal', pow: 0.3, cost: 4, name: 'いやしの角' } },
  siren: { name: 'セイレーン', icon: '🧜', rar: 2, subj: 'shinwa', gacha: 'shinwa', hp: 70, atk: 17, skill: { kind: 'weaken', pow: 3, cost: 3, name: '眠りの歌' } },
  griffon: { name: 'グリフォン', icon: '🦅', rar: 2, subj: 'shinwa', gacha: 'shinwa', hp: 86, atk: 14, skill: { kind: 'shield', pow: 1, cost: 3, name: '黄金の守り' } },
  pegasus: { name: 'ペガサス', icon: '🐎', rar: 3, subj: 'shinwa', gacha: 'shinwa', hp: 112, atk: 30, skill: { kind: 'triple', pow: 3, cost: 4, name: '天かける一撃' } },
  hydra: { name: 'ヒュドラ', icon: '🐉', rar: 3, subj: 'shinwa', gacha: 'shinwa', hp: 135, atk: 26, skill: { kind: 'drain', pow: 3, cost: 4, name: '九つの首' } },
  zeus: { name: 'ゼウス', icon: '⚡', rar: 4, subj: 'shinwa', gacha: 'shinwa', gLimited: true, hp: 125, atk: 31, skill: { kind: 'thunder', pow: 2.5, cost: 5, name: '神々の王の雷' }, prof: 'ギリシャ神話の神々の王。オリンポス山から雷を投げ、仲間の力を高める。神話ガチャ限定。' },
  odin: { name: 'オーディン', icon: '👁️', rar: 4, subj: null, gacha: 'shinwa', gLimited: true, hp: 120, atk: 28, skill: { kind: 'allknow', pow: 2, cost: 5, name: '全知の泉' }, prof: '知恵のために片目を差し出した北欧神話の主神。肩のカラスが世界のすべてを知らせる。神話ガチャ限定。' },
  quetzal: { name: 'ケツァルコアトル', icon: '🪶', rar: 4, subj: null, gacha: 'shinwa', gLimited: true, hp: 120, atk: 29, skill: { kind: 'feather', pow: 2, cost: 4, name: '羽毛の蛇の風' }, prof: 'アステカの神話の、羽毛の生えた蛇の神。風を起こし、人々に知恵と文化をもたらした。神話ガチャ限定。' },
  synapse: { name: 'シナプス', icon: '🧠', rar: 4, subj: null, gacha: 'aki', hp: 120, atk: 27, skill: { kind: 'memory', pow: 2, cost: 4, name: '長期記憶' }, prof: '神経と神経のつなぎ目。くり返すほど記憶が強くなる。秋学期ガチャ限定。' },
  etymo: { name: 'エティモロジー', icon: '🌳', rar: 4, subj: 'toeic', subjLabel: '英語（TOEIC L・R）', bonus: { toeic: 1.3, toeicL: 1.3, other: 1 }, gacha: 'toeic', hp: 120, atk: 30, skill: { kind: 'roots', pow: 4, cost: 4, name: 'ルーツをたどる' }, prof: '語源（単語の根っこ）を知る大樹。知らない単語も根っこからわかる。TOEIC ガチャ限定。' },
  ditf: { name: 'ドア・イン・ザ・フェイス', icon: '🚪', rar: 4, subj: null, gacha: 'menkyo', hp: 120, atk: 30, skill: { kind: 'halfcharge', pow: 0.5, cost: 4, name: 'リジェクト・アンド・リバース' }, prof: '最初に無理なお願いをして断らせ、本当のお願いを通す交渉術。免許ガチャ限定。' },
  robo: { name: 'ロボ博士', icon: '🤖', rar: 3, subj: 'ccpp', hp: 100, atk: 28, skill: { kind: 'dmg', pow: 4, cost: 4, name: 'コンパイル砲' } },
  kujira: { name: 'クジラ', icon: '🐳', rar: 3, subj: 'db', hp: 130, atk: 22, skill: { kind: 'heal', pow: 0.6, cost: 4, name: 'しおふき' } },
  chou: { name: 'チョウ', icon: '🦋', rar: 3, subj: 'sd', hp: 90, atk: 26, skill: { kind: 'time', pow: 15, cost: 3, name: 'りんぷん' } },
  yuni: { name: 'ユニ', icon: '🦄', rar: 3, subj: 'all', hp: 110, atk: 24, skill: { kind: 'heal', pow: 1, cost: 5, name: 'にじの癒し' } },
  // 章の★をすべて集めるともらえる限定の仲間（ガチャには出ない）
  ninja: { name: 'ポインタ忍者', icon: '🥷', rar: 3, subj: 'ccpp', hp: 115, atk: 32, limited: 'ccpp', skill: { kind: 'dmg', pow: 5, cost: 4, name: 'アドレス手裏剣' } },
  kenja: { name: 'テーブル賢者', icon: '🧙', rar: 3, subj: 'db', hp: 140, atk: 24, limited: 'db', skill: { kind: 'heal', pow: 0.7, cost: 4, name: '正規化の祈り' } },
  kenchiku: { name: 'UML建築士', icon: '👷', rar: 3, subj: 'sd', hp: 125, atk: 27, limited: 'sd', skill: { kind: 'time', pow: 18, cost: 3, name: '設計図ひろげ' } },
  kyokan: { name: 'ドライブ教官', icon: '🧑‍🏫', rar: 3, subj: 'menkyo', hp: 125, atk: 27, limited: 'menkyo', skill: { kind: 'guard', pow: 3, cost: 3, name: '補助ブレーキ' } },
  hoshimeguri: { name: 'ほしめぐり号', icon: '🛸', rar: 3, subj: 'taiyo', hp: 120, atk: 28, limited: 'taiyo', skill: { kind: 'pinball', pow: 3, cost: 3, name: '惑星めぐりピンボール' } },
  torikera: { name: '三本角トリケラ', icon: '🦏', rar: 3, subj: 'kyoryu', hp: 130, atk: 27, limited: 'kyoryu', skill: { kind: 'horns', pow: 3, cost: 4, name: 'フリルの突進' } },
  brynn: { name: '戦乙女ブリュン', icon: '🪽', rar: 3, subj: 'shinwa', hp: 125, atk: 28, limited: 'shinwa', skill: { kind: 'valkyrie', pow: 0.5, cost: 4, name: '選定' } },
  mina: { name: '従軍記者ミナ', icon: '📰', rar: 3, subj: 'taisen', hp: 120, atk: 28, limited: 'taisen', skill: { kind: 'scoop', pow: 3, cost: 4, name: '号外！' } },
  eiseihei: { name: '化学防護の衛生兵', icon: '🧑‍⚕️', rar: 3, subj: 'doku', hp: 135, atk: 26, limited: 'doku', skill: { kind: 'decon', pow: 0.3, cost: 4, name: '除染と手当て' } },
  tenmon: { name: '天文博士', icon: '🔭', rar: 3, subj: 'uchu', hp: 118, atk: 29, limited: 'uchu', skill: { kind: 'time', pow: 18, cost: 3, name: '星図をひろげる' } },
  kikimimi: { name: 'ききみみウサギ', icon: '🐰', rar: 3, subj: 'toeicL', hp: 115, atk: 27, limited: 'toeicL', skill: { kind: 'time', pow: 18, cost: 3, name: 'もう一回きく' } },
  senchou: { name: 'ことばの船長', icon: '🧑‍✈️', rar: 3, subj: 'toeic', hp: 120, atk: 28, limited: 'toeic', skill: { kind: 'hint', pow: 2, cost: 3, name: '辞書の羅針盤' } },
  // 中間ボスを★3でクリアすると仲間になる（ガチャには出ない）
  liner: { name: 'グランドビルドライナー', icon: '🚂', rar: 3, subj: 'ccpp', hp: 150, atk: 34, limited: 'mid', skill: { kind: 'dmg', pow: 6, cost: 5, name: '合体ビルドバスター' } },
  yankee: { name: '隣の部屋のヤンキー', icon: '😎', rar: 3, subj: 'db', hp: 160, atk: 26, limited: 'mid', skill: { kind: 'guard', pow: 2, cost: 3, name: 'ガン飛ばし' } },
  dunkle: { name: '装甲魚ダンクル', icon: '🐟', rar: 3, subj: 'kyoryu', hp: 150, atk: 30, limited: 'mid', skill: { kind: 'crush', pow: 3, cost: 4, name: '装甲のかみくだき' } },
  kyubi: { name: '九尾', icon: '🦊', rar: 3, subj: 'shinwa', hp: 140, atk: 30, limited: 'mid', skill: { kind: 'bewitch', pow: 3, cost: 4, name: '化かし' } },
  louis: { name: '暗号解読官ルイ', icon: '🔐', rar: 3, subj: 'taisen', hp: 145, atk: 30, limited: 'mid', skill: { kind: 'decode', pow: 3, cost: 4, name: '暗号解読' } },
  sasatsukan: { name: '査察官', icon: '🕵️', rar: 3, subj: 'doku', hp: 145, atk: 29, limited: 'mid', skill: { kind: 'inspect', pow: 3, cost: 4, name: '抜き打ち査察' } },
  spec: { name: '設計竜スペック', icon: '🐲', rar: 3, subj: 'sd', hp: 145, atk: 33, limited: 'mid', skill: { kind: 'dmg', pow: 5, cost: 4, name: '仕様書ブレス' } },
  // ★★★★（レジェンド）：勉強に出てくる用語がモチーフ。得意科目なし。ステータスは★★★（HP120・攻撃28）をもとに決める
  tachyon: { name: 'タキオン', icon: '⚡', rar: 4, gacha: 'all', subj: null, hp: 84, atk: 20, skill: { kind: 'charge', pow: 1, cost: 2, name: '超光速チャージ' }, prof: '光より速く動くといわれる仮想の粒子。仲間のスキルの時間を早める。' },
  nyukuri: { name: 'ニュクリ', icon: '☢️', rar: 4, gacha: 'all', subj: null, hp: 1, fixHp: true, atk: 36, skill: { kind: 'nuke', pow: 6, cost: 5, name: '核分裂インパクト' }, prof: '原子核（nucleus）の化身。とてつもない力を持つが、体はHP 1しかない。' },
  homeo: { name: 'ホメオスタシス', icon: '💚', rar: 4, gacha: 'all', subj: null, hp: 144, atk: 22, skill: { kind: 'homeo', pow: 3, cost: 4, name: '恒常性の維持' }, prof: '体の中をいつも同じ状態に保つ番人。どんなに攻撃されても倒れない。' },
  inertia: { name: 'イナーシャ', icon: '⚙️', rar: 4, gacha: 'all', subj: null, hp: 108, atk: 25, skill: { kind: 'inertia', pow: 3, cost: 4, name: '止まらない勢い' }, prof: '慣性の法則の鋼のよろい。一度ついた勢いは、ミスしても止まらない。' },
  // ラスボスを★3で倒すと仲間になる★★★★（ガチャには出ない）。bonus：章ごとの攻撃の倍率（得意のかわり）
  noiseking: { name: '雑音王ノイズキング', icon: '🎧', rar: 4, subj: 'toeicL', hp: 120, atk: 30, limited: 'last', bonus: { toeicL: 1.5, toeic: 1.5, other: 0.8 }, skill: { kind: 'native', pow: 3, cost: 4, name: 'ネイティブスピード' }, prof: '大音量のスピーカーの王。英語の章では攻撃×1.5、ほかの章では×0.8の英語特化。' },
  tome: { name: '千ページの魔導書', icon: '📕', rar: 4, subj: 'toeic', hp: 110, atk: 32, limited: 'last', skill: { kind: 'speedread', pow: 0.8, cost: 3, name: '速読' }, prof: 'あらゆる文書を読みつくした魔導書。読むのがとにかく速い。' },
  horizon: { name: '事象の地平線王ホライズン', icon: '🕳️', rar: 4, subj: 'uchu', hp: 125, atk: 31, limited: 'last', skill: { kind: 'horizon', pow: 3, cost: 4, name: '事象の地平線' }, prof: '光さえ逃がさないブラックホールの王。仲間になってからは、その重力で敵の動きを止めてくれる。' },
  sol: { name: '太陽王ソル', icon: '☀️', rar: 4, subj: 'taiyo', hp: 130, atk: 31, limited: 'last', skill: { kind: 'solar', pow: 2.5, cost: 5, name: 'コロナ質量放出' } },
  tyranno: { name: '暴君ティラノ', icon: '🦖', rar: 4, subj: 'kyoryu', hp: 125, atk: 33, limited: 'last', skill: { kind: 'tyrant', pow: 2.5, cost: 4, name: '骨ごとかみくだく' } },
  soutouryu: { name: 'デッドロック双頭竜', icon: '🐉', rar: 4, subj: 'db', hp: 125, atk: 31, limited: 'last', skill: { kind: 'twinbite', pow: 1.6, cost: 4, name: '双頭の牙' }, prof: 'ゆずり合うことを覚えて仲間になった双頭竜。2つの頭が同じ順番でかみつく。' },
  umlchimera: { name: 'UMLキメラ', icon: '🦁', rar: 4, subj: 'sd', hp: 125, atk: 31, limited: 'last', skill: { kind: 'chimera', pow: 2, cost: 5, name: '8つの図の咆哮' }, prof: '8つの図が合体した獣。仲間になってからは、図を描くたびに味方を勇気づける。' },
  phoenix: { name: '不死鳥フェニックス', icon: '🔥', rar: 4, subj: 'shinwa', hp: 125, atk: 31, limited: 'last', skill: { kind: 'rebirth', pow: 2, cost: 5, name: '転生の炎' }, prof: '終末ラグナロクの炎の中から生まれ変わった不死鳥。燃えつきても灰の中からよみがえる。' },
  elza: { name: '講和の使者エルザ', icon: '🕊️', rar: 4, subj: 'taisen', hp: 125, atk: 31, limited: 'last', skill: { kind: 'peace', pow: 2, cost: 4, name: '講和の席' }, prof: '戦火の化身が消えたあとに現れた、講和の使者（架空の人物）。どんな相手とも話し合いの席につかせる。' },
  ace: { name: 'エースパイロット', icon: '👨‍✈️', rar: 4, subj: 'doku', hp: 120, atk: 32, limited: 'last', skill: { kind: 'stealth', pow: 2, cost: 4, name: 'ステルス・ストライク' } },
  pluto: { name: '冥界の王プルート', icon: '🪐', rar: 4, subj: 'taiyo', hp: 115, atk: 32, limited: 'mid', skill: { kind: 'charon', pow: 3, cost: 4, name: '二重星カロン' } },
  police: { name: '白バイ隊長', icon: '🏍️', rar: 4, subj: 'menkyo', hp: 135, atk: 28, limited: 'last', skill: { kind: 'traffic', pow: 2, cost: 4, name: '交通整理' }, prof: '暴走王ノーライセンスが改心した姿。今は街の安全を守っている。' },
  ryu: { name: 'リュウ', icon: '🐉', rar: 3, subj: 'all', hp: 120, atk: 30, skill: { kind: 'dmg', pow: 5, cost: 5, name: 'りゅうのいぶき' } },
};
for (const [id, p] of Object.entries(CHAR_PROF)) if (CHARS[id] && !CHARS[id].prof) CHARS[id].prof = p; // 仲間の説明文
// 宇宙知識と太陽系は同じ「宇宙」カテゴリ：どちらが得意な仲間も、両方の章で得意（×1.3）になる
const SPACE = new Set(['uchu', 'taiyo']);
const subjHit = (a, b) => a === b || (SPACE.has(a) && SPACE.has(b));
const subjLabel = (c) => { const id = c && CHARS[c.id]?.subjLabel ? c.id : null; if (c?.subjLabel || id) return c.subjLabel || CHARS[id].subjLabel; return c.subj == null ? 'なし' : c.subj === 'all' ? 'ぜんぶ' : SPACE.has(c.subj) ? '宇宙（宇宙知識・太陽系）' : (SUBJ.find((x) => x[0] === c.subj) || [, c.subj])[1]; };

const HERO = { name: '主人公', hp: 100, atk: 20, skill: { kind: 'hint', pow: 2, cost: 4, name: 'ひとさし指のひらめき' } };
// Lv.50・100・150 になるたびのステータスの倍率。Lv.150 で「同じレベルのリュウ（得意ぜんぶ×1.2込み）」の1.1倍になるように3段階でそろえる
const HERO_UP = { hp: ((120 * 1.1) / 100) ** (1 / 3), atk: ((30 * 1.2 * 1.1) / 20) ** (1 / 3) }; // HP ×約1.097、攻撃 ×約1.255（1段階あたり）
// 主人公のスキル：50レベルごとに新しいスキルを覚え、編成画面で1つを選んで装備する
const HERO_SKILLS = [
  { lv: 1, kind: 'hint', pow: 2, cost: 4, name: 'ひとさし指のひらめき' },
  { lv: 50, kind: 'dmg', pow: 6, cost: 4, name: 'ひらめきショット！' },
  { lv: 100, kind: 'healguard', pow: 1, cost: 5, name: 'Keep Your Head Up' },
  { lv: 150, kind: 'stardust', pow: 7, cost: 5, name: 'オールスターダスト計画やりましょー！' },
];
// 主人公の上限開放の素材（ゲキムズで敵を倒すとたまに手に入る）
const MAT = { name: '覚醒の結晶', icon: '💎', drop: 0.05, bossDrop: 0.2, plus: 5 };
const HERO_PROFILE = '「〜していきたいと思います！」が口ぐせの、明るく丁寧な実況冒険者。おいしいものと新しいことが大好きで、何にでも全力でリアクションする。人差し指を立てたら、ひらめきの合図。';
const HERO_PROF2 = [['口ぐせ', '「〜していきたいと思います！」「ちょっと一個いいですか？」'], ['好きなもの', '🌰知恵の実・新しいガジェット・はじめての場所'], ['得意', 'なんでも明るく、わかりやすく紹介すること'], ['苦手', '時間切れ。考えすぎて止まりがち'], ['夢', '図鑑のコンプリートと、全科目★3']];
// 守りのスキル（効果が続くあいだ、使った仲間のゲージはたまらない）。値は「まだ効いているか」
// 「ダメージ0」系は、使われずに残っていても3ターンで止まりが解ける（ためこめるのは NULL_MAX 回まで）
const NULL_MAX = 3, nullOn = (st, n) => st.nullify > 0 && n < 3;
const DEF_ON = { homeo: (st) => st.homeo > 0, inertia: (st) => st.inertia > 0, antidote: (st) => st.immune > 0, deter: (st) => st.deter > 0, treaty: (st) => st.treaty > 0, supply: (st) => st.supply > 0, armistice: (st) => st.armistice > 0, bewitch: (st) => st.bewitch > 0, allknow: (st) => st.allknow > 0, valkyrie: (st, n) => st.revive > 0 && n < 3, rebirth: (st, n) => st.revive > 0 && n < 3, shield: nullOn, stealth: nullOn, decon: nullOn, fossil: nullOn, traffic: nullOn };
const DEF_NOTE = '（効果中は自分のゲージがたまらず、ほかの仲間のスキルでも増えない）';
const NULL_NOTE = '（使われるまで最大3ターン、自分のゲージがたまらず、ほかの仲間のスキルでも増えない。ダメージ0はためて3回まで）';
const SKILL_DESC = {
  heal: (k) => `パーティのHPを${Math.round(k.pow * 100)}%回復`,
  dmg: (k) => `攻撃力×${k.pow} のダメージ`,
  time: (k) => `制限時間を${k.pow}秒のばす`,
  guard: (k) => `次の${k.pow}回、受けるダメージ半分`,
  hint: () => '不正解の選択肢を2つ消す（選択肢は2つ以上残す。○× の問題では制限時間+10秒）',
  healguard: () => 'パーティのHPを全回復し、次の2回受けるダメージ半分',
  charge: () => 'ほかの仲間全員のスキルのゲージを1たまった状態にする（正解1回ぶん）',
  coin: (k) => `このバトルでもらえるコイン×${k.pow}`,
  reflect: () => '次に受ける攻撃を半分にして、残りの半分を攻撃してきた敵に返す',
  drain: (k) => `攻撃力×${k.pow} のダメージ（2体以上なら割り振り）、与えたダメージの30%回復`,
  memory: () => 'このバトルのあいだ、コンボの上限が2倍（最大×2.0）になり、まちがえてもコンボが半分残る',
  roots: (k) => `次の${k.pow}問、不正解の選択肢を1つずつ消し、正解すると攻撃1.8倍`,
  halfcharge: () => 'ほかの仲間全員のスキルのゲージが、半分（必要な数の半分）たまる',
  weaken: (k) => `${k.pow}ターンのあいだ、敵全員の攻撃力−20%`,
  dot: (k) => `3ターンのあいだ、毎ターン敵全員に攻撃力×${k.pow} のダメージ`,
  revive: (k) => `その戦いで1回だけ、HPが0になってもHP${Math.round(k.pow * 100)}%で復活`,
  expup: (k) => `このバトルでもらえる経験値×${k.pow}`,
  shield: () => '次の1回、ミスしても（ターン攻撃でも）ダメージ0' + NULL_NOTE,
  rollback: () => '直前に受けたダメージをなかったことにする（その分だけ回復）',
  copy: () => 'いちばんゲージがたまっている仲間のスキルを受け継いで発動',
  poly: (k) => `HPが半分以下なら30%回復、そうでなければ攻撃力×${k.pow} のダメージ`,
  triple: (k) => `次の1回の正解で、全員の攻撃が${k.pow}倍`,
  native: (k) => `${k.pow}ターンのあいだ、TOEIC の章で正解したときの攻撃が2倍`,
  speedread: () => 'その戦いのあいだ、答えの速さボーナスの上限が×1.4→×1.8に',
  chaos: () => '次の1問は、まちがえても（時間切れでも）攻撃されず、カウントダウンも進まない。仲間は正解と同じように攻撃する。HP・攻撃はバトルごとに×0.5〜×2.0',
  harmony: () => '全員のHPを全快にして、仲間のゲージをいちばん多い仲間にそろえる。HP・攻撃はバトルでは仲間の平均',
  belt: (k) => `次の${k.pow}問、正解するたびに敵全員へ攻撃力×1.5の小惑星`,
  horizon: (k) => `場の敵全員に、それぞれ攻撃力×${k.pow} のダメージ（割り振らない）＋「あと◯ターンで攻撃」を1ターン遅らせる`,
  traffic: (k) => `敵全員の「あと◯ターンで攻撃」を${k.pow}ターン遅らせ、次に受けるダメージを0にする${NULL_NOTE}`,
  stardust: (k) => `場の敵全員に、それぞれ攻撃力×${k.pow} のダメージ（割り振らない）。かわりに仲間のHPが最大値の半分へる（倒れることもある）`,
  nuke: (k) => `場の敵全員に、それぞれ攻撃力×${k.pow} のダメージ（割り振らない）`,
  homeo: (k) => `${k.pow}ターンのあいだ、HPが30%より下がらず、毎ターンHPを5%回復${DEF_NOTE}`,
  inertia: (k) => `${k.pow}ターンのあいだ、間違えてもコンボが切れず、受けるダメージ半分${DEF_NOTE}`,
  solar: (k) => `場の敵全員に、それぞれ攻撃力×${k.pow} のダメージ（割り振らない）＋パーティのHPを30%回復`,
  pinball: (k) => `次の${k.pow}問、正解するたびに攻撃が場の敵全員へ順に跳ね返る（跳ねるたびに半分）`,
  charon: (k) => `次の${k.pow}問、正解するたびに相棒カロンがねらった敵へ攻撃力×2で追撃する`,
  decon: (k) => `毒を消して、パーティのHPを${Math.round(k.pow * 100)}%回復＋次の1回ダメージ0${NULL_NOTE}`,
  inspect: (k) => `${k.pow}ターンのあいだ敵全員の攻撃力−20%＋敵全員の「あと◯ターンで攻撃」を1ターン遅らせる`,
  stealth: (k) => `次の${k.pow}回、受けるダメージ0（レーダーに映らない）＋ねらった敵に攻撃力×2${NULL_NOTE}`,
  evolve: (k) => `このバトルのあいだ、仲間全員の攻撃力+${Math.round(k.pow * 100)}%（使うたびに重なる・最大3回）＋HP20%回復`,
  fossil: (k) => `敵全員の「あと◯ターンで攻撃」を${k.pow}ターン遅らせ、制限時間+10秒、次の1回ダメージ0${NULL_NOTE}`,
  extinct: (k) => `HPが25%以下の敵をすべてたおす。いなければ場の敵全員に、それぞれ攻撃力×${k.pow} のダメージ（割り振らない）`,
  antidote: (k) => `毒を消してHPを${Math.round(k.pow * 100)}%回復。3ターンのあいだ、受けるダメージ半分で毒にならない${DEF_NOTE}`,
  deter: (k) => `${k.pow}ターンのあいだ、受けるダメージ−30%＋攻撃してきた敵に攻撃力×2を返す${DEF_NOTE}`,
  treaty: (k) => `${k.pow}ターンのあいだ、まちがえても（ターン攻撃も）攻撃されず、仲間の攻撃×1.3${DEF_NOTE}`,
  scoop: (k) => `次の${k.pow}問、不正解の選択肢を1つずつ消し、正解すると攻撃1.8倍`,
  decode: (k) => `ねらった敵に攻撃力×${k.pow} のダメージ＋その敵の「あと◯ターンで攻撃」を2ターン遅らせる`,
  peace: (k) => `場の敵全員に、それぞれ攻撃力×${k.pow} のダメージ（割り振らない）＋このバトルのあいだ敵の攻撃力−25%（重ならない）＋HP25%回復`,
  mobilize: () => 'ほかの仲間全員のゲージ+1（守りの効果中の仲間はのぞく）＋3ターンのあいだ仲間全員の攻撃+20%',
  supply: (k) => `${k.pow}ターンのあいだ、毎ターンHPを12%回復し、毒を消す${DEF_NOTE}`,
  armistice: (k) => `${k.pow}ターンのあいだ停戦：まちがえても（ターン攻撃も）攻撃されず、毎ターンHPを10%回復${DEF_NOTE}`,
  valkyrie: (k) => `このバトルで1回、HPが0になってもHP${Math.round(k.pow * 100)}%で復活＋次の1回ダメージ0（使われるまで最大3ターン、自分のゲージはたまらない）`,
  bewitch: (k) => `${k.pow}ターンのあいだ、受けるダメージ半分。残りの半分は攻撃してきた敵に当たる${DEF_NOTE}`,
  rebirth: (k) => `場の敵全員に、それぞれ攻撃力×${k.pow} のダメージ（割り振らない）＋HP全回復＋このバトルで1回、HPが0になってもHP50%で復活（使われるまで最大3ターン、自分のゲージはたまらない）`,
  thunder: (k) => `場の敵全員に、それぞれ攻撃力×${k.pow} のダメージ（割り振らない）＋3ターンのあいだ仲間全員の攻撃+25%`,
  allknow: (k) => `次の${k.pow}問、正解の選択肢が光る${DEF_NOTE}`,
  twinbite: (k) => `ねらった敵と、場にいるほかの敵（いなければ同じ敵）に、攻撃力×${k.pow} のダメージを1回ずつ（合計2回）`,
  chimera: (k) => `場の敵全員に、それぞれ攻撃力×${k.pow} のダメージ（割り振らない）＋自分以外の仲間のゲージ+1（守りのスキルの効果中の仲間はのぞく）`,
  feather: (k) => `場の敵全員に、それぞれ攻撃力×${k.pow} のダメージ（割り振らない）＋HP20%回復＋このバトルの経験値×1.5`,
  horns: (k) => `ねらった敵に攻撃力×${k.pow} のダメージ＋次の2回、受けるダメージ半分`,
  crush: (k) => `ねらった敵に攻撃力×${k.pow}＋その敵の残りHPの10% のダメージ（よろいごとかみくだく）`,
  tyrant: (k) => `ねらった敵に攻撃力×${k.pow} のダメージ。敵のHPが減っているほど強くなる（HPが0に近いと最大×3）`,
};
const RAR = ['', '★', '★★', '★★★', '★★★★'];
// レベル上限（★ごと）。ガチャでかぶると上限+1（★★★★は+10）。主人公も仲間も Lv.300 が最大（LV_MAX）
const LV_MAX = 300;
const RCAP = { 1: 30, 2: 40, 3: 50, 4: 50 };
// 主人公のセリフ（明るく丁寧な実況風。オリジナル）
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const HLINE = {
  map: ['はい、どうもー！今日もバグ退治、やっていきたいと思います！', 'いやー、次のステージ…めちゃくちゃ気になりますね！', 'みなさん、準備はいいですか？いきますよー！', '今日はどこから攻めていきましょうか？', 'マップを見てるだけで、ワクワクしてきますね〜！', 'ちょっと一個いいですか？…まだ行ってないところ、ありますよ！'],
  stage: ['ここ、いってみたいと思います！', 'このステージ…どんな敵がいるんでしょうか！', '準備オッケーです！いつでもいけます！', 'よし、ここは★3を狙っていきたいと思います！', 'いやー、緊張してきました…！'],
  stageBoss: ['ボスの部屋です…！気合い入れていきましょう！', 'ここを越えたら次の回です！いきますよー！', 'ボス戦、全力でやっていきたいと思います！'],
  start: ['はい、というわけで！今回はこちらのバグを倒していきたいと思います！', 'さっそく…いってみましょう！', 'それでは、スタートです！', 'みなさん、応援よろしくお願いします！', '今回もサクッといきたいと思います！'],
  boss: ['出ました…！ボスです！いやー、これは強そうですね〜', 'でかっ！これがボスですか…！', 'ボス戦です！ここは慎重にいきたいと思います！'],
  hard: ['今日はですね、ハードモードに挑戦していきたいと思います！', 'ハード…！敵の攻撃、痛そうですね〜', 'ハードモードでも、いつも通りいきます！'],
  geki: ['ゲキムズ…！これ、本当にクリアできるんでしょうか…！？', 'ゲキムズです…手がふるえてきました…！', 'みなさん、ゲキムズの世界へようこそ…！'],
  ok: ['よっしゃー！いいですね〜！', '正解です！これはうれしい！', 'いいですね〜！', 'ナイスです！', 'きました！正解！', 'これは知ってました！'],
  fast: ['はやっ！今のはすごくないですか！？', '一瞬で答えました！', '反射神経、冴えてます！'],
  combo: ['いやー、止まらないです！最高です！', 'コンボつながってます！', 'ノってきましたね〜！', 'このままいっちゃいましょう！'],
  big: ['うわっ、めちゃくちゃ入りました！', '会心です！見ました今の！？', 'いい音しましたね〜！'],
  miss: ['あれっ…？いやー、やられましたね〜', 'うわー！これは悔しい！', 'ｱｼﾞｬｽﾄﾞｩｰｨｯ💢', 'ちょっと待ってください、今のは…！', 'くっ…覚えておきます！', 'あとで復習したいと思います…'],
  timeout: ['いやー、考えすぎちゃいましたね…', '時間が…！迷ってしまいました…', '次はもっと早く答えたいと思います！'],
  skill: ['ここで…使っていきたいと思います！', 'いけーっ！', 'お願いします！', 'ここはスキルの出番です！'],
  hint: ['ちょっと、ひとついいですか？', 'ひらめきました！', 'ピンときました！これは…こっちですね！'],
  shot: ['ひらめきショット！', 'いきますよー…ひらめきショット！'],
  thanks: ['Keep Your Head Up！', '下を向かずにいきましょう！'],
  stardust: ['オールスターダスト計画、やりましょー！'],
  today: ['今日はこれをやっていきたいと思います！'],
  mat: ['うわっ、結晶が出ました！これはうれしい！', 'キラキラしてます！ありがたくいただきます！'],
  mid: ['ここで中間ボスです！気合い入れていきたいと思います！', '中間ボス…！ここは負けられません！'],
  hidden: ['え、ちょっと待ってください…隠しボスです！太陽系の果てまで来ちゃいました！', '248こ集めた人だけが会えるボス…いきますよー！'],
  gattai: ['え、合体した！？これはヤバいです！', '5人が1つに…！？すごい演出ですね〜！'],
  last: ['ついにラスボスです…！これが最後の戦い、全力でいきたいと思います！', 'ここまで来ました…ラスボス、いきます！'],
  rev: ['あのときの借り、返させてもらいます！', 'リベンジ、やっていきたいと思います！', '今度は負けません！'],
  revok: ['復讐成功です！いやー、スッキリしました！', '覚えてました！リベンジ成功です！'],
  revng: ['くっ…また負けました…次こそは！', 'まだ覚えきれてないですね…'],
  heal: ['ありがとうございます、助かります！', '回復！ありがたいです！', 'これでまだ戦えます！'],
  pinch: ['ちょっと待ってください、これヤバいです…！', 'HPが…！ここからが本番です！', 'ピンチです！でも、あきらめません！'],
  chance: ['きましたね〜！チャンスです！', 'チャンス到来です！ここは決めたい！'],
  rare: ['えっ、金色！？これはレアですよみなさん！', 'レアです！絶対に倒したいと思います！'],
  clear: ['いやー、楽しかったです！見てくださってありがとうございました！', 'クリアです！いい勉強になりました！', 'やりました！次のステージもいきたいと思います！'],
  star3: ['完璧です！これは自分で自分をほめたいと思います！', 'ノーミスです！今日は冴えてますね〜！', '★3！これは最高の結果です！'],
  lose: ['くやしい〜！またリベンジしたいと思います！', '負けました…でも、問題は覚えました！', '今回は相手が上でした…出直してきます！'],
  zukan: ['新しい敵、図鑑に入りました！コンプリート目指していきたいと思います！', '図鑑がまた1ページ増えました！'],
  gacha3: ['出たー!出た!出たぁ…', 'きたーっ！★★★です！'],
  gacha4: ['ちょっと待ってください…虹色です！！出たーーー！！', 'え、虹！？これはヤバいです！！'],
  gacha1: ['まあ…こういう日もありますよね', '次こそは出ると思います！'],
  goal: ['目標達成です！ごほうび、ありがたくいただきます！', '達成です！コツコツが大事ですね〜！'],
  rename: ['はい、名前を変えてみました！', '新しい名前、気に入ってます！'],
};

// 敵（バグ）は enemies.js
// 難易度（周回用）：ノーマル → ハード → ゲキムズ
const DIFF = [
  { name: 'ノーマル', tag: '', hp: 1, atk: 1, time: 1, rew: 1 },
  { name: 'ハード', tag: '🔥', hp: 1.6, atk: 1.5, time: 0.85, rew: 1.8 },
  { name: 'ゲキムズ', tag: '💀', hp: 2.5, atk: 2.2, time: 0.7, rew: 3 },
];
// デイリー・ウィークリー目標
const DAILY = [
  { id: 'stage', name: 'ステージを3回クリア', n: 3, coins: 60, food: 1 },
  { id: 'zako', name: '雑魚を10体たおす', n: 10, coins: 60, food: 1 },
  { id: 'correct', name: 'バトルで20問正解', n: 20, coins: 60, food: 1 },
];
const WEEKLY = [
  { id: 'boss', name: 'ボスを5回たおす', n: 5, coins: 300, food: 3 },
  { id: 'stage', name: 'ステージを20回クリア', n: 20, coins: 300, food: 3 },
  { id: 'star3', name: '★3を5回とる', n: 5, coins: 300, food: 3 },
  { id: 'hard', name: 'ハード以上を3回クリア', n: 3, coins: 300, food: 3 },
];
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayKey = () => ymd(new Date());
const weekKey = () => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return ymd(d); }; // 月曜はじまり
// 図鑑：科目ごとの全部の敵 [{key,name,icon,desc,kind,lec}]
function allEnemies(subj, showHidden = true) {
  const E = ENEMIES[subj], out = [];
  for (const [k, b] of Object.entries(E.boss)) out.push({ kind: 'boss', lec: k, name: b[0], icon: b[1], desc: b[2] });
  for (const [k, zs] of Object.entries(E.lec)) for (const z of zs) out.push({ kind: 'lec', lec: k, name: z[0], icon: z[1], desc: z[2] });
  for (const [k, sts] of Object.entries(STAGE[subj] || {})) sts.forEach((tri, si) => tri.forEach((z, zi) => out.push({ kind: zi === 2 ? 'srare' : 'lec', lec: k, stage: si + 1, name: z[0], icon: z[1], desc: z[2] })));
  for (const z of E.common) out.push({ kind: 'common', name: z[0], icon: z[1], desc: z[2] });
  out.push({ kind: 'rare', name: E.rare[0], icon: E.rare[1], desc: E.rare[2] });
  if (!MID[subj]?.hidden || showHidden) for (const f of midFoes(subj)) if (!f.rush) out.push({ kind: 'mid', name: f.name, icon: f.icon, desc: f.desc });
  if (LAST[subj]) out.push({ kind: 'last', name: LAST[subj].title, icon: LAST_ART[LAST[subj].art], desc: LAST[subj].desc });
  return out.map((x) => ({ ...x, key: `${subj}|${x.name}` }));
}

/* ---------- 計算 ---------- */
const needExp = (lv) => lv * 50;
// 1エリア＝雑魚ステージ＋ボス。TOEIC（リスニング・リーディング）だけ雑魚ステージ4つ、ほかは2つ
const nsOf = (subj) => (/^toeic/.test(subj) ? 4 : subj === 'taiyo' ? 3 : 2); // 太陽系は1回3ステージ（★の合計を冥王星の248年に届かせるため）
const bossOf = (subj) => nsOf(subj) + 1;
const nodesOf = (subj) => Array.from({ length: bossOf(subj) }, (_, i) => i + 1);
const statOf = (base, lv) => Math.round(base * (1 + (lv - 1) * 0.12));
const SUBJ = [['ccpp', 'C/C++'], ['db', 'DB'], ['sd', '設計'], ['toeicL', 'TOEIC L'], ['toeic', 'TOEIC R'], ['menkyo', '免許'], ['uchu', '宇宙'], ['taiyo', '太陽系'], ['kyoryu', '恐竜'], ['doku', '毒と兵器'], ['taisen', '世界大戦'], ['shinwa', '世界の神話']];
// 冒険の章（科目ごと）
const CHAPTERS = [
  { id: 'ccpp', name: 'C/C++プログラミング', sub: 'コンパイルの森', color: '#2563eb' },
  { id: 'db', name: 'データベース', sub: 'テーブルの谷', color: '#0f766e' },
  { id: 'sd', name: 'ソフトウェア設計', sub: '設計図の塔', color: '#7c3aed' },
  { id: 'toeicL', name: 'TOEIC リスニング', sub: 'ききとりの灯台', color: '#0284c7' },
  { id: 'toeic', name: 'TOEIC リーディング', sub: 'ことばの港町', color: '#ea580c' },
  { id: 'menkyo', name: '普通免許（学科）', sub: 'ドライブの街道', color: '#16a34a' },
  { id: 'uchu', name: '宇宙知識', sub: '星くずの航路', color: '#4338ca' },
  { id: 'taiyo', name: '太陽系', sub: '惑星めぐりの軌道', color: '#ea580c' },
  // エクストラ章：最初から遊べる。章の一覧で「本編」「エクストラ」を切り替える。敵の強さは回ごとに本編の章1つぶんずつ上がる
  { id: 'kyoryu', name: '恐竜・古生物', sub: '太古の地層の谷', color: '#65a30d', extra: true },
  { id: 'doku', name: '毒と兵器', sub: '禁忌の兵器庫', color: '#7e22ce', extra: true },
  { id: 'taisen', name: '世界大戦', sub: '鉄と炎の戦線', color: '#9f1239', extra: true },
  { id: 'shinwa', name: '世界の神話', sub: '神々の黄昏の大地', color: '#b45309', extra: true },
];
const MAIN_CH = CHAPTERS.filter((c) => !c.extra), EXTRA_CH = CHAPTERS.filter((c) => c.extra);
// エクストラ章のゲキムズ：本編クリア後のさらに先（推奨 Lv.150〜ラスボス Lv.200）。敵の強さを×EX_GEKI、推奨レベルを表示
const EX_GEKI = 1.9;
const exRec = (subj, d, ci, last = false) => (CHAPTERS.find((c) => c.id === subj)?.extra && d === 2 ? (last ? 200 : 150 + Math.round((ci * 50) / 7 / 5) * 5) : 0);
const recHTML = (lv) => (lv ? `<p class="rp-rec">推奨 <b>Lv.${lv}</b></p>` : '');
const chNo = (id) => { const c = CHAPTERS.find((x) => x.id === id); if (!c) return ''; return c.extra ? `EX${EXTRA_CH.indexOf(c) + 1}` : `第${MAIN_CH.indexOf(c) + 1}章`; };
// 章の★集めの報酬（★はノーマル・ハード・ゲキムズで別々に数え、難易度ごとに報酬がある。p はその難易度の全部の★に対する割合）
// ハード・ゲキムズはコインが×1.8・×3、称号のかわりに💎。章限定の仲間がかぶったら💎×3
const STAR_REW = [
  { p: 0.1, coins: 300, label: '🪙300' },
  { p: 0.25, food: 5, label: '🌰5' },
  { p: 0.4, ticket: 1, label: '🎟️ガチャチケット' },
  { p: 0.5, char: true, label: '★★★章限定の仲間' },
  { p: 0.65, coins: 1000, label: '🪙1000' },
  { p: 0.8, mat: 1, ticket: 1, label: '💎結晶＋🎟️' },
  { p: 1, title: true, mat: 2, label: '称号＋💎結晶×2' },
];
const CH_TITLE = { ccpp: 'C/C++マスター', db: 'データベースマスター', sd: '設計マスター', toeicL: 'TOEICリスニングマスター', toeic: 'TOEICリーディングマスター', menkyo: '免許マスター', uchu: '宇宙マスター', taiyo: '太陽系マスター', kyoryu: '恐竜マスター', doku: '毒と兵器マスター', taisen: '世界大戦マスター', shinwa: '神話マスター' };
const ALL_TITLE = '秋学期の覇者';
// 中間ボスステージ：範囲の最後の回のボスのあとに出る連戦。★3でクリアすると最後の敵が仲間になる（すべてオリジナル）
const MID = {
  ccpp: { after: '6', title: '線路戦隊ビルドライナー', reward: 'liner', foes: [
    { art: 'red', name: 'ビルドレッド', lec: 1, desc: 'コンパイルを司る赤の戦士。{ } の対応を見ぬく。' },
    { art: 'blue', name: 'ビルドブルー', lec: 2, desc: '変数と型を司る青の戦士。x= で値を入れる。' },
    { art: 'yellow', name: 'ビルドイエロー', lec: 3, desc: 'ループを司る黄の戦士。↻ で何度でもくり返す。' },
    { art: 'green', name: 'ビルドグリーン', lec: 4, desc: '配列を司る緑の戦士。[ ] の添字は0から数える。' },
    { art: 'pink', name: 'ビルドピンク', lec: 6, desc: 'ポインタを司る桃の戦士。*p で指す先を読む。' },
    { art: 'liner', name: 'グランドビルドライナー', final: true, gattai: true, desc: '5人が合体した巨大な列車の戦士。第1〜6回のすべてを使ってくる。' },
  ] },
  db: { after: '7', title: '夜行列車のトラブル', reward: 'yankee', foes: [
    { art: 'ticket', name: '無賃乗車NULL', lec: 3, desc: '切符に何も書いていない（NULL）お化け。= では見つからない。' },
    { art: 'suitcase', name: '荷物ごちゃまぜORDER', lec: 4, desc: '荷物をばらばらに並べるトランク。ORDER BY で並べ直そう。' },
    { art: 'stationmaster', name: '終点の集計駅長', lec: 6, desc: '終点で乗客を GROUP BY でまとめて数える駅長。' },
    { art: 'yankee', name: '隣の部屋のヤンキー', final: true, entry: 'yankee', desc: '夜中にラジカセを鳴らす隣の部屋の住人。第2〜7回のすべてで勝負を挑んでくる。' },
  ] },
  sd: { after: '7', title: '設計図の塔 ボスラッシュ', reward: 'spec', foes: [
    { boss: '1' }, { boss: '2' }, { boss: '4' }, { boss: '5' }, { boss: '6' }, { boss: '7' },
    { art: 'spec', name: '設計竜スペック', final: true, entry: 'spec', desc: '設計図の翼をもつ竜。すべての UML を操る、塔のいちばん上の主。' },
  ] },
};
// 太陽系の隠しボス：太陽系の★（ノーマル・ハード・ゲキムズの合計）を need こ集めると、太陽のさらに外に現れる（248＝冥王星の公転周期の年数）
MID.taiyo = { after: '8', hidden: true, need: 248, hpM: 1.25, atkM: 1.3, title: '冥界の王プルート', reward: 'pluto', foes: [
  { art: 'nix', name: '夜の衛星ニクス', desc: '冥王星の小さな衛星。夜の女神の名をもち、暗闇から問いかけてくる。' },
  { art: 'hydra', name: '九つ首のヒドラ', desc: '冥王星の衛星ヒドラ。首を落としても次の問題がはえてくる。' },
  { art: 'charon', name: '渡し守カロン', desc: '冥王星の半分ほどもある大きな衛星。冥界の川の渡し守。' },
  { art: 'pluto', name: '冥界の王プルート', final: true, desc: '惑星の座を追われ、太陽系の果てで248年に一度の帰還を待っていた冥界の王。ハートの紋章を胸に輝かせる。' },
] };
// 恐竜の章の中間ボス：古生代の回（第1〜4回）のあと。古代の海の王たちの連戦 → 最後にペルム紀末の大量絶滅
MID.kyoryu = { after: '4', title: '古代の海の王たち', reward: 'dunkle', foes: [
  { art: 'anomalo', name: 'アノマロカリス', lec: 3, desc: 'カンブリア紀の海の最強の捕食者。とげのある2本の触手でえものをつかむ。名前は「奇妙なエビ」。' },
  { art: 'dunkleo', name: 'ダンクルオステウス', lec: 3, desc: 'デボン紀の海の王者。頭と胸を骨のよろいでおおい、刃のような骨の板でかみ切る。' },
  { art: 'dying', name: '大絶滅グレート・ダイイング', final: true, entry: 'dying', desc: 'ペルム紀末、海の生き物の9割以上を消し去った史上最大の大量絶滅。シベリアの炎とともに現れる。' },
] };
// 毒と兵器の章の中間ボス：第4回のあと。第一次世界大戦の毒ガスの塹壕 → 条約で封じられた禁忌の兵器庫
MID.doku = { after: '4', title: '毒ガスの塹壕', reward: 'sasatsukan', foes: [
  { art: 'chlorine', name: '黄緑の塩素雲', lec: 2, desc: '1915年、イーペルの戦場を風にのって流れた黄緑の雲。塹壕の底へしずんでいく。' },
  { art: 'trenchghost', name: '塹壕の亡霊兵', lec: 2, desc: '泥と鉄条網の塹壕に取り残された亡霊。古い布マスクをつけている。' },
  { art: 'arsenal', name: '禁忌の兵器庫', final: true, entry: 'arsenal', lec: 3, desc: '条約で封じられた化学兵器をため込む兵器庫の化身。申告も査察もこばみ続けている。' },
] };
// 世界大戦の章の中間ボス：第4回のあと。泥の塹壕 → 深い海 → 国境の要塞線
MID.taisen = { after: '4', title: '鉄と泥の戦線', reward: 'louis', foes: [
  { art: 'mudgeneral', name: '塹壕の泥将軍', lec: 2, desc: '西部戦線の泥から生まれた将軍。鉄条網をマントのようにまとい、塹壕から一歩も動かない。' },
  { art: 'subshadow', name: '深海の潜水艦の影', lec: 2, desc: '海の底から商船をねらう黒い影。潜望鏡の目だけが海面に光る。' },
  { art: 'fortline', name: '鋼鉄の要塞線', final: true, entry: 'fortline', lec: 4, desc: '国境に何百kmも築かれたコンクリートと鋼鉄の要塞線の化身。正面からはびくともしない。' },
] };
// 世界の神話の章の中間ボス：第4回（エジプト神話）のあと。冥界の入口 → なぞかけ → 夜の大蛇
MID.shinwa = { after: '4', title: '冥界の審判', reward: 'kyubi', foes: [
  { art: 'anubis', name: '冥界の番人アヌビス', lec: 4, desc: 'ジャッカルの頭をもつ冥界の番人。天秤の片方に心臓をのせ、真理の羽根と比べる。' },
  { art: 'sphinx', name: 'なぞかけスフィンクス', lec: 2, desc: 'ライオンの体と人の頭をもつ番人。なぞに答えられない者は先へ通さない。' },
  { art: 'apophis', name: '混沌の大蛇アポピス', final: true, entry: 'apophis', lec: 4, desc: '毎晩、太陽の船を飲みこもうとする混沌の大蛇。冥界の闇の底からとぐろを巻いて現れる。' },
] };
const midFoes = (subj) => (MID[subj]?.foes || []).map((f) => (f.boss ? { name: ENEMIES[subj].boss[f.boss][0], icon: ENEMIES[subj].boss[f.boss][1], lec: +f.boss, desc: ENEMIES[subj].boss[f.boss][2], rush: true } : { ...f, icon: MID_ART[f.art] }));
// ラスボス：章の最後のエリアのボスを倒すと出る3形態の連戦。hpM・atkM は強さの倍率。★3でクリアすると★★★★の仲間に（すべてオリジナル）
const LAST = {
  db: { title: 'デッドロック双頭竜', art: 'deadlock', hpM: 1.2, atkM: 1.75, reward: 'soutouryu', crown: 'データベースの覇者', desc: '2つの頭がそれぞれ相手のロックをにぎったまま、ゆずり合わずに動かなくなった竜。SELECT の頭と JOIN の頭をもつ。', phases: [
    { name: '双頭竜〔SELECTの頭〕', lecs: [2, 3, 4, 5], timeCut: true, tip: 'まちがえるとロック待ちで制限時間が減る' },
    { name: '双頭竜〔JOINの頭〕', lecs: [6, 7, 8, 9], flare: true, tip: 'まちがえ続けると反撃がどんどん強くなる' },
    { name: 'デッドロック双頭竜', lecs: [10, 11, 12], twin: true, chain: true, final: true, tip: '頭が2つ。片方だけ削るとロックされ、倒しても復活する。交互に削れ。3問続けて正解すると大ダメージ' },
  ] },
  sd: { title: 'UMLキメラ', art: 'chimera', hpM: 1.05, atkM: 1.3, reward: 'umlchimera', crown: '設計の覇者', desc: '8つの図が1つに合体した獣。構造の頭・ふるまいの頭・設計の頭をもち、どの図で攻めても形を変える。', phases: [
    { name: 'UMLキメラ〔構造の頭〕', lecs: [1, 2, 4, 5], timeCut: true, tip: 'まちがえると図が組み変わり、制限時間が減る' },
    { name: 'UMLキメラ〔ふるまいの頭〕', lecs: [6, 7, 8, 9], flare: true, tip: 'まちがえ続けると反撃がどんどん強くなる' },
    { name: 'UMLキメラ〔設計の頭〕', lecs: [10, 11, 12], dark: true, chain: true, final: true, tip: '画面が暗く、問題文が少しずつしか見えない。3問続けて正解すると大ダメージ' },
  ] },
  toeicL: { title: '雑音王ノイズキング', art: 'noise', hpM: 1.3, atkM: 2.0, reward: 'noiseking', crown: 'TOEICリスニングの覇者', desc: '大音量で英語をかき消す、スピーカーの体の王。', phases: [
    { name: '雑音王ノイズキング', lecs: [1, 2], noScript: true, tip: 'スクリプトは使えない' },
    { name: 'ノイズキング〔雑音モード〕', lecs: [1, 2], noScript: true, fast: true, tip: '読み上げが速く、再生は2回まで' },
    { name: 'ノイズキング〔最終形態〕', lecs: [3, 4], noScript: true, timeCut: true, final: true, tip: 'まちがえると次の制限時間が減る' },
  ] },
  toeic: { title: '千ページの魔導書', art: 'tome', hpM: 1.2, atkM: 1.8, reward: 'tome', crown: 'TOEICリーディングの覇者', desc: '空中に浮かぶ分厚い本の魔物。ページの中に読む者を閉じこめる。', phases: [
    { name: '千ページの魔導書', lecs: [1, 2, 3], short: true, tip: 'Part 5 の連打。制限時間が短い' },
    { name: '魔導書〔長文の章〕', lecs: [6], chain: true, tip: '3問続けて正解すると大ダメージ' },
    { name: '魔導書〔最終章〕', lecs: [7], bookmark: true, final: true, tip: '正解で「しおり」。3つで本を閉じる' },
  ] },
  menkyo: { title: '暴走王ノーライセンス', art: 'biker', hpM: 1.1, atkM: 1.6, reward: 'police', crown: '免許の覇者', desc: 'ルールを無視して走り回る暴走バイクの王。', phases: [
    { name: '暴走王〔仮免の試練〕', lecs: [1, 2, 3, 4], exam10: true, tip: '5問で4問以上正解しないと回復される' },
    { name: '暴走王〔本免の試練〕', lecs: [5, 6], tip: '本免の範囲' },
    { name: '暴走王ノーライセンス', lecs: [7], double: true, final: true, tip: '危険予測。正解でダメージ2倍' },
  ] },
  uchu: { title: '事象の地平線王ホライズン', art: 'horizon', hpM: 1.15, atkM: 1.7, reward: 'horizon', crown: '宇宙の覇者', desc: '星も光も飲みこむブラックホールの王。近づくほど時間がゆがむ。', phases: [
    { name: 'ホライズン〔降着円盤〕', lecs: [1, 2], gravity: true, tip: '重力で、問題ごとに制限時間が縮んでいく' },
    { name: 'ホライズン〔重力レンズ〕', lecs: [3, 4], gravity: true, timeCut: true, tip: '時間が縮み、まちがえるとさらに減る' },
    { name: '事象の地平線王ホライズン', lecs: [5, 6], gravity: true, chain: true, final: true, tip: '時間が縮み続ける。3問続けて正解すると大ダメージ' },
  ] },
  taiyo: { title: '灼熱王ソル', art: 'sol', hpM: 1.2, atkM: 1.75, reward: 'sol', crown: '太陽系の覇者', desc: '太陽系のすべての惑星をしたがえる、燃えさかる恒星の王。中心は約1600万℃。', phases: [
    { name: '灼熱王ソル〔黒点〕', lecs: [1, 2, 3], timeCut: true, tip: 'まちがえると黒点が広がり、制限時間が減る' },
    { name: '灼熱王ソル〔太陽フレア〕', lecs: [4, 5, 6], flare: true, tip: 'まちがえ続けるとフレアで反撃がどんどん強くなる' },
    { name: '灼熱王ソル〔コロナ質量放出〕', lecs: [7, 8], flare: true, chain: true, final: true, tip: 'フレアが続く。3問続けて正解すると大ダメージ' },
  ] },
  kyoryu: { title: '隕石王チクシュルーブ', art: 'chicx', hpM: 1.2, atkM: 1.75, reward: 'tyranno', crown: '恐竜の覇者', desc: '6600万年前、メキシコのユカタン半島に落ちた直径約10kmの小惑星の化身。恐竜の時代を終わらせた。', phases: [
    { name: '隕石王〔大気圏突入〕', lecs: [1, 2, 3, 4], timeCut: true, tip: 'まちがえると火球が迫り、制限時間が減る' },
    { name: '隕石王〔衝突〕', lecs: [5, 6, 7], flare: true, tip: 'まちがえ続けると津波で反撃がどんどん強くなる' },
    { name: '隕石王〔衝突の冬〕', lecs: [7, 8], dark: true, chain: true, final: true, tip: '画面が暗く、問題文が少しずつしか見えない。3問続けて正解すると大ダメージ' },
  ] },
  doku: { title: '毒の女王ベラドンナ', art: 'bella', hpM: 1.2, atkM: 1.75, reward: 'ace', crown: '毒と兵器の覇者', desc: '「美しい女性」の名をもつ毒草の女王。毒と兵器の歴史をその身にまとう。', phases: [
    { name: '毒の女王〔ナス科の花〕', lecs: [1, 2, 3, 4], poison: true, tip: 'まちがえると毒がたまり、毎問HPが減る' },
    { name: '毒の女王〔毒の霧〕', lecs: [5, 6], poison: true, timeCut: true, tip: '毒が続く。まちがえると霧で制限時間も減る' },
    { name: '毒の女王ベラドンナ', lecs: [7, 8], poison: true, chain: true, final: true, tip: '毒が続く。3問続けて正解すると大ダメージ' },
  ] },
  taisen: { title: '戦火の化身', art: 'senka', hpM: 1.2, atkM: 1.75, reward: 'elza', crown: '歴史の証人', desc: '二つの世界大戦の炎から生まれた、戦争そのものの化身。塹壕の泥と空襲の炎と焦土の灰をまとう。', phases: [
    { name: '戦火の化身〔塹壕の戦火〕', lecs: [1, 2, 3], timeCut: true, tip: 'まちがえると砲撃で制限時間が減る' },
    { name: '戦火の化身〔電撃と空襲〕', lecs: [4, 5, 6], flare: true, tip: 'まちがえ続けると空襲で反撃がどんどん強くなる' },
    { name: '戦火の化身〔焦土〕', lecs: [7, 8], dark: true, chain: true, final: true, tip: '画面が暗く、問題文が少しずつしか見えない。3問続けて正解すると大ダメージ' },
  ] },
  shinwa: { title: '終末ラグナロク', art: 'ragnarok', hpM: 1.2, atkM: 1.75, reward: 'phoenix', crown: '神話の覇者', desc: '神々と巨人の最後の戦いそのものが姿になった、世界の終わりの化身。狼の牙と炎の剣と大洪水をまとう。', phases: [
    { name: 'ラグナロク〔フェンリルの牙〕', lecs: [1, 2, 3], timeCut: true, tip: 'まちがえると遠吠えで制限時間が減る' },
    { name: 'ラグナロク〔スルトの炎〕', lecs: [4, 5, 6], flare: true, tip: 'まちがえ続けると炎で反撃がどんどん強くなる' },
    { name: 'ラグナロク〔大いなる洪水〕', lecs: [7, 8], dark: true, chain: true, final: true, tip: '画面が暗く、問題文が少しずつしか見えない。3問続けて正解すると大ダメージ' },
  ] },
};

export function makeRPG(ctx) {
  const { S, save, openOv, closeOv, body, info, toast, setCleanup, esc, shuffle, rnd, owlSVG, DECKS, addFood, api } = ctx;
  const R = () => {
    if (!S.rpg) S.rpg = { coins: 300, hero: { lv: 1, exp: 0 }, owned: { owl: S.owl || { lv: 1, exp: 0 } }, party: ['owl'], clear: {}, subj: 'ccpp', pulls: 0 };
    const r = S.rpg;
    if (S.owl && r.owned.owl !== S.owl) r.owned.owl = S.owl; // フクロウはホームと共通
    if (!r.heroName) r.heroName = '主人公';
    if (S.rpgTickets) { r.tickets = (r.tickets || 0) + S.rpgTickets; S.rpgTickets = 0; } // 本編の連続学習のごほうび
    if (!r.sound) r.sound = 'silent'; // 'silent' | 'bgm'（講義中に使うので最初はサイレント）
    if (!r.stars) { r.stars = {}; for (const id of Object.keys(r.clear)) r.stars[`${id}#0`] = 1; } // 前のデータのクリアは★1から
    if (!r.zukan) r.zukan = {};
    if (r.titles?.includes('TOEICマスター')) r.titles = r.titles.map((t) => (t === 'TOEICマスター' ? 'TOEICリーディングマスター' : t)); // TOEIC をリスニングとリーディングに分けた
    if (!r.st5) { // 前のデータ：TOEIC のボスは3番目だった → 5番目に移す
      const mv = (o) => { for (const key of Object.keys(o)) { const m = key.match(/^(toeic)-(\d+)-3(#\d)?$/); if (m) { o[`${m[1]}-${m[2]}-${bossOf(m[1])}${m[3] || ''}`] = o[key]; delete o[key]; } } };
      mv(r.clear); mv(r.stars); r.st5 = 1;
    }
    if (!r.wmiss) r.wmiss = {}; // 冒険の単語4択で間違えた単語（復讐の対象）
    if (!r.rev) r.rev = { n: 0, log: [] }; // 晴らした恨み
    if (r.heroLb === undefined) { r.heroLb = Math.max(0, Math.ceil((r.hero.lv - 50) / MAT.plus)); r.mats = r.mats || 0; r.heroSkill = 0; }
    // かぶりの上限開放：★★★★だけ+5（ほかは+1のまま）。前のぶんも★★★★だけ5倍
    const gachaOf = (id, rar) => CHARS[id] && !CHARS[id].limited && (rar ? CHARS[id].rar === 4 : CHARS[id].rar !== 4);
    if (r.lbv5 && !r.lbfix) { for (const [id, o] of Object.entries(r.owned)) if (o.lb && gachaOf(id, false)) o.lb = Math.round(o.lb / 5); r.lbfix = 1; } // v4.21.0 で★★★★以外も5倍にしてしまったぶんを戻す
    if (!r.lbv5) { for (const [id, o] of Object.entries(r.owned)) if (o.lb && gachaOf(id, true)) o.lb *= 5; r.lbv5 = 1; r.lbfix = 1; }
    if (!r.lbv10) { for (const [id, o] of Object.entries(r.owned)) if (o.lb && gachaOf(id, true)) o.lb *= 2; r.lbv10 = 1; } // v4.25.0：★★★★のかぶりを+5→+10に。前のぶんも2倍
    if (!r.joinv1) { // v4.28.0：すでに仲間になっている報酬の仲間（★集め・中間ボス・ラスボス）も、主人公と同じレベルまで上げる
      const hl = Math.min(LV_MAX, r.hero?.lv || 1);
      for (const [id, o] of Object.entries(r.owned)) { const c = CHARS[id]; if (c?.limited && (o.lv || 1) < hl) { o.lv = hl; o.exp = 0; o.lb = Math.max(o.lb || 0, hl - (RCAP[c.rar] || 50)); } }
      r.joinv1 = 1;
    }
    if (!r.capv) { for (const [id, o] of Object.entries(r.owned)) { const b = RCAP[CHARS[id]?.rar] || 99; o.lb = Math.max(o.lb || 0, o.lv - b); } r.capv = 1; } // 前のデータで上限を超えている分は限界突破あつかい
    return r;
  };
  bgm.setEnabled(R().sound === 'bgm');
  let lectures = null; // { ccpp: {1:'第1回 …'}, … }
  // 本編との連動：今日、本編でその回を5問以上正解 → 冒険のその回（雑魚・ボス）で攻撃×1.2
  const LEC_NEED = 5, LEC_BONUS = 1.2;
  const lecDone = (subj, lec) => {
    try { const t = JSON.parse(localStorage.getItem('oretachi:v1') || '{}').lecToday, d = new Date(); const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      return t && t.d === k ? t[subj]?.[lec] || 0 : 0; } catch { return 0; }
  };
  const lecBonus = (subj, lec) => (lecDone(subj, lec) >= LEC_NEED ? LEC_BONUS : 1);
  const heroName = () => R().heroName;
  // 主人公のスキン（レベル50ごとに増える。編成の主人公の詳細で着替える）
  const HERO_SKINS = [{ lv: 1, name: 'いつもの', src: 'icons/icon-192.png' }, { lv: 50, name: 'レッドスーツ', src: 'icons/hero-lv50.svg' }, { lv: 100, name: 'コントローラー', src: 'icons/hero-lv100.svg' }, { lv: 150, name: 'ボーダー', src: 'icons/hero-lv150.svg' }]; // src: null は準備中（絵が来たら入れる）
  const heroSrc = () => { const r = R(), k = HERO_SKINS[r.heroSkin || 0]; return k && k.src && r.hero.lv >= k.lv ? k.src : HERO_SKINS[0].src; };

  const iconHTML = (id, cls = '') => {
    if (id === 'hero') return `<img class="rp-face ${cls}" src="${heroSrc()}" alt="">`;
    const c = CHARS[id];
    if (CHAR_ART[id]) return `<span class="rp-face rp-artf ${cls}">${CHAR_ART[id]}</span>`; // オリジナルイラスト（章限定の仲間）
    return c.icon === 'owl' ? `<span class="rp-face rp-owl ${cls}">${owlSVG(2)}</span>` : `<span class="rp-face rp-emo ${cls}">${c.icon}</span>`;
  };
  const member = (id) => {
    const r = R();
    if (id === 'hero') { const k = [50, 100, 150].filter((l) => r.hero.lv >= l).length; // Lv.50・100・150 で段階的に強くなる
      return { id, name: heroName(), lv: r.hero.lv, hp: Math.round(statOf(HERO.hp, r.hero.lv) * HERO_UP.hp ** k), atk: Math.round(statOf(HERO.atk, r.hero.lv) * HERO_UP.atk ** k), skill: HERO_SKILLS[r.heroSkill || 0] || HERO.skill, subj: null }; }
    const c = CHARS[id], o = r.owned[id];
    return { id, name: c.name, lv: o.lv, hp: c.fixHp ? c.hp : statOf(c.hp, o.lv), atk: statOf(c.atk, o.lv), skill: c.skill, subj: c.subj, rar: c.rar, bonus: c.bonus };
  };
  const team = () => ['hero', ...R().party.filter((id) => R().owned[id])].map(member);
  // レベル上限（どれも Lv.300 まで）
  const capOf = (id) => Math.min(LV_MAX, id === 'hero' ? 50 + (R().heroLb || 0) * MAT.plus : (RCAP[CHARS[id].rar] || 50) + (R().owned[id]?.lb || 0));
  // 経験値を足す（上限で止まる）。上がったレベル数を返す
  function addExp(id, o, n) {
    const cap = capOf(id); let ups = 0;
    if (o.lv >= cap) { o.exp = 0; return 0; }
    o.exp += n;
    while (o.exp >= needExp(o.lv) && o.lv < cap) { o.exp -= needExp(o.lv); o.lv++; ups++; }
    if (o.lv >= cap) o.exp = 0;
    return ups;
  }
  // 戦闘力：HP÷2 ＋ 攻撃×5（今の科目が得意なら×1.5、全科目なら×1.2）＋ スキルの強さ
  const SKW = { dmg: 25, heal: 120, time: 5, guard: 18, hint: 50, healguard: 160, charge: 90, nuke: 32, stardust: 30, native: 45, speedread: 40, traffic: 45, horizon: 40, chaos: 70, harmony: 160, belt: 40, coin: 6, reflect: 40, drain: 32, memory: 45, roots: 40, halfcharge: 75, weaken: 12, dot: 30, revive: 55, expup: 8, shield: 30, rollback: 50, copy: 40, poly: 35, triple: 30, homeo: 45, inertia: 40, solar: 70, charon: 40, pinball: 45, horns: 38, crush: 38, tyrant: 45, decon: 150, inspect: 15, stealth: 32, evolve: 180, fossil: 20, extinct: 14, antidote: 130, deter: 14, treaty: 20, scoop: 40, decode: 38, peace: 30, mobilize: 90, supply: 14, armistice: 20, valkyrie: 110, bewitch: 14, rebirth: 30, thunder: 34, allknow: 30, feather: 34, twinbite: 34, chimera: 40 };
  function power(id, subj = R().subj) {
    const m = member(id), k = m.skill;
    const bonus = m.bonus ? m.bonus[subj] ?? m.bonus.other : subjHit(m.subj, subj) ? 1.3 : m.subj === 'all' ? 1.2 : 1;
    const sk = (k.kind === 'hint' ? SKW.hint : SKW[k.kind] * k.pow) * (3 / k.cost) * (1 + (m.lv - 1) * 0.05);
    return Math.round(m.hp / 2 + m.atk * 5 * bonus + sk);
  }
  const teamPower = (subj) => team().reduce((a, x) => a + power(x.id, subj), 0);
  const SUBJNAME = (k) => (SUBJ.find((x) => x[0] === k) || [k, k])[1];
  // 自動編成：今の科目で戦闘力の高い順に3人
  function autoParty(subj = R().subj, fitFirst = false) {
    const r = R(), fit = (id) => { const c = CHARS[id]; return subjHit(c.subj, subj) || (c.bonus?.[subj] || 0) > 1 ? 1 : 0; };
    r.party = Object.keys(CHARS).filter((id) => r.owned[id]).sort((a, b) => (fitFirst ? fit(b) - fit(a) : 0) || power(b, subj) - power(a, subj)).slice(0, 3);
    save();
  }
  const darkOv = () => document.getElementById('hk-ov')?.classList.add('rp-ov');

  /* ---------- 冒険（ゲーム画面）：下のゲーム用タブで マップ・編成・ガチャ・図鑑・目標 ---------- */
  let gtab = 'map', $m = null, mapView = 'chapters', mapDiff = 0; // マップ：章の一覧 → ステージ（難易度タブ）
  const gachaReady = () => { const r = R(); return (r.tickets || 0) > 0 || (r.shards || 0) >= SHARD_NEED; }; // 無料チケット・欠片の交換
  const revReady = () => ['exp', 'coin'].some((k) => (revDay()[k] || 0) < REV_DAY); // 今日の復讐ステージが残っている
  const GTABS = [['map', '🗺️', 'マップ'], ['gacha', '🎁', 'ガチャ'], ['revenge', '👻', '復讐'], ['zukan', '📖', '図鑑'], ['goals', '🎯', '目標']];
  async function renderQuestTab(m) {
    $m = m;
    if (!lectures) lectures = await api.lectures();
    const canClaim = goalList().some((g) => g.done && !g.got);
    m.innerHTML = `<div id="rp-page"></div>
      <nav class="rp-gnav">${GTABS.map(([k, i, n]) => `<button data-gtab="${k}" class="${k === gtab ? 'on' : ''}"><span class="i">${i}</span>${n}${(k === 'goals' && canClaim) || (k === 'gacha' && gachaReady()) || (k === 'revenge' && revReady()) ? '<em class="rp-dot"></em>' : ''}</button>`).join('')}</nav>`;
    m.onclick = (e) => {
      const b = e.target.closest('[data-gtab]'); if (!b) return;
      bgm.sfx('tap'); gtab = b.dataset.gtab; renderQuestTab(m);
    };
    // 編成は戦闘力の右のボタンから開く（下のタブには置かない）
    if (!m._partyH) { m._partyH = true; m.addEventListener('click', (e) => { if (e.target.closest('[data-party]')) { e.stopPropagation(); bgm.sfx('tap'); gtab = 'party'; renderQuestTab($m); } }, true); } // 1回だけつける（前は描きなおすたびに増えて音が何重にも鳴っていた）
    const pg = m.querySelector('#rp-page');
    window.scrollTo(0, 0);
    if (gtab === 'map') (mapView === 'chapters' ? renderChapters(pg) : renderMap(pg));
    else if (gtab === 'party') openParty(pg);
    else if (gtab === 'gacha') openGacha(pg);
    else if (gtab === 'zukan') renderZukan(pg);
    else if (gtab === 'revenge') renderRevenge(pg);
    else renderGoals(pg);
    bgm.play('map');
  }
  const starsOf = (id) => [0, 1, 2].map((d) => R().stars[`${id}#${d}`] || 0);
  const starTxt = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
  // 章の★：[集めた数, 全部の数]
  const rewKey = (cid, d) => (d ? `${cid}#${d}` : cid); // ノーマルは前からのキーのまま
  const rewOf = (rw, d) => (!d ? rw : { ...rw, coins: rw.coins ? Math.round(rw.coins * DIFF[d].rew) : 0, title: false, mat: rw.title ? 3 : rw.mat, label: rw.title ? '💎結晶×3' : rw.coins ? `🪙${Math.round(rw.coins * DIFF[d].rew)}` : rw.label });
  // 隠しボスは、現れるまで存在ごとかくす（マップ・図鑑・仲間一覧に出さない）
  // 報酬の仲間は主人公と同じレベルで仲間になる（上限が足りないぶんは上限開放を付けておく）
  function joinAt(id) { const lv = Math.max(1, Math.min(LV_MAX, R().hero.lv)), base = RCAP[CHARS[id].rar] || 50; return { lv, exp: 0, lb: Math.max(0, lv - base) }; }
  function hiddenKnown(sj) { const M = MID[sj]; if (!M?.hidden) return true; const r = R(); return !!r.owned[M.reward] || !!r.zukan?.[`${sj}|${M.foes[M.foes.length - 1].name}`] || chStars(sj)[0] >= M.need; }
  const secretChar = (id) => { const sj = Object.keys(MID).find((k) => MID[k].hidden && MID[k].reward === id); return !!sj && !hiddenKnown(sj); };
  const visibleChars = () => Object.keys(CHARS).filter((id) => !secretChar(id));
  function chStars(cid, d = null) { // d を指定するとその難易度だけ
    const r = R(), lecs = Object.keys(lectures[cid] || {});
    let got = 0;
    const ds = d == null ? [0, 1, 2] : [d];
    for (const k of lecs) for (const n of nodesOf(cid)) for (const x of ds) got += r.stars[`${cid}-${k}-${n}#${x}`] || 0;
    return [got, lecs.length * nodesOf(cid).length * 3 * ds.length];
  }
  const need = (rw, tot) => Math.ceil(tot * rw.p);
  const claimable = (cid) => [0, 1, 2].some((d) => { const [g, t] = chStars(cid, d), c = R().chRew?.[rewKey(cid, d)] || {}; return STAR_REW.some((rw, i) => !c[i] && g >= need(rw, t)); });
  function claimStar(cid, i, d = 0) {
    const r = R(), rw = rewOf(STAR_REW[i], d), [g, t] = chStars(cid, d), key = rewKey(cid, d);
    r.chRew = r.chRew || {}; r.chRew[key] = r.chRew[key] || {};
    if (r.chRew[key][i] || g < need(rw, t)) return;
    r.chRew[key][i] = 1;
    const got = [];
    if (rw.coins) { r.coins += rw.coins; got.push(`🪙${rw.coins}`); }
    if (rw.food) { addFood(rw.food); got.push(`🌰${rw.food}`); }
    if (rw.ticket) { r.tickets = (r.tickets || 0) + rw.ticket; got.push('🎟️ガチャチケット'); }
    if (rw.mat) { r.mats = (r.mats || 0) + rw.mat; got.push(`${MAT.icon}${MAT.name}`); }
    if (rw.char) { const id = Object.keys(CHARS).find((x) => CHARS[x].limited === cid); if (id && r.owned[id]) { r.mats = (r.mats || 0) + 3; got.push(`${CHARS[id].name}はもういるので ${MAT.icon}×3`); } else if (id) { r.owned[id] = joinAt(id); if (r.party.length < 3) r.party.push(id); got.push(`★★★${CHARS[id].name}（Lv.${r.owned[id].lv}）`); } } // 主人公と同じレベルで仲間になる
    if (rw.title) { r.titles = [...new Set([...(r.titles || []), CH_TITLE[cid]])]; if (MAIN_CH.every((c) => r.titles.includes(CH_TITLE[c.id])) && !r.titles.includes(ALL_TITLE)) r.titles.push(ALL_TITLE); /* 秋学期の覇者は本編の章だけで決まる */ got.push(`称号「${CH_TITLE[cid]}」`); }
    save(); ctx.renderTop?.(); bgm.sfx(rw.char ? 'rare' : 'win');
    toast(`★の報酬：${got.join('・')} をゲット！`);
  }
  const heroTitles = () => { const r = R(), t = r.titles || [], sel = (r.titleSel || []).filter((x) => t.includes(x)); return sel.length ? sel : t.length ? [t.includes(ALL_TITLE) ? ALL_TITLE : t[t.length - 1]] : []; }; // 選んだ称号（3個まで）。選んでいなければ最新の1つ
  const heroTitle = () => heroTitles()[0] || '';
  // 章のバナーのふち：★30%で銀、60%で金、100%で虹
  const frameOf = (cid) => { const [g, t] = chStars(cid), x = t ? g / t : 0; return x >= 1 ? ' rainbow' : x >= 0.6 ? ' gold' : x >= 0.3 ? ' silver' : ''; };
  // 章の一覧：大きなバナーを縦に並べる。タップでその章のステージ選択へ
  function renderChapters(m) {
    const r = R(), t = team();
    if (r.chTab == null) r.chTab = CHAPTERS.find((c) => c.id === r.subj)?.extra ? 'extra' : 'main';
    const exTab = r.chTab === 'extra';
    m.innerHTML = `
      <div class="rp-chead">
        <img class="rp-heroimg" src="${heroSrc()}" alt="" data-rp="talk">
        <div class="rp-herotxt">${heroTitles().length ? `<span class="rp-titles">${heroTitles().map((x) => `<span class="rp-title">${esc(x)}</span>`).join('')}</span>` : ''}<button class="rp-name" data-rp="rename"><b>${esc(heroName())}</b><span>✏️</span></button>
          <div class="rp-lv">Lv.${r.hero.lv}<span class="rp-exp"><i style="width:${(r.hero.exp / needExp(r.hero.lv)) * 100}%"></i></span></div></div>
        <div class="rp-hudright"><span class="rp-coin">🪙 ${r.coins}</span><span class="rp-powrow"><button class="rp-btn rp-partyb" data-party>👥 編成</button><span class="rp-pow">戦闘力 <b>${teamPower(r.subj).toLocaleString()}</b></span></span></div>
      </div>
      ${(() => { const L = r.lastPlay; if (!L || !lectures[L.subj] || !CHAPTERS.some((c) => c.id === L.subj)) return ''; const lb = L.k === 'mid' ? '中間ボス' : L.k === 'last' ? 'ラスボス' : `${(lectures[L.subj][L.k] || '').match(/^(第\S+?回)/)?.[1] || ''} ${L.n === bossOf(L.subj) ? 'BOSS' : 'STAGE ' + L.n}`; return `<button class="rp-cont" data-cont><span>▶ 続きから</span><b>${chNo(L.subj)} ${esc(SUBJNAME(L.subj))} ・ ${esc(lb)}</b><small>${DIFF[L.d].tag}${DIFF[L.d].name}</small></button>`; })()}
      <h3 class="rp-zsec">章を選ぶ</h3>
      <div class="seg rp-seg rp-chtab" role="group"><button data-chtab="main" aria-pressed="${!exTab}">本編</button><button data-chtab="extra" aria-pressed="${exTab}">エクストラ${EXTRA_CH.some((c) => claimable(c.id)) ? '<em class="rp-dot"></em>' : ''}</button></div>
      ${exTab ? '<p class="rp-tip">エクストラ章は最初から遊べる。後ろの回ほど敵が強い。</p>' : ''}
      <div class="rp-chapters">${(exTab ? EXTRA_CH : MAIN_CH).map((c) => {
        const lecs = Object.keys(lectures[c.id] || {}), total = lecs.length * nodesOf(c.id).length;
        const done = lecs.reduce((a, k) => a + nodesOf(c.id).filter((n) => r.clear[`${c.id}-${k}-${n}`]).length, 0);
        const stars = lecs.reduce((a, k) => a + nodesOf(c.id).reduce((b, n) => b + Math.max(...starsOf(`${c.id}-${k}-${n}`)), 0), 0);
        const boss = ENEMIES[c.id].boss[lecs[lecs.length - 1]] || ['', '👑'];
        const [sg, stt] = chStars(c.id);
        return `<button class="rp-chap${r.subj === c.id ? ' last' : ''}${frameOf(c.id)}" data-chap="${c.id}" style="--c:${c.color}">${claimable(c.id) ? '<em class="rp-dot"></em>' : ''}
          <span class="rp-chno">${chNo(c.id)}</span>
          <span class="rp-chbody"><b>${esc(c.name)}</b><small>${esc(c.sub)} ・ ${lecs.length}エリア</small>
            <span class="rp-chbar"><i style="width:${total ? (done / total) * 100 : 0}%"></i></span>
            <small>クリア ${done}/${total}　<i class="rp-stars">★</i> ${sg}/${stt}${done === total && total ? '　🏆 制覇' : ''}</small>
            <span class="rp-chd">${['N', 'H', 'G'].map((h, d) => `<em class="d${d}">${h} ${lecs.filter((k) => (r.stars[`${c.id}-${k}-${bossOf(c.id)}#${d}`] || 0) > 0).length}/${lecs.length}</em>`).join('')}</span></span>
          <span class="rp-chboss">${boss[1]}</span>
        </button>`;
      }).join('')}</div>
      <p class="rp-tip">章を選ぶと、その章のステージに挑める。</p>`;
    m.onclick = (e) => {
      if (e.target.closest('[data-cont]')) { // 前回のステージへワンタップ（出撃前の画面を開く）
        e.stopPropagation(); bgm.sfx('tap'); const L = R().lastPlay; R().subj = L.subj; mapDiff = L.d; save(); mapView = 'stages'; renderMap(m); window.scrollTo(0, 0);
        if (L.k === 'mid') openMid(m, L.subj); else if (L.k === 'last') openLast(m, L.subj); else openStage(m, L.subj, L.k, L.n); return;
      }
      const tb = e.target.closest('[data-chtab]');
      if (tb) { e.stopPropagation(); bgm.sfx('tap'); R().chTab = tb.dataset.chtab; save(); renderChapters(m); return; }
      const c = e.target.closest('[data-chap]');
      if (c) { e.stopPropagation(); bgm.sfx('tap'); R().subj = c.dataset.chap; save(); mapView = 'stages'; renderMap(m); window.scrollTo(0, 0); return; }
      const b = e.target.closest('[data-rp]'); if (!b) return;
      e.stopPropagation(); bgm.sfx('tap');
      if (b.dataset.rp === 'rename') openRename();
      else if (b.dataset.rp === 'talk') toast(`${heroName()}「${pick(HLINE.map)}」`);
    };
  }
  function renderMap(m) {
    const r = R();
    const t = team();
    const chapters = Object.entries(lectures[r.subj] || {});
    // 下から上へ：各章 章の看板 → ステージ（TOEIC は4つ、ほかは2つ） → ボス
    const rows = [];
    chapters.forEach(([k, v], ci) => {
      const mt = v.match(/^(第\S+?回)\s*(.*)$/) || [null, v, ''];
      rows.push({ kind: 'sign', no: mt[1], title: mt[2], ci });
      nodesOf(r.subj).forEach((n) => { const id = `${r.subj}-${k}-${n}`; rows.push({ kind: 'node', k, n, ci, open: isOpen(r.subj, k, n, ci) && (mapDiff === 0 || (r.stars[`${id}#${mapDiff - 1}`] || 0) > 0), done: (r.stars[`${id}#${mapDiff}`] || 0) > 0 }); });
      if (LAST[r.subj] && ci === chapters.length - 1) { const id = `${r.subj}-last-0`; rows.push({ kind: 'last', k: 'last', n: 0, ci, open: !!r.clear[`${r.subj}-${k}-${bossOf(r.subj)}`] && (mapDiff === 0 || (r.stars[`${id}#${mapDiff - 1}`] || 0) > 0), done: (r.stars[`${id}#${mapDiff}`] || 0) > 0 }); }
      if (MID[r.subj]?.after === String(k) && hiddenKnown(r.subj)) { const id = `${r.subj}-mid-0`; rows.push({ kind: 'mid', k: 'mid', n: 0, ci, open: (MID[r.subj].hidden ? chStars(r.subj)[0] >= MID[r.subj].need : !!r.clear[`${r.subj}-${k}-${bossOf(r.subj)}`]) && (mapDiff === 0 || (r.stars[`${id}#${mapDiff - 1}`] || 0) > 0), done: (r.stars[`${id}#${mapDiff}`] || 0) > 0 }); }
    });
    const nodes = rows.filter((x) => x.kind === 'node');
    const here = nodes.find((x) => x.open && !x.done) || [...nodes].reverse().find((x) => x.open) || nodes[0]; // 難易度を切り替えたら、今挑めるいちばん新しいステージへ
    const RH = { node: 96, sign: 58, mid: 130, last: 160 };
    let y = 40; const pos = [];
    for (let i = 0; i < rows.length; i++) {
      const x = rows[i];
      const h = RH[x.kind];
      pos[i] = { y: y + h / 2, x: x.kind !== 'node' ? 50 : x.n === bossOf(r.subj) ? 50 : x.n % 2 ? 28 : 72 };
      y += h;
    }
    const H = y + 30;
    const Y = (i) => H - pos[i].y; // 下から積む
    const pts = rows.map((x, i) => (x.kind !== 'sign' ? `${pos[i].x},${Y(i)}` : null)).filter(Boolean).join(' ');
    const doneIdx = rows.map((x, i) => (x.kind !== 'sign' && x.done ? i : -1)).filter((i) => i >= 0);
    const lastDone = doneIdx.length ? doneIdx[doneIdx.length - 1] : -1;
    const donePts = rows.slice(0, lastDone + 2).map((x, i) => (x.kind !== 'sign' ? `${pos[i].x},${Y(i)}` : null)).filter(Boolean).join(' ');
    const E = ENEMIES[r.subj];
    m.innerHTML = `
      <div class="rp-hud">
        <div class="rp-hudtop">
          <img class="rp-heroimg" src="${heroSrc()}" alt="" data-rp="talk">
          <div class="rp-herotxt">
            <button class="rp-name" data-rp="rename"><b>${esc(heroName())}</b><span>✏️</span></button>
            <div class="rp-lv">Lv.${r.hero.lv}<span class="rp-exp"><i style="width:${(r.hero.exp / needExp(r.hero.lv)) * 100}%"></i></span></div>
          </div>
          <div class="rp-hudright">
            <span class="rp-coin">🪙 ${r.coins}</span>
            <button class="rp-sound" data-rp="sound" aria-label="音の切り替え">${r.sound === 'bgm' ? '🎵 BGM' : '🔇 サイレント'}</button>
          </div>
        </div>
        <div class="rp-hudparty">
          <div class="rp-faces">${t.map((x) => iconHTML(x.id, 'sm')).join('')}${Array(4 - t.length).fill('<span class="rp-face sm empty">＋</span>').join('')}</div>
          <div class="rp-stat"><span class="rp-powrow"><button class="rp-btn rp-partyb" data-party>👥 編成</button><span class="rp-pow">戦闘力 <b>${teamPower(r.subj).toLocaleString()}</b></span></span><span>HP <b>${t.reduce((a, x) => a + x.hp, 0)}</b>　攻撃 <b>${t.reduce((a, x) => a + x.atk, 0)}</b></span></div>
        </div>
        ${(() => { const ks = Object.keys(lectures[r.subj] || {}), on = ks.filter((k) => lecDone(r.subj, k) >= LEC_NEED).length; return `<button class="rp-studyb${on ? ' on' : ''}" data-rp="study"><span>📚 勉強ボーナス</span><b>${on ? `${on}/${ks.length}回で 攻撃×${LEC_BONUS}` : `まだなし`}</b><small>本編でその回を今日${LEC_NEED}問正解 → その回で攻撃×${LEC_BONUS}</small><i>本編へ ›</i></button>`; })()}
        <button class="rp-chback" data-rp="chapters">‹ 章の一覧<b>${chNo(r.subj)} ${esc((CHAPTERS.find((c) => c.id === r.subj) || {}).name || '')}</b></button>
      </div>
      <div class="rp-dtabs" role="tablist">${DIFF.map((x, i) => `<button data-rp="diff" data-d="${i}" class="d${i}${mapDiff === i ? ' on' : ''}">${x.tag}${x.name}${i ? `<small>報酬×${x.rew}</small>` : ''}</button>`).join('')}</div>
      ${(() => { const [g, t] = chStars(r.subj, mapDiff), c = r.chRew?.[rewKey(r.subj, mapDiff)] || {}; return `<div class="rp-starbar"><div class="rp-sbtrack"><i style="width:${(g / t) * 100}%"></i>${STAR_REW.map((rw0, i) => { const rw = rewOf(rw0, mapDiff); const ok = g >= need(rw, t); return `<button class="rp-chest${c[i] ? ' got' : ok ? ' ready' : ''}" style="left:${rw.p * 100}%" data-rp="chest" data-i="${i}" title="★${need(rw, t)}：${esc(rw.label)}">${c[i] ? '✓' : rw.char ? '🤝' : rw.title ? '👑' : '🎁'}</button>`; }).join('')}</div><span class="rp-sbtxt"><i class="rp-stars">★</i> ${g}/${t}</span></div>`; })()}
      <div class="rp-mapbox" id="rp-mapbox"><div class="rp-map" style="height:${H}px">
        <svg class="rp-road" viewBox="0 0 100 ${H}" preserveAspectRatio="none"><polyline points="${pts}" class="all"/>${donePts ? `<polyline points="${donePts}" class="done"/>` : ''}</svg>
        ${rows.map((x, i) => {
          const top = Y(i);
          if (x.kind === 'sign') { const lb = lecDone(r.subj, chapters[x.ci][0]); return `<div class="rp-sign" style="top:${top}px"><b>${esc(x.no)}</b><span>${esc(x.title)}</span><em class="rp-lecb${lb >= LEC_NEED ? ' on' : ''}" data-rp="lecb" data-n="${lb}" title="今日、本編でこの回を${LEC_NEED}問正解すると、冒険のこの回で攻撃×${LEC_BONUS}">${lb >= LEC_NEED ? `📚×${LEC_BONUS}` : `📚${lb}/${LEC_NEED}`}</em></div>`; }
          if (x.kind === 'last') { const L = LAST[r.subj], sv = starsOf(`${r.subj}-last-0`)[mapDiff]; return `<button class="rp-midspot rp-lastspot${x.done ? ' done' : ''}" style="top:${top}px" data-rp="last" ${x.open ? '' : 'disabled'}>
            <span class="c">${x.open ? LAST_ART[L.art] : '🔒'}</span><b>👑 ラスボス</b><small>${esc(L.title)}${x.done ? ` <i class="rp-stars">${starTxt(sv)}</i>` : ''}</small></button>`; }
          if (x.kind === 'mid') { const M = MID[r.subj], sv = starsOf(`${r.subj}-mid-0`)[mapDiff]; return `<button class="rp-midspot${x.done ? ' done' : ''}" style="top:${top}px" data-rp="mid" ${x.open ? '' : 'disabled'}>
            <span class="c">${x.open ? MID_ART[M.foes[M.foes.length - 1].art] : M.hidden ? '❔' : '🔒'}</span><b>${M.hidden ? (x.open ? '隠しボス' : '？？？') : '中間ボス'}</b><small>${M.hidden && !x.open ? '？？？' : esc(M.title)}${x.done ? ` <i class="rp-stars">${starTxt(sv)}</i>` : ''}</small></button>`; }
          const isHere = x === here;
          const boss = x.n === bossOf(r.subj);
          const sv = starsOf(`${r.subj}-${x.k}-${x.n}`)[mapDiff];
          return `<button class="rp-spot${boss ? ' boss' : ''}${x.done ? ' done' : ''}${isHere ? ' here' : ''}" style="left:${pos[i].x}%;top:${top}px" data-rp="stage" data-k="${x.k}" data-n="${x.n}" ${x.open ? '' : 'disabled'}>
            <span class="c">${!x.open ? '🔒' : boss ? ((ic) => (ic.startsWith('<svg') ? ic : esc(ic)))(E.boss[x.k]?.[1] || '👑') : x.n}</span>
            <small>${boss ? 'BOSS' : 'STAGE ' + x.n}${x.done ? ` <i class="rp-stars">${starTxt(sv)}</i>` : ''}</small>
            ${isHere ? `<img class="rp-me" src="${heroSrc()}" alt="">` : ''}
          </button>`;
        }).join('')}
      </div></div>
      <p class="rp-tip">${mapDiff === 0 ? 'ノーマルでクリアしたステージは、ハード🔥タブで挑戦できる。' : mapDiff === 1 ? 'ハードでクリアしたステージは、ゲキムズ💀タブで挑戦できる。' : 'ゲキムズでは💎覚醒の結晶がたまに手に入る。'}　🎁をタップで★の報酬</p>`;
    m.onclick = (e) => {
      const b = e.target.closest('[data-rp]'); if (!b || b.disabled) return;
      e.stopPropagation();
      const a = b.dataset.rp;
      bgm.sfx('tap');
      if (a === 'subj') { R().subj = b.dataset.k; save(); renderMap(m); }
      else if (a === 'chapters') { mapView = 'chapters'; renderChapters(m); }
      else if (a === 'diff') { mapDiff = +b.dataset.d; renderMap(m); }
      else if (a === 'chest') {
        const i = +b.dataset.i, rw = rewOf(STAR_REW[i], mapDiff), [g, t] = chStars(R().subj, mapDiff);
        if (R().chRew?.[rewKey(R().subj, mapDiff)]?.[i]) toast(`受け取り済み：${rw.label}`);
        else if (g >= need(rw, t)) { claimStar(R().subj, i, mapDiff); renderMap(m); }
        else toast(`★${need(rw, t)} で ${rw.label}（あと ${need(rw, t) - g}）`);
      }
      else if (a === 'rename') openRename();
      else if (a === 'talk') toast(`${heroName()}「${pick(HLINE.map)}」`);
      else if (a === 'study') { location.hash = `#/s/${R().subj}`; }
      else if (a === 'lecb') toast(+b.dataset.n >= LEC_NEED ? `📚 今日、本編でこの回を${LEC_NEED}問以上正解！この回のバトルは攻撃×${LEC_BONUS}（今日だけ）` : `📚 本編でこの回をあと${LEC_NEED - b.dataset.n}問正解すると、今日はこの回のバトルで攻撃×${LEC_BONUS}`);
      else if (a === 'sound') {
        const r2 = R(); r2.sound = r2.sound === 'bgm' ? 'silent' : 'bgm'; save();
        bgm.setEnabled(r2.sound === 'bgm'); ctx.onSound?.();
        if (r2.sound === 'bgm') bgm.play('map');
        toast(r2.sound === 'bgm' ? '🎵 BGMモード：音楽と効果音が鳴る' : '🔇 サイレントモード：音は鳴らない');
        renderMap(m);
      } else if (a === 'stage') openStage(m, R().subj, b.dataset.k, +b.dataset.n);
      else if (a === 'mid') openMid(m, R().subj);
      else if (a === 'last') openLast(m, R().subj);
    };
    // いる場所まで自動でスクロール
    requestAnimationFrame(() => {
      const box = m.querySelector('#rp-mapbox'), here2 = m.querySelector('.rp-spot.here');
      if (box && here2) box.scrollTop = here2.offsetTop - box.clientHeight / 2;
    });
  }

  // ステージをタップ：出てくる敵・難易度・★を見て出撃
  function openStage(m, subj, k, n) {
    const r = R(), id = `${subj}-${k}-${n}`, st = starsOf(id), boss = n === bossOf(subj), E = ENEMIES[subj], d = mapDiff;
    const no = (lectures[subj][k].match(/^(第\S+?回)/) || [lectures[subj][k]])[0];
    const tri = STAGE[subj]?.[k]?.[(n - 1) % 2]; // ステージ専用の敵：1・3 と 2・4 で同じ組
    const foes = boss ? [E.boss[k]] : [...(tri ? tri.slice(0, 2) : []), ...(E.lec[k] || []), ...E.common];
    const seen = (nm) => (r.zukan[`${subj}|${nm}`] || 0) > 0;
    const sh = document.createElement('div'); sh.className = 'rp-sheet';
    sh.innerHTML = `<div class="rp-sheet-in">
        <div class="rp-sheet-h"><b>${esc(no)} ${boss ? 'BOSS' : 'STAGE ' + n}　<span class="rp-dtag d${d}">${DIFF[d].tag}${DIFF[d].name}</span></b><button class="rp-x" data-sx aria-label="閉じる">✕</button></div>
        <div class="rp-sfoes">${foes.slice(0, boss ? 1 : 8).map((f) => `<span class="${seen(f[0]) ? '' : 'unk'}">${seen(f[0]) ? f[1] : '？'}</span>`).join('')}${boss ? '' : '<span class="rare">🌟?</span>'}</div>
        <div class="rp-sbest">この難易度の記録 <i class="rp-stars">${starTxt(st[d])}</i>${d ? `　報酬×${DIFF[d].rew}` : ''}</div>
        ${(() => { const rn = r.runs?.[`${id}#${d}`] || 0; return rn ? `<div class="rp-runs">🔁 ${rn}回クリア済み：次の報酬×${Math.round(Math.max(0.3, 1 - 0.1 * rn) * 100)}%</div>` : ''; })()}
        ${recHTML(exRec(subj, d, Object.keys(lectures[subj]).indexOf(String(k))))}
        ${(() => { const n0 = lecDone(subj, k); return `<p class="rp-sbonus${n0 >= LEC_NEED ? ' on' : ''}">${n0 >= LEC_NEED ? `📚 勉強ボーナス発動中：攻撃×${LEC_BONUS}` : `📚 本編でこの回をあと${LEC_NEED - n0}問正解すると 攻撃×${LEC_BONUS}`}</p>`; })()}
        <p class="rp-starrule">★1 クリア　★2 HPを半分以上残す　★3 ノーミス</p>
        <p class="rp-ssay">${esc(heroName())}「${esc(pick(boss ? HLINE.stageBoss : HLINE.stage))}」</p>
        <button class="rp-btn gold big wide" data-go>出撃！</button></div>`;
    m.appendChild(sh);
    sh.onclick = (e) => {
      e.stopPropagation();
      if (e.target === sh || e.target.closest('[data-sx]')) { sh.remove(); return; }
      if (e.target.closest('[data-go]')) { sh.remove(); startBattle(subj, k, n, d); }
    };
  }

  // 中間ボス：連戦の顔ぶれと、仲間になる条件を見て出撃
  function openMid(m, subj) {
    const r = R(), M = MID[subj], d = mapDiff, st = starsOf(`${subj}-mid-0`), fs = midFoes(subj);
    const seen = (nm) => (r.zukan[`${subj}|${nm}`] || 0) > 0;
    const rw = CHARS[M.reward];
    const sh = document.createElement('div'); sh.className = 'rp-sheet';
    sh.innerHTML = `<div class="rp-sheet-in">
        <div class="rp-sheet-h"><b>${M.hidden ? '隠しボス' : '中間ボス'}　<span class="rp-dtag d${d}">${DIFF[d].tag}${DIFF[d].name}</span></b><button class="rp-x" data-sx aria-label="閉じる">✕</button></div>
        <p class="rp-midt">${esc(M.title)}（${fs.length}連戦）</p>
        <div class="rp-sfoes mid">${fs.map((f) => `<span class="${seen(f.name) || f.rush ? '' : 'unk'}">${seen(f.name) || f.rush ? f.icon : '？'}</span>`).join('')}</div>
        <div class="rp-sbest">この難易度の記録 <i class="rp-stars">${starTxt(st[d])}</i></div>
        <p class="rp-midrw">${r.owned[M.reward] ? `✓ ${esc(rw.name)} は仲間になっている` : `★3でクリアすると <b>${RAR[rw.rar]}${esc(rw.name)}</b> が仲間になる`}</p>
        ${recHTML(exRec(subj, d, Object.keys(lectures[subj]).indexOf(M.after)))}
        <p class="rp-starrule">問題は範囲の回の本番形式。★1 クリア　★2 HP半分以上　★3 ノーミス</p>
        <button class="rp-btn gold big wide" data-go>出撃！</button></div>`;
    m.appendChild(sh);
    sh.onclick = (e) => {
      e.stopPropagation();
      if (e.target === sh || e.target.closest('[data-sx]')) { sh.remove(); return; }
      if (e.target.closest('[data-go]')) { sh.remove(); startBattle(subj, 'mid', 0, d); }
    };
  }
  // ラスボス：3つの形態と仕掛け、仲間になる条件を見て出撃
  function openLast(m, subj) {
    const r = R(), L = LAST[subj], d = mapDiff, st = starsOf(`${subj}-last-0`), rw = CHARS[L.reward];
    const sh = document.createElement('div'); sh.className = 'rp-sheet';
    sh.innerHTML = `<div class="rp-sheet-in rp-lastsheet">
        <div class="rp-sheet-h"><b>👑 ラスボス　<span class="rp-dtag d${d}">${DIFF[d].tag}${DIFF[d].name}</span></b><button class="rp-x" data-sx aria-label="閉じる">✕</button></div>
        <div class="rp-lastface">${LAST_ART[L.art]}</div>
        <p class="rp-midt">${esc(L.title)}（3形態）</p>
        <ol class="rp-phases">${L.phases.map((ph) => `<li><b>${esc(ph.name)}</b><small>${esc(ph.tip)}</small></li>`).join('')}</ol>
        <div class="rp-sbest">この難易度の記録 <i class="rp-stars">${starTxt(st[d])}</i></div>
        ${recHTML(exRec(subj, d, 7, true))}
        <p class="rp-midrw">${r.lastWin?.[subj] ? '' : `はじめて倒すと 称号「${esc(L.crown)}」と ${MAT.icon}×3<br>`}${r.owned[L.reward] ? `✓ ${esc(rw.name)} は仲間になっている` : `★3でクリアすると <b>★★★★${esc(rw.name)}</b> が仲間になる`}</p>
        <button class="rp-btn gold big wide" data-go>出撃！</button></div>`;
    m.appendChild(sh);
    sh.onclick = (e) => {
      e.stopPropagation();
      if (e.target === sh || e.target.closest('[data-sx]')) { sh.remove(); return; }
      if (e.target.closest('[data-go]')) { sh.remove(); startBattle(subj, 'last', 0, d); }
    };
  }

  /* ---------- 復讐：間違えた問題・単語が「怨念版」の敵になって襲ってくる ---------- */
  let revCache = null;
  async function revengeItems() {
    const r = R();
    const main = (await api.revengeList?.()) || [];
    const words = Object.entries(r.wmiss).map(([k, o]) => ({ word: o.w, deck: o.d, w: o.n, t: o.t, key: k }));
    const items = [...main.map((x) => ({ ...x, kind: 'q' })), ...words.map((x) => ({ ...x, kind: 'w' }))];
    items.sort((a, b) => b.w - a.w || b.t - a.t);
    if (items.length) items[0].nemesis = true; // いちばん多く負けた相手が宿敵
    return items;
  }
  function revFoe(it) {
    const subjOfDeck = (d) => (/^toeic\d$/.test(d) ? 'toeic' : d); // toeic1〜3 はリーディングの単語帳
    const sj = it.kind === 'q' ? it.sid : subjOfDeck(it.deck);
    const E = ENEMIES[sj];
    let bossName = '忘れた単語', icon = '👻';
    if (E) {
      const lec = it.kind === 'q' ? String(it.lec) : /^toeic\d$/.test(it.deck) ? it.deck.slice(5) : it.word?.[2] != null && E.boss[it.word[2]] ? String(it.word[2]) : Object.keys(E.boss)[0];
      const b = E.boss[lec] || Object.values(E.boss)[0];
      bossName = b[0]; icon = b[1];
    }
    const hp = Math.round(120 * (1 + (it.w - 1) * 0.35)), atk = Math.round(20 * (1 + (it.w - 1) * 0.25) * (it.nemesis ? 1.3 : 1));
    return { name: it.filler ? `影・${bossName}` : `怨・${bossName}`, icon, onnen: true, filler: !!it.filler, boss: it.kind === 'q', qid: it.qid, sid: it.sid, lec: it.lec, word: it.word, deck: it.deck, w: Math.max(1, it.w), w0: it.w, t: it.t, nemesis: !!it.nemesis,
      label: it.kind === 'q' ? `${it.title}（${it.sname}）` : `単語「${it.word[0]}」`, hp, atk };
  }
  // 復讐ステージ：経験値の復讐・コインの復讐（それぞれ1日3回）
  const REV_DAY = 3;
  const revDay = () => { const r = R(); if (r.revDay?.d !== dayKey()) r.revDay = { d: dayKey() }; return r.revDay; };
  function startRevStage(kind) {
    const r = R(), day = revDay(); if ((day[kind] || 0) >= REV_DAY) return;
    day[kind] = (day[kind] || 0) + 1; save();
    const pick = shuffle([...(revCache || [])]).slice(0, 5);
    // 足りないぶん：クリアしたことのある章の単語（なければ今の章）
    const done = CHAPTERS.filter((c) => Object.keys(r.clear).some((k) => k.startsWith(c.id + '-'))).map((c) => c.id);
    const decks = (done.length ? done : [r.subj]).map((id) => DECKS.find((x) => x.id === id) || (id === 'toeic' && DECKS.find((x) => x.id === 'toeic3'))).filter(Boolean);
    const used = new Set(pick.map((x) => x.word?.[0]));
    while (pick.length < 5 && decks.length) { const dk = decks[rnd(decks.length)], w = dk.words[rnd(dk.words.length)]; if (used.has(w[0])) continue; used.add(w[0]); pick.push({ kind: 'w', word: w, deck: dk.id, w: 0, t: 0, filler: true }); }
    const sc = 1 + r.hero.lv / 25; // 敵の攻撃は自分の進み具合に合わせる
    startBattle(r.subj, 'rev', 0, 0, { stage: kind, foes: shuffle(pick.map(revFoe)).map((f) => ({ ...f, atk: Math.round(f.atk * sc), cur: f.hp })) });
  }
  // 復讐の相手（本編の問題）の正解と解説を見る。本編の科目へもすぐ行ける
  async function showExp(sid, qid) {
    const q = await api.questionById(sid, qid); if (!q) return;
    openOv('📖 解説'); darkOv();
    const strip = (h) => String(h).replace(/<(?!\/?(code|b|pre|br)\b)[^>]*>/g, ' ');
    body().innerHTML = `<div class="card rp-full rp-expcard">${q.body || ''}<div class="q-text">${q.q}</div>${q.qcode || ''}
      <div class="rp-rx"><em class="ok">正解</em><span>${strip(q.choices[q.answer])}</span></div>
      <div class="rp-rx"><em>解説</em><span>${q.exp}</span></div>
      <button class="btn wide mt" data-gostudy="${esc(sid)}">📚 本編の「${esc(SUBJNAME(sid))}」で復習する ›</button></div>`;
    body().querySelector('[data-gostudy]').onclick = () => { closeOv(); location.hash = `#/s/${sid}`; };
  }
  async function renderRevenge(m) {
    m.innerHTML = '<p class="rp-tip">恨みを数えています…</p>';
    const items = revCache = await revengeItems();
    if ($m && gtab !== 'revenge') return;
    const r = R(), nq = items.filter((x) => x.kind === 'q').length, nw = items.length - nq, nem = items[0];
    const nm = (it) => (it.kind === 'q' ? `${esc(it.title)}<small>${esc(it.sname)} ・ ${esc(it.q)}</small>` : `単語「${esc(it.word[0])}」<small>${esc(it.word[1])}</small>`);
    m.innerHTML = `
      <div class="rp-revhead"><b>👻 復讐</b><span>過去に負けた問題が、怨念になって襲ってくる。正解すれば一撃で晴らせる。</span></div>
      ${(() => { const left = (k) => REV_DAY - (revDay()[k] || 0); return `<h3 class="rp-zsec">🎯 復讐ステージ（それぞれ1日${REV_DAY}回）</h3>
        <div class="rp-revst"><button class="rp-btn big wide rp-rvexp" data-rvst="exp" ${left('exp') > 0 ? '' : 'disabled'}>📘 経験値の復讐<small>EXP・🌰 ・ のこり ${left('exp')}/${REV_DAY}</small></button>
        <button class="rp-btn big wide gold rp-rvcoin" data-rvst="coin" ${left('coin') > 0 ? '' : 'disabled'}>🪙 コインの復讐<small>コイン ・ のこり ${left('coin')}/${REV_DAY}</small></button></div>
        <p class="rp-tip">復讐リストの相手が5体出る（足りないぶんはクリアした章の単語）。正解すれば一撃。報酬は正解した数に応じて。</p>`; })()}
      ${items.length ? `
        <div class="rp-revcount"><span>本編の問題 <b>${nq}</b></span><span>単語 <b>${nw}</b></span><span>晴らした恨み <b>${r.rev.n}</b></span></div>
        <div class="rp-nemesis"><span class="rp-nemi">${revFoe(nem).icon}</span><div><em>☠️ 宿敵</em><b>${nm(nem)}</b><small>${nem.w ? nem.w + '回負けた' : '自分で送った'} ・ 倒すと🪙+100</small></div></div>
        <button class="rp-btn gold big wide" data-rev="5">⚔️ 復讐する（${Math.min(5, items.length)}体）</button>
        ${items.length >= 10 ? `<button class="rp-btn big wide rp-rush" data-rev="rush">😈 怨念ボスラッシュ（${Math.min(30, items.length)}体連続・全問正解で称号「復讐の鬼」）</button>` : `<p class="rp-tip">恨みが10個たまると「怨念ボスラッシュ」が解放される（あと${10 - items.length}）</p>`}
        <h3 class="rp-zsec">恨みのリスト</h3>
        <div class="rp-revlist">${items.slice(0, 40).map((it) => `<div class="rp-revitem${it.nemesis ? ' nem' : ''}"><span class="rp-revic">${revFoe(it).icon}</span><div>${nm(it)}${it.kind === 'q' ? `<button class="rp-revexp" data-revexp="${esc(it.sid)}|${esc(it.qid)}">📖 解説を見る</button>` : ''}</div><em>${it.w ? it.w + '敗' : '📨'}</em></div>`).join('')}</div>`
      : `<div class="rp-revpeace"><span>🕊️</span><b>恨みはすべて晴らした。平和です。</b><small>本編や冒険で間違えた問題・単語が、ここに復讐の相手として現れる。</small></div>`}
      ${r.rev.log.length ? `<h3 class="rp-zsec">リベンジ図鑑（晴らした恨み）</h3><div class="rp-revlist done">${r.rev.log.slice(0, 20).map((x) => `<div class="rp-revitem"><span class="rp-revic">✅</span><div>${esc(x.name)}<small>${x.w}敗からの復讐 ・ ${new Date(x.at).getMonth() + 1}/${new Date(x.at).getDate()}</small></div></div>`).join('')}</div>` : ''}`;
    m.onclick = (e) => {
      const xb = e.target.closest('[data-revexp]');
      if (xb) { e.stopPropagation(); bgm.sfx('tap'); const [sid, qid] = xb.dataset.revexp.split('|'); return showExp(sid, qid); }
      const sb = e.target.closest('[data-rvst]');
      if (sb && !sb.disabled) { e.stopPropagation(); bgm.sfx('tap'); return startRevStage(sb.dataset.rvst); }
      const b = e.target.closest('[data-rev]'); if (!b) return;
      e.stopPropagation(); bgm.sfx('tap');
      const rush = b.dataset.rev === 'rush';
      const pick = rush ? revCache.slice(0, 30) : [revCache.find((x) => x.nemesis), ...shuffle(revCache.filter((x) => !x.nemesis)).slice(0, 4)].filter(Boolean);
      startBattle(R().subj, 'rev', 0, 0, { foes: shuffle(pick.map(revFoe)).map((f) => ({ ...f, cur: f.hp })), rush });
    };
  }

  /* ---------- 図鑑：仲間図鑑と敵図鑑 ---------- */
  let zmode = 'ally', zsubj = null, zfil = 'all', zsel = null;
  // 図鑑の集めた割合の報酬（r.zrew に受け取り済みを記録）
  // 図鑑の報酬は「登録した体数」で決まる（10体ごと）。キャラや敵が増えても、そのぶん報酬も増える。コンプにも別の報酬
  const ZSTEP = 10;
  const zrewAt = (mode, n) => { // n 体目（10の倍数）の報酬
    const k = n / ZSTEP;
    if (mode === 'ally') return k % 5 === 0 ? { mats: 3, label: `${MAT.icon}×3` } : { coins: 200 + 50 * k, label: `🪙${200 + 50 * k}` };
    return k % 5 === 0 ? { coins: 300, ticket: 1, label: '🪙300＋🎟️' } : { coins: 100 + 30 * k, label: `🪙${100 + 30 * k}` };
  };
  const ZCOMP = { ally: { mats: 3, label: `${MAT.icon}×3` }, enemy: { coins: 500, ticket: 1, label: '🪙500＋🎟️' } };
  const zrewList = (mode, total) => [...Array(Math.floor(total / ZSTEP)).keys()].map((i) => ({ n: (i + 1) * ZSTEP, ...zrewAt(mode, (i + 1) * ZSTEP) })).concat([{ n: total, comp: true, ...ZCOMP[mode] }]);
  const allyList = () => visibleChars().map((id) => ({ id, key: id, ...CHARS[id] }));
  // 図鑑のマスに出す短い入手のヒント（くわしくはタップ）
  function hintShort(id) {
    const c = CHARS[id];
    if (c.limited === 'last') return 'ラスボス報酬';
    if (c.limited === 'mid') return MID[Object.keys(MID).find((k) => MID[k].reward === id)]?.hidden ? 'どこかに…' : '中間ボス報酬';
    if (c.limited) return `${chNo(c.limited)} ★集め`;
    const g = c.gacha && c.gacha !== 'all' ? c.gacha : c.rar === 4 ? 'all' : 'aki';
    return g === 'all' ? 'ガチャ' : `${{ toeic: 'TOEIC', menkyo: '免許', uchu: '宇宙', kyoryu: '恐竜', doku: '毒と兵器', taisen: '世界大戦', shinwa: '神話', aki: '秋学期' }[g] || ''}ガチャ`;
  }
  function howToGet(id) {
    const c = CHARS[id];
    if (!c.limited && c.gacha && c.gacha !== 'all') return `${{ toeic: 'TOEIC ガチャ', menkyo: '免許ガチャ', uchu: '宇宙ガチャ', kyoryu: '恐竜ガチャ', doku: '毒と兵器ガチャ', taisen: '世界大戦ガチャ', shinwa: '神話ガチャ' }[c.gacha] || '秋学期ガチャ'}（${RAR[c.rar]}${c.rar === 4 ? '・限定' : ''}）`;
    if (c.limited === 'last') { const sj = Object.keys(LAST).find((k) => LAST[k].reward === id); return `ラスボス「${LAST[sj].title}」を★3でクリア`; }
    if (c.limited === 'mid') { const sj = Object.keys(MID).find((k) => MID[k].reward === id); return MID[sj].hidden ? `${CHAPTERS.find((x) => x.id === sj)?.name}のどこかにいる隠しボスを★3でクリア（出し方はひみつ）` : `中間ボス「${MID[sj].title}」を★3でクリア`; }
    if (c.limited) return `${CHAPTERS.find((x) => x.id === c.limited)?.name || ''} の章の★集め（50%）`;
    return c.rar === 4 ? 'どのガチャでもまれに出る（★★★★）' : `秋学期ガチャ（${RAR[c.rar]}）`;
  }
  function renderZukan(m) {
    const r = R(); zsubj = zsubj || r.subj; r.zrew = r.zrew || {};
    const ally = zmode === 'ally';
    const lecName = (k) => (lectures[zsubj][k] || `第${k}回`);
    // 一覧と絞り込み
    const FIL = ally
      ? [['all', 'すべて'], ['miss', '未登録'], ['gacha', 'ガチャ'], ['lim', '章の報酬'], ['4', '★★★★'], ['3', '★★★'], ['2', '★★'], ['1', '★']]
      : [['all', 'すべて'], ['boss', 'ボス'], ['mid', '中間・ラスボス'], ['rare', 'レア'], ['zako', '雑魚']];
    const full = ally ? allyList() : allEnemies(zsubj, hiddenKnown(zsubj));
    const has = (x) => (ally ? !!r.owned[x.id] : !!r.zukan[x.key]);
    const pass = (x) => zfil === 'all' || (ally ? (zfil === 'lim' ? !!x.limited : zfil === 'miss' ? !has(x) : zfil === 'gacha' ? !x.limited : String(x.rar) === zfil)
      : zfil === 'boss' ? x.kind === 'boss' : zfil === 'mid' ? x.kind === 'mid' || x.kind === 'last' : zfil === 'rare' ? x.kind === 'rare' || x.kind === 'srare' : x.kind === 'lec' || x.kind === 'common');
    const list = full.filter(pass);
    const got = full.filter(has).length, rate = full.length ? got / full.length : 0;
    const base = ally ? 'ally' : zsubj, rkey = (w) => `${base}@${w.comp ? 'comp' : w.n}`;
    const ZL = zrewList(zmode, full.length);
    // 前の「50%・コンプ」の受け取り記録を、体数の報酬に引きつぐ（同じぶんを2回もらわないように）
    if (r.zrew[`${base}#0`] && !r.zrew[`${base}@mig`]) { ZL.filter((w) => !w.comp && w.n <= full.length * 0.5).forEach((w) => { r.zrew[rkey(w)] = 1; }); r.zrew[`${base}@mig`] = 1; }
    if (r.zrew[`${base}#1`]) r.zrew[`${base}@comp`] = 1;
    // 見せるのは、受け取れるものと、次にもらえるもの1つ
    const zshow = ZL.filter((w) => !r.zrew[rkey(w)] && got >= w.n).concat(ZL.filter((w) => !r.zrew[rkey(w)] && got < w.n).slice(0, 1));
    const icon = (x) => (ally ? iconHTML(x.id) : `<span class="rp-zi">${x.icon}</span>`);
    const secret = (x) => ally && x.rar === 4 && !has(x); // ★★★★は出るまで影も見せない
    const cell = (x) => `<button class="rp-zk${has(x) ? '' : ' unk'}${secret(x) ? ' secret' : ''}${!ally && x.kind === 'boss' ? ' boss' : ''}${!ally && (x.kind === 'rare' || x.kind === 'srare') ? ' rare' : ''}${ally ? ' r' + x.rar : ''}" data-z="${esc(x.key)}">
        <span class="rp-zic">${secret(x) ? '<b>？</b>' : icon(x)}</span><small>${has(x) ? esc(x.name) : '？？？'}</small>${ally && !has(x) ? `<em class="rp-zhint">${esc(hintShort(x.id))}</em>` : ''}${ally && !secret(x) ? `<i class="rp-zr">${RAR[x.rar]}</i>` : ''}</button>`;
    // 敵図鑑は種類ごとの見出しでまとめる（絞り込みなしのとき）
    const groups = ally
      ? [[zfil === 'all' ? '' : '', list]]
      : zfil !== 'all' ? [['', list]]
      : [['ボス', list.filter((x) => x.kind === 'boss')], ['ラスボス', list.filter((x) => x.kind === 'last')], [MID[zsubj]?.hidden ? '隠しボス' : '中間ボス', list.filter((x) => x.kind === 'mid')], ['レア', list.filter((x) => x.kind === 'rare' || x.kind === 'srare')],
         ...Object.keys(lectures[zsubj]).map((k) => [lecName(k), list.filter((x) => x.kind === 'lec' && x.lec === k)]), ['どこにでも出る', list.filter((x) => x.kind === 'common')]];
    m.innerHTML = `
      <div class="seg rp-seg rp-zmode" role="group"><button data-zm="ally" aria-pressed="${ally}">🤝 仲間図鑑</button><button data-zm="enemy" aria-pressed="${!ally}">👾 敵図鑑</button></div>
      ${ally ? '' : `<div class="rp-zsubj mt">${[['本編', MAIN_CH], ['EX', EXTRA_CH]].map(([h, cs]) => `<div class="rp-chips"><em>${h}</em>${cs.map((c) => `<button data-zs="${c.id}" aria-pressed="${zsubj === c.id}" style="--c:${c.color}">${esc(SUBJNAME(c.id))}</button>`).join('')}</div>`).join('')}</div>`}
      <div class="rp-zprog">
        <div class="rp-zhead"><b>${ally ? '仲間' : SUBJNAME(zsubj) + 'の敵'}</b><span>登録 <b>${got}</b> / ${full.length}（${Math.floor(rate * 100)}%）</span></div>
        <div class="rp-zbar"><i style="width:${rate * 100}%"></i>${ZL.filter((w) => !w.comp).map((w) => `<em style="left:${(w.n / full.length) * 100}%"></em>`).join('')}</div>
        <div class="rp-zrews">${zshow.map((w) => { const ok = got >= w.n; return `<button class="rp-zrw${ok ? ' ok' : ''}" data-zrw="${w.comp ? 'comp' : w.n}" ${ok ? '' : 'disabled'}>${ok ? '🎁 ' : ''}${w.comp ? 'コンプ' : `${w.n}体`}：${w.label}${ok ? '　受け取る' : ''}</button>`; }).join('') || '<span class="muted small">報酬はぜんぶ受け取り済み</span>'}</div>
        <p class="muted small">${ZSTEP}体ごとに報酬（${ZSTEP * 5}体ごとに豪華）。キャラや敵が増えると報酬も増える</p>
      </div>
      ${ally ? `<button class="rp-zhero" data-zhero><img src="${heroSrc()}" alt=""><span><b>${esc(heroName())}</b><small>主人公 ・ プロフィールを見る</small></span><i>›</i></button>` : ''}
      <div class="rp-zfil">${FIL.map(([k, n]) => `<button data-zf="${k}" aria-pressed="${zfil === k}">${n}</button>`).join('')}</div>
      ${groups.filter(([, xs]) => xs.length).map(([h, xs]) => `${h ? `<h3 class="rp-zsec">${esc(h)}<small>${xs.filter(has).length}/${xs.length}</small></h3>` : '<div class="mt"></div>'}<div class="rp-zgrid">${xs.map(cell).join('')}</div>`).join('') || '<p class="rp-tip">この種類はいない</p>'}
      <p class="rp-tip">${ally ? 'タップで詳しく。まだ仲間にいないキャラは影だけ見える（★★★★は出るまでひみつ）。' : 'たおした敵が登録される。タップで詳しく。'}</p>`;
    // 詳しいカード（‹ › で前後へ）
    function openCard(key) {
      const order = list, i = order.findIndex((x) => x.key === key); if (i < 0) return;
      const x = order[i], own = has(x), sc = secret(x);
      let body;
      if (ally) {
        const lv = own ? r.owned[x.id].lv : 1, mm = own ? member(x.id) : { hp: x.fixHp ? x.hp : statOf(x.hp, 1), atk: statOf(x.atk, 1) };
        body = sc ? `<div class="rp-zcbig secret">？</div><b class="rp-zcname">？？？</b><span class="rp-rar r4">★★★★</span><p>伝説の仲間。仲間になるまでひみつ。</p><p class="rp-zcwhere">📍 手に入れ方：${esc(howToGet(x.id))}</p>`
          : `<div class="rp-zcbig${own ? '' : ' sil'}">${iconHTML(x.id)}</div><b class="rp-zcname">${own ? esc(x.name) : '？？？'}</b><span class="rp-rar r${x.rar}">${RAR[x.rar]}</span>
            ${own ? `<div class="rp-tags"><em>Lv.${lv}</em><em>HP ${mm.hp}</em><em>攻撃 ${mm.atk}</em><em>得意 ${esc(subjLabel(x))}</em></div>
            <p class="rp-zcskill"><b>スキル「${esc(x.skill.name)}」</b>${esc(SKILL_DESC[x.skill.kind](x.skill))}（正解${x.skill.cost}回でたまる）</p>${x.prof ? `<p>${esc(x.prof)}</p>` : ''}` : '<p>まだ仲間にいない。</p>'}
            <p class="rp-zcwhere">📍 手に入れ方：${esc(howToGet(x.id))}</p>`;
      } else {
        const where = x.kind === 'last' ? 'その章のいちばん最後（ラスボス）' : x.kind === 'mid' ? `${MID[zsubj].hidden ? '隠しボス' : '中間ボス'}「${MID[zsubj].title}」` : x.kind === 'boss' ? `${lecName(x.lec)} のボス` : x.kind === 'srare' ? `${lecName(x.lec)} STAGE ${nsOf(zsubj) > 2 ? `${x.stage}・${x.stage + 2}` : x.stage} にたまに出る` : x.kind === 'lec' ? `${lecName(x.lec)} ${x.stage ? `STAGE ${nsOf(zsubj) > 2 ? `${x.stage}・${x.stage + 2}` : x.stage}` : 'のステージ'}` : x.kind === 'rare' ? 'どのステージにもたまに出る' : 'どのステージにも出る';
        const tag = x.kind === 'boss' ? '<em class="boss">BOSS</em>' : x.kind === 'last' ? '<em class="boss">ラスボス</em>' : x.kind === 'mid' ? '<em class="boss">中間ボス</em>' : x.kind === 'rare' || x.kind === 'srare' ? '<em class="rare">レア</em>' : '<em>雑魚</em>';
        body = `<div class="rp-zcbig${own ? '' : ' sil'}"><span class="rp-zi">${x.icon}</span></div><b class="rp-zcname">${own ? esc(x.name) : '？？？'}</b>${tag}
          <p>${own ? esc(x.desc || '') : 'まだ出会っていない。'}</p><p class="rp-zcwhere">📍 ${esc(where)}${own ? `　⚔️ たおした数 ${r.zukan[x.key]}` : ''}</p>`;
      }
      document.querySelector('.rp-zsheet')?.remove();
      const sh = document.createElement('div'); sh.className = 'rp-zsheet';
      sh.innerHTML = `<div class="rp-zcard${ally ? ' r' + x.rar : ''}"><button class="rp-x" data-zx aria-label="閉じる">✕</button>${body}
        <div class="rp-zcnav"><button data-zn="-1" ${i ? '' : 'disabled'}>‹ 前</button><span>${i + 1} / ${order.length}</span><button data-zn="1" ${i < order.length - 1 ? '' : 'disabled'}>次 ›</button></div></div>`;
      (document.getElementById('hk-ov') || document.body).appendChild(sh);
      sh.onclick = (e) => {
        e.stopPropagation();
        if (e.target === sh || e.target.closest('[data-zx]')) { sh.remove(); return; }
        const nb = e.target.closest('[data-zn]'); if (nb && !nb.disabled) { bgm.sfx('tap'); openCard(order[i + +nb.dataset.zn].key); }
      };
    }
    m.onclick = (e) => {
      if (e.target.closest('[data-zhero]')) { // 主人公のプロフィール（編成の画面から移した）
        bgm.sfx('tap'); const r2 = R(), sh = document.createElement('div'); sh.className = 'rp-sheet';
        sh.innerHTML = `<div class="rp-sheet-in"><div class="rp-sheet-h"><b>主人公　${esc(heroName())}</b><button class="rp-x" data-sx aria-label="閉じる">✕</button></div>
          <div class="rp-zhp"><img src="${heroSrc()}" alt=""><span>Lv.${r2.hero.lv}${heroTitles().length ? `<br>${heroTitles().map((x) => `<span class="rp-title">${esc(x)}</span>`).join('')}` : ''}</span></div>
          <p class="rp-prof">${esc(HERO_PROFILE)}</p><dl class="rp-prof2">${HERO_PROF2.map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')}</dl>
          <h3 class="rp-zsec">スキル</h3><div class="rp-hskills">${HERO_SKILLS.map((k) => { const got = r2.hero.lv >= k.lv; return `<div class="rp-hsk"><b>${got ? esc(k.name) : '？？？'}</b><small>${got ? SKILL_DESC[k.kind](k) : `Lv.${k.lv} で覚える`}</small></div>`; }).join('')}</div></div>`;
        m.appendChild(sh); sh.onclick = (ev) => { ev.stopPropagation(); if (ev.target === sh || ev.target.closest('[data-sx]')) sh.remove(); };
        return;
      }
      const b = e.target.closest('[data-zm],[data-zs],[data-zf],[data-zrw],[data-z]'); if (!b) return;
      e.stopPropagation(); bgm.sfx('tap');
      if (b.dataset.zm) { zmode = b.dataset.zm; zfil = 'all'; return renderZukan(m); }
      if (b.dataset.zs) { zsubj = b.dataset.zs; return renderZukan(m); }
      if (b.dataset.zf) { zfil = b.dataset.zf; return renderZukan(m); }
      if (b.dataset.zrw != null) {
        const w = ZL.find((x) => (x.comp ? 'comp' : String(x.n)) === b.dataset.zrw); if (!w || r.zrew[rkey(w)] || got < w.n) return;
        r.zrew[rkey(w)] = 1; if (w.coins) r.coins += w.coins; if (w.mats) r.mats = (r.mats || 0) + w.mats; if (w.ticket) r.tickets = (r.tickets || 0) + w.ticket;
        save(); bgm.sfx('rare'); toast(`📖 図鑑の報酬：${w.label} をゲット！`); return renderZukan(m);
      }
      openCard(b.dataset.z);
    };
  }

  /* ---------- デイリー・ウィークリー目標 ---------- */
  function goalState() {
    const r = R();
    if (!r.goals || r.goals.day !== dayKey()) r.goals = { ...(r.goals || {}), day: dayKey(), d: {}, dc: {} };
    if (r.goals.week !== weekKey()) Object.assign(r.goals, { week: weekKey(), w: {}, wc: {} });
    return r.goals;
  }
  function goalList() {
    const g = goalState();
    return [...DAILY.map((x) => ({ ...x, scope: 'd', v: g.d[x.id] || 0, got: !!g.dc[x.id] })), ...WEEKLY.map((x) => ({ ...x, scope: 'w', v: g.w[x.id] || 0, got: !!g.wc[x.id] }))].map((x) => ({ ...x, done: x.v >= x.n }));
  }
  function bump(id, by = 1, scope) {
    const g = goalState();
    if (!scope || scope === 'd') if (DAILY.some((x) => x.id === id)) g.d[id] = (g.d[id] || 0) + by;
    if (!scope || scope === 'w') if (WEEKLY.some((x) => x.id === id)) g.w[id] = (g.w[id] || 0) + by;
  }
  function renderGoals(m) {
    const gl = goalList();
    const row = (x) => `<div class="rp-goal${x.got ? ' got' : x.done ? ' done' : ''}">
      <div><b>${esc(x.name)}</b><span class="rp-gbar"><i style="width:${Math.min(100, (x.v / x.n) * 100)}%"></i></span><small>${Math.min(x.v, x.n)} / ${x.n}　報酬 🪙${x.coins} 🌰${x.food}</small></div>
      ${x.got ? '<span class="rp-gok">✓ 受け取り済み</span>' : x.done ? `<button class="rp-btn gold" data-claim="${x.scope}:${x.id}">受け取る</button>` : '<span class="rp-gno">未達成</span>'}</div>`;
    const ready = gl.filter((x) => x.done && !x.got);
    m.innerHTML = `
      ${ready.length ? `<button class="rp-btn gold big wide rp-claimall" data-claimall>🎁 まとめて受け取る（${ready.length}件 ・ 🪙${ready.reduce((a, x) => a + x.coins, 0)} 🌰${ready.reduce((a, x) => a + x.food, 0)}）</button>` : ''}
      <div class="rp-zhead"><b>🎯 デイリー目標</b><span>毎日0時に更新</span></div>${gl.filter((x) => x.scope === 'd').map(row).join('')}
      <div class="rp-zhead mt"><b>🏅 ウィークリー目標</b><span>毎週月曜に更新</span></div>${gl.filter((x) => x.scope === 'w').map(row).join('')}`;
    m.onclick = (e) => {
      if (e.target.closest('[data-claimall]')) {
        e.stopPropagation(); const g = goalState(); let c = 0, f = 0;
        for (const x of gl) if (x.done && !x.got) { g[x.scope + 'c'][x.id] = 1; c += x.coins; f += x.food; }
        R().coins += c; addFood(f); save(); ctx.renderTop?.(); bgm.sfx('win'); toast(`🪙${c} と 🌰${f} をまとめてゲット！`); renderQuestTab($m); return;
      }
      const b = e.target.closest('[data-claim]'); if (!b || b.disabled) return;
      e.stopPropagation();
      const [sc, id] = b.dataset.claim.split(':'), g = goalState(), x = gl.find((y) => y.scope === sc && y.id === id);
      if (!x || !x.done || x.got) return;
      g[sc + 'c'][id] = 1; R().coins += x.coins; addFood(x.food); save(); ctx.renderTop?.();
      bgm.sfx('win'); toast(`🪙${x.coins} と 🌰${x.food} をゲット！ ${heroName()}「${pick(HLINE.goal)}」`);
      renderQuestTab($m);
    };
  }
  // 解放条件：その科目の最初のステージは最初から。ほかは1つ前のステージをクリア
  function isOpen(subj, k, n, ci) {
    const r = R(), keys = Object.keys(lectures[subj]);
    if (r.clear[`${subj}-${k}-${n}`]) return true; // 一度クリアしたステージは閉じない
    if (n > 1) return !!r.clear[`${subj}-${k}-${n - 1}`];
    if (ci === 0) return true;
    if (r.clear[`${subj}-${k}-1`]) return true; // もう遊んだことのあるステージは閉じない
    // 中間ボスの次の回は、中間ボスを倒してから
    if (MID[subj]?.after === String(keys[ci - 1])) return !!r.clear[`${subj}-mid-0`];
    return !!r.clear[`${subj}-${keys[ci - 1]}-${bossOf(subj)}`];
  }

  /* ---------- 名前を変える ---------- */
  function openRename() {
    openOv('主人公の名前'); darkOv();
    body().innerHTML = `<div class="card rp-full" style="max-width:420px">
      <img class="rp-heroimg big" src="${heroSrc()}" alt="">
      <input class="hk-input rp-nameinput" id="rp-nin" maxlength="10" value="${esc(heroName())}" style="min-height:0">
      <p class="muted small">10文字まで</p>
      <div class="rp-tsel"><b>🏅 称号（3個まで）</b>${(R().titles || []).length ? `<div class="rp-tchips">${R().titles.map((x) => `<button class="rp-tchip${(R().titleSel || []).includes(x) ? ' on' : ''}" data-tt="${esc(x)}">${esc(x)}</button>`).join('')}</div>` : '<p class="muted small">まだ称号がない。章の★集め・ラスボスなどで手に入る</p>'}</div>
      <button class="btn wide" id="rp-nok">決定</button></div>`;
    const inp = document.getElementById('rp-nin');
    body().querySelector('.rp-tsel').onclick = (e) => { // 称号を選ぶ（タップで付け外し、3個まで）
      const b = e.target.closest('[data-tt]'); if (!b) return;
      const r = R(), t = b.dataset.tt; r.titleSel = (r.titleSel || []).filter((x) => (r.titles || []).includes(x));
      if (r.titleSel.includes(t)) r.titleSel = r.titleSel.filter((x) => x !== t);
      else if (r.titleSel.length >= 3) { toast('称号は3個まで。先にどれかを外してね'); return; }
      else r.titleSel.push(t);
      save(); bgm.sfx('tap'); b.classList.toggle('on', r.titleSel.includes(t));
    };
    const ok = () => { const v = inp.value.trim().slice(0, 10); if (!v) { toast('名前を入れてね'); return; } R().heroName = v; save(); toast(`${v}「${pick(HLINE.rename)}」`); closeOv(); };
    document.getElementById('rp-nok').onclick = ok;
    inp.onkeydown = (e) => { if (e.key === 'Enter') ok(); };
  }

  /* ---------- パーティ編成（上に編成枠、下に仲間のマス目。タップで詳しく・知恵の実をあげる） ---------- */
  const FEED_EXP = 20; // 🌰1つで経験値20
  function feedTo(id, o, n) { return addExp(id, o, FEED_EXP * n); }
  const PRESET_MAX = 5; // 保存できる編成の数
  function openParty(B) {
    let sel = null, sort = 'pw', pfil = 'all', psubj = R().subj, editing = null, delArm = null, showSk = false, showSkin = false;
    // 主人公：今のスキル・スキンだけ見せて、横の「変更」で選ぶ（プロフィールは図鑑へ）
    const heroDetail = (r) => {
      const cur = HERO_SKILLS[r.heroSkill || 0] || HERO_SKILLS[0], skin = HERO_SKINS[r.heroSkin || 0] || HERO_SKINS[0];
      return `<div class="rp-cur"><span><em>スキル</em><b>${esc(cur.name)}</b><small>${SKILL_DESC[cur.kind](cur)}</small></span><button class="rp-btn" data-showsk>${showSk ? '閉じる' : 'スキル変更'}</button></div>
          ${showSk ? `<div class="rp-hskills">${HERO_SKILLS.map((k, i) => { const got = r.hero.lv >= k.lv, on = (r.heroSkill || 0) === i; return `<button class="rp-hsk${on ? ' on' : ''}" data-hsk="${i}" ${got ? '' : 'disabled'}><b>${got ? esc(k.name) : '？？？'}</b><small>${got ? SKILL_DESC[k.kind](k) : `Lv.${k.lv} で覚える`}</small>${on ? '<i>装備中</i>' : ''}</button>`; }).join('')}</div>` : ''}
          <div class="rp-cur"><img src="${heroSrc()}" alt=""><span><em>スキン</em><b>${esc(skin.name)}</b></span><button class="rp-btn" data-showskin>${showSkin ? '閉じる' : 'スキン変更'}</button></div>
          ${showSkin ? `<div class="rp-skins"><div>${HERO_SKINS.map((k, i) => { if (!k.src) return `<button class="rp-skin" disabled><span class="rp-skinq">？</span><small>Lv.${k.lv}で解放（準備中）</small></button>`; const got = r.hero.lv >= k.lv, on = (r.heroSkin || 0) === i; return `<button class="rp-skin${on ? ' on' : ''}" data-skin="${i}" ${got ? '' : 'disabled'}><img src="${k.src}" alt="" class="${got ? '' : 'sil'}"><small>${got ? esc(k.name) : `Lv.${k.lv}で解放`}</small>${on ? '<i>着用中</i>' : ''}</button>`; }).join('')}</div></div>` : ''}
          <p class="muted small">プロフィールは図鑑（仲間図鑑のいちばん上の主人公）で見られる</p>`;
    };
    const draw = () => {
      const r = R(), t = team();
      const ownedIds = Object.keys(CHARS).filter((id) => r.owned[id]);
      const fitSubj = (id) => { const c = CHARS[id]; return c.subj === 'all' || subjHit(c.subj, psubj) || (c.bonus?.[psubj] || 0) > 1; };
      const canUp = (id) => { const o = r.owned[id]; if (!o || o.lv >= capOf(id)) return false; return S.food * FEED_EXP >= needExp(o.lv) - o.exp; }; // 🌰で1つ以上レベルが上がる
      const sorted = [...ownedIds].filter((id) => pfil === 'all' || (pfil === 'fit' ? fitSubj(id) : pfil === 'r4' ? CHARS[id].rar === 4 : !!CHARS[id].limited)).sort((a, b) => (sort === 'pw' ? power(b, psubj) - power(a, psubj) : sort === 'lv' ? r.owned[b].lv - r.owned[a].lv : CHARS[b].rar - CHARS[a].rar || r.owned[b].lv - r.owned[a].lv));
      const unknown = visibleChars().length - ownedIds.length;
      const d = sel ? member(sel) : null;
      const o = sel === 'hero' ? r.hero : sel ? r.owned[sel] : null;
      B.innerHTML = `
        <button class="rp-chback rp-full" data-gtab="map">‹ マップに戻る<b>パーティ編成</b></button>
        <div class="rp-form rp-full">
          <div class="rp-formhead"><b>編成</b><span>戦闘力 <b>${teamPower(psubj).toLocaleString()}</b></span></div>
          <label class="rp-psubj">対象の章<select data-psubj>${CHAPTERS.map((c) => `<option value="${c.id}" ${psubj === c.id ? 'selected' : ''}>${esc(chNo(c.id))} ${esc(c.name)}</option>`).join('')}</select></label>
          <div class="rp-slots">
            ${['hero', ...r.party, null, null, null].slice(0, 4).map((id, i) => id
              ? `<button class="rp-slot${sel === id ? ' sel' : ''}" data-pick="${id}">${iconHTML(id)}<small>${esc(member(id).name)}</small><em>Lv.${member(id).lv}</em><span class="rp-pw">⚔${power(id, psubj)}</span>${i === 0 ? '<i class="rp-leader">リーダー</i>' : ''}</button>`
              : '<span class="rp-slot empty"><span class="rp-face empty">＋</span><small>空き</small></span>').join('')}
          </div>
          <div class="rp-autos"><button class="rp-btn gold rp-auto" data-auto>⚡ 自動編成（戦闘力順）</button><button class="rp-btn rp-auto" data-autofit>🎯 得意優先</button></div>
          <div class="rp-presets"><b>📁 保存した編成</b>
            ${(r.presets || []).map((p, i) => editing === i
              ? `<div class="rp-pset"><input class="hk-input rp-psname" id="rp-psn" maxlength="12" value="${esc(p.name)}"><button class="rp-btn gold" data-psok="${i}">OK</button></div>`
              : `<div class="rp-pset"><button class="rp-psload" data-psload="${i}"><b>${esc(p.name)}</b><span>${p.party.filter((id) => r.owned[id]).map((id) => iconHTML(id)).join('')}</span></button><button class="rp-psbtn" data-psren="${i}" aria-label="名前を変える">✏️</button><button class="rp-psbtn${delArm === i ? ' arm' : ''}" data-psdel="${i}" aria-label="消す">${delArm === i ? 'もう一度で削除' : '🗑'}</button></div>`).join('')}
            ${editing === 'new' ? `<div class="rp-pset"><input class="hk-input rp-psname" id="rp-psn" maxlength="12" placeholder="編成の名前（12文字まで）" value="編成${(r.presets || []).length + 1}"><button class="rp-btn gold" data-psok="new">保存</button></div>`
              : (r.presets || []).length < PRESET_MAX ? `<button class="rp-btn wide" data-psnew>＋ 今の編成を保存（${(r.presets || []).length}/${PRESET_MAX}）</button>` : `<p class="muted small">保存は${PRESET_MAX}個まで</p>`}
          </div>
        </div>
        <div class="rp-gridhead rp-full"><b>仲間 ${ownedIds.length}/${visibleChars().length}</b>
          <span class="rp-sort"><button data-sort="pw" aria-pressed="${sort === 'pw'}">戦闘力順</button><button data-sort="rar" aria-pressed="${sort === 'rar'}">★順</button><button data-sort="lv" aria-pressed="${sort === 'lv'}">Lv順</button></span></div>
        <div class="rp-chips rp-full rp-pfil">${[['all', 'すべて'], ['fit', `${SUBJNAME(r.subj)}が得意`], ['r4', '★★★★'], ['lim', '限定']].map(([k, n]) => `<button data-pfil="${k}" aria-pressed="${pfil === k}">${esc(n)}</button>`).join('')}<small>${sorted.length}人</small></div>
        <div class="rp-grid rp-full">
          ${sorted.map((id) => `<button class="rp-cell r${CHARS[id].rar}${r.party.includes(id) ? ' inp' : ''}${sel === id ? ' sel' : ''}" data-pick="${id}">${iconHTML(id)}<span class="rp-rar">${RAR[CHARS[id].rar]}</span><em>Lv.${r.owned[id].lv}</em><span class="rp-pw">⚔${power(id, psubj)}</span>${canUp(id) ? '<b class="rp-up" title="🌰でレベルアップできる">⬆</b>' : ''}${r.party.includes(id) ? '<i>編成中</i>' : fitSubj(id) && CHARS[id].subj !== 'all' ? '<i class="fit">得意</i>' : ''}</button>`).join('')}
        </div>
        <p class="muted small rp-full">⬆ は🌰でレベルアップできる仲間。タップして🌰をあげよう</p>
        ${unknown > 0 && pfil === 'all' ? `<p class="muted small rp-full rp-unk">？ まだ出会っていない仲間が ${unknown} 人いる</p>` : ''}
        <p class="muted small rp-full">🌰知恵の実はヒマコロシ全体で共通（今 🌰 ${S.food}）。🌰1つで経験値${FEED_EXP}。</p>
        ${d ? `<div class="rp-detail">
          <div class="rp-dhead">${iconHTML(sel)}<div><b>${esc(d.name)}</b> ${d.rar ? `<span class="rp-rar r${d.rar}">${RAR[d.rar]}</span>` : '<span class="rp-rar">リーダー</span>'}
            <div class="rp-lv">Lv.${d.lv}${sel === 'hero' ? '' : `<small>/${capOf(sel)}</small>`}<span class="rp-exp"><i style="width:${o.lv >= capOf(sel) ? 100 : (o.exp / needExp(o.lv)) * 100}%"></i></span><small>${o.lv >= capOf(sel) ? '上限' : `${o.exp}/${needExp(o.lv)}`}</small></div></div>
            <button class="rp-x" data-close-detail aria-label="閉じる">✕</button></div>
          <div class="rp-tags"><em class="pw">戦闘力 ${power(sel)}</em><em>HP ${d.hp}</em><em>攻撃 ${d.atk}</em>${o.lb ? `<em>突破+${o.lb}</em>` : ''}<em>得意 ${esc(subjLabel({ ...d, id: sel }))}</em></div>
          ${sel === 'hero' ? `${heroDetail(r)}
          <div class="rp-mat"><span>${MAT.icon} ${MAT.name} <b>×${r.mats || 0}</b><small>ゲキムズで敵を倒すとたまに手に入る</small></span><button class="rp-btn gold" data-mat ${r.mats ? '' : 'disabled'}>使う（上限+${MAT.plus}）</button></div>` : ''}
          ${CHARS[sel]?.prof ? `<p class="rp-prof">${esc(CHARS[sel].prof)}</p>` : ''}
          ${CHARS[sel]?.limited ? `<div class="rp-mat"><span>${MAT.icon} ${MAT.name} <b>×${r.mats || 0}</b><small>ガチャに出ない仲間は、${MAT.icon}で上限開放</small></span><button class="rp-btn gold" data-mat ${r.mats ? '' : 'disabled'}>使う（上限+${MAT.plus}）</button></div>` : ''}
          <p class="rp-skill"${sel === 'hero' ? ' hidden' : ''}>スキル「${esc(d.skill.name)}」：${SKILL_DESC[d.skill.kind](d.skill)}（正解${d.skill.cost}回でたまる）</p>
          <div class="rp-dbtns">
            ${sel === 'hero' ? '<span class="muted small">リーダーはいつも出撃</span>' : `<button class="rp-btn" data-toggle>${r.party.includes(sel) ? '編成から外す' : '編成に入れる'}</button>`}
            <button class="rp-btn gold" data-feed="1" ${S.food < 1 ? 'disabled' : ''}>🌰 あげる</button>
            <button class="rp-btn gold" data-feed="5" ${S.food < 5 ? 'disabled' : ''}>🌰×5</button>
          </div></div>` : ''}`;
    };
    draw();
    B.onchange = (e) => { if (e.target.matches("[data-psubj]")) { psubj = e.target.value; bgm.sfx("tap"); draw(); } };
    B.onclick = (e) => {
      const r = R();
      const sb = e.target.closest('[data-sort]'); if (sb) { sort = sb.dataset.sort; draw(); return; }
      const pf = e.target.closest('[data-pfil]'); if (pf) { pfil = pf.dataset.pfil; draw(); return; }
      if (e.target.closest('[data-showsk]')) { showSk = !showSk; bgm.sfx('tap'); draw(); return; }
      if (e.target.closest('[data-showskin]')) { showSkin = !showSkin; bgm.sfx('tap'); draw(); return; }
      // 保存した編成
      if (e.target.closest('[data-psnew]')) { editing = 'new'; delArm = null; draw(); document.getElementById('rp-psn')?.select(); return; }
      const pok = e.target.closest('[data-psok]');
      if (pok) {
        const name = (document.getElementById('rp-psn')?.value || '').trim().slice(0, 12) || '編成'; r.presets = r.presets || [];
        if (pok.dataset.psok === 'new') { r.presets.push({ name, party: [...r.party] }); toast(`📁「${name}」に保存した`); } else { r.presets[+pok.dataset.psok].name = name; toast('名前を変えた'); }
        editing = null; save(); bgm.sfx('skill'); draw(); return;
      }
      const pl = e.target.closest('[data-psload]');
      if (pl) { const p = r.presets[+pl.dataset.psload]; r.party = p.party.filter((id) => r.owned[id]).slice(0, 3); delArm = null; save(); bgm.sfx('skill'); toast(`📁「${p.name}」の編成にした`); draw(); return; }
      const pr = e.target.closest('[data-psren]'); if (pr) { editing = +pr.dataset.psren; delArm = null; draw(); document.getElementById('rp-psn')?.select(); return; }
      const pd = e.target.closest('[data-psdel]');
      if (pd) { const k = +pd.dataset.psdel; if (delArm === k) { const nm = r.presets[k].name; r.presets.splice(k, 1); delArm = null; save(); toast(`「${nm}」を消した`); } else delArm = k; bgm.sfx('tap'); draw(); return; }
      const hk = e.target.closest('[data-hsk]'); if (hk && !hk.disabled) { r.heroSkill = +hk.dataset.hsk; save(); bgm.sfx('skill'); toast(`スキル「${HERO_SKILLS[r.heroSkill].name}」を装備した！`); draw(); return; }
      const skb = e.target.closest('[data-skin]');
      if (skb && !skb.disabled) { r.heroSkin = +skb.dataset.skin; save(); bgm.sfx('skill'); toast(`👔 ${HERO_SKINS[r.heroSkin].name} に着替えた！`); draw(); ctx.refreshHero?.(); return; }
      if (e.target.closest('[data-mat]') && r.mats > 0 && capOf(sel) >= LV_MAX) { toast(`Lv.${LV_MAX} が最大。これ以上は上限開放できない`); return; }
      if (e.target.closest('[data-mat]') && r.mats > 0) {
        r.mats--;
        if (sel === 'hero') r.heroLb = (r.heroLb || 0) + 1; else r.owned[sel].lb = (r.owned[sel].lb || 0) + MAT.plus; // 限定の仲間：💎1個で上限+5
        save(); bgm.sfx('rare'); toast(`${MAT.icon} 上限開放！ ${sel === 'hero' ? heroName() : CHARS[sel].name} のレベル上限が ${capOf(sel)} になった`); draw(); return;
      }
      if (e.target.closest('[data-auto]')) { autoParty(psubj); bgm.sfx('skill'); toast(`戦闘力 ${teamPower(psubj).toLocaleString()} の編成にした！（${SUBJNAME(psubj)}）`); draw(); return; }
      if (e.target.closest('[data-autofit]')) { autoParty(psubj, true); bgm.sfx('skill'); toast(`${SUBJNAME(psubj)}が得意な仲間を優先した！`); draw(); return; }
      if (e.target.closest('[data-close-detail]')) { sel = null; draw(); return; }
      const pk = e.target.closest('[data-pick]'); if (pk) { sel = pk.dataset.pick; bgm.sfx('tap'); draw(); return; }
      if (e.target.closest('[data-toggle]') && sel && sel !== 'hero') {
        const i = r.party.indexOf(sel);
        if (i >= 0) r.party.splice(i, 1);
        else if (r.party.length >= 3) { toast('仲間は3人まで。先にだれかを外してね'); return; }
        else r.party.push(sel);
        bgm.sfx('tap'); save(); draw(); return;
      }
      const fb = e.target.closest('[data-feed]');
      if (fb && !fb.disabled && sel) {
        const n = +fb.dataset.feed; if (S.food < n) return;
        const o = sel === 'hero' ? r.hero : r.owned[sel];
        if (o.lv >= capOf(sel)) { toast(`Lv.${capOf(sel)} が上限。ガチャでかぶると上限+1（★★★★は+10）。最大は Lv.${LV_MAX}`); return; }
        S.food -= n;
        const ups = feedTo(sel, o, n);
        save(); ctx.renderTop?.();
        if (ups) { bgm.sfx('win'); toast(`${member(sel).name} が Lv.${o.lv} になった！`); } else { bgm.sfx('heal'); toast(`経験値 +${FEED_EXP * n}`); }
        draw();
      }
    };
  }

  /* ---------- ガチャ ---------- */
  // 確率：★★★★ 2% ・ ★★★ 4% ・ ★★ 26% ・ ★ 68%。天井：★★★が出ないまま50回目は★★★確定。10連は★★以上1体確定
  const PITY = 50;
  // ガチャは3種類。キャラの gacha（なし＝秋学期、'all'＝全部）でどのガチャから出るかが決まる。天井はガチャごとに数える
  const GACHAS = [
    { id: 'aki', name: '秋学期ガチャ', sub: 'C/C++・DB・設計の仲間' },
    { id: 'toeic', name: 'TOEIC ガチャ', sub: 'リスニング・リーディングが得意な仲間' },
    { id: 'menkyo', name: '免許ガチャ', sub: '免許が得意な仲間' },
    { id: 'uchu', name: '宇宙ガチャ', sub: '宇宙が得意な仲間・限定★★★★3体', pickup: ['chaos', 'cosmos', 'asteroid'] },
    { id: 'kyoryu', name: '恐竜ガチャ', sub: '恐竜・古生物が得意な仲間・限定★★★★3体', pickup: ['evolution', 'fossil', 'extinct'] },
    { id: 'doku', name: '毒と兵器ガチャ', sub: '毒と兵器が得意な仲間・限定★★★★3体', pickup: ['antidote', 'deterrence', 'treaty'] },
    { id: 'taisen', name: '世界大戦ガチャ', sub: '世界大戦が得意な仲間・限定★★★★3体', pickup: ['mobilize', 'logistics', 'armistice'] },
    { id: 'shinwa', name: '神話ガチャ', sub: '世界の神話が得意な仲間・限定★★★★3体', pickup: ['zeus', 'odin', 'quetzal'] },
  ];
  let gk = 'aki';
  const poolOf = (rar, g = gk) => Object.keys(CHARS).filter((id) => { const c = CHARS[id]; return c.rar === rar && !c.limited && ((c.gacha === 'all' && !GACHAS.find((x) => x.id === g)?.pickup) || (c.gacha || 'aki') === g); }); // 宇宙・恐竜・毒と兵器ガチャは共通の★★★★が出ない（限定3体だけ）
  const pityOf = () => { const r = R(); if (!r.pityBy) r.pityBy = { aki: r.pity || 0 }; return r.pityBy[gk] || 0; };
  function pullOne(minRar = 1) {
    const r = R(); pityOf(); r.pity = r.pityBy[gk] || 0;
    // ★★★★ 2%・★★★ 4%（あわせて6%）。天井の★★★確定でも 1/3 で★★★★
    let x = Math.random(), rar = x < 0.02 ? 4 : x < 0.06 ? 3 : x < 0.32 ? 2 : 1;
    if ((r.pity || 0) + 1 >= PITY && rar < 3) rar = Math.random() < 1 / 3 ? 4 : 3;
    rar = Math.max(rar, minRar);
    r.pity = rar >= 3 ? 0 : (r.pity || 0) + 1; r.pityBy[gk] = r.pity;
    const pool = poolOf(rar);
    return pool[rnd(pool.length)];
  }
  // 召喚の演出：門が開く → 光の色でレア度を予告 → 1体ずつ登場（タップで次の1体へ・右上の「スキップ」で全部とばす）
  function playGacha(res, done) {
    const top = Math.max(...res.map(([id]) => CHARS[id].rar));
    // 昇格：★★★以上が出ているときの半分は、光の柱を青（★★と同じ）で見せる。その★★★以上のカードが出る番で「昇格！」
    const promo = top >= 3 && Math.random() < 0.5;
    const ov = document.createElement('div');
    ov.className = `rp-gfx r${promo ? 2 : top}`;
    ov.innerHTML = `<div class="rp-gate"><i></i><i></i></div><div class="rp-pillar"></div><div class="rp-gstage"></div>
      <button class="rp-gskipall" data-skipall>スキップ ▶▶</button><p class="rp-gskip">タップで次へ</p>`;
    document.body.appendChild(ov);
    bgm.sfx('gacha');
    const stage = ov.querySelector('.rp-gstage');
    let idx = -1, timer = null, ended = false;
    const end = () => { if (ended) return; ended = true; clearTimeout(timer); ov.remove(); done(); };
    const show = () => {
      clearTimeout(timer);
      idx++;
      if (idx >= res.length) return end();
      const [id, isNew] = res[idx], rr = CHARS[id].rar;
      // カードの昇格：柱が青だったときの★★★以上は必ず、そうでなくても★★★以上の30%は、青い★★のカードで出てから昇格
      if (rr >= 3 && (promo || Math.random() < 0.3)) {
        ov.classList.remove('c1', 'c2', 'c3', 'c4'); void ov.offsetWidth; ov.classList.add('c2');
        stage.innerHTML = `<div class="rp-gcard one r2 rp-fake"><div class="f"><span class="rp-fq">？</span><span class="rp-rar">${RAR[2]}</span><small>？？？</small></div></div><p class="rp-gcount">${idx + 1} / ${res.length}</p>`;
        bgm.sfx('tap');
        let step = 0;
        pending = () => { clearTimeout(timer); pending = null; reveal(id, isNew, rr); };
        const next = () => {
          if (ended || !pending) return;
          step++;
          if (step === 1) { stage.querySelector('.rp-fake')?.classList.add('shake'); bgm.sfx('charge'); timer = setTimeout(next, 900); }
          else if (step === 2) { stage.insertAdjacentHTML('beforeend', `<div class="rp-promoword${rr === 4 ? ' r4' : ''}">昇格！</div>`); stage.querySelector('.rp-fake')?.classList.add('burst'); bgm.sfx('boom'); timer = setTimeout(next, 700); }
          else pending?.();
        };
        timer = setTimeout(next, 700);
        return;
      }
      reveal(id, isNew, rr);
    };
    let pending = null; // 昇格演出の途中（タップで本物を出す）
    const reveal = (id, isNew, rr) => {
      ov.classList.remove('c1', 'c2', 'c3', 'c4'); void ov.offsetWidth; ov.classList.add('c' + rr);
      if (rr === 4) { // ★★★★：暗転 → 虹のひび → LEGEND → 虹の光の中から登場して名乗る
        stage.innerHTML = `<div class="rp-leg"><div class="lg-rays"></div><div class="lg-crack"></div><div class="lg-word">LEGEND</div>
          <div class="rp-confetti rb">${Array.from({ length: 40 }, (_, i) => `<b style="left:${(i * 29) % 100}%;animation-delay:${1.6 + (i % 10) * 0.07}s"></b>`).join('')}</div>
          <div class="lg-card"><div class="lg-face">${iconHTML(id)}</div><span class="rp-rar r4">${RAR[4]}</span><b>${esc(CHARS[id].name)}</b><small>${esc(CHARS[id].prof || '')}</small>${isNew ? '<em>NEW!</em>' : `<em>${dupeLabel(id)}</em>`}</div></div>
          <p class="rp-gcount">${idx + 1} / ${res.length}</p>`;
        bgm.sfx('charge'); setTimeout(() => { if (!ended) bgm.sfx('boom'); }, 1100); setTimeout(() => { if (!ended) bgm.sfx('rare'); }, 1600);
        timer = setTimeout(show, 5200);
        return;
      }
      stage.innerHTML = `${rr === 3 ? '<div class="rp-confetti">' + Array.from({ length: 24 }, (_, i) => `<b style="left:${(i * 37) % 100}%;animation-delay:${(i % 8) * 0.06}s"></b>`).join('') + '</div>' : ''}
        <div class="rp-gcard one r${rr}"><div class="f">${iconHTML(id)}<span class="rp-rar">${RAR[rr]}</span><small>${esc(CHARS[id].name)}</small>${isNew ? '<em>NEW!</em>' : `<em>${dupeLabel(id)}</em>`}</div></div>
        <p class="rp-gcount">${idx + 1} / ${res.length}</p>`;
      if (rr === 3) bgm.sfx('rare'); else bgm.sfx('tap');
      timer = setTimeout(show, rr === 3 ? 2400 : 1500); // 自動でも次へ進む
    };
    ov.onclick = (e) => {
      if (e.target.closest('[data-skipall]')) { e.stopPropagation(); return end(); }
      if (idx < 0) { clearTimeout(timer); ov.classList.add('open'); show(); return; } // 門の演出中のタップ → すぐ1体目
      if (pending) return pending(); // 昇格の途中 → すぐ本物のカード
      show();
    };
    timer = setTimeout(() => { ov.classList.add('open'); show(); }, 1250);
  }
  // ガチャのかぶり：上限+1。★★★★だけ上限+10・レベル+5と「★★★★の欠片」（10個で好きな★★★★と交換）
  const LB_PLUS = 10, SHARD_NEED = 10;
  function dupe(id) {
    const r = R(), o = r.owned[id];
    if (CHARS[id].rar === 4) { o.lb = (o.lb || 0) + LB_PLUS; o.lv = Math.min(capOf(id), o.lv + 5); o.exp = 0; r.shards = (r.shards || 0) + 1; }
    else o.lb = (o.lb || 0) + 1;
  }
  const dupeLabel = (id) => (CHARS[id].rar === 4 ? `上限+${LB_PLUS}・Lv+5・🔷欠片` : '上限+1');
  // 欠片の交換：持っていない★★★★は交換するまで「？？？」（得意な科目だけ分かる）
  function openShard(B, back) {
    const r = R(), list = [...new Set(GACHAS.flatMap((g) => poolOf(4, g.id)))].filter((id) => !CHARS[id].gLimited); // 交換できるのは恒常の★★★★だけ
    B.innerHTML = `<div class="rp-shardx"><h3 class="rp-zsec">🔷 ★★★★と交換（欠片 ${r.shards || 0} / ${SHARD_NEED}）</h3>
      <p class="muted small">持っていない★★★★は、交換するまでひみつ。持っている★★★★を選ぶと、かぶりと同じ（上限+5・Lv+5）。</p>
      <div class="rp-shardgrid">${list.map((id) => { const own = !!r.owned[id], sj = SUBJ.find((x) => x[0] === CHARS[id].subj); return `<button class="rp-shardc${own ? ' own' : ''}" data-pick="${id}">${own ? iconHTML(id) : '<span class="rp-face rp-qface">？</span>'}<b>${own ? esc(CHARS[id].name) : '？？？'}</b><small>${(GACHAS.find((g) => g.id === (CHARS[id].gacha || 'aki')) || { name: 'どのガチャでも' }).name}${sj ? `・得意 ${esc(subjLabel({ ...CHARS[id], id }))}` : ''}</small></button>`; }).join('')}</div>
      <button class="rp-btn wide mt" data-back>もどる</button></div>`;
    B.onclick = (e) => {
      if (e.target.closest('[data-back]')) { openGacha(B); return; }
      const p = e.target.closest('[data-pick]'); if (!p) return;
      const id = p.dataset.pick, rr = R(); if ((rr.shards || 0) < SHARD_NEED) return;
      rr.shards -= SHARD_NEED;
      const isNew = !rr.owned[id];
      if (isNew) { rr.owned[id] = { lv: 1, exp: 0 }; if (rr.party.length < 3) rr.party.push(id); } else { const o = rr.owned[id]; o.lb = (o.lb || 0) + LB_PLUS; o.lv = Math.min(capOf(id), o.lv + 5); o.exp = 0; }
      save(); playGacha([[id, isNew]], () => openGacha(B));
    };
  }
  function openGacha(B) {
    let showRates = false;
    const draw = (res) => {
      const r = R(), left = PITY - pityOf(), G = GACHAS.find((x) => x.id === gk), feat = poolOf(3).slice(0, 3);
      B.innerHTML = `
        <div class="rp-chips rp-gtabs" role="group">${GACHAS.map((x) => `<button data-gk="${x.id}" aria-pressed="${gk === x.id}">${x.name.replace(' ガチャ', '').replace('ガチャ', '')}</button>`).join('')}</div>
        <div class="rp-gbanner g-${gk}"><div class="rp-gbt"><b>${G.name}</b><small>${G.sub} ・ ★★★★ 2%・★★★ 4%　10連は★★以上1体確定</small></div>
          <div class="rp-gfeat">${feat.map((id) => `<span>${iconHTML(id)}<small>${esc(CHARS[id].name)}</small></span>`).join('')}</div></div>
        <div class="rp-pity"><span>★★★以上確定まで あと <b>${left}</b> 回</span><span class="rp-pbar"><i style="width:${((PITY - left) / PITY) * 100}%"></i></span></div>
        ${r.tickets ? `<button class="rp-btn gold big wide rp-ticket" data-g="t">🎟️ チケットで10連<small>★★以上確定・のこり ${r.tickets}枚</small></button>` : ''}
        <div class="row rp-gbtns"><button class="rp-btn gold big" data-g="1" ${r.coins < 100 ? 'disabled' : ''}>1回<small>🪙100</small></button><button class="rp-btn gold big rp-g10" data-g="10" ${r.coins < 900 ? 'disabled' : ''}>10連<small>🪙900・★★以上確定</small></button></div>
        <p class="rp-have">持っている 🪙 <b>${r.coins}</b>　<button class="rp-link" data-rates>${showRates ? '閉じる' : '提供割合・キャラ一覧'}</button></p>
        ${showRates ? `<div class="rp-rates2">${[4, 3, 2, 1].map((k) => `<div class="rr${k}"><b>${RAR[k]}　${['', '68%', '26%', '4%', '2%'][k]}</b><span>${k === 4 ? (G.pickup ? `？？？（出るまでひみつ・限定${G.pickup.length}体）` : `？？？（出るまでひみつ・${poolOf(4).length}体）`) : poolOf(k).map((id) => esc(CHARS[id].name)).join('・')}</span></div>`).join('')}<p class="muted small">かぶったら限界突破（レベル上限+1）。★★★★のかぶりは上限+10・レベル+5と🔷★★★★の欠片（10個で好きな★★★★と交換）。章限定の仲間はガチャには出ない。天井はガチャごとに数える。</p></div>` : ''}
        ${res ? `<div class="rp-gres">${res.map(([id, isNew], i) => `<span class="rp-gitem r${CHARS[id].rar}" style="animation-delay:${i * 0.05}s">${iconHTML(id)}<span class="rp-rar">${RAR[CHARS[id].rar]}</span><small>${esc(CHARS[id].name)}</small><em>${isNew ? 'NEW!' : dupeLabel(id)}</em></span>`).join('')}</div>` : ''}
        <div class="rp-shard"><span><span>🔷 ★★★★の欠片 <b>${r.shards || 0} / ${SHARD_NEED}</b></span><small>★★★★がかぶるともらえる。${SHARD_NEED}個で好きな恒常★★★★と交換（ガチャ限定は交換できない）</small></span><button class="rp-btn gold" data-shard ${(r.shards || 0) >= SHARD_NEED ? '' : 'disabled'}>交換</button></div>`;
      const tb = B.querySelector('.rp-gtabs'), on = tb?.querySelector('[aria-pressed="true"]'); // 選んでいるガチャのタブが見えるように横スクロール
      if (tb && on) tb.scrollLeft = Math.max(0, on.offsetLeft - (tb.clientWidth - on.offsetWidth) / 2);
    };
    draw();
    B.onclick = (e) => {
      if (e.target.closest('[data-rates]')) { showRates = !showRates; draw(); return; }
      if (e.target.closest('[data-shard]')) return openShard(B, draw);
      const tb = e.target.closest('[data-gk]'); if (tb) { gk = tb.dataset.gk; bgm.sfx('tap'); draw(); return; }
      const b = e.target.closest('[data-g]'); if (!b || b.disabled) return;
      const r = R(), tk = b.dataset.g === 't', n = tk ? 10 : +b.dataset.g, cost = tk ? 0 : n === 10 ? 900 : 100; // チケット1枚で10連
      if (tk ? !r.tickets : r.coins < cost) return;
      if (tk) r.tickets--; else r.coins -= cost;
      r.pulls += n;
      const ids = [];
      for (let i = 0; i < n; i++) ids.push(pullOne(n === 10 && i === 9 && !ids.some((x) => CHARS[x].rar >= 2) ? 2 : 1));
      const res = ids.map((id) => {
        if (r.owned[id]) { dupe(id); return [id, false]; } // かぶり → 限界突破（上限+5、★★★★はLv+5と欠片も）
        r.owned[id] = { lv: 1, exp: 0 }; if (r.party.length < 3) r.party.push(id); return [id, true];
      });
      save();
      playGacha(res, () => {
        draw(res);
        const rare = res.some(([id]) => CHARS[id].rar >= 3);
        if (res.some(([id]) => CHARS[id].rar === 4)) toast(`${heroName()}「${pick(HLINE.gacha4)}」`);
        else if (rare) toast(`${heroName()}「${pick(HLINE.gacha3)}」`);
        else if (res.every(([id]) => CHARS[id].rar === 1)) toast(`${heroName()}「${pick(HLINE.gacha1)}」`);
      });
    };
  }

  /* ---------- バトル ---------- */
  async function startBattle(subj, lec, n, d = 0, rev = null) {
    if (!rev && lec !== 'rev') { R().lastPlay = { subj, k: String(lec), n, d }; save(); } // 章の一覧の「続きから」用
    const isMid = lec === 'mid', isLast = lec === 'last', isRev = !!rev, LB = isLast ? LAST[subj] : null;
    const lecs = Object.keys(lectures[subj] || {});
    const ci = isRev ? 0 : isLast ? lecs.length - 1 : isMid ? lecs.indexOf(MID[subj].after) : lecs.indexOf(String(lec));
    const boss = n === bossOf(subj) || isMid || isLast;
    const E = ENEMIES[subj], D = DIFF[d];
    // 敵の強さ：章（C/C++ → DB → 設計 → TOEIC）が進むごとに3回ぶん強く（2章の最初＝1章の中盤くらい）＋その章の中の回
    const chx = CHAPTERS.find((c) => c.id === subj);
    const lvIdx = isRev ? ci : chx?.extra ? 32 + ci * 1.5 : ci + Math.max(0, MAIN_CH.indexOf(chx)) * 3; // 後ろの章ほど強い。エクストラ章は本編クリア後（主人公・仲間 Lv.100）向け：第1回から本編のラスボス級、回ごとに少しずつ強く（ラスボスはゲキムズ・Lv.100・正答率90%で章の仲間3人なら4/5勝、宇宙の編成では0/5勝）
    const lvScale = (1 + lvIdx * 0.4 + (isLast ? 0.5 : (n - 1) * (0.3 / nsOf(subj)))) * (chx?.extra && d === 2 && !isRev ? EX_GEKI : 1); // ボスはどの章も +0.3、雑魚ステージは少しずつ強く
    // 雑魚：そのステージ専用の2体を中心に、その回の雑魚・どこにでも出る雑魚から選ぶ。たまにレア（ステージ専用のレアが多め）
    const SG = STAGE[subj]?.[lec] || [];
    // 1ウェーブに出る敵の数：ノーマル1体、ハード2体、ゲキムズ3体。雑魚ステージは3ウェーブ（ボス戦はボス＋手下の1ウェーブ）
    const slots = isMid || isRev || isLast ? 1 : [1, 2, 3][d];
    const zakos = (cnt) => {
      const tri = SG[boss ? rnd(SG.length || 1) : (n - 1) % 2];
      const own = tri ? tri.slice(0, 2) : [];
      const pool = shuffle([...own, ...own, ...shuffle([...(E.lec[lec] || []), ...E.common])]);
      const z = []; for (let i = 0; i < cnt; i++) z.push(pool[i % pool.length]);
      const rares = [];
      if (Math.random() < (d ? 0.12 : 0.08)) { const rr = tri && Math.random() < 0.7 ? tri[2] : E.rare; z[rnd(z.length)] = rr; rares.push(rr[0]); }
      const sc = slots > 1 ? 0.75 : 1; // 敵が多いぶん1体のHPは少し低め
      return z.map(([name, icon]) => { const rare = rares.includes(name); return { name, icon, rare, hp: Math.round(100 * lvScale * D.hp * sc * (rare ? 0.7 : 1)), atk: Math.round(18 * lvScale * D.atk * (rare ? 0.5 : 1)) }; });
    };
    const rangeLecs = isMid ? lecs.slice(0, ci + 1) : [];
    const foes = isRev ? rev.foes
      : isLast
      ? LB.phases.flatMap((ph, pi) => { const b = { ...ph, pi, icon: LAST_ART[LB.art], art: LB.art, boss: true, hp: Math.round(380 * lvScale * D.hp * LB.hpM), atk: Math.round(35 * lvScale * D.atk * LB.atkM) }; return ph.twin ? [0, 1].map((h) => ({ ...b, head: h, name: `双頭竜・${h ? 'JOIN' : 'SELECT'}の頭`, icon: LAST_ART[LB.art + (h ? 'R' : 'L')] || b.icon, art: null, hp: Math.round(b.hp * 0.6), atk: Math.round(b.atk * 0.6) })) : [b]; }) /* twin：頭2つ（それぞれHP6割・攻撃6割）を同時に出す */ // 強さは自動バトルで調整（ゲキムズで最強編成の勝率 80〜95%）
      : isMid
      ? midFoes(subj).map((f) => ({ ...f, boss: true, art: f.rush ? null : f.icon, lec: f.lec || +rangeLecs[rnd(rangeLecs.length)], hp: Math.round(380 * lvScale * D.hp * (f.final ? 1.4 : 0.5) * (MID[subj].hpM || 1)), atk: Math.round(35 * lvScale * D.atk * (f.final ? 1.2 : 0.8) * (MID[subj].atkM || 1)) }))
      : boss
      ? [{ name: E.boss[lec][0], icon: E.boss[lec][1], hp: Math.round(380 * lvScale * D.hp), atk: Math.round(35 * lvScale * D.atk), boss: true }, ...zakos(slots - 1).map((f) => ({ ...f, hp: Math.round(f.hp * 0.8) }))]
      : [...zakos(slots), ...zakos(slots), ...zakos(slots)];
    foes.forEach((f) => { f.cur = f.hp; });
    const t = team();
    // カオス：HP・攻撃がバトルごとに ×0.5〜×2.0 ／ コスモス：HP・攻撃が仲間（自分以外）の平均
    const chaosMsg = [];
    for (const x of t) {
      if (CHARS[x.id]?.chaos) { const rr = () => 2 ** (Math.random() * 2 - 1), mh = rr(), ma = rr(); /* ×0.5〜×2.0（まん中が×1.0） */ x.hp = Math.round(x.hp * mh); x.atk = Math.round(x.atk * ma); chaosMsg.push(`🌀 カオス HP×${mh.toFixed(1)}・攻撃×${ma.toFixed(1)}`); }
    }
    for (const x of t) {
      if (!CHARS[x.id]?.cosmos) continue;
      const o = t.filter((y) => y !== x); if (!o.length) continue;
      x.hp = Math.round(o.reduce((a, y) => a + y.hp, 0) / o.length); x.atk = Math.round(o.reduce((a, y) => a + y.atk, 0) / o.length);
    }
    const maxHp = t.reduce((a, x) => a + x.hp, 0);
    // ウェーブ：雑魚ステージは3ウェーブ、ボス戦は1ウェーブ、中間ボスは1体ずつ
    const waves = /* ボスは敵の列の真ん中に並べる */ isLast ? foes.reduce((w, f, i) => { if (i && f.pi === foes[i - 1].pi) w[w.length - 1].push(i); else w.push([i]); return w; }, []) : isMid || isRev ? foes.map((_, i) => [i]) : boss ? [((z) => { z.splice(Math.floor(z.length / 2), 0, 0); return z; })(foes.map((_, i) => i).slice(1))] : [0, 1, 2].map((w) => Array.from({ length: slots }, (_, k) => w * slots + k));
    const st = { foes, waves, wave: 0, active: [...waves[0]], fi: 0, hp: maxHp, maxHp, gauge: Object.fromEntries(t.map((x) => [x.id, 0])), guard: 0, bonusT: 0, q: null, timer: null, left: 0, total: 1, limit: isRev ? 60 : Math.round((boss ? 90 : 12) * D.time), busy: false, combo: 0, correct: 0, miss: 0, over: false, turns: 0, event: null, rares: 0, cdMax: 3, cut: 1, chainN: 0, marks: 0, examN: 0, examOk: 0, native: 0, speedCap: 0.4, nullify: 0, weaken: 0, dot: [], revive: 0, expMul: 1, lastDmg: 0, triple: 0, coinMul: 1, reflect: 0, memory: false, roots: 0, evo: 0, immune: 0, deter: 0, treaty: 0, lock: {}, mob: 0, supply: 0, armistice: 0, peace: false, bewitch: 0, thunder: 0, allknow: 0 };
    const deckObj = DECKS.find((d) => d.id === subj) || DECKS.find((d) => d.id === subj + lec) || (subj === 'toeic' && DECKS.find((d) => d.id === 'toeic3')) || DECKS[0]; // TOEIC リーディングはレベルごとの単語帳（Part 6・7 は Lv.3）
    const deck = deckObj.words, deckId = deckObj.id;
    // 雑魚戦の単語はその回のものだけ（単語に回の番号が付いている科目）。選択肢のハズレは科目全体から
    const lecDeck = deck.filter((w) => String(w[2]) === String(lec));
    const qDeck = lecDeck.length >= 3 ? lecDeck : deck;
    const usedW = new Set(), usedQ = new Set(); // 1回のバトルで同じ問題は全部出るまで出さない
    // ボスの前のステージ（TOEIC は STAGE 4、ほかは STAGE 2）は、その回の本番形式（ボスと同じ範囲）を必ず1〜2問まぜる：2ウェーブ目・3ウェーブ目の最初の問題
    const realAt = !isRev && !isMid && !boss && n === nsOf(subj) ? new Set(rnd(2) ? [1, 2] : [1 + rnd(2)]) : new Set();
    const no = isRev ? (rev.rush ? '怨念ボスラッシュ' : rev.stage === 'exp' ? '📘 経験値の復讐' : rev.stage === 'coin' ? '🪙 コインの復讐' : '復讐') : isLast ? '👑 ラスボス' : isMid ? (MID[subj].hidden ? '❔ 隠しボス' : '中間ボス') : (lectures[subj][lec].match(/^(第\S+?回)/) || [lectures[subj][lec]])[0];
    openOv(isRev ? `${no}（${foes.length}体）` : `${no} ${isLast ? '3形態' : isMid ? `${foes.length}連戦` : boss ? 'BOSS' : 'STAGE ' + n}${d ? ' ' + D.tag + D.name : ''}`); darkOv();
    setCleanup(() => { clearInterval(st.timer); bgm.play('map'); document.body.classList.remove('rp-noscript', 'rp-darkfx'); window.__sayRate = window.__sayLimit = null; });
    bgm.play(boss ? 'boss' : 'battle');

    const LB2 = isRev || isMid || isLast ? 1 : lecBonus(subj, String(lec)); // 本編の成果ボーナス
    const atkOf = (x) => (1 + (st.evo || 0) * 0.25) * (st.treaty ? 1.3 : 1) * (st.mob ? 1.2 : 1) * (st.thunder ? 1.25 : 1) * LB2 * x.atk * (x.bonus ? x.bonus[subj] ?? x.bonus.other : subjHit(x.subj, subj) ? 1.3 : x.subj === 'all' ? 1.2 : 1); // 得意科目 ×1.3（ノイズキングは章ごとの倍率）
    const partyAtk = () => t.reduce((a, x) => a + atkOf(x), 0);

    const left = () => st.active.filter((i) => foes[i].cur > 0).length + st.waves.slice(st.wave + 1).reduce((a, w) => a + w.length, 0);
    const waveTxt = () => (st.waves.length > 1 ? `WAVE ${st.wave + 1}/${st.waves.length}` : '');
    // 敵の場：1体ならこれまでどおり、2体以上ならカードを並べてタップで狙う敵を選ぶ
    function fieldHTML() {
      if (st.active.length === 1) {
        const f = foes[st.fi];
        return `<div class="rp-field${f.boss ? ' boss' : ''}${f.rare ? ' rare' : ''}${f.onnen ? ' onnen' : ''}">
              <div class="rp-enemy${f.art ? ' art' : ''}${f.onnen ? ' onnen' : ''}" id="rp-enemy" style="${f.onnen ? `--sz:${Math.min(1.45, 1 + (f.w - 1) * 0.12)}` : ''}">${f.icon}</div>
              <div class="rp-einfo">
                <div class="rp-wave">${f.onnen ? f.filler ? 'クリアした章の単語（恨みではない）' : `${f.nemesis ? '☠️ 宿敵 ・ ' : ''}${f.w0 ? `この${f.word ? '単語' : '問題'}に${f.w0}回負けた` : '自分で送った相手'}${f.t ? ` ・ 最後は${new Date(f.t).getMonth() + 1}/${new Date(f.t).getDate()}` : ''}` : isLast ? `第${foes.indexOf(f) + 1}形態${gimTags(f)}` : f.boss && !isMid ? 'BOSS' : waveTxt()}${f.rare ? '　🌟レア！' : ''}</div>
                <div class="rp-ename">${esc(f.name)} ${cdHTML(st.fi)}</div>
                <div class="rp-hpbar enemy"><i id="rp-ehp"></i><span id="rp-ehptxt"></span></div>
              </div>
              <div class="rp-pop" id="rp-pop"></div>
            </div>`;
      }
      return `<div class="rp-field multi">
              <div class="rp-wave">${waveTxt() ? waveTxt() + ' ・ ' : ''}のこり ${left()}体 ・ タップで狙う${st.active.some((i) => foes[i].rare) ? '　🌟レア！' : ''}</div>
              <div class="rp-foes c${st.active.length}">${st.active.map((i) => { const f = foes[i], tg = i === st.fi; return `<button class="rp-foe${tg ? ' tg' : ''}${f.boss ? ' boss' : ''}${f.rare ? ' rare' : ''}" data-tg="${i}">${tg ? '<em>🎯</em>' : ''}<span class="rp-enemy"${tg ? ' id="rp-enemy"' : ''}>${f.icon}</span><b>${esc(f.name)}</b><span class="rp-hpbar enemy sm"><i data-hp="${i}"></i></span>${cdHTML(i)}</button>`; }).join('')}</div>
              <div class="rp-pop" id="rp-pop"></div>
            </div>`;
    }
    // ラスボスの仕掛けを短いタグで並べる（長い説明文のかわり。くわしくは出撃前の画面）
    function gimTags(f) {
      const T = [[f.gravity, '⏱ 時間が縮む'], [f.timeCut, '⏱ ミスで時間減'], [f.short, '⏱ 時間が短い'], [f.flare, `🔥 ミスで反撃UP${st.heat ? ` ×${(1 + 0.3 * st.heat).toFixed(1)}` : ''}`], [f.poison, `☠ ミスで毒${st.tox ? ` ×${st.tox}` : ''}`], [f.dark, '🌑 問題文が暗い'],
        [f.noScript, '🚫 スクリプトなし'], [f.fast, '⏩ 速い読み上げ'], [f.double, '💥 正解で2倍'], [f.chain, `⚡ 3連続で大ダメージ ${st.chainN || 0}/3`], [f.bookmark, `📑 しおり ${st.marks || 0}/3`], [f.exam10, `📝 5問中4問 ${st.examOk || 0}/${st.examN || 0}`], [f.twin, '🔒 頭は交互に削る']];
      return `<span class="rp-gtags">${T.filter(([on]) => on).map(([, t0]) => `<em>${t0}</em>`).join('')}</span>`;
    }
    function drawField() { const w = document.getElementById('rp-fw'); if (w) { w.innerHTML = fieldHTML(); drawHp(); } }
    function layout() {
      body().innerHTML = `
        <div class="rp-battle">
          <div class="rp-head">
            <div id="rp-fw">${fieldHTML()}</div>
            <div class="rp-team" id="rp-team"></div>
            <div class="rp-hpbar party"><i id="rp-php"></i><span id="rp-phptxt"></span></div>
            <div class="rp-timebar"><i id="rp-time"></i></div>
            <div class="rp-buffs" id="rp-buffs">${buffHTML()}</div>
            <div class="rp-note" id="rp-note"></div>
            <div class="rp-say" id="rp-say"><img src="${heroSrc()}" alt=""><span></span></div>
            <div class="rp-event" id="rp-event" hidden></div>
          </div>
          <div id="rp-q"></div>
        </div>`;
      drawTeam(); drawHp();
    }
    function drawTeam() {
      // 守りのスキル：効果が続いているあいだは、使った仲間のゲージがたまらない（タキオンなどで張り続けて無敵になるのを防ぐ）
      // 効果中はゲージがたまらない（0のまま）。効果が切れた次のターンまで、タキオンなどでゲージを足すこともできない
      for (const id of Object.keys(st.lock)) { const L = st.lock[id]; if (DEF_ON[L.k]?.(st, L.n)) st.gauge[id] = 0; }
      const el = document.getElementById('rp-team'); if (!el) return;
      const fresh = []; // いま溜まったばかりの仲間：音とポップで知らせる
      el.innerHTML = t.map((x) => {
        const g = st.gauge[x.id], wait = x.skill.kind === 'hint' && !st.qOpen; // ひらめき：答えたあとは次の問題まで待つ
        const full = g >= x.skill.cost && !wait;
        if (g >= x.skill.cost && !st.readyNow?.[x.id]) fresh.push(x); // ゲージが溜まった瞬間だけ知らせる
        if (wait && g >= x.skill.cost) return `<button class="rp-tm wait" data-skill="${x.id}" disabled title="${esc(x.skill.name)}">${iconHTML(x.id)}<span class="rp-gauge"><i style="width:100%"></i></span><small>次の問題で</small></button>`;
        return `<button class="rp-tm${full ? ' ready' : ''}${x.rar === 4 ? ' r4' : ''}" data-skill="${x.id}" ${full ? '' : 'disabled'} title="${esc(x.skill.name)}">${full ? '<em class="rp-tap">👆 タップ</em>' : ''}${iconHTML(x.id)}
          <span class="rp-gauge"><i style="width:${Math.min(100, (g / x.skill.cost) * 100)}%"></i></span><small>${full ? esc(x.skill.name) : esc(x.name)}</small></button>`;
      }).join('');
      st.readyNow = Object.fromEntries(t.map((x) => [x.id, st.gauge[x.id] >= x.skill.cost]));
      if (fresh.length && !st.over) { bgm.sfx('ready'); pop(`✨ ${fresh.map((x) => x.name).join('・')}のスキルが使える！`, 'info'); }
    }
    function drawHp() {
      const f = foes[st.fi];
      const e = document.getElementById('rp-ehp'), et = document.getElementById('rp-ehptxt'), p = document.getElementById('rp-php'), pt = document.getElementById('rp-phptxt');
      if (e) e.style.width = Math.max(0, (f.cur / f.hp) * 100) + '%';
      if (et) et.textContent = `${Math.max(0, Math.round(f.cur))} / ${f.hp}`;
      document.querySelectorAll('[data-hp]').forEach((el) => { const g = foes[+el.dataset.hp]; el.style.width = Math.max(0, (g.cur / g.hp) * 100) + '%'; });
      if (p) { p.style.width = Math.max(0, (st.hp / st.maxHp) * 100) + '%'; p.classList.toggle('low', st.hp / st.maxHp < 0.3); }
      if (pt) pt.textContent = `HP ${Math.max(0, Math.round(st.hp))} / ${st.maxHp}${st.guard ? `　🛡️×${st.guard}` : ''}`;
    }
    // 主人公のひとこと（吹き出し）
    let sayT = null;
    function hsay(k) {
      const el = document.getElementById('rp-say'); if (!el || !HLINE[k]) return;
      el.querySelector('span').textContent = pick(HLINE[k]);
      el.classList.remove('in'); void el.offsetWidth; el.classList.add('in', 'show');
      clearTimeout(sayT); sayT = setTimeout(() => { el.classList.remove('show'); }, 2600);
    }
    function pop(txt, cls) {
      if (!/\bhit\b|gah/.test(cls)) { // ダメージ以外（仕掛け・回復・お知らせ）はHPバーの下の1行に順番に出す（ダメージの数字と重ならないように）
        const n = document.getElementById('rp-note'); if (!n) return;
        const s = document.createElement('span'); s.className = 'rp-nt ' + cls; s.textContent = txt;
        n.appendChild(s); while (n.children.length > 2) n.firstChild.remove(); setTimeout(() => s.remove(), 1800); return;
      }
      const p = document.getElementById('rp-pop'); if (!p) return;
      const s = document.createElement('span'); s.className = 'rp-num ' + cls; s.textContent = txt;
      s.style.left = (st.active.length > 1 ? 30 + Math.random() * 40 : 12 + Math.random() * 14) + '%'; // 1体のときは敵の絵の上（名前・HPバーと重ならない）
      p.appendChild(s); setTimeout(() => s.remove(), 1000);
    }
    function hitEnemy(dmg, label, big, idx = st.fi) {
      dmg = Math.max(1, Math.round(dmg));
      // ヌルポには「ガッ！」（ネットのお約束「ぬるぽ」→「ガッ」）
      const gah = foes[idx].name === 'ヌルポ';
      const tw = foes[idx].twin ? st.active.find((i) => i !== idx && foes[i].twin && foes[i].cur > 0) : undefined; // デッドロック双頭竜：もう片方の頭
      if (tw !== undefined && foes[idx].cur / foes[idx].hp < foes[tw].cur / foes[tw].hp - 0.2) { dmg = Math.max(1, Math.round(dmg * 0.3)); label = '🔒'; if (st.fi === idx) { st.fi = tw; setTimeout(() => { if (!st.over) drawField(); }, 400); } } // 片方だけ削るとロックされる（ダメージ3割）→ もう片方をねらう
      foes[idx].cur -= dmg;
      if (tw !== undefined && foes[idx].cur <= 0 && foes[tw].cur / foes[tw].hp > 0.3) { foes[idx].cur = Math.round(foes[idx].hp * 0.3); setTimeout(() => pop('🔒 デッドロック！ 頭が復活した', 'miss'), 300); } // もう片方がまだ元気だと復活
      pop((gah ? 'ガッ！ ' : '') + (label && label.length <= 4 ? label + ' ' : '') + dmg, gah ? 'hit big gah' : big ? 'hit big' : 'hit');
      bgm.sfx(gah ? 'gah' : big ? 'crit' : 'hit');
      const en = st.active.length > 1 ? document.querySelector(`[data-tg="${idx}"] .rp-enemy`) : document.getElementById('rp-enemy'); if (en) { en.classList.remove('shake'); void en.offsetWidth; en.classList.add('shake'); }
      const fl = document.querySelector('.rp-field'); if (fl) { fl.classList.remove('flash'); void fl.offsetWidth; fl.classList.add('flash'); }
      drawHp();
    }
    function hitParty(mult = 1, who = null) {
      // 場にいる敵がみんなで反撃（2体以上のときは1体あたり7割）。who：攻撃してくる敵（ゲキムズのターン攻撃）
      const live = who || st.active.filter((i) => foes[i].cur > 0);
      if (!live.length) return;
      if (st.treaty) { pop('📜 条約で攻撃できない', 'info'); return; }
      if (st.armistice) { pop('🏳️ 停戦中', 'info'); return; } // アーミスティス「停戦合意」 // トリーティー「不平等条約」
      if (st.nullify) { st.nullify--; pop('🛡️ ノーダメージ', 'info'); drawBuffs(); return; } // 白バイ隊長「交通整理」・ジョイン・アザラシ「LEFT JOIN」
      const base = live.length > 1 ? live.reduce((a, i) => a + foes[i].atk, 0) * 0.7 : foes[live[0]].atk;
      let d = base * (0.85 + Math.random() * 0.3) * mult;
      if (st.guard) { d /= 2; st.guard--; }
      if (st.inertia) d /= 2; // イナーシャ：受けるダメージ半分
      if (st.weaken) d *= 0.8; // デバッグてんとう「バグ報告」
      if (st.immune) d /= 2; // アンチドート「解毒と免疫」
      if (st.peace) d *= 0.75; // エルザ「講和の席」
      if (st.bewitch) { d /= 2; const back = d, ti = live.find((i) => foes[i].cur > 0); if (ti !== undefined) setTimeout(() => { if (!st.over && foes[ti].cur > 0) hitEnemy(back, '🦊化かし', true, ti); }, 250); } // 九尾「化かし」：半分を攻撃してきた敵に当てる
      if (st.deter) { d *= 0.7; const dx = t.find((y) => y.id === 'deterrence') || t[0], ti = live.find((i) => foes[i].cur > 0); if (ti !== undefined) setTimeout(() => { if (!st.over && foes[ti].cur > 0) hitEnemy(atkOf(dx) * 2, '🏰抑止', true, ti); }, 250); } // デテランス「抑止の構え」
      if (st.reflect) { d *= 1 - st.reflect; const back = d; st.reflect = 0; const ti = live.find((i) => foes[i].cur > 0); if (ti !== undefined) setTimeout(() => { if (!st.over) hitEnemy(back, '↩ 返し', true, ti); }, 250); drawBuffs(); } // カメレオン・バイソン：半分にして残りを返す
      const before = st.hp;
      st.hp -= Math.round(d); st.lastDmg = Math.round(d);
      if (st.homeo) st.hp = Math.max(st.hp, Math.min(before, Math.ceil(st.maxHp * 0.3))); // ホメオスタシス：30%より下がらない
      if (st.hp <= 0 && st.revive) { st.hp = Math.round(st.maxHp * st.revive); st.revive = 0; setTimeout(() => pop('🦝 復活！', 'heal'), 300); drawBuffs(); } // ガベージコレクタ「メモリ回収」
      bgm.sfx('ouch');
      if (!st.pinched && st.hp > 0 && st.hp / st.maxHp < 0.3) { st.pinched = true; setTimeout(() => hsay('pinch'), 700); }
      const bt = document.querySelector('.rp-battle'); if (bt) { bt.classList.remove('ouch'); void bt.offsetWidth; bt.classList.add('ouch'); }
      drawHp();
    }

    const wait = (ms) => new Promise((res) => setTimeout(res, ms));
    // ゲキムズ：敵は正解・不正解に関係なく、1〜3ターンごとに攻撃してくる（不正解の反撃の0.7倍）
    const turnAtk = d === 2 && !isRev;
    const setCd = (i) => { if (turnAtk && foes[i].cd == null) foes[i].cd = 1 + rnd(st.cdMax); };
    st.active.forEach(setCd);
    const cdTxt = (f) => (f.cd === 1 ? '⚠️ 次のターンで攻撃' : `⏳ あと${f.cd}ターンで攻撃`);
    const cdShort = (f) => (f.cd === 1 ? '⚠️ 次で攻撃' : `⏳ あと${f.cd}ターン`); // 敵が2体以上のときは短く
    const cdHTML = (i) => (turnAtk && foes[i].cd ? `<i class="rp-cd${foes[i].cd === 1 ? ' soon' : ''}" data-cd="${i}">${st.active.length > 1 ? cdShort(foes[i]) : cdTxt(foes[i])}</i>` : '');
    function drawCd() { document.querySelectorAll('[data-cd]').forEach((el) => { const f = foes[+el.dataset.cd]; el.textContent = st.active.length > 1 ? cdShort(f) : cdTxt(f); el.classList.toggle('soon', f.cd === 1); }); }
    function buffHTML() { return `${st.chaos ? '<span>🌀 混沌（次の1問）</span>' : ''}${st.belt ? `<span>☄️ 小惑星 あと${st.belt}問</span>` : ''}${st.charon ? `<span>🌑 カロン あと${st.charon}問</span>` : ''}${st.pinball ? `<span>🪐 ピンボール あと${st.pinball}問</span>` : ''}${st.tox ? `<span>☠ 毒×${st.tox}</span>` : ''}${st.heat ? `<span>${subj === 'kyoryu' ? '🌊 津波' : subj === 'db' ? '🐉 JOINの炎' : subj === 'sd' ? '🦁 ふるまいの咆哮' : subj === 'taisen' ? '🔥 空襲' : subj === 'shinwa' ? '🔥 炎' : '☀️ フレア'}×${(1 + 0.3 * st.heat).toFixed(1)}</span>` : ''}${st.memory ? '<span>🧠 長期記憶</span>' : ''}${st.roots ? `<span>${st.rootsBy === 'scoop' ? '📰 号外' : '🌳 ルーツ'} あと${st.roots}問</span>` : ''}${st.reflect ? '<span>↩ 返しの構え</span>' : ''}${st.coinMul > 1 ? `<span>🐿️ コイン×${st.coinMul}</span>` : ''}${st.weaken ? `<span>🐞 敵の攻撃−20% あと${st.weaken}</span>` : ''}${st.dot.length ? `<span>🐍 再帰 あと${Math.max(...st.dot.map((x) => x.n))}</span>` : ''}${st.revive ? '<span>✨ 復活まち</span>' : ''}${st.triple ? `<span>🦅 次の正解×${st.triple}</span>` : ''}${st.expMul > 1 ? `<span>🦜 経験値×${st.expMul}</span>` : ''}${st.native ? `<span>🎧 ネイティブ あと${st.native}</span>` : ''}${st.nullify ? `<span>🛡️ 次のダメージ0${st.nullify > 1 ? `×${st.nullify}` : ''}</span>` : ''}${st.speedCap > 0.4 ? '<span>📕 速読</span>' : ''}${st.homeo ? `<span>💚 恒常性 あと${st.homeo}</span>` : ''}${st.inertia ? `<span class="in">⚙️ 慣性 あと${st.inertia}</span>` : ''}${st.evo ? `<span>🧬 進化 攻撃+${st.evo * 25}%</span>` : ''}${st.immune ? `<span>🧪 免疫 あと${st.immune}</span>` : ''}${st.deter ? `<span>🏰 抑止 あと${st.deter}</span>` : ''}${st.treaty ? `<span>📜 不平等条約 あと${st.treaty}</span>` : ''}${st.mob ? `<span>📯 総動員 攻撃+20% あと${st.mob}</span>` : ''}${st.supply ? `<span>🚂 補給 あと${st.supply}</span>` : ''}${st.armistice ? `<span>🏳️ 停戦 あと${st.armistice}</span>` : ''}${st.peace ? '<span>🕊️ 講和 敵の攻撃−25%</span>' : ''}${st.bewitch ? `<span>🦊 化かし あと${st.bewitch}</span>` : ''}${st.thunder ? `<span>⚡ 雷 攻撃+25% あと${st.thunder}</span>` : ''}${st.allknow ? `<span>👁️ 全知 あと${st.allknow}問</span>` : ''}`; }
    function drawBuffs() { const el = document.getElementById('rp-buffs'); if (el) el.innerHTML = buffHTML(); }
    async function enemyTurn() {
      if (!turnAtk) return;
      const att = [];
      st.active.forEach((i) => { const f = foes[i]; if (f.cur <= 0 || f.cd == null) return; f.cd--; if (f.cd <= 0) { att.push(i); f.cd = 1 + rnd(st.cdMax); } });
      drawCd();
      if (!att.length || st.hp <= 0) return;
      await wait(250);
      att.forEach((i) => { const en = st.active.length > 1 ? document.querySelector(`[data-tg="${i}"] .rp-enemy`) : document.getElementById('rp-enemy'); anim(en, 'lunge'); });
      await wait(300);
      hitParty(0.7, att); pop('⏳ ターン攻撃', 'miss'); drawCd();
    }
    // チャンス（次の攻撃2倍）／ピンチ（敵が力をためる：次に受けるダメージ2倍）
    function rollEvent() {
      st.event = null;
      if (st.turns > 0) { const x = Math.random(); st.event = x < 0.08 ? 'chance' : x < 0.22 ? 'charge'  : null; /* チャンス 8%（v4.7.1 で 16%→8%）・力をためる 14% */ }
      const ev = document.getElementById('rp-event'); if (!ev) return;
      ev.hidden = !st.event;
      ev.className = 'rp-event ' + (st.event || '');
      ev.textContent = st.event === 'chance' ? '✨ チャンス！ 次の攻撃が2倍' : st.event === 'charge' ? `⚠️ ${foes[st.fi].name}が力をためている…（ミスすると大ダメージ）` : '';
      if (st.event) bgm.sfx(st.event === 'chance' ? 'skill' : 'miss');
      if (st.event === 'chance') hsay('chance');
    }

    async function nextQuestion() {
      if (st.over) return;
      st.busy = true;
      const qEl = document.getElementById('rp-q'); if (!qEl) return;
      rollEvent();
      // Ready… GO!（問題が出てから時間が動く）
      qEl.innerHTML = '<div class="rp-ready"><span>READY…</span></div>';
      const F = foes[st.fi];
      const real = realAt.has(st.wave) && st.realW !== st.wave; if (real) st.realW = st.wave;
      // 雑魚戦でその回の単語を全部出し切ったら、同じ回の本編の問題を出す（同じ単語をくり返さない）
      const wordsOut = !F.qid && !F.boss && !real && !F.word && !isRev && qDeck.every((x) => usedW.has(x[0]));
      const bqP = F.qid ? api.questionById(F.sid, F.qid) : F.boss || real || wordsOut ? api.bossQuestion(subj, F.lecs ? F.lecs[rnd(F.lecs.length)] : F.lec || lec, usedQ) : null;
      document.body.classList.toggle('rp-darkfx', !!F.dark); // 隕石王〔衝突の冬〕：画面が暗くなる
      document.body.classList.toggle('rp-noscript', !!F.noScript); window.__sayRate = F.fast ? 1.2 : null; window.__sayLimit = F.fast ? 2 : null; // ノイズキング：スクリプト禁止・速い読み上げ・再生2回まで
      await wait(st.event ? 900 : 550);
      if (st.over || !document.getElementById('rp-q')) return;
      qEl.innerHTML = '<div class="rp-ready go"><span>GO!</span></div>';
      bgm.sfx('tap');
      await wait(320);
      if (st.over || !document.getElementById('rp-q')) return;
      if (st.active.some((i) => foes[i].cur <= 0)) return afterTurn(); // READY 中にスキルで倒した敵は、問題を出す前に片づける
      if (bqP) {
        const bq = await bqP;
        if (st.over || !document.getElementById('rp-q')) return;
        if (st.active.some((i) => foes[i].cur <= 0)) return afterTurn();
        st.q = { answer: bq.answer, exp: bq.exp, n: bq.choices.length, boss: true, qid: bq.qid, choices: bq.reveal || bq.choices, reveal: bq.reveal, sid: F.sid || subj, lec: F.qid ? F.lec : F.lec || lec, real: !F.boss };
        qEl.innerHTML = `<div class="rp-bq">${st.q.real ? '<div class="rp-realtag">📝 本番形式（ボスと同じ範囲）</div>' : ''}${bq.body}<div class="q-text">${bq.q}</div>${bq.qcode}</div>
          <div class="choices">${bq.choices.map((c, i) => `<button class="choice" data-c="${i}"><span class="num">(${bq.letters ? 'ABCDE'[i] : i + 1})</span><span class="txt">${c}</span></button>`).join('')}</div>`;
      } else {
        const wd = F.word ? (DECKS.find((x) => x.id === F.deck) || { words: [F.word] }).words : deck;
        let c = F.word;
        if (!c) { let rest = qDeck.filter((x) => !usedW.has(x[0])); if (!rest.length) { usedW.clear(); rest = qDeck; } c = rest[rnd(rest.length)]; usedW.add(c[0]); }
        const listenW = (F.deck || deckId) === 'toeicL'; // リスニングの章：英語を聞いて意味を選ぶ
        const flip = F.word || listenW ? false : rnd(2) === 1;
        const q = flip ? c[1] : c[0], a = flip ? c[0] : c[1];
        const opts = shuffle([a, ...pickWrong(c, wd, flip, F.deck || deckId)]); // ハズレは答えと似た形（数字には数字、手書きのまちがいがあればそれ）
        st.q = { answer: opts.indexOf(a), exp: `<b>${esc(c[0])}</b>：${esc(c[1])}`, n: 4, word: c, deck: F.deck || deckId, choices: opts.map(esc), listen: listenW };
        const sayText = c[3] || c[0];
        qEl.innerHTML = `${listenW ? `<div class="rp-zq rp-zlisten"><button class="rp-btn" id="rp-sayw">🔊 もう一度きく</button><small>音声を聞いて、意味を選ぶ</small></div>` : `<div class="rp-zq${q.length > 14 ? ' long' : ''}">${esc(q)}</div>`}
          <div class="hk-choices word rp-zc">${opts.map((o, i) => `<button data-c="${i}">${esc(o)}</button>`).join('')}</div>`;
        if (listenW) { const sw = document.getElementById('rp-sayw'); sw.onclick = () => api.say?.(sayText); st.q.sayText = sayText; }
      }
      document.querySelector('#hk-obody')?.scrollTo({ top: 0 });
      if (st.roots > 0) applyRoots();
      if (st.allknow > 0) applyKnow();
      st.busy = false; st.qOpen = true; drawTeam(); // 問題に答える前だけ「ひらめき」が使える
      if (window.__RPG_TEST) { window.__RPG_TEST.q = st.q; window.__RPG_TEST.st = st; window.__RPG_TEST.foes = foes; } // 自動バトル（バランス確認）用：正解の番号を見る
      let grav = 1; // ホライズン：同じ形態のあいだ、問題ごとに制限時間が6%ずつ縮む（最低55%）
      if (F.gravity) { if (st.gfi !== st.fi) { st.gfi = st.fi; st.gn = 0; } grav = Math.max(0.55, 1 - 0.06 * st.gn++); if (st.gn > 1) pop(`🕳️ 重力で時間 ${Math.round(grav * 100)}%`, 'miss'); }
      st.left = Math.round((st.q.real ? 90 * D.time : st.limit) * (F.short ? 0.6 : 1) * st.cut * grav) + st.bonusT; // 魔導書は短く、ノイズキングはまちがえると減る
      st.total = st.left;
      clearInterval(st.timer);
      // 音声の問題：自動で流して、流れ終わってから制限時間を動かす（聞いているあいだに答えてもよい）
      const sayBtn = qEl.querySelector('[data-act=say]');
      if (st.q.sayText || sayBtn) {
        const a0 = st.ans || 0;
        const tb0 = document.getElementById('rp-time'); if (tb0) { tb0.style.width = '100%'; tb0.classList.remove('hurry'); }
        info('🔊 音声を聞いてね');
        const play = () => (st.q.sayText ? api.say?.(st.q.sayText) : api.sayGroup?.(sayBtn.dataset.g, sayBtn)) || Promise.resolve();
        let played;
        if (R().sound === 'silent') { // サイレント（授業中など）は自動で流さない：🔊 を押して聞き終わってから時間が動く
          info('🔊 を押して音声を聞いてね');
          const b = st.q.sayText ? document.getElementById('rp-sayw') : sayBtn;
          played = new Promise((res) => b.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); play().then(res); }, { capture: true, once: true }));
        } else played = play();
        await Promise.race([played, wait(90000)]);
        if (st.over || (st.ans || 0) !== a0 || !document.getElementById('rp-q')) return; // もう答えた・バトルが終わった
      }
      const dkEl = F.dark ? qEl.querySelector('.q-text') : null; // 衝突の冬：問題文がまん中から少しずつ見えてくる（約6秒で全部）
      if (dkEl) dkEl.classList.add('rp-dktext');
      const tick = () => {
        if (document.hidden) return; // 別のアプリにいるあいだは止める
        st.left -= 0.1;
        if (dkEl) dkEl.style.setProperty('--dk', `${Math.min(150, 12 + ((st.total - st.left) / 6) * 140)}%`);
        const tb = document.getElementById('rp-time');
        if (tb) { tb.style.width = Math.max(0, (st.left / st.total) * 100) + '%'; tb.classList.toggle('hurry', st.left < Math.min(5, st.total * 0.25)); }
        info(`⏱ ${Math.max(0, Math.ceil(st.left))}`);
        if (st.left <= 0) { clearInterval(st.timer); answer(-1, null); }
      };
      tick(); st.timer = setInterval(tick, 100);
    }

    // 復讐の答え合わせ：正解・自分の答え・解説・負けた回数＋その回の基礎コースの要点
    async function revDetail(i, ok) {
      const F = foes[st.fi], q = st.q;
      const strip = (h) => String(h).replace(/<(?!\/?(code|b|pre)\b)[^>]*>/g, ' ');
      const sid = q.boss ? q.sid : /^toeic\d$/.test(F.deck || '') ? 'toeic' : F.deck;
      const lec = q.boss ? q.lec : q.word?.[2] ?? DECKS.find((x) => x.id === F.deck)?.words.find((w) => w[0] === q.word?.[0])?.[2]; // 前に保存された単語は回の番号がないので単語帳から引く
      const les = lec != null ? await api.lessonDigest?.(sid, lec).catch(() => '') : '';
      const mine = i < 0 ? '（時間切れ）' : strip(q.choices[i]);
      return `<div class="rp-revexp">
        <div class="rp-rx"><em class="ok">正解</em><span>(${q.answer + 1}) ${strip(q.choices[q.answer])}</span></div>
        ${ok ? '' : `<div class="rp-rx"><em class="ng">あなた</em><span>${i < 0 ? mine : `(${i + 1}) ${mine}`}</span></div>`}
        <div class="rp-rx"><em>解説</em><span>${q.exp}</span></div>
        ${F.filler ? '' : `<div class="rp-rx"><em>因縁</em><span>${F.w0 ? `${F.w0}回負けた相手` : '自分で送った相手'}${ok ? ' ・ 今回で晴らした！' : ` → ${(F.w0 || 0) + 1}回目の負け`}</span></div>`}
        ${les || ''}
      </div>`;
    }
    function anim(el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
    async function answer(i, btn) {
      if (st.busy || st.over) return;
      st.busy = true; st.qOpen = false; clearInterval(st.timer); st.turns++; st.ans = (st.ans || 0) + 1; drawTeam();
      if (st.rootsQ) { st.roots = Math.max(0, st.roots - 1); setTimeout(drawBuffs, 0); } // エティモロジー：1問ぶん使った
      if (st.knowQ) { st.knowQ = false; st.allknow = Math.max(0, st.allknow - 1); setTimeout(drawBuffs, 0); } // オーディン「全知の泉」：1問ぶん使った
      const ok = i === st.q.answer;
      const F = foes[st.fi];
      const chaosOn = !!st.chaos && !isRev; if (chaosOn) st.chaos = 0; // カオス：この1問はまちがえても攻撃されない
      const hit = ok || chaosOn; // 仲間が攻撃するか
      if (isRev) {
        if (F.qid) api.revengeResult?.(F.sid, F.qid, ok); // 正解で復習リストから消え、間違えると負けた回数が増える
        else { const r = R(), key = `${F.deck}|${F.word[0]}`; if (ok) delete r.wmiss[key]; else if (r.wmiss[key]) { r.wmiss[key].n++; r.wmiss[key].t = Date.now(); } save(); }
      } else {
        if (st.q.boss) api.bossResult?.(st.q.qid, ok); // 間違えたら本編の復習へ
        if (!ok && !st.q.boss && st.q.word) { const r = R(), key = `${st.q.deck}|${st.q.word[0]}`; const o = r.wmiss[key] || { n: 0, d: st.q.deck, w: st.q.word }; o.n++; o.t = Date.now(); r.wmiss[key] = o; save(); } // 間違えた単語は復讐の対象に
      }
      const ev = st.event; st.event = null;
      const btns = document.querySelectorAll('#rp-q [data-c]');
      btns.forEach((b) => { b.disabled = true; if (+b.dataset.c === st.q.answer) b.classList.add('ok'); if (st.q.reveal) b.querySelector('.txt').innerHTML = st.q.reveal[+b.dataset.c]; }); // Part 1・2 は答えたあとに選択肢を見せる
      if (btn && !ok) btn.classList.add('ng');
      const evEl = document.getElementById('rp-event'); if (evEl) evEl.hidden = true;
      let line = '';
      if (hit) {
        if (ok) { st.combo++; st.correct++; } else { pop('🌀 カオス！ 攻撃されない', 'info'); bgm.sfx('miss'); }
        const speed = 1 + (Math.max(0, st.left) / st.total) * st.speedCap; // 答えの速さ ×1.0〜1.4（速読で×1.8まで）
        const mult = ev === 'chance' ? 2 : 1;
        const big = speed > 1.3 || st.combo >= 3 || mult > 1;
        anim(document.getElementById('rp-team'), 'atk'); // 仲間が飛びかかる
        await wait(380);
        if (st.over) return;
        if (isRev) { // 復讐：正解すれば一撃で晴らす
          hitEnemy(F.cur, '復讐成功！', true, st.fi);
          const coins = F.filler ? 0 : F.w * 20 + (F.nemesis ? 100 : 0); R().coins += coins; st.revCoins = (st.revCoins || 0) + coins;
          const r = R(); if (!F.filler) { r.rev.n++; r.rev.log.unshift({ name: F.label, w: F.w, at: Date.now() }); r.rev.log = r.rev.log.slice(0, 60); st.revReal = (st.revReal || 0) + 1; } save(); // 埋め合わせの単語は恨みに数えない
          st.revOk = (st.revOk || 0) + 1; hsay('revok'); if (coins) pop(`🪙+${coins}`, 'info');
          t.forEach((x) => { st.gauge[x.id]++; }); drawTeam();
          line = `<div class="rp-after ok"><b>復讐成功！${F.nemesis ? '（宿敵撃破）' : ''}</b></div>` + await revDetail(i, true);
        } else {
        // 仲間が1人ずつ攻撃。狙った敵が倒れたら、残りの攻撃は自動で次の敵へ
        const bonus = speed * mult * (1 + Math.min(st.combo - 1, st.memory ? 10 : 5) * 0.1) * (st.rootsQ ? 1.8 : 1) * (F.double ? 2 : 1) * (st.native && /^toeic/.test(subj) ? 2 : 1) * (st.triple ? st.triple : 1);
        const lbl = mult > 1 ? 'チャンス！' : st.combo > 1 ? `${st.combo}コンボ` : speed > 1.3 ? 'はやい！' : '';
        for (const [k, x] of t.entries()) {
          if (st.over) return;
          if (foes[st.fi].cur <= 0) { const nx = st.active.find((i) => foes[i].cur > 0); if (nx === undefined) break; st.fi = nx; drawField(); }
          hitEnemy(atkOf(x) * bonus, k === 0 ? lbl : '', big, st.fi);
          const tm = document.querySelectorAll('.rp-tm')[k]; if (tm) { tm.classList.remove('hit1'); void tm.offsetWidth; tm.classList.add('hit1'); }
          await wait(150);
        }
        if (st.triple) { st.triple = 0; drawBuffs(); } // シングルトンは1回だけ
        if (F.flare && ok) st.heat = 0;
        if (st.pinball && ok) { // 惑星めぐりピンボール：ねらった敵の次から順に、場の敵全員へ跳ね返る（跳ねるたびに半分）
          const all = st.active.filter((j) => foes[j].cur > 0); const start = Math.max(0, all.indexOf(st.fi));
          const order = all.length > 1 ? [...all.slice(start + 1), ...all.slice(0, start + 1)] : all;
          let d = t.reduce((a, y) => a + atkOf(y), 0) * bonus * 0.5;
          for (const [n, j] of order.entries()) { if (st.over || foes[j].cur <= 0) continue; await wait(140); hitEnemy(d, n ? '' : '🪐ピンボール', false, j); d /= 2; }
        }
        if (st.belt && ok) { const bx = t.find((y) => y.id === 'asteroid'); const dmg = atkOf(bx || t[0]) * 1.5; st.active.filter((j) => foes[j].cur > 0).forEach((j, n) => hitEnemy(dmg, n ? '' : '☄️ 小惑星', true, j)); }
        // ラスボスの仕掛け（正解したとき）
        const tgt = () => (foes[st.fi].cur > 0 ? st.fi : st.active.find((i) => foes[i].cur > 0));
        if (st.charon && ok) { const px = t.find((y) => y.id === 'pluto'); const ti = tgt(); if (ti !== undefined) setTimeout(() => { if (!st.over && foes[ti].cur > 0) hitEnemy(atkOf(px || t[0]) * 2, '🌑カロン追撃', false, ti); }, 260); }
        st.cut = 1;
        if (F.chain && ++st.chainN >= 3) { st.chainN = 0; const ti = tgt(); if (ti !== undefined) hitEnemy(partyAtk() * 3, '長文コンボ！', true, ti); }
        if (F.bookmark) { st.marks++; pop(`📑 しおり ${st.marks}/3`, 'info'); if (st.marks >= 3) { st.marks = 0; const ti = tgt(); if (ti !== undefined) hitEnemy(partyAtk() * 4, '本を閉じた！', true, ti); } }
        if (ok) { hsay(st.combo >= 3 ? 'combo' : speed > 1.3 ? 'fast' : big ? 'big' : 'ok'); t.forEach((x) => { st.gauge[x.id]++; }); }
        drawTeam();
        line = !ok ? (st.q.boss ? `<div class="exp ng"><span class="verdict">${i < 0 ? '時間切れ' : '不正解'}（🌀カオスで攻撃されなかった）</span>${st.q.exp}</div>` : `<div class="rp-after ng"><b>${i < 0 ? '時間切れ…' : 'ざんねん…'}（🌀カオスで無事）</b><span>${st.q.exp}</span></div>`)
          : st.q.boss ? `<div class="exp ok"><span class="verdict">正解</span>${st.q.exp}</div>` : `<div class="rp-after ok"><b>正解！</b><span>${st.q.exp}</span></div>`;
        }
      } else {
        if (!st.inertia) st.combo = st.memory ? Math.floor(st.combo / 2) : 0; st.miss++; // シナプス：まちがえてもコンボが半分残る
        if (F.chain) st.chainN = 0;
        if (F.timeCut) { st.cut = Math.max(0.5, st.cut * 0.8); pop(subj === 'taiyo' ? '☀️ 黒点が広がる！ 時間が減る' : subj === 'kyoryu' ? '🔥 火球が迫る！ 時間が減る' : subj === 'doku' ? '🌫️ 毒の霧！ 時間が減る' : subj === 'taisen' ? '💥 砲撃！ 時間が減る' : subj === 'shinwa' ? '🐺 遠吠え！ 時間が減る' : subj === 'db' ? '🔒 ロック待ち！ 時間が減る' : subj === 'sd' ? '🧩 図が組み変わる！ 時間が減る' : 'ノイズ！ 時間が減る', 'miss'); }
        const flareM = F.flare ? 1 + 0.3 * (st.heat = Math.min(4, (st.heat || 0) + 1)) : 1; // 太陽フレア：まちがえ続けるほど反撃が強くなる（最大×2.2）
        if (F.flare) pop(`${subj === 'kyoryu' ? '🌊 津波' : subj === 'db' ? '🐉 JOINの炎' : subj === 'sd' ? '🦁 ふるまいの咆哮' : subj === 'taisen' ? '🔥 空襲' : subj === 'shinwa' ? '🔥 スルトの炎' : '☀️ フレア'} 反撃×${flareM.toFixed(1)}`, 'miss');
        if (isLast && subj === 'menkyo' && d === 2) st.cdMax = Math.max(1, st.cdMax - 1); // 暴走王：まちがえるたびに攻撃の間隔が短く
        bgm.sfx('miss');
        anim(document.getElementById('rp-enemy'), 'lunge'); // 敵の反撃
        await wait(380);
        if (st.over) return;
        hitParty((ev === 'charge' ? 2 : 1) * flareM); pop(ev === 'charge' ? '大ダメージ！' : i < 0 ? '時間切れ' : 'ミス', 'miss');
        if (!st.pinched || st.hp / st.maxHp >= 0.3) hsay(isRev ? 'revng' : i < 0 ? 'timeout' : 'miss');
        if (isRev) { F.cur = 0; F.fled = true; st.revNg = (st.revNg || 0) + 1; pop('また来るぞ…', 'miss'); } // 間違えたら逃げられる（また復讐リストに残る）
        line = isRev ? `<div class="rp-after ng"><b>${i < 0 ? '時間切れ…' : 'ざんねん…'} また逃げられた</b></div>` + await revDetail(i, false) : st.q.boss
          ? `<div class="exp ng"><span class="verdict">${i < 0 ? '時間切れ' : '不正解'}</span>${st.q.exp}</div>`
          : `<div class="rp-after ng"><b>${i < 0 ? '時間切れ…' : 'ざんねん…'}</b><span>${st.q.exp}</span></div>`;
      }
      st.rootsQ = false;
      if (F.poison) { // 毒の女王：まちがえると毒がたまり（最大5）、毎問HPが最大値の3%×毒の数へる（毒では倒れない）
        if (!ok && !chaosOn && !st.immune && !st.treaty && !st.armistice && !st.supply) st.tox = Math.min(5, (st.tox || 0) + 1);
        if (st.tox && st.hp > 1) { const pd = Math.round(st.maxHp * 0.03 * st.tox); st.hp = Math.max(1, st.hp - pd); pop(`☠ 毒 −${pd}`, 'miss'); drawHp(); }
        drawBuffs();
      }
      if (F.exam10 && F.cur > 0) { // 暴走王〔仮免の試練〕：5問で4問以上正解しないと回復
        st.examN++; if (ok) st.examOk++;
        if (st.examN >= 5) { if (st.examOk < 4) { F.cur = Math.min(F.hp, F.cur + F.hp * 0.3); pop('不合格！ ボスが回復', 'miss'); } else pop('合格！', 'info'); st.examN = st.examOk = 0; drawHp(); }
      }
      if (st.belt) st.belt--; // 小惑星帯は答えるたびに1つ減る
      if (st.charon) st.charon--; // 二重星カロンも答えるたびに1つ減る
      if (st.pinball) st.pinball--;
      if (!chaosOn) await enemyTurn(); // カオス：カウントダウンも進まない
      if (st.over) return;
      if (st.native) st.native--;
      if (st.weaken) st.weaken--;
      if (st.dot.length) { // 再帰ヘビ「再帰呼び出し」：毎ターン敵全員にダメージ
        const dmg = st.dot.reduce((a, x) => a + x.dmg, 0);
        st.active.filter((i) => foes[i].cur > 0).forEach((i, j) => hitEnemy(dmg, j ? '' : '🐍 再帰', false, i));
        st.dot.forEach((x) => x.n--); st.dot = st.dot.filter((x) => x.n > 0);
      }
      // ホメオスタシス・イナーシャの残りターン
      if (st.homeo) { if (st.hp > 0) { st.hp = Math.min(st.maxHp, st.hp + st.maxHp * 0.05); pop('💚 +5%', 'heal'); } st.homeo--; }
      if (st.inertia) st.inertia--;
      for (const id of Object.keys(st.lock)) { const L = st.lock[id]; L.n++; if (!DEF_ON[L.k](st, L.n) && ++L.after >= 2) delete st.lock[id]; }
      if (st.mob) st.mob--;
      if (st.thunder) st.thunder--;
      if (st.bewitch) st.bewitch--;
      if (st.supply) { if (st.hp > 0) { st.hp = Math.min(st.maxHp, st.hp + st.maxHp * 0.12); st.tox = 0; pop('🚂 補給 +12%', 'heal'); } st.supply--; }
      if (st.armistice) { if (st.hp > 0) { st.hp = Math.min(st.maxHp, st.hp + st.maxHp * 0.1); pop('🏳️ +10%', 'heal'); } st.armistice--; }
      if (st.immune) st.immune--;
      if (st.deter) st.deter--;
      if (st.treaty) st.treaty--;
      drawHp(); drawBuffs();
      // 自分のペースで「つぎへ」
      const qEl = document.getElementById('rp-q'); if (!qEl) return;
      const label = st.hp <= 0 ? '結果を見る' : foes[st.fi].cur <= 0 ? (left() > 0 ? 'たおした！ つぎへ ▶' : 'たおした！ ▶') : 'つぎへ ▶';
      // 「復讐に送る」：正解した問題でも、まぐれなら自分で復讐リストへ
      const inRev = () => (st.q.boss ? false : !!R().wmiss[`${st.q.deck}|${st.q.word[0]}`]);
      const sendBtn = isRev ? '' : `<button class="rp-btn wide mt rp-send" id="rp-send" ${inRev() ? 'disabled' : ''}>${inRev() ? '👻 復讐リストに入った' : '👻 復讐に送る'}</button>`;
      qEl.insertAdjacentHTML('beforeend', `${line}${sendBtn}<button class="rp-btn gold wide mt" id="rp-next">${label}</button>`);
      const sb = document.getElementById('rp-send');
      let sent = null; // 2回目のタップで取り消し（送る前の状態にもどす）
      if (sb) sb.onclick = () => {
        bgm.sfx('tap');
        const r = R(), key = st.q.boss ? null : `${st.q.deck}|${st.q.word[0]}`;
        if (sent) {
          if (st.q.boss) api.unsendRevenge?.(st.q.qid, sent.prev); else { delete r.wmiss[key]; save(); }
          sent = null; sb.classList.remove('on'); sb.textContent = '👻 復讐に送る'; toast('取り消した'); return;
        }
        if (st.q.boss) sent = { prev: api.sendRevenge?.(st.q.qid) };
        else { r.wmiss[key] = { n: 0, d: st.q.deck, w: st.q.word, t: Date.now() }; save(); sent = {}; }
        sb.classList.add('on'); sb.textContent = '👻 復讐に送った（もう一度タップで取り消し）'; toast('👻 復讐タブに送った');
      };
      const nb = document.getElementById('rp-next');
      nb.onclick = () => { nb.disabled = true; afterTurn(); };
      nb.scrollIntoView({ block: 'nearest' });
    }

    function koBook(f) { // 図鑑に登録・目標・素材
      const r = R(), key = `${subj}|${isLast ? LB.title : f.name}`; const isNew = !r.zukan[key]; // ラスボスは形態をまとめて1つ
      r.zukan[key] = (r.zukan[key] || 0) + 1; if (f.rare) st.rares++; if (!f.boss) bump('zako');
      if (d === 2 && Math.random() < (f.boss ? MAT.bossDrop : MAT.drop)) { r.mats = (r.mats || 0) + 1; st.mats = (st.mats || 0) + 1; setTimeout(() => { toast(`${MAT.icon} ${MAT.name}を手に入れた！`); hsay('mat'); }, 1300); }
      save(); if (isNew) { setTimeout(() => toast(`📖 図鑑に「${isLast ? LB.title : f.name}」が登録された！`), 300); setTimeout(() => hsay('zukan'), 900); }
    }
    // ラスボスの登場演出（タップでスキップ）：ノイズキング＝砂嵐と音の波、魔導書＝飛びちるページと光の柱、暴走王＝ヘッドライトと爆音
    function lastShow(L) {
      return new Promise((done) => {
        const el = document.createElement('div');
        el.className = `rp-lastshow ls-${L.art}`;
        el.innerHTML = `<div class="ls-static"></div><div class="ls-bars">${Array.from({ length: 24 }, (_, i) => `<i style="animation-delay:${(i % 6) * 0.06}s"></i>`).join('')}</div>
          ${Array.from({ length: 14 }, (_, i) => `<div class="ls-pg" style="left:${45 + (i % 3) * 3}%;top:${40 + (i % 4) * 2}%;--x:${(i % 2 ? 1 : -1) * (120 + i * 14)}px;--y:${(i % 3 - 1) * 200}px;--r:${i * 50}deg;animation-delay:${i * 0.06}s"></div>`).join('')}
          <div class="ls-beam"></div><div class="ls-light"></div><div class="ls-skid"></div><div class="ls-fire"></div>
          <div class="ls-meteor"></div><div class="ls-flash"></div><div class="ls-dust"></div><div class="ls-mist"><i></i><i></i><i></i></div><div class="ls-sky"><i></i><i></i><i></i></div><div class="ls-embers">${Array.from({ length: 18 }, (_, i) => `<b style="left:${(i * 37) % 96}%;animation-delay:${(i % 6) * 0.18}s"></b>`).join('')}</div><div class="ls-petals">${Array.from({ length: 16 }, (_, i) => `<b style="--x:${(i % 2 ? 1 : -1) * (60 + i * 12)}px;--y:${(i % 3 - 1) * 160 - 40}px;--r:${i * 47}deg;animation-delay:${(i % 5) * 0.05}s"></b>`).join('')}</div>
          <div class="ls-warn">WARNING</div><div class="ls-boss">${LAST_ART[L.art]}</div>
          <div class="ls-nm"><small>LAST BOSS</small><b>${esc(L.title)}</b></div><button class="gt-skip">スキップ ▶</button>`;
        (document.getElementById('hk-ov') || document.body).appendChild(el);
        const ts = []; let fin = false;
        const at = (ms, fn) => ts.push(setTimeout(fn, ms));
        const end = () => { if (fin) return; fin = true; ts.forEach(clearTimeout); el.classList.add('out'); setTimeout(() => { el.remove(); done(); }, 300); };
        bgm.sfx('charge');
        at(100, () => el.classList.add('s1'));
        at(1300, () => { el.classList.add('s2'); bgm.sfx('boom'); });
        at(2400, () => { el.classList.add('warn'); bgm.sfx('miss'); });
        at(3600, () => { el.classList.add('reveal'); bgm.sfx('pose'); });
        at(6200, end);
        el.onclick = end;
      });
    }
    // 中間ボスの最後の敵の登場演出（約8秒・タップでスキップ）
    //  ヤンキー：夜のアパート → 壁ドン2回で画面が揺れる → ラジカセの爆音（音符があふれる） → ドアが開いて登場
    //  スペック：塔を下から上へ → 最上階で設計図の線がつながる → 光って登場
    function midShow(F) {
      return new Promise((done) => {
        const el = document.createElement('div');
        el.className = `rp-midshow ms-${F.entry}`;
        const ya = F.entry === 'yankee', kind = F.entry;
        const EXTRA_MS = { // エクストラ章：恐竜＝深海の泡 → 地鳴り → 溶岩の赤い空、毒と兵器＝塹壕に毒ガス → 鎖が切れる → 兵器庫の扉が開く、世界大戦＝探照灯 → 要塞の壁がせり上がる → 門が開く
          dying: { html: `<div class="ms-sea"></div><div class="ms-bub">${Array.from({ length: 16 }, (_, i) => `<b style="left:${(i * 29) % 94}%;animation-delay:${(i % 8) * 0.15}s;width:${8 + (i % 4) * 5}px;height:${8 + (i % 4) * 5}px"></b>`).join('')}</div><div class="ms-goo">ゴゴゴゴ…</div><div class="ms-lava"></div>`, sub: '古代の海の王たち ・ 最後の敵', steps: [[1200, 'deep', 'charge'], [2800, 'quake', 'boom'], [4200, 'lava', 'boom'], [5400, 'reveal', 'pose']] },
          apophis: { html: `<div class="ms-dune"></div><div class="ms-sunboat"></div><div class="ms-coil">${Array.from({ length: 5 }, (_, i) => `<i style="--d:${i * 0.15}s;--y:${i * 14}%"></i>`).join('')}</div>`, sub: '冥界の審判 ・ 最後の敵', steps: [[900, 'sunset', 'charge'], [2600, 'coil', 'boom'], [4200, 'rise', 'gah'], [5300, 'reveal', 'pose']] },
          fortline: { html: `<div class="ms-search"><i></i><i></i></div><div class="ms-wall">${Array.from({ length: 6 }, () => '<i></i>').join('')}</div><div class="ms-gate"><i></i><i></i></div>`, sub: '鉄と泥の戦線 ・ 最後の敵', steps: [[900, 'lights', 'charge'], [2600, 'rise', 'boom'], [4200, 'open', 'gah'], [5300, 'reveal', 'pose']] },
          arsenal: { html: `<div class="ms-trench"></div><div class="ms-gas"></div><div class="ms-vault"><i></i><i></i></div><div class="ms-chain">${Array.from({ length: 6 }, (_, i) => `<i style="--r:${i * 30 - 75}deg"></i>`).join('')}</div>`, sub: '毒ガスの塹壕 ・ 最後の敵', steps: [[1000, 'gas', 'charge'], [3000, 'snap', 'boom'], [4300, 'open', 'gah'], [5300, 'reveal', 'pose']] },
        };
        const X = EXTRA_MS[kind];
        el.innerHTML = X ? X.html : ya
          ? `<div class="ms-moon"></div><div class="ms-apt">${Array.from({ length: 12 }, (_, i) => `<i class="${i === 5 ? 'on' : ''}"></i>`).join('')}</div><div class="ms-zzz">Zzz…</div>
             <div class="ms-don d1">ドンッ!!</div><div class="ms-don d2">ドンッ!!</div>
             <div class="ms-notes">${Array.from({ length: 18 }, (_, i) => `<b style="left:${(i * 37) % 96}%;animation-delay:${(i % 6) * 0.12}s">${'♪♫♬'[i % 3]}</b>`).join('')}</div>
             <div class="ms-door"><i></i><i></i></div>`
          : `<div class="ms-tower">${Array.from({ length: 8 }, (_, i) => `<div class="fl"><span>${8 - i}F</span></div>`).join('')}</div>
             <svg class="ms-plan" viewBox="0 0 200 200"><g fill="none" stroke="#93c5fd" stroke-width="2"><path class="ln" d="M40 150 L70 90 L100 60 L130 90 L160 150 Z"/><path class="ln" d="M70 90 L40 60 M130 90 L160 60 M100 60 L100 30"/><path class="ln" d="M80 120 h40 M85 135 h30"/><circle class="ln" cx="100" cy="100" r="64"/></g></svg>`;
        el.innerHTML += `<div class="ms-boss">${F.icon}</div><div class="ms-nm"><small>${X ? X.sub : ya ? '夜行列車のトラブル ・ 最後の敵' : '設計図の塔 ・ 最上階の主'}</small><b>${esc(F.name)}</b></div><button class="gt-skip">スキップ ▶</button>`;
        (document.getElementById('hk-ov') || document.body).appendChild(el);
        const ts = []; let fin = false; const at = (ms, fn) => ts.push(setTimeout(fn, ms));
        const end = () => { if (fin) return; fin = true; ts.forEach(clearTimeout); el.classList.add('out'); setTimeout(() => { el.remove(); done(); }, 300); };
        if (X) X.steps.forEach(([ms, cls, sfx]) => at(ms, () => { el.classList.add(cls); bgm.sfx(sfx); }));
        else if (ya) {
          at(1300, () => { el.classList.add('don1'); bgm.sfx('boom'); });
          at(2300, () => { el.classList.add('don2'); bgm.sfx('boom'); });
          at(3300, () => { el.classList.add('radio'); bgm.sfx('charge'); });
          at(5400, () => { el.classList.add('door'); bgm.sfx('gah'); });
          at(5900, () => { el.classList.add('reveal'); bgm.sfx('pose'); });
        } else {
          bgm.sfx('charge');
          at(3000, () => { el.classList.add('top'); bgm.sfx('skill'); });
          at(5000, () => { el.classList.add('flash'); bgm.sfx('boom'); });
          at(5400, () => { el.classList.add('reveal'); bgm.sfx('pose'); });
        }
        at(8200, end);
        el.onclick = end;
      });
    }
    // 合体演出：倒した5人が集まって光り、巨大な戦士になる（タップでスキップ）
    function gattaiShow(F) {
      return new Promise((done) => {
        const parts = foes.filter((f) => !f.final && !f.gattai).slice(0, 5);
        const el = document.createElement('div');
        el.className = 'rp-gattai';
        el.innerHTML = `<div class="gt-rays"></div>
          <div class="gt-ring">${parts.map((f, k) => `<span class="gt-p" style="--a:${k * 72 - 90}deg;--d:${0.15 + k * 0.18}s">${f.icon}</span>`).join('')}</div>
          <div class="gt-word">合体！</div>
          <div class="gt-boss">${F.icon}</div>
          <div class="gt-name"><small>${parts.length}人の力がひとつに</small><b>${esc(F.name)}</b><em>${esc(F.desc || '')}</em></div>
          <button class="gt-skip">スキップ ▶</button>`;
        (document.getElementById('hk-ov') || document.body).appendChild(el);
        const ts = []; let fin = false;
        const end = () => { if (fin) return; fin = true; ts.forEach(clearTimeout); el.classList.add('out'); setTimeout(() => { el.remove(); done(); }, 300); };
        const at = (ms, fn) => ts.push(setTimeout(fn, ms));
        at(1100, () => bgm.sfx('charge'));
        at(4300, () => { el.classList.add('flash'); bgm.sfx('boom'); document.querySelector('.rp-battle')?.classList.add('quake'); });
        at(5200, () => { el.classList.add('reveal'); bgm.sfx('pose'); });
        at(8200, end);
        el.onclick = end;
      });
    }
    function afterTurn() {
      if (st.over) return;
      if (st.hp <= 0) return finish(false);
      const dead = st.active.filter((i) => foes[i].cur <= 0);
      if (dead.length) {
        dead.forEach((i) => { const en = st.active.length > 1 ? document.querySelector(`[data-tg="${i}"] .rp-enemy`) : document.getElementById('rp-enemy'); if (en) en.classList.add(foes[i].fled ? 'flee' : 'ko'); if (!isRev) koBook(foes[i]); });
        bgm.sfx('ko');
        st.busy = true;
        setTimeout(() => {
          if (st.over) return;
          st.active = st.active.filter((i) => foes[i].cur > 0);
          let comers = [];
          if (!st.active.length) { // ウェーブを全部倒したら次のウェーブ
            if (st.wave + 1 >= st.waves.length) return finish(true);
            st.wave++; st.active = [...st.waves[st.wave]]; comers = [...st.active]; st.active.forEach(setCd);
          }
          if (!st.active.includes(st.fi)) st.fi = st.active[0];
          if (comers.some((i) => foes[i].gattai)) { gattaiShow(foes[comers[0]]).then(() => { if (st.over) return; layout(); hsay('gattai'); nextQuestion(); }); return; }
          if (comers.some((i) => foes[i].entry)) { midShow(foes[comers[0]]).then(() => { if (st.over) return; layout(); hsay('mid'); nextQuestion(); }); return; }
          layout();
          if (comers.length) { pop(comers.some((i) => foes[i].gattai) ? '合体！' : isLast ? `第${comers[0] + 1}形態！` : isMid ? 'つぎの敵！' : waveTxt(), 'info'); if (isLast) { const fl = document.querySelector('.rp-field'); if (fl) fl.classList.add('nuke'); bgm.sfx('boom'); } if (comers.some((i) => foes[i].gattai)) hsay('gattai'); else if (comers.some((i) => foes[i].rare)) hsay('rare'); }
          nextQuestion();
        }, 650);
        return;
      }
      nextQuestion();
    }

    // エティモロジー「ルーツをたどる」：今の問題の不正解を1つ消す（選択肢は2つ以上残す）。この問題で正解すると攻撃1.8倍
    function applyKnow() { // オーディン「全知の泉」：正解の選択肢を光らせる
      const b = document.querySelector(`#rp-q [data-c="${st.q.answer}"]`); if (b) b.classList.add('rp-know'); st.knowQ = true;
    }
    function applyRoots() {
      const all = [...document.querySelectorAll('#rp-q [data-c]')].filter((b) => !b.disabled);
      const wrong = all.filter((b) => +b.dataset.c !== st.q.answer);
      if (all.length > 2 && wrong.length) { const b = wrong[rnd(wrong.length)]; b.disabled = true; b.classList.add('rp-gone'); }
      st.rootsQ = true;
    }
    // ★★★★のスキル：虹色のカットイン
    // スキルのカットイン：1つずつ順番に（重ならないように）。背景は不透明で、後ろの問題文が透けない
    const ciQ = []; let ciOn = false;
    function cutIn(x) { ciQ.push(x); if (!ciOn) nextCut(); }
    function nextCut() {
      const x = ciQ.shift(); if (!x) { ciOn = false; return; } ciOn = true;
      document.querySelectorAll('.rp-cutin').forEach((e) => e.remove());
      const el = document.createElement('div'); el.className = 'rp-cutin' + (x.rar === 4 ? ' r4' : '');
      el.innerHTML = `${iconHTML(x.id)}<div><b>${esc(x.skill.name)}</b><small>${esc(x.name)} ・ ${esc(SKILL_DESC[x.skill.kind](x.skill))}</small></div>`;
      document.body.appendChild(el); setTimeout(() => { el.remove(); nextCut(); }, x.rar === 4 ? 1500 : 1100);
    }
    // スキルで敵を倒したとき：問題を解いている途中ならすぐ次へ。答えたあと（つぎへ待ち）や READY 中なら、つぎへで片づける
    function killCheck() {
      if (!st.active.some((i) => foes[i].cur <= 0)) return;
      if (!st.busy) { st.busy = true; clearInterval(st.timer); document.querySelectorAll('#rp-q [data-c]').forEach((b) => { b.disabled = true; }); setTimeout(afterTurn, 600); return; }
      const nb = document.getElementById('rp-next'); if (nb && !nb.disabled && st.hp > 0) nb.textContent = 'たおした！ つぎへ ▶';
    }
    function useSkill(id) {
      let x = t.find((m) => m.id === id); if (!x || st.gauge[id] < x.skill.cost || st.over) return;
      if (x.skill.kind === 'hint' && !st.qOpen) { toast('ひらめきは、問題に答える前に使える'); return; }
      st.gauge[id] = 0;
      let k = x.skill;
      const self = x;
      if (k.kind === 'copy') { // 継承カンガルー：いちばんゲージがたまっている仲間のスキルを受け継ぐ（その仲間のゲージは減らない）
        const src = t.filter((m) => m.id !== x.id && m.skill.kind !== 'copy').sort((a, b) => st.gauge[b.id] / b.skill.cost - st.gauge[a.id] / a.skill.cost)[0];
        if (src) { x = src; k = src.skill; pop(`🦘 継承：${src.skill.name}`, 'info'); }
      }
      if (k.kind === 'poly') k = st.hp <= st.maxHp / 2 ? { ...k, kind: 'heal', pow: 0.3 } : { ...k, kind: 'dmg' }; // タコ「多態性」
      if (k.kind === 'coin') { st.coinMul = Math.max(st.coinMul, k.pow); pop(`${(CHARS[x.id] || x).icon || "✨"} ${k.name}！`, 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'reflect') { st.reflect = k.pow; pop(`${(CHARS[x.id] || x).icon || "✨"} ${k.name}！`, 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'drain') {
        bgm.sfx('skill'); const L = st.active.filter((i) => foes[i].cur > 0); let dealt = 0;
        L.forEach((i, j) => { const d0 = (atkOf(x) * k.pow) / (L.length > 1 ? L.length : 1); dealt += d0; hitEnemy(d0, j ? '' : k.name, true, i); });
        st.hp = Math.min(st.maxHp, st.hp + dealt * 0.3); pop(`+${Math.round(dealt * 0.3)}`, 'heal'); drawHp();
        killCheck();
      }
      else if (k.kind === 'memory') { st.memory = true; pop('🧠 長期記憶！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'scoop') { st.roots = k.pow; st.rootsBy = 'scoop'; applyRoots(); pop('📰 号外！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'roots') { st.roots = k.pow; st.rootsBy = 'roots'; applyRoots(); pop('🌳 ルーツをたどる！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'halfcharge') { t.forEach((m) => { if (m.id !== self.id && !st.lock[m.id]) st.gauge[m.id] = (st.gauge[m.id] || 0) + Math.ceil(m.skill.cost / 2); }); pop('🚪 リジェクト・アンド・リバース！', 'info'); bgm.sfx('skill'); }
      else if (k.kind === 'weaken') { st.weaken = k.pow; pop(`${(CHARS[x.id] || x).icon || "✨"} ${k.name}！`, 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'dot') { st.dot.push({ n: 3, dmg: atkOf(x) * k.pow }); pop(`${(CHARS[x.id] || x).icon || "✨"} ${k.name}！`, 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'revive') { st.revive = Math.max(st.revive, k.pow); pop(`${(CHARS[x.id] || x).icon || "✨"} ${k.name}！`, 'heal'); bgm.sfx('heal'); drawBuffs(); }
      else if (k.kind === 'expup') { st.expMul = Math.max(st.expMul, k.pow); pop(`${(CHARS[x.id] || x).icon || "✨"} ${k.name}！`, 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'shield') { st.nullify = Math.min(NULL_MAX, st.nullify + k.pow); pop(`${(CHARS[x.id] || x).icon || "✨"} ${k.name}！`, 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'rollback') { const back = st.lastDmg || 0; st.hp = Math.min(st.maxHp, st.hp + back); st.lastDmg = 0; pop(back ? `🐘 ロールバック +${back}` : '🐘 ロールバック', 'heal'); bgm.sfx('heal'); drawHp(); }
      else if (k.kind === 'triple') { st.triple = k.pow; pop(`${(CHARS[x.id] || x).icon || "✨"} ${k.name}！`, 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'heal') { st.hp = Math.min(st.maxHp, st.hp + st.maxHp * k.pow); pop('回復！', 'heal'); bgm.sfx('heal'); drawHp(); }
      else if (k.kind === 'dmg') {
        bgm.sfx('skill');
        const live = st.active.filter((i) => foes[i].cur > 0);
        if (live.length > 1) live.forEach((i) => hitEnemy((atkOf(x) * k.pow) / live.length, '割り振り', true, i)); // 敵が2体以上なら、ダメージを敵の数で割り振る
        else if (live.length) hitEnemy(atkOf(x) * k.pow, k.name, true, live[0]); // 狙っている敵がもう倒れていても、生きている敵に当てる
        killCheck(); }
      else if (k.kind === 'time') { st.bonusT += k.pow; st.left += k.pow; st.total += k.pow; pop(`+${k.pow}秒`, 'info'); bgm.sfx('skill'); }
      else if (k.kind === 'guard') { st.guard += k.pow; pop('ガード！', 'info'); bgm.sfx('skill'); drawHp(); }
      else if (k.kind === 'charge') { t.forEach((m) => { if (m.id !== x.id && !st.lock[m.id]) st.gauge[m.id] = (st.gauge[m.id] || 0) + k.pow; }); pop('⚡ ゲージ+1', 'info'); bgm.sfx('skill'); }
      else if (k.kind === 'nuke') {
        bgm.sfx('boom'); st.active.filter((i) => foes[i].cur > 0).forEach((i, j) => hitEnemy(atkOf(x) * k.pow, j ? '' : k.name, true, i)); // 場の敵全員に、それぞれ6倍（割り振らない）
        const fl = document.querySelector('.rp-field'); if (fl) { fl.classList.remove('nuke'); void fl.offsetWidth; fl.classList.add('nuke'); }
        killCheck(); }
      else if (k.kind === 'stardust') { // 主人公 Lv.150：全員に×7、そのかわり仲間のHPが最大値の半分へる
        bgm.sfx('boom'); st.active.filter((i) => foes[i].cur > 0).forEach((i, j) => hitEnemy(atkOf(x) * k.pow, j ? '' : '✨スターダスト', true, i));
        const fl = document.querySelector('.rp-field'); if (fl) { fl.classList.remove('nuke'); void fl.offsetWidth; fl.classList.add('nuke'); }
        setTimeout(() => { if (st.over) return; st.hp -= Math.round(st.maxHp / 2); bgm.sfx('ouch'); pop(`反動 -${Math.round(st.maxHp / 2)}`, 'miss'); drawHp();
          if ((st.hp <= 0 || st.active.some((i) => foes[i].cur <= 0)) && !st.busy) { st.busy = true; clearInterval(st.timer); document.querySelectorAll('#rp-q [data-c]').forEach((b) => { b.disabled = true; }); setTimeout(afterTurn, 600); } }, 450); }
      else if (k.kind === 'native') { st.native = k.pow; pop('🎧 ネイティブ！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'speedread') { st.speedCap = Math.max(st.speedCap, 0.4 + k.pow * 0.5); pop('📕 速読！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'horizon') {
        bgm.sfx('boom'); st.active.filter((i) => foes[i].cur > 0).forEach((i, j) => hitEnemy(atkOf(x) * k.pow, j ? '' : k.name, true, i));
        st.active.forEach((i) => { if (foes[i].cd != null) foes[i].cd += 1; }); drawCd();
        killCheck(); }
      else if (k.kind === 'traffic') { st.active.forEach((i) => { if (foes[i].cd != null) foes[i].cd += k.pow; }); st.nullify = Math.max(st.nullify, 1); drawCd(); pop('🚓 交通整理！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'homeo') { st.homeo = k.pow; pop('💚 恒常性！', 'heal'); bgm.sfx('heal'); drawBuffs(); }
      else if (k.kind === 'inertia') { st.inertia = k.pow; pop('⚙️ 慣性！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'chaos') { st.chaos = 1; pop('🌀 混沌の一手！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'harmony') { // コスモス：全員全快＋ゲージをいちばん多い仲間にそろえる
        st.hp = st.maxHp; const mx = Math.max(...t.filter((y) => y.id !== x.id).map((y) => st.gauge[y.id] || 0), 0);
        t.forEach((y) => { if (y.id !== x.id && !st.lock[y.id]) st.gauge[y.id] = Math.max(st.gauge[y.id] || 0, mx); });
        pop('✨ 宇宙の調和！', 'heal'); bgm.sfx('heal'); drawHp(); }
      else if (k.kind === 'belt') { st.belt = k.pow; pop('☄️ 小惑星帯！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'pinball') { st.pinball = k.pow; pop('🪐 惑星めぐりピンボール！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'charon') { st.charon = k.pow; pop('🌑 二重星カロン！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'solar') { // 太陽王ソル：全員に攻撃×2.5（割り振らない）＋HP30%回復
        bgm.sfx('boom'); st.active.filter((i) => foes[i].cur > 0).forEach((i, j) => hitEnemy(atkOf(x) * k.pow, j ? '' : '☀️' + k.name, true, i));
        const fl = document.querySelector('.rp-field'); if (fl) { fl.classList.remove('nuke'); void fl.offsetWidth; fl.classList.add('nuke'); }
        st.hp = Math.min(st.maxHp, st.hp + st.maxHp * 0.3); drawHp();
        killCheck(); }
      else if (k.kind === 'decon') { st.tox = 0; st.hp = Math.min(st.maxHp, st.hp + st.maxHp * k.pow); st.nullify = Math.min(NULL_MAX, st.nullify + 1); pop('🧑‍⚕️ 除染と手当て！', 'heal'); bgm.sfx('heal'); drawHp(); drawBuffs(); }
      else if (k.kind === 'inspect') { st.weaken = Math.max(st.weaken, k.pow); st.active.forEach((i) => { if (foes[i].cd != null) foes[i].cd += 1; }); drawCd(); pop('🕵️ 抜き打ち査察！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'stealth') {
        bgm.sfx('boom'); st.nullify = Math.min(NULL_MAX, st.nullify + k.pow);
        const ti = foes[st.fi]?.cur > 0 && st.active.includes(st.fi) ? st.fi : st.active.find((i) => foes[i].cur > 0);
        if (ti !== undefined) hitEnemy(atkOf(x) * 2, '✈️' + k.name, true, ti);
        drawBuffs(); killCheck(); }
      else if (k.kind === 'horns' || k.kind === 'crush' || k.kind === 'tyrant') { // 恐竜の章の仲間：ねらった敵（倒れていたら生きている敵）1体に攻撃
        bgm.sfx(k.kind === 'tyrant' ? 'boom' : 'skill');
        const ti = foes[st.fi]?.cur > 0 && st.active.includes(st.fi) ? st.fi : st.active.find((i) => foes[i].cur > 0);
        if (ti !== undefined) {
          const f = foes[ti], lost = 1 - Math.max(0, f.cur) / f.hp;
          const d0 = k.kind === 'crush' ? atkOf(x) * k.pow + Math.max(0, f.cur) * 0.1 : k.kind === 'tyrant' ? atkOf(x) * k.pow * (1 + 2 * lost) : atkOf(x) * k.pow;
          hitEnemy(d0, (k.kind === 'tyrant' ? '🦖' : k.kind === 'crush' ? '🐟' : '🦏') + k.name, true, ti);
        }
        if (k.kind === 'horns') { st.guard += 2; drawHp(); }
        killCheck(); }
      else if (k.kind === 'evolve') { st.evo = Math.min(3, (st.evo || 0) + 1); st.hp = Math.min(st.maxHp, st.hp + st.maxHp * 0.2); pop(`🧬 進化！ 攻撃+${st.evo * 25}%`, 'heal'); bgm.sfx('heal'); drawHp(); drawBuffs(); }
      else if (k.kind === 'fossil') { st.active.forEach((i) => { if (foes[i].cd != null) foes[i].cd += k.pow; }); drawCd(); st.bonusT += 10; st.left += 10; st.total += 10; st.nullify = Math.min(NULL_MAX, st.nullify + 1); pop('🦴 時を閉じこめた！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'extinct') {
        bgm.sfx('boom'); const live = st.active.filter((i) => foes[i].cur > 0), weak = live.filter((i) => foes[i].cur <= foes[i].hp * 0.25);
        if (weak.length) weak.forEach((i, j) => hitEnemy(foes[i].cur, j ? '' : '🌋絶滅', true, i));
        else live.forEach((i, j) => hitEnemy(atkOf(x) * k.pow, j ? '' : '🌋' + k.name, true, i));
        const fl = document.querySelector('.rp-field'); if (fl) { fl.classList.remove('nuke'); void fl.offsetWidth; fl.classList.add('nuke'); }
        killCheck(); }
      else if (k.kind === 'antidote') { st.tox = 0; st.hp = Math.min(st.maxHp, st.hp + st.maxHp * k.pow); st.immune = 3; pop('🧪 解毒と免疫！', 'heal'); bgm.sfx('heal'); drawHp(); drawBuffs(); }
      else if (k.kind === 'deter') { st.deter = k.pow; pop('🏰 抑止の構え！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'treaty') { st.treaty = k.pow; pop('📜 不平等条約！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'decode') { // 暗号解読官ルイ：ねらった敵に攻撃＋その敵の攻撃を2ターン遅らせる
        bgm.sfx('skill'); const ti = foes[st.fi]?.cur > 0 && st.active.includes(st.fi) ? st.fi : st.active.find((i) => foes[i].cur > 0);
        if (ti !== undefined) { hitEnemy(atkOf(x) * k.pow, '🔐解読', true, ti); if (foes[ti].cd != null) { foes[ti].cd += 2; drawCd(); } }
        killCheck(); }
      else if (k.kind === 'peace') { // 講和の使者エルザ：全員にダメージ＋敵の攻撃−25%（バトル中ずっと・重ならない）＋HP25%回復
        bgm.sfx('heal'); st.active.filter((i) => foes[i].cur > 0).forEach((i, j) => hitEnemy(atkOf(x) * k.pow, j ? '' : '🕊️講和', true, i));
        st.peace = true; st.hp = Math.min(st.maxHp, st.hp + st.maxHp * 0.25); drawHp(); drawBuffs(); killCheck(); }
      else if (k.kind === 'mobilize') { t.forEach((m) => { if (m.id !== self.id && !st.lock[m.id]) st.gauge[m.id] = (st.gauge[m.id] || 0) + k.pow; }); st.mob = 3; pop('📯 総動員令！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'supply') { st.supply = k.pow; st.tox = 0; pop('🚂 補給線！', 'heal'); bgm.sfx('heal'); drawBuffs(); }
      else if (k.kind === 'armistice') { st.armistice = k.pow; pop('🏳️ 停戦合意！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'valkyrie') { st.revive = Math.max(st.revive, k.pow); st.nullify = Math.min(NULL_MAX, st.nullify + 1); pop('🪽 選定！', 'heal'); bgm.sfx('heal'); drawBuffs(); }
      else if (k.kind === 'bewitch') { st.bewitch = k.pow; pop('🦊 化かし！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'rebirth' || k.kind === 'thunder' || k.kind === 'feather') { // 全体攻撃＋それぞれの効果
        bgm.sfx('boom'); const ic = { rebirth: '🔥', thunder: '⚡', feather: '🪶' }[k.kind];
        st.active.filter((i) => foes[i].cur > 0).forEach((i, j) => hitEnemy(atkOf(x) * k.pow, j ? '' : ic + k.name.slice(0, 3), true, i));
        const fl = document.querySelector('.rp-field'); if (fl) { fl.classList.remove('nuke'); void fl.offsetWidth; fl.classList.add('nuke'); }
        if (k.kind === 'rebirth') { st.hp = st.maxHp; st.revive = Math.max(st.revive, 0.5); }
        if (k.kind === 'thunder') st.thunder = 3;
        if (k.kind === 'feather') { st.hp = Math.min(st.maxHp, st.hp + st.maxHp * 0.2); st.expMul = Math.max(st.expMul, 1.5); }
        drawHp(); drawBuffs(); killCheck(); }
      else if (k.kind === 'twinbite') { // デッドロック双頭竜：2つの頭で1回ずつ
        bgm.sfx('crit'); const live = st.active.filter((i) => foes[i].cur > 0), a = foes[st.fi]?.cur > 0 && live.includes(st.fi) ? st.fi : live[0];
        if (a !== undefined) { hitEnemy(atkOf(x) * k.pow, '🐉双頭', true, a); const b = live.find((i) => i !== a && foes[i].cur > 0) ?? (foes[a].cur > 0 ? a : undefined); if (b !== undefined) setTimeout(() => { if (!st.over && foes[b].cur > 0) { hitEnemy(atkOf(x) * k.pow, '🐉', true, b); killCheck(); } }, 240); }
        killCheck(); }
      else if (k.kind === 'chimera') { // UMLキメラ：全体攻撃＋仲間のゲージ+1
        bgm.sfx('boom'); st.active.filter((i) => foes[i].cur > 0).forEach((i, j) => hitEnemy(atkOf(x) * k.pow, j ? '' : '🦁咆哮', true, i));
        t.forEach((m) => { if (m.id !== self.id && !st.lock[m.id]) st.gauge[m.id] = (st.gauge[m.id] || 0) + 1; }); drawTeam(); killCheck(); }
      else if (k.kind === 'allknow') { st.allknow = k.pow; if (st.qOpen) applyKnow(); pop('👁️ 全知の泉！', 'info'); bgm.sfx('skill'); drawBuffs(); }
      else if (k.kind === 'healguard') { st.hp = st.maxHp; st.guard += 2; pop('全回復＆ガード！', 'heal'); bgm.sfx('heal'); drawHp(); }
      else if (k.kind === 'hint') {
        const all = [...document.querySelectorAll('#rp-q [data-c]')].filter((b) => !b.disabled);
        const wrong = all.filter((b) => +b.dataset.c !== st.q.answer);
        const nDel = Math.min(k.pow, all.length - 2); // 選択肢は最低2つ残す（○× で答えがわからないように）
        if (nDel > 0) { shuffle(wrong).slice(0, nDel).forEach((b) => { b.disabled = true; b.classList.add('rp-gone'); }); pop('ひらめき！', 'info'); }
        else { st.bonusT += 10; st.left += 10; st.total += 10; pop('ひらめき！ +10秒', 'info'); } // ○× の問題では制限時間+10秒
        bgm.sfx('skill');
      }
      if (DEF_ON[k.kind]) st.lock[self.id] = { k: k.kind, n: 0, after: 0, cost: self.skill.cost }; // 継承カンガルーが写したときも、カンガルーのゲージを止める
      if (self.id !== 'hero') cutIn(self); // 仲間のスキルはカットイン（発動した仲間の顔と名前）。主人公は吹き出しで話す
      if (self.id === 'hero') hsay(self.id === 'hero' ? (k.kind === 'hint' ? 'hint' : k.kind === 'dmg' ? 'shot' : k.kind === 'healguard' ? 'thanks' : k.kind === 'stardust' ? 'stardust' : 'today') : k.kind === 'heal' ? 'heal' : 'skill');
      drawTeam();
    }

    function finish(win) {
      st.over = true; clearInterval(st.timer);
      bgm.stop(); bgm.sfx(win ? 'win' : 'lose');
      if (isRev) {
        const ok = st.revOk || 0, all = foes.length, r = R();
        const oni = rev.rush && ok === all;
        let stg = '', stgUps = []; // 復讐ステージの報酬（正解した割合に応じて）
        if (rev.stage && ok) {
          const frac = ok / all, ups = [];
          if (rev.stage === 'exp') {
            const exp = Math.round(needExp(r.hero.lv) * 1.5 * frac), food = Math.max(1, Math.round(15 * frac));
            const grow = (id, o, name) => { if (addExp(id, o, exp)) ups.push(`${name} Lv.${o.lv}`); };
            grow('hero', r.hero, heroName()); r.party.forEach((pid) => r.owned[pid] && grow(pid, r.owned[pid], CHARS[pid].name)); addFood(food);
            stg = `<span>EXP ${exp}<em>経験値の復讐</em></span><span>🌰 ${food}</span>`;
          } else { const c = Math.round((800 + r.hero.lv * 40) * frac); r.coins += c; stg = `<span>🪙 ${c}<em>コインの復讐</em></span>`; }
          stgUps = ups;
          save();
        }
        if (oni) r.titles = [...new Set([...(r.titles || []), '復讐の鬼'])];
        bump('correct', st.correct); save(); ctx.renderTop?.();
        body().innerHTML = `<div class="rp-result${ok ? ' win' : ''}">
          <div class="rp-endicon">${ok === all ? '😈' : ok ? '👻' : '💫'}</div>
          <div class="rp-endtitle">${ok === all ? '完全復讐！' : win ? '復讐おわり' : 'GAME OVER'}</div>
          <p class="rp-endsub">${rev.stage ? `正解 ${ok} / ${all}　晴らした恨み ${st.revReal || 0}` : `晴らした恨み ${ok} / ${all}`}${st.revNg ? `　逃げられた ${st.revNg}` : ''}</p>
          <div class="rp-rewards">${stg}<span>🪙 ${st.revCoins || 0}<em>仕返しボーナス</em></span></div>
          ${stgUps.length ? `<div class="rp-ups"><b>LEVEL UP!</b>${stgUps.map((u) => `<span>${esc(u)}</span>`).join('')}</div>` : ''}
          ${oni ? '<p class="rp-unlock">👑 称号「復讐の鬼」を手に入れた！</p>' : ''}
          <p class="rp-starrule">正解した問題は本編の「復習」からも消えた。逃げられた敵は、また復讐リストに残る。</p>
          <div class="row"><button class="rp-btn big" id="rp-back">もどる</button></div></div>`;
        document.getElementById('rp-back').onclick = closeOv;
        return;
      }
      const r = R(), id = `${subj}-${lec}-${n}`, dk = `${id}#${d}`, first = win && !r.stars[dk];
      let coins = 0, exp = 0, food = 0, stars = 0, newBest = false, runN = 0, runMul = 1;
      const ups = [];
      bump('correct', st.correct);
      if (win) {
        stars = 1 + (st.hp / st.maxHp >= 0.5 ? 1 : 0) + (st.miss === 0 ? 1 : 0);
        newBest = stars > (r.stars[dk] || 0);
        // 報酬は敵の強さ（lvScale：後ろの章・後ろの回・後ろのステージほど大きい）に合わせる
        //   経験値は強さに比例、コインは強さ^0.8（ガチャが安くなりすぎないように）、🌰知恵の実は強さ4ごとに+1
        coins = Math.round((boss ? 120 : 40) * lvScale ** 0.8 * D.rew * st.coinMul) * (first ? 2 : 1) + st.rares * 150; // リスのスキルで×1.5
        exp = Math.round((boss ? 80 : 30) * lvScale * D.rew * st.expMul); // インコのスキルで×1.5
        food = (first ? 2 : 1) + Math.floor((lvScale - 1) / 4) + (boss ? 1 : 0);
        // 周回：同じステージ（同じ難易度）を勝つたびに報酬が10%ずつ減る（最低30%）。初クリアは100%
        r.runs = r.runs || {}; runN = r.runs[dk] || 0; r.runs[dk] = runN + 1;
        runMul = Math.max(0.3, 1 - 0.1 * runN);
        if (runMul < 1) { coins = Math.round(coins * runMul); exp = Math.round(exp * runMul); food = Math.max(1, Math.round(food * runMul)); }
        r.coins += coins; r.clear[id] = 1; if (newBest) r.stars[dk] = stars;
        const grow = (id, o, name) => { if (addExp(id, o, exp)) ups.push(`${name} Lv.${o.lv}`); };
        grow('hero', r.hero, heroName());
        r.party.forEach((pid) => r.owned[pid] && grow(pid, r.owned[pid], CHARS[pid].name));
        addFood(food);
        bump('stage'); if (boss) bump('boss'); if (stars === 3) bump('star3'); if (d) bump('hard');
        if (isLast && !r.lastWin?.[subj]) { r.lastWin = { ...(r.lastWin || {}), [subj]: 1 }; r.titles = [...new Set([...(r.titles || []), LB.crown])]; r.mats = (r.mats || 0) + 3; st.lastFirst = true; } // はじめて倒した：称号と💎×3
        if (isLast && stars === 3 && !r.owned[LB.reward]) { const id = LB.reward; r.owned[id] = joinAt(id); if (r.party.length < 3) r.party.push(id); st.joined = id; }
        if (isMid && stars === 3 && !r.owned[MID[subj].reward]) { const id = MID[subj].reward; r.owned[id] = joinAt(id); /* 主人公と同じレベルで仲間に */ if (r.party.length < 3) r.party.push(id); st.joined = id; }
      }
      save();
      const nextD = win && d < 2 && first ? DIFF[d + 1] : null;
      body().innerHTML = `<div class="rp-result${win ? ' win' : ''}">
        <div class="rp-endicon">${win ? '🏆' : '💫'}</div>
        <div class="rp-endtitle">${win ? 'STAGE CLEAR!' : 'GAME OVER'}</div>
        ${win ? `<div class="rp-endstars">${[1, 2, 3].map((k) => `<span class="${k <= stars ? 'on' : ''}" style="animation-delay:${k * 0.18}s">★</span>`).join('')}</div>
        <p class="rp-starrule">★1 クリア ${'✓'}　★2 HP半分以上 ${st.hp / st.maxHp >= 0.5 ? '✓' : '✗'}　★3 ノーミス ${st.miss === 0 ? '✓' : `✗（ミス${st.miss}）`}</p>` : ''}
        <p class="rp-hline"><img src="${heroSrc()}" alt=""><span>${esc(pick(HLINE[!win ? 'lose' : stars === 3 ? 'star3' : 'clear']))}</span></p>
        <p class="rp-endsub">${win ? `${esc(foes[foes.length - 1].name)}をたおした！${newBest && !first ? ' ★の記録更新！' : ''}` : `正解 ${st.correct}問。パーティを育ててまた挑戦しよう`}</p>
        ${win ? `<div class="rp-rewards"><span>🪙 ${coins}${first ? '<em>初クリア×2</em>' : ''}${st.rares ? `<em>レア+${st.rares * 150}</em>` : ''}</span><span>EXP ${exp}</span><span>🌰 ${food}</span>${st.mats ? `<span>${MAT.icon} ×${st.mats}</span>` : ''}</div>${runMul < 1 ? `<p class="rp-runs">🔁 ${runN + 1}回目のクリア：報酬×${Math.round(runMul * 100)}%（周回するほど減る・最低30%）</p>` : ''}` : ''}
        ${st.lastFirst ? `<p class="rp-unlock">👑 称号「${esc(LB.crown)}」と ${MAT.icon}×3 を手に入れた！</p>` : ''}
        ${st.joined ? `<div class="rp-joined">${iconHTML(st.joined)}<b>${RAR[CHARS[st.joined].rar]}${esc(CHARS[st.joined].name)} が仲間になった！</b></div>` : (isMid && win && !r.owned[MID[subj].reward]) || (isLast && win && !r.owned[LB.reward]) ? '<p class="rp-unlock">★3でクリアすると仲間になる！</p>' : ''}
        ${nextD ? `<p class="rp-unlock">${nextD.tag}${nextD.name}が解放された！</p>` : ''}
        ${ups.length ? `<div class="rp-ups"><b>LEVEL UP!</b>${ups.map((u) => `<span>${esc(u)}</span>`).join('')}</div>` : ''}
        <div class="row"><button class="rp-btn gold big" id="rp-again">${win ? 'もう一回' : 'リトライ'}</button><button class="rp-btn big" id="rp-back">マップへ</button></div></div>`;
      document.getElementById('rp-again').onclick = () => startBattle(subj, lec, n, d);
      document.getElementById('rp-back').onclick = closeOv;
    }

    body().onclick = (e) => {
      const sk = e.target.closest('[data-skill]'); if (sk && !sk.disabled) return useSkill(sk.dataset.skill);
      const tg = e.target.closest('[data-tg]'); if (tg && !st.over) { const i = +tg.dataset.tg; if (foes[i].cur > 0 && i !== st.fi) { st.fi = i; bgm.sfx('tap'); drawField(); } return; }
      const c = e.target.closest('#rp-q [data-c]'); if (c && !c.disabled) answer(+c.dataset.c, c);
    };
    if (isLast) { lastShow(LB).then(() => { if (st.over) return; layout(); hsay('last'); nextQuestion(); }); return; }
    layout();
    if (LB2 > 1) setTimeout(() => pop(`📚 本編の成果！攻撃×${LB2}`, 'lecb'), 500);
    if (chaosMsg.length) setTimeout(() => pop(chaosMsg[0], 'lecb'), LB2 > 1 ? 1600 : 700);
    setTimeout(() => hsay(isRev ? 'rev' : isMid ? (MID[subj].hidden ? 'hidden' : 'mid') : foes[0].rare ? 'rare' : boss ? 'boss' : d === 2 ? 'geki' : d === 1 ? 'hard' : 'start'), 200);
    nextQuestion();
  }

  // ヒマコロシの冒険タブから離れたとき
  function leave() { bgm.stop(); }

  // ヒマコロシのホームから使う：主人公・仲間の情報と記録（rec を書きかえるとレベルが変わる）
  function memberInfo(id) {
    const r = R();
    const m = member(id);
    return { ...m, rec: id === 'hero' ? r.hero : r.owned[id], cap: capOf(id) };
  }

  // 音（ヒマコロシ全体で共通）：'silent' | 'bgm'
  const sound = () => R().sound;
  function setSound(v) { R().sound = v; save(); bgm.setEnabled(v === 'bgm'); }
  return { renderQuestTab, leave, memberInfo, resetTab: () => { gtab = 'map'; mapView = 'chapters'; }, sound, setSound };
}
