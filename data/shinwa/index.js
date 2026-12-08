// 世界の神話（エクストラ章）。ギリシャ → ギリシャの英雄 → 北欧 → エジプト → メソポタミア → インドと中国 → 日本 → ケルト・アステカと世界
// 神話・伝承として紹介し、今も信仰されている宗教をからかったり優劣をつけたりしない。問題はすべてオリジナル（4択）
import questions from './questions.js';
import lessons from './lessons.js';

export default {
  id: 'shinwa',
  name: '世界の神話',
  choices: 4, // 4択（verify.mjs のチェック用）
  lectures: {
    1: 'ギリシャ神話・オリンポスの神々',
    2: 'ギリシャの英雄と怪物',
    3: '北欧神話',
    4: 'エジプト神話',
    5: 'メソポタミアの神話',
    6: 'インドと中国の神話',
    7: '日本の神話',
    8: 'ケルト・アステカと世界の神話',
  },
  types: {
    know: 'しくみ',
    name: '名前',
    trivia: '豆知識',
  },
  pastExams: [],
  mocks: [
    { name: '世界の神話 模試（32問）', minutes: 22, pass: 26, note: '8つの回から4問ずつ。26問（約8割）以上で合格', blueprint: [1, 2, 3, 4, 5, 6, 7, 8].map((lecture) => ({ lecture, n: 4 })) },
  ],
  lessons,
  groups: questions,
};
