// 世界大戦（エクストラ章）。第一次世界大戦の始まり → 戦い → 終わりと戦後 → 戦間期と第二次世界大戦の始まり → ヨーロッパ → アジア・太平洋 → 大戦の終わり → 戦後の世界
// 流れ・主な戦いと作戦・外交と条約・戦後まで。兵器の性能の話は入れない。問題はすべてオリジナル（4択）
import questions from './questions.js';
import lessons from './lessons.js';

export default {
  id: 'taisen',
  name: '世界大戦',
  choices: 4, // 4択（verify.mjs のチェック用）
  lectures: {
    1: '第一次世界大戦の始まり',
    2: '第一次世界大戦の戦い',
    3: '第一次世界大戦の終わりと戦後',
    4: '戦間期と第二次世界大戦の始まり',
    5: 'ヨーロッパと北アフリカの戦い',
    6: 'アジア・太平洋の戦い',
    7: '大戦の終わり',
    8: '戦後の世界',
  },
  types: {
    know: 'しくみ',
    name: '名前',
    trivia: '豆知識',
  },
  pastExams: [],
  mocks: [
    { name: '世界大戦 模試（32問）', minutes: 22, pass: 26, note: '8つの回から4問ずつ。26問（約8割）以上で合格', blueprint: [1, 2, 3, 4, 5, 6, 7, 8].map((lecture) => ({ lecture, n: 4 })) },
  ],
  lessons,
  groups: questions,
};
