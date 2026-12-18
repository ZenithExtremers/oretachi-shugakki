// データベース 第12回 トランザクション（コミット・ロールバック・分離レベル・ロック・デッドロック）（講義資料・実験課題をもとにしたオリジナル問題）
import { code, spread } from '../lib.js';

const t = (name, cols, rows) => ({ name, cols, rows });
const account = t('account', ['id', 'name', 'balance'], [[1, 'Alice', 100000], [2, 'Bob', 50000]]);
const R = { lang: 'sql', tableChoices: true };
const ORIG = 'id|name|balance\n1|Alice|100000\n2|Bob|50000';

export default spread([
  {
    id: 'db-l12-g01', lecture: 12, type: 'cloze', title: 'トランザクションの基本',
    intro: '次の文章の空欄［A］〜［E］に入る語句を選べ。',
    passage: '複数の SQL 文をひとかたまりとして扱うよう DBMS に指示できる。このかたまりを［A］という。中の SQL 文は「すべて実行された」か「1つも実行されていない」かのどちらかになり、この性質を［B］という。途中の変更は「仮の状態」で、最後に［C］すると確定し、［D］するとすべて「なかったこと」になる。多くの SQL クライアントは、1つの SQL 文を実行するたびに裏で自動的に確定する［E］で動いているため、うっかり DELETE するとすぐに確定してしまう。',
    sharedChoices: ['自動コミットモード', 'ロールバック', 'トランザクション', '原子性', 'コミット'],
    questions: [
      { id: 'db-l12-q01', q: '［A］', answer: 2, exp: 'transaction（TX）。BEGIN（MySQL では START TRANSACTION も）で始める。' },
      { id: 'db-l12-q02', q: '［B］', answer: 3, exp: 'atomicity。全部そろってはじめて1つの処理になる状態を「原子」にたとえた。' },
      { id: 'db-l12-q03', q: '［C］', answer: 4, exp: 'COMMIT。ここまでを1つのトランザクションとして確定する。' },
      { id: 'db-l12-q04', q: '［D］', answer: 1, exp: 'ROLLBACK。SQL のエラーや電源断のときも自動で行われる。' },
      { id: 'db-l12-q05', q: '［E］', answer: 0, exp: 'auto commit mode。BEGIN で明示的にトランザクションを始めれば、COMMIT するまで確定しない。' },
    ],
  },
  {
    id: 'db-l12-g02', lecture: 12, type: 'output', title: 'コミットとロールバックを試す（実験課題2）', ...R,
    tables: [account],
    questions: [
      {
        id: 'db-l12-q06', q: '次の SQL を実行したとき、最後の SELECT の結果はどれか。',
        code: code`
START TRANSACTION;
UPDATE account SET balance = balance - 30000 WHERE id = 1;
UPDATE account SET balance = balance + 30000 WHERE id = 2;
ROLLBACK;
SELECT * FROM account;`,
        sql: `START TRANSACTION;
UPDATE account SET balance = balance - 30000 WHERE id = 1;
UPDATE account SET balance = balance + 30000 WHERE id = 2;
ROLLBACK;
SELECT * FROM account;`,
        choices: [ORIG, 'id|name|balance\n1|Alice|70000\n2|Bob|80000', 'id|name|balance\n1|Alice|70000\n2|Bob|50000', 'id|name|balance\n1|Alice|100000\n2|Bob|80000', 'id|name|balance'],
        answer: 0, exp: 'ROLLBACK で2つの UPDATE がどちらも取り消され、最初の状態に戻る。',
      },
      {
        id: 'db-l12-q07', q: 'ROLLBACK を COMMIT に変えて実行したとき、最後の SELECT の結果はどれか。',
        code: code`
START TRANSACTION;
UPDATE account SET balance = balance - 30000 WHERE id = 1;
UPDATE account SET balance = balance + 30000 WHERE id = 2;
COMMIT;
SELECT * FROM account;`,
        sql: `START TRANSACTION;
UPDATE account SET balance = balance - 30000 WHERE id = 1;
UPDATE account SET balance = balance + 30000 WHERE id = 2;
COMMIT;
SELECT * FROM account;`,
        choices: ['id|name|balance\n1|Alice|70000\n2|Bob|80000', ORIG, 'id|name|balance\n1|Alice|70000\n2|Bob|50000', 'id|name|balance\n1|Alice|130000\n2|Bob|20000', 'id|name|balance\n1|Alice|100000\n2|Bob|80000'],
        answer: 0, exp: 'COMMIT で両方の変更が確定する。合計 150000 円は変わらない。',
      },
      {
        id: 'db-l12-q08', q: '次の SQL を実行したとき、最後の SELECT の結果はどれか。',
        code: code`
START TRANSACTION;
DELETE FROM account WHERE id = 2;
SELECT COUNT(*) AS n FROM account;
ROLLBACK;
SELECT COUNT(*) AS n FROM account;`,
        sql: `START TRANSACTION;
DELETE FROM account WHERE id = 2;
ROLLBACK;
SELECT COUNT(*) AS n FROM account;`,
        choices: ['n\n2', 'n\n1', 'n\n0', 'n\n3', 'n\nNULL'],
        answer: 0, exp: 'コミット前なら DELETE でさえ取り消せる（途中の SELECT では 1 と見えるが、最後は 2 に戻る）。',
      },
    ],
  },
  {
    id: 'db-l12-g03', lecture: 12, type: 'term', title: '同時実行の3つの副作用',
    questions: [
      {
        id: 'db-l12-q09', q: 'まだコミットされていない未確定の変更を、ほかの人が読めてしまう副作用はどれか。',
        choices: ['ダーティーリード', '反復不能読み取り', 'ファントムリード', 'デッドロック', 'ロールバック'],
        answer: 0, exp: 'その後取り消されるかもしれない情報をもとに処理してしまうので、とても危険。',
      },
      {
        id: 'db-l12-q10', q: 'SELECT したあと、ほかの人が UPDATE で書き換えたため、もう一度 SELECT すると結果が違ってしまう副作用はどれか。',
        choices: ['反復不能読み取り', 'ダーティーリード', 'ファントムリード', '自動コミット', '排他ロック'],
        answer: 0, exp: '例：出金額の合計（35000円）を出したあとに家賃が 60000 円へ訂正され、最大値が合計より大きくなって矛盾する。',
      },
      {
        id: 'db-l12-q11', q: '2回の SELECT の間に、ほかの人が INSERT で行を追加したため、行数が変わってしまう副作用はどれか。',
        choices: ['ファントムリード', '反復不能読み取り', 'ダーティーリード', 'デッドロック', '共有ロック'],
        answer: 0, exp: 'phantom（幻）のように行が現れる。UPDATE で値が変わるのは反復不能読み取り。',
      },
    ],
  },
  {
    id: 'db-l12-g04', lecture: 12, type: 'term', title: 'トランザクション分離レベル',
    questions: [
      {
        id: 'db-l12-q12', q: 'ダーティーリードだけを防ぎ、多くの DBMS で初期設定になっている分離レベルはどれか。',
        choices: ['READ COMMITTED', 'READ UNCOMMITTED', 'REPEATABLE READ', 'SERIALIZABLE', 'AUTO COMMIT'],
        answer: 0, exp: 'さほど厳しいロックをかけないので、ある程度高速に動く。たいていはこれで大丈夫。',
      },
      {
        id: 'db-l12-q13', q: '3つの副作用をすべて防げるが、最も遅い分離レベルはどれか。',
        choices: ['SERIALIZABLE', 'REPEATABLE READ', 'READ COMMITTED', 'READ UNCOMMITTED', 'EXCLUSIVE'],
        answer: 0, exp: '上から READ UNCOMMITTED（高速・危険）→ READ COMMITTED → REPEATABLE READ → SERIALIZABLE（安全・低速）。',
      },
      {
        id: 'db-l12-q14', q: 'REPEATABLE READ で、まだ起こる恐れがある副作用はどれか。',
        choices: ['ファントムリード', 'ダーティーリード', '反復不能読み取り', '3つとも起きない', '3つとも起きる'],
        answer: 0, exp: 'ダーティーリードと反復不能読み取りは発生しない。ファントムリードは恐れあり（表9-1）。',
      },
      {
        id: 'db-l12-q15', q: '分離レベルを SERIALIZABLE にする SQL はどれか。', mono: true,
        choices: ['SET TRANSACTION ISOLATION LEVEL SERIALIZABLE', 'BEGIN SERIALIZABLE', 'LOCK TABLE SERIALIZABLE', 'COMMIT SERIALIZABLE', 'SELECT … FOR SERIALIZABLE'],
        answer: 0, exp: 'DBMS によっては SET CURRENT ISOLATION を使う。Oracle DB は READ COMMITTED と SERIALIZABLE だけ使える。',
      },
    ],
  },
  {
    id: 'db-l12-g05', lecture: 12, type: 'scene', lang: 'sql', title: 'ダーティーリードの実験（実験課題3）',
    code: code`
-- ① A：READ UNCOMMITTED にして START TRANSACTION;
--      SELECT * FROM account WHERE id = 1;     → 100000
-- ② B：READ UNCOMMITTED にして START TRANSACTION;
--      UPDATE account SET balance = balance - 10000 WHERE id = 1;
-- ③ A：SELECT * FROM account WHERE id = 1;     → ？
-- ④ B：ROLLBACK;
-- ⑤ A：SELECT * FROM account WHERE id = 1;     → ？`,
    questions: [
      {
        id: 'db-l12-q16', q: '③で A に見える Alice の残高はどれか。',
        choices: ['90000', '100000', '110000', '0', 'B が終わるまで待たされて何も見えない'],
        answer: 0, exp: 'READ UNCOMMITTED なので、B がまだコミットしていない変更まで読めてしまう（ダーティーリード）。',
      },
      {
        id: 'db-l12-q17', q: '⑤で A に見える Alice の残高はどれか。',
        choices: ['100000', '90000', '80000', '110000', 'エラー'],
        answer: 0, exp: 'B が ROLLBACK したので変更はなかったことに。③で読んだ 90000 は、実在しなかった値だったことになる。',
      },
      {
        id: 'db-l12-q18', q: '2人とも READ COMMITTED にして同じ手順を行うと、③で A に見える残高はどれか。',
        choices: ['100000', '90000', '0', 'NULL', '110000'],
        answer: 0, exp: 'READ COMMITTED では、コミットされた値しか読めないのでダーティーリードは起きない。',
      },
    ],
  },
  {
    id: 'db-l12-g06', lecture: 12, type: 'term', title: 'ロックの活用',
    questions: [
      {
        id: 'db-l12-q19', q: 'SELECT 文の末尾に付けて、選んだ行に排他ロックをかけるものはどれか。', mono: true,
        choices: ['FOR UPDATE', 'NOWAIT', 'IN SHARE MODE', 'WITH LOCK', 'COMMIT'],
        answer: 0, exp: 'SELECT ～ FOR UPDATE。ほかのトランザクションからはその行を書き換えられなくなる。',
      },
      {
        id: 'db-l12-q20', q: 'NOWAIT を指定して、すでにロックされている行をロックしようとするとどうなるか。',
        choices: ['解除を待たずにすぐロック失敗のエラーになる', 'ロックが解除されるまで待つ', '相手のロックを奪う', '共有ロックに変わる', 'デッドロックになる'],
        answer: 0, exp: '処理を待たせたくないアプリケーションに向く。',
      },
      {
        id: 'db-l12-q21', q: '排他ロックと共有ロックの説明として正しいものはどれか。',
        choices: ['排他ロックはほかのロックを一切許さず主に更新時、共有ロックはほかの共有ロックを許し主に読み取り時に使う', '排他ロックは読み取り専用', '共有ロックはほかのロックを一切許さない', '2つは同じもの', '共有ロックはテーブル全体にしかかけられない'],
        answer: 0, exp: '表ロックは LOCK TABLE テーブル名 IN EXCLUSIVE MODE（SHARE で共有）。',
      },
      {
        id: 'db-l12-q22', q: 'ロックをかけるときの原則として正しいものはどれか。',
        choices: ['できるだけ最小の範囲に留め、共有ロックで足りないか検討する', '安全のため常に表全体を排他ロックする', 'データベース全体をロックする', 'ロックはかけない', 'NOWAIT を必ず付ける'],
        answer: 0, exp: '表ごと排他ロックすると、大勢が同時に使えるという DBMS の利点が損なわれる。',
      },
    ],
  },
  {
    id: 'db-l12-g07', lecture: 12, type: 'scene', lang: 'sql', title: 'デッドロックの実験（実験課題4）',
    code: code`
-- ① A：START TRANSACTION;
--      UPDATE account SET balance = balance + 1000 WHERE id = 1;
-- ② B：START TRANSACTION;
--      UPDATE account SET balance = balance + 2000 WHERE id = 2;
-- ③ A：UPDATE account SET balance = balance + 1000 WHERE id = 2;
-- ④ B：UPDATE account SET balance = balance + 2000 WHERE id = 1;`,
    questions: [
      {
        id: 'db-l12-q23', q: '③を実行したとき、A はどうなるか。',
        choices: ['B が id = 2 の行をロックしているので、解除されるまで待たされる', 'すぐに成功する', 'すぐにエラーになる', 'B のトランザクションが取り消される', 'id = 1 の行のロックが外れる'],
        answer: 0, exp: 'B のトランザクションが終わる（コミットかロールバック）まで待つ。',
      },
      {
        id: 'db-l12-q24', q: '④を実行したとき、何が起きるか。',
        choices: ['A と B がお互いの解除を待ち合うデッドロックになり、DBMS が片方を強制的に失敗（ロールバック）させる', 'B が成功し、A も成功する', '両方が永久に待ち続け、DBMS は何もしない', 'account テーブルが消える', '両方ともコミットされる'],
        answer: 0, exp: 'X をロックした A が Y を、Y をロックした B が X を待つ。多くの DBMS はこれを見つけて片方を失敗させる。',
      },
      {
        id: 'db-l12-q25', q: 'デッドロックを防ぐ方法として講義で挙げられたものはどれか。',
        choices: ['トランザクションの時間を短くし、行やテーブルを同じ順番でロックする', '分離レベルを READ UNCOMMITTED にする', 'インデックスを全部の列に付ける', '自動コミットモードをやめる', 'COMMIT を2回書く'],
        answer: 0, exp: 'A も B も「id = 1 → id = 2」の順に更新すれば、デッドロックは起きない。',
      },
    ],
  },
]);
