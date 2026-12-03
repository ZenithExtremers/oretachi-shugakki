// 太陽系（水星 → 金星 → 地球 → 火星 → 木星 → 土星 → 天王星 → 海王星と太陽系の果て）。問題はすべてオリジナル（4択）
import questions from './questions.js';
import lessons from './lessons.js';

export default {
  id: 'taiyo',
  name: '太陽系',
  choices: 4, // 4択（verify.mjs のチェック用）
  lectures: {
    1: '水星',
    2: '金星',
    3: '地球',
    4: '火星',
    5: '木星',
    6: '土星',
    7: '天王星',
    8: '海王星と太陽系の果て',
  },
  types: {
    num: '数字',
    know: 'しくみ',
    name: '名前',
    explore: '探査',
    trivia: '豆知識',
  },
  pastExams: [],
  mocks: [
    { name: '太陽系 模試（32問）', minutes: 22, pass: 26, note: '8つの回から4問ずつ。26問（約8割）以上で合格', blueprint: [1, 2, 3, 4, 5, 6, 7, 8].map((lecture) => ({ lecture, n: 4 })) },
  ],
  lessons,
  groups: questions,
};
