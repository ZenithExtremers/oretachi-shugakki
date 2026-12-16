// データベース 第11回 物理設計と支援機能（インデックス・ビュー・採番・バックアップ）（講義資料をもとにしたオリジナル問題）
import { code, spread } from '../lib.js';

const t = (name, cols, rows) => ({ name, cols, rows });
const kakeibo11 = t('kakeibo11', ['date', 'himoku_id', 'memo', 'deposit', 'withdraw'], [
  ['2024-03-31', 3, 'チョコ', 0, 190],
  ['2024-04-02', 3, '不明', 0, 250],
  ['2024-04-10', 2, '4月の家賃', 0, 60000],
  ['2024-04-11', 1, '給料', 210000, 0],
  ['2024-04-12', 3, '不明', 0, 300],
  ['2024-05-11', 1, '給料', 210000, 0],
  ['2024-05-13', 3, 'お菓子', 0, 450],
]);
const himoku11 = t('himoku11', ['id', 'name'], [[1, '給与'], [2, '家賃'], [3, '食費']]);

const R = { lang: 'sql', tableChoices: true };
// ビューや表を作る問題は、前の問題の残りを先に消しておく
const CLEAN = 'DROP VIEW IF EXISTS kakeibo4; DROP TABLE IF EXISTS himoku2;\n';
const VIEW = `CREATE VIEW kakeibo4 AS
SELECT * FROM kakeibo11
 WHERE date >= '2024-04-01'
   AND date <= '2024-04-30';`;

export default spread([
  {
    id: 'db-l11-g01', lecture: 11, type: 'cloze', title: 'データベースの支援機能',
    intro: '次の文章の空欄［A］〜［E］に入る語句を選べ。',
    passage: '本の索引のように、列の値がどの行にあるかを記録して検索を速くするしくみを［A］という。結果表をテーブルのように扱えるようにする［B］の実体は「名前を付けた SELECT 文」である。主キーに連番を振るとき、最後に発行した番号を専用のテーブルに記録する方法を［C］といい、どの DBMS でも使える。Oracle DB や MariaDB などでは、採番した最新の値を記憶して「次の値」を取り出せる［D］も使える。万が一のデータ消失に備えて、データベースの全内容をファイルに出力するしくみを［E］という。',
    sharedChoices: ['シーケンス', 'ビュー', 'バックアップ', 'インデックス', '採番テーブル'],
    questions: [
      { id: 'db-l11-q01', q: '［A］', answer: 3, exp: 'CREATE INDEX インデックス名 ON テーブル名(列名) で作る。インデックスには名前が必要。' },
      { id: 'db-l11-q02', q: '［B］', answer: 1, exp: 'CREATE VIEW ビュー名 AS SELECT文。データを内部に持たない仮想的なテーブル。' },
      { id: 'db-l11-q03', q: '［C］', answer: 4, exp: '管理に手間はかかるが、記号や数字の混ざった独自の形式の番号も重複せず採番できる。' },
      { id: 'db-l11-q04', q: '［D］', answer: 0, exp: 'シーケンスから取り出した値は、ロールバックしても戻らない。' },
      { id: 'db-l11-q05', q: '［E］', answer: 2, exp: '定期的に自動で行い、別の記憶媒体に保管する。重要なデータは遠隔地にも保管する（災害復旧対策）。' },
    ],
  },
  {
    id: 'db-l11-g02', lecture: 11, type: 'term', title: '物理設計',
    questions: [
      {
        id: 'db-l11-q06', q: '物理設計の手順として正しい順番はどれか。',
        choices: ['テーブル名・列名 → 型 → 制約・デフォルト値 → インデックス → その他', '型 → テーブル名・列名 → インデックス → 制約・デフォルト値 → その他', 'インデックス → 型 → テーブル名・列名 → 制約・デフォルト値 → その他', '制約・デフォルト値 → テーブル名・列名 → 型 → インデックス → その他', 'テーブル名・列名 → インデックス → 型 → その他 → 制約・デフォルト値'],
        answer: 0, exp: '最後の「その他」で、ビューの作成やテーブルの分割・正規化崩しなどを検討する。',
      },
      {
        id: 'db-l11-q07', q: 'テーブル名「利用者」の物理名として USER を避けるべき理由はどれか。',
        choices: ['SQL の予約語なので、名前として使うとエラーや混乱の元になる', '4文字以下の名前は使えないから', '英語の名前は使えないから', '大文字の名前は使えないから', '論理名と同じになってしまうから'],
        answer: 0, exp: '物理名はプログラムが使う名前、論理名は人間向けの名前。物理名は予約語を避け、USERS や MEMBERS などにする。',
      },
      {
        id: 'db-l11-q08', q: '「管理に適した形」と「利用に適した形」について正しいものはどれか。',
        choices: ['正規化したテーブルは矛盾が起きにくく管理に向くが、使うときは JOIN で結合して利用に適した形にする', '正規化すると JOIN が不要になる', '利用に適した形のまま保存するのが最も安全', '正規化したテーブルは利用に向き、管理には向かない', 'JOIN した結果を直接 UPDATE するのがふつう'],
        answer: 0, exp: '保存は「1つの事実は1か所に」、取り出すときに結合する。よく結合して使うなら、結合済みのビューを作っておくと便利。',
      },
    ],
  },
  {
    id: 'db-l11-g03', lecture: 11, type: 'term', title: 'インデックスが効く場面・効かない場面',
    questions: [
      {
        id: 'db-l11-q09', q: 'memo 列にインデックスがあるとき、インデックスが使われる可能性が最も低いものはどれか。', mono: true,
        choices: ["WHERE memo LIKE '%明'", "WHERE memo = '不明'", "WHERE memo LIKE '不%'", 'ORDER BY memo', 'JOIN … ON 表A.memo = 表B.memo'],
        answer: 0, exp: '後方一致や部分一致（先頭が %）では、ふつうインデックスは使われない。完全一致・前方一致は使われうる。',
      },
      {
        id: 'db-l11-q10', q: 'インデックスを設定すると効果が得られやすい列として、最も適切なものはどれか。',
        choices: ['JOIN の結合条件に頻繁に登場する外部キーの列', 'ほとんど検索に使わないメモ欄', '毎秒書き換わるカウンタの列', 'すべての列', '主キー以外で一度も WHERE に出ない列'],
        answer: 0, exp: 'WHERE 句・ORDER BY 句・JOIN の結合条件に頻繁に登場する列が狙い目。',
      },
      {
        id: 'db-l11-q11', q: 'インデックスの作りすぎ（乱用）によるデメリットとして正しいものはどれか。',
        choices: ['ディスク容量を消費し、INSERT・UPDATE・DELETE のたびにインデックスも書き換えるのでオーバーヘッドが増える', 'SELECT がすべて遅くなる', '主キーが使えなくなる', 'テーブルのデータが消える', 'JOIN ができなくなる'],
        answer: 0, exp: '特に INSERT は WHERE などと一緒に使われないので、副作用に注意が必要。',
      },
      {
        id: 'db-l11-q12', q: 'DBMS が SQL を実行する前に立てる「どの表に、どの順番で、どの方法でアクセスするか」の作戦を調べる文はどれか。', mono: true,
        choices: ['EXPLAIN', 'DESCRIBE', 'SHOW INDEX', 'ANALYZE TABLE', 'CHECK'],
        answer: 0, exp: '作戦はプラン（plan）。MariaDB では EXPLAIN SELECT … で、インデックスを使うかどうかなどが分かる。',
      },
    ],
  },
  {
    id: 'db-l11-g04', lecture: 11, type: 'fill', title: 'インデックスを作る・消す',
    tables: [kakeibo11],
    checks: [
      { sql: 'CREATE INDEX memo_idx ON kakeibo11(memo); SELECT COUNT(*) AS n FROM kakeibo11 WHERE memo = \'不明\'; DROP INDEX memo_idx ON kakeibo11;', expect: 'n\n2' },
    ],
    questions: [
      {
        id: 'db-l11-q13', q: 'kakeibo11 テーブルの memo 列に memo_idx という名前のインデックスを作る SQL はどれか。', mono: true,
        choices: ['CREATE INDEX memo_idx ON kakeibo11(memo);', 'CREATE INDEX kakeibo11 ON memo_idx(memo);', 'CREATE INDEX ON kakeibo11(memo);', 'ALTER INDEX memo_idx ON kakeibo11(memo);', 'CREATE TABLE INDEX memo_idx (memo);'],
        answer: 0, exp: 'CREATE INDEX インデックス名 ON テーブル名(列名)。複数の列をまとめた複合インデックスも作れる。',
      },
      {
        id: 'db-l11-q14', q: 'MariaDB で memo_idx を削除する SQL はどれか。', mono: true,
        choices: ['DROP INDEX memo_idx ON kakeibo11;', 'DROP INDEX kakeibo11;', 'DELETE INDEX memo_idx;', 'DROP TABLE memo_idx;', 'REMOVE INDEX memo_idx ON kakeibo11;'],
        answer: 0, exp: '標準は DROP INDEX インデックス名。SQL Server や MySQL・MariaDB では ON テーブル名 を付ける。',
      },
    ],
  },
  {
    id: 'db-l11-g05', lecture: 11, type: 'output', title: 'ビューを作って使う', ...R,
    tables: [kakeibo11],
    questions: [
      {
        id: 'db-l11-q15', q: '次の SQL を実行したとき、最後の SELECT の結果はどれか。',
        code: code`
${VIEW}
SELECT SUM(withdraw) AS total FROM kakeibo4;`,
        sql: CLEAN + VIEW + '\nSELECT SUM(withdraw) AS total FROM kakeibo4;',
        choices: ['total\n60550', 'total\n61190', 'total\n60740', 'total\n61640', 'total\n550'],
        answer: 0, exp: '4月の4行だけが対象。250 + 60000 + 0 + 300 = 60550。3月のチョコや5月のお菓子は入らない。',
      },
      {
        id: 'db-l11-q16', q: '上のビューを作ったあと、次の SQL を実行した。結果はどれか。',
        code: code`
INSERT INTO kakeibo11 VALUES ('2024-04-20', 3, 'パン', 0, 200);
SELECT COUNT(*) AS n FROM kakeibo4;`,
        sql: CLEAN + VIEW + "\nINSERT INTO kakeibo11 VALUES ('2024-04-20', 3, 'パン', 0, 200);\nSELECT COUNT(*) AS n FROM kakeibo4;",
        choices: ['n\n5', 'n\n4', 'n\n8', 'n\n1', 'n\n0'],
        answer: 0, exp: 'ビューはデータを持たず、使うたびに元の SELECT 文に展開される。元のテーブルに4月の行が増えれば、ビューの結果も増える。',
      },
    ],
  },
  {
    id: 'db-l11-g06', lecture: 11, type: 'term', title: 'ビューのメリットと注意点',
    questions: [
      {
        id: 'db-l11-q17', q: 'ビューのメリットとして正しくないものはどれか。',
        choices: ['データを複製して持つので、元のテーブルより必ず速い', '同じ WHERE 句を何度も書かずに、シンプルな SQL で済む', '秘密の列を除いたビューを作り、GRANT で「テーブルは禁止・ビューは許可」とできる', '結合済みの形を定義しておける', 'テーブルと同じように SELECT できる'],
        answer: 0, exp: 'ビューは名前を付けた SELECT 文にすぎない。たくさんのビューを重ねると、展開後の SQL が複雑になり重くなることもある。',
      },
      {
        id: 'db-l11-q18', q: 'ビューに対する操作として正しいものはどれか。',
        choices: ['いくつかの条件がそろわなければ SELECT しかできない（条件は DBMS による）', 'テーブルと同じく自由に INSERT・UPDATE できる', 'DROP TABLE で削除する', 'インデックスを作らないと SELECT できない', 'ビューを作ると元のテーブルは変更できなくなる'],
        answer: 0, exp: '削除は DROP VIEW ビュー名。多くの DBMS では CREATE OR REPLACE VIEW で定義し直せる（SQLite を除く）。',
      },
    ],
  },
  {
    id: 'db-l11-g07', lecture: 11, type: 'output', title: '連番を振る（AUTO_INCREMENT）', ...R,
    tables: [himoku11],
    questions: [
      {
        id: 'db-l11-q19', q: 'MariaDB で次の SQL を順に実行したとき、最後の SELECT の結果はどれか。',
        code: code`
CREATE TABLE himoku2 (
   id INT AUTO_INCREMENT PRIMARY KEY,
   name VARCHAR(20)
);
INSERT INTO himoku2 (name) VALUES ('給与'), ('家賃'), ('食費');
DELETE FROM himoku2 WHERE id = 3;
INSERT INTO himoku2 (name) VALUES ('水道光熱費');
SELECT * FROM himoku2;`,
        sql: CLEAN + `CREATE TABLE himoku2 (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(20));
INSERT INTO himoku2 (name) VALUES ('給与'), ('家賃'), ('食費');
DELETE FROM himoku2 WHERE id = 3;
INSERT INTO himoku2 (name) VALUES ('水道光熱費');
SELECT * FROM himoku2;`,
        choices: [
          'id|name\n1|給与\n2|家賃\n4|水道光熱費',
          'id|name\n1|給与\n2|家賃\n3|水道光熱費',
          'id|name\n1|給与\n2|家賃\n3|食費\n4|水道光熱費',
          'id|name\n1|給与\n2|家賃\nNULL|水道光熱費',
          'id|name\n0|水道光熱費\n1|給与\n2|家賃',
        ],
        answer: 0, exp: '削除した 3 は再利用されず、次は 4 が振られる。主キーの「不変性」が守られる。',
      },
      {
        id: 'db-l11-q20', q: 'SELECT MAX(id) + 1 FROM himoku11 で次の番号を決める方法をおすすめしない理由として正しいものはどれか。', tableChoices: false,
        choices: ['ロックしないと複数の人に同じ番号が振られ、最後の行を消すと同じ番号を再利用してしまう', 'MAX 関数が数値に使えないから', '結果が必ず NULL になるから', '主キーの列には MAX が使えないから', '番号が1つ飛ばしになるから'],
        answer: 0, exp: 'ロックするとパフォーマンスが落ちる。番号の再利用は主キーの不変性を崩す。',
      },
      {
        id: 'db-l11-q21', q: '連番を自動で振る列を定義するキーワードの組み合わせとして正しいものはどれか。', tableChoices: false,
        choices: ['MySQL・MariaDB は AUTO_INCREMENT、SQLite は AUTOINCREMENT、SQL Server は IDENTITY', 'すべての DBMS で AUTO_INCREMENT', 'MariaDB は SERIAL 型だけ', 'SQLite は IDENTITY', 'Oracle DB は AUTOINCREMENT'],
        answer: 0, exp: 'Oracle DB・Db2・PostgreSQL は GENERATED ALWAYS AS IDENTITY。PostgreSQL は SERIAL 型も使える。',
      },
    ],
  },
  {
    id: 'db-l11-g08', lecture: 11, type: 'term', title: '安全に使う（ACID とバックアップ）',
    questions: [
      {
        id: 'db-l11-q22', q: 'ACID 特性のうち「記録した情報は消滅せず保持され続ける」ものはどれか。',
        choices: ['永続性（Durability）', '原子性（Atomicity）', '一貫性（Consistency）', '分離性（Isolation）', '可用性（Availability）'],
        answer: 0, exp: '原子性・一貫性・分離性はトランザクションや制約などでカバーし、永続性はバックアップなどで守る。',
      },
      {
        id: 'db-l11-q23', q: '口座振替で「A から引いたが B に足す前に止まった」状態にならないことを保証するのはどれか。',
        choices: ['原子性（Atomicity）', '永続性（Durability）', '分離性（Isolation）', '一貫性（Consistency）', '正規化'],
        answer: 0, exp: '処理が中断しても中途半端な状態にならない（全部やるか、全部やらないか）。',
      },
      {
        id: 'db-l11-q24', q: 'オフラインバックアップとオンラインバックアップについて正しいものはどれか。',
        choices: ['オフラインはデータベースを止めて取るので整合性を保ちやすいが、その間データ処理ができない', 'オンラインはデータベースを止めて取る', 'オフラインは稼働中にいつでも取れる', 'バックアップ中に UPDATE しても必ず整合性は保たれる', 'バックアップは同じディスクに置けば十分'],
        answer: 0, exp: '多くの DBMS は稼働しながら整合性のあるバックアップを取れるオンラインバックアップ機能も持つ（制約もあるのでマニュアルを確認）。',
      },
    ],
  },
]);
