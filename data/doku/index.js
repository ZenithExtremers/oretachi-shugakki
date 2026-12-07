// 毒と兵器（エクストラ章）。毒と薬 → 化学兵器の歴史と禁止 → 事件 → 兵器の歴史 → 戦車・軍艦・戦闘機 → 軍縮と国際ルール
// 歴史・事件・条約・見分け方・一般知識まで。作り方・量・効かせ方・性能を上げる話は入れない。問題はすべてオリジナル（4択）
import questions from './questions.js';
import lessons from './lessons.js';

export default {
  id: 'doku',
  name: '毒と兵器',
  choices: 4, // 4択（verify.mjs のチェック用）
  lectures: {
    1: '毒と薬・歴史の中の毒',
    2: '化学兵器の歴史',
    3: '化学兵器禁止条約とOPCW',
    4: '毒の事件',
    5: '兵器の歴史',
    6: '戦車と軍艦',
    7: '戦闘機の世代と有名な機体',
    8: '軍縮と国際ルール',
  },
  types: {
    know: 'しくみ',
    name: '名前',
    trivia: '豆知識',
  },
  pastExams: [],
  mocks: [
    { name: '毒と兵器 模試（32問）', minutes: 22, pass: 26, note: '8つの回から4問ずつ。26問（約8割）以上で合格', blueprint: [1, 2, 3, 4, 5, 6, 7, 8].map((lecture) => ({ lecture, n: 4 })) },
  ],
  lessons,
  groups: questions,
};
