// 恐竜・古生物（エクストラ章）。地球の歴史 → 化石 → 古生代 → 中生代の3つの紀 → 大絶滅と鳥。問題はすべてオリジナル（4択）
import questions from './questions.js';
import lessons from './lessons.js';

export default {
  id: 'kyoryu',
  name: '恐竜・古生物',
  choices: 4, // 4択（verify.mjs のチェック用）
  lectures: {
    1: '地球の歴史と地質年代',
    2: '化石のしくみ',
    3: '古生代の海',
    4: '陸への進出と大絶滅',
    5: '三畳紀 恐竜の誕生',
    6: 'ジュラ紀 巨大な恐竜たち',
    7: '白亜紀 恐竜の最盛期',
    8: '大絶滅と恐竜の子孫',
  },
  types: {
    num: '数字',
    know: 'しくみ',
    name: '名前',
    fossil: '化石・発見',
    trivia: '豆知識',
  },
  pastExams: [],
  mocks: [
    { name: '恐竜・古生物 模試（32問）', minutes: 22, pass: 26, note: '8つの回から4問ずつ。26問（約8割）以上で合格', blueprint: [1, 2, 3, 4, 5, 6, 7, 8].map((lecture) => ({ lecture, n: 4 })) },
  ],
  lessons,
  groups: questions,
};
