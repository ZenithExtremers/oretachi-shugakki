// データベース（db）
import groups from './groups.js';
import l8 from './l8.js';
import l9 from './l9.js';
import l10 from './l10.js';
import l11 from './l11.js';
import l12 from './l12.js';
import lessons from './lessons.js';

export default {
  id: 'db',
  name: 'データベース',
  lang: 'sql', // verify.mjs が MariaDB（MySQL 互換）で SQL の結果を確かめる
  lectures: {
    2: '第02回 データベースとは・4大命令',
    3: '第03回 データの検索',
    4: '第04回 検索結果の加工',
    5: '第05回 式・演算子・関数',
    6: '第06回 集計とグループ化',
    7: '第07回 副問合せ',
    8: '第08回 テーブルの結合',
    9: '第09回 テーブルの作成・支援機能',
    10: '第10回 テーブルの設計と正規化',
    11: '第11回 物理設計と支援機能',
    12: '第12回 トランザクション',
  },
  types: {
    cloze: '文章の空欄補充',
    term: '用語・ルール',
    output: 'SQLの実行結果',
    fill: 'SQLの空欄・正しいSQL',
    scene: '2人で同時に動かす実験',
  },
  pastExams: [],
  mock: {
    name: '模試（30問）',
    minutes: 60,
    note: '本番の形式が分からないため、C/C++ と同じ5択30問で作っています',
    blueprint: [
      { lecture: 2, n: 5 }, { lecture: 3, n: 5 }, { lecture: 4, n: 4 }, { lecture: 5, n: 4 },
      { lecture: 6, n: 4 }, { lecture: 7, n: 4 }, { lecture: 8, n: 4 },
    ],
  },
  mocks: [
    { name: '総合模試（{range}・30問）', minutes: 60, all: 30, note: 'すべての回から均等に出題' },
  ],
  lessons,
  groups: [...groups, ...l8, ...l9, ...l10, ...l11, ...l12],
};
