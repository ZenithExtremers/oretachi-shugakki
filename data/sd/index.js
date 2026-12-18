// ソフトウェア設計（sd）
import groups from './groups.js';
import l8 from './l8.js';
import l9 from './l9.js';
import l10 from './l10.js';
import l11 from './l11.js';
import l12 from './l12.js';
import lessons from './lessons.js';

export default {
  id: 'sd',
  name: 'ソフトウェア設計',
  lectures: {
    1: '第01回 オブジェクト指向とUML',
    2: '第02回 ユースケース図',
    4: '第04回 オブジェクト図',
    5: '第05回 クラス図',
    6: '第06回 シーケンス図',
    7: '第07回 コミュニケーション図',
    8: '第08回 ステートマシン図',
    9: '第09回 アクティビティ図',
    10: '第10回 パッケージ図',
    11: '第11回 ケーススタディ①（授業支援システム）',
    12: '第12回 ケーススタディ②（設計）',
  },
  types: {
    cloze: '文章の空欄補充',
    term: '用語・表記法',
    diagram: '図を読む',
  },
  pastExams: [],
  mock: {
    name: '模試（30問）',
    minutes: 60,
    note: '本番の形式が分からないため、C/C++ と同じ5択30問で作っています',
    blueprint: [
      { lecture: 1, n: 4 }, { lecture: 2, n: 4 }, { lecture: 4, n: 4 }, { lecture: 5, n: 5 },
      { lecture: 6, n: 4 }, { lecture: 7, n: 4 }, { lecture: 8, n: 5 },
    ],
  },
  mocks: [
    { name: '総合模試（{range}・30問）', minutes: 60, all: 30, note: 'すべての回から均等に出題' },
  ],
  lessons,
  groups: [...groups, ...l8, ...l9, ...l10, ...l11, ...l12],
};
