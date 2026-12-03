// データベース 第09回 テーブルの作成・支援機能（講義資料をもとにしたオリジナル問題）
import { code, spread } from '../lib.js';
import { equipment9, categories9, projects9 } from './tables.js';

const R = { lang: 'sql', tableChoices: true };

// DDL を含む問題は、前の問題で作った表が残らないように、実行するときだけ先に消しておく
const CLEAN = 'DROP TABLE IF EXISTS employees; DROP TABLE IF EXISTS departments; DROP TABLE IF EXISTS products;\n';

export default spread([
  {
    id: 'db-l9-g01', lecture: 9, type: 'cloze', title: 'SQL命令の種類',
    intro: '次の文章の空欄［A］〜［D］に入る語句を選べ。',
    passage: 'SQL命令は主に4種類に分類される。CREATE TABLE・DROP TABLE・ALTER TABLE のように、テーブルなどデータベースの構造を定義するものを［A］という。SELECT・INSERT・UPDATE・DELETE のように、データベース内のデータを操作するものを［B］という。GRANT・REVOKE のように、データベースへのアクセス権限を管理するものを［C］という。COMMIT・ROLLBACK のように、一連の処理のまとまり（トランザクション）を制御するものを［D］という。',
    sharedChoices: ['DML', 'TCL', 'DDL', 'SQL', 'DCL'],
    questions: [
      { id: 'db-l9-q01', q: '［A］', answer: 2, exp: 'DDL（Data Definition Language：データ定義言語）。CREATE DATABASE も DDL。' },
      { id: 'db-l9-q02', q: '［B］', answer: 0, exp: 'DML（Data Manipulation Language：データ操作言語）。これまで学んだ4大命令。' },
      { id: 'db-l9-q03', q: '［C］', answer: 4, exp: 'DCL（Data Control Language：データ制御言語）。権限を与える GRANT、取り消す REVOKE。' },
      { id: 'db-l9-q04', q: '［D］', answer: 1, exp: 'TCL（Transaction Control Language）。BEGIN / START TRANSACTION、COMMIT、ROLLBACK。' },
    ],
  },
  {
    id: 'db-l9-g02', lecture: 9, type: 'cloze', title: '制約（CONSTRAINT）',
    intro: '次の文章の空欄［A］〜［E］に入る語句を選べ。',
    passage: '制約は、データの正しさを保証するためにテーブルの列に付けるルールである。［A］は重複を禁止する（NULL は入れられる）。［B］は NULL を禁止し、必ず入力させる。［C］は一意かつ NULL 禁止で、テーブルの各行を識別するための列に付ける。［D］は条件式を満たすデータだけを許可する。［E］は値が指定されなかったときに自動で入る初期値を決める。',
    sharedChoices: ['CHECK', 'UNIQUE', 'DEFAULT', 'NOT NULL', 'PRIMARY KEY'],
    questions: [
      { id: 'db-l9-q05', q: '［A］', answer: 1, exp: 'UNIQUE は重複禁止。NULL は「値がない」なので、NULL の行は複数あってもよい。' },
      { id: 'db-l9-q06', q: '［B］', answer: 3, exp: 'NOT NULL は必須入力。' },
      { id: 'db-l9-q07', q: '［C］', answer: 4, exp: 'PRIMARY KEY（主キー）＝ UNIQUE ＋ NOT NULL。' },
      { id: 'db-l9-q08', q: '［D］', answer: 0, exp: '例：age INT CHECK (age >= 18)。' },
      { id: 'db-l9-q09', q: '［E］', answer: 2, exp: '例：price INT DEFAULT 100。INSERT で列を省略すると 100 が入る。' },
    ],
  },
  {
    id: 'db-l9-g03', lecture: 9, type: 'output', title: 'CREATE TABLE と DEFAULT', ...R,
    tables: [],
    questions: [
      {
        id: 'db-l9-q10', q: '次の SQL を順に実行したとき、最後の SELECT の結果はどれか。',
        code: code`
CREATE TABLE products (
   product_id INT PRIMARY KEY,
   product_name VARCHAR(100) NOT NULL,
   price INT DEFAULT 100,
   stock INT
);
INSERT INTO products (product_id, product_name)
  VALUES (1, 'ペン');
INSERT INTO products VALUES (2, 'ノート', 250, 10);
SELECT * FROM products;`,
        sql: CLEAN + `CREATE TABLE products (product_id INT PRIMARY KEY, product_name VARCHAR(100) NOT NULL, price INT DEFAULT 100, stock INT);
INSERT INTO products (product_id, product_name) VALUES (1, 'ペン');
INSERT INTO products VALUES (2, 'ノート', 250, 10);
SELECT * FROM products;`,
        choices: [
          'product_id|product_name|price|stock\n1|ペン|100|NULL\n2|ノート|250|10',
          'product_id|product_name|price|stock\n1|ペン|NULL|NULL\n2|ノート|250|10',
          'product_id|product_name|price|stock\n1|ペン|100|0\n2|ノート|250|10',
          'product_id|product_name|price|stock\n1|ペン|100|100\n2|ノート|250|10',
          'product_id|product_name|price|stock\n2|ノート|250|10',
        ],
        answer: 0, exp: 'price は省略したので DEFAULT の 100 が入る。stock には DEFAULT がないので NULL になる（0 ではない）。',
      },
      {
        id: 'db-l9-q11', q: '上の products テーブルに INSERT INTO products (product_id, price) VALUES (3, 500); を実行するとどうなるか。', tableChoices: false, mono: true,
        choices: ['product_name が NOT NULL なのでエラーになる', 'product_name に空文字が入って追加される', 'product_name に NULL が入って追加される', 'product_name に DEFAULT の 100 が入る', 'product_id が自動で 3 以外になる'],
        answer: 0, exp: 'NOT NULL の列は省略できない（DEFAULT もないため）。',
      },
    ],
  },
  {
    id: 'db-l9-g04', lecture: 9, type: 'term', title: '制約違反を見抜く',
    questions: [
      {
        id: 'db-l9-q12', q: '次のテーブルに (1, \'a@x.jp\', \'佐藤\', 20) の1行が入っている。続けて実行したときにエラーにならない INSERT はどれか。', mono: true,
        code: code`
CREATE TABLE members (
   id INT PRIMARY KEY,
   email VARCHAR(100) UNIQUE,
   name VARCHAR(50) NOT NULL,
   age INT CHECK (age >= 18)
);`,
        choices: ["INSERT INTO members VALUES (2, 'b@x.jp', '鈴木', 19);", "INSERT INTO members VALUES (1, 'c@x.jp', '高橋', 30);", "INSERT INTO members VALUES (3, 'a@x.jp', '田中', 25);", "INSERT INTO members VALUES (4, 'd@x.jp', NULL, 22);", "INSERT INTO members VALUES (5, 'e@x.jp', '伊藤', 16);"],
        answer: 0, exp: '② id 1 が重複（PRIMARY KEY）③ email が重複（UNIQUE）④ name が NULL（NOT NULL）⑤ age が 18 未満（CHECK）。',
      },
      {
        id: 'db-l9-q13', q: '上の members テーブルに、email が NULL の行を2行追加しようとした。どうなるか（id・name・age は正しい値とする）。',
        choices: ['2行とも追加できる（UNIQUE は NULL を許す）', '1行目だけ追加できる', '2行ともエラーになる', 'email に自動で値が入る', '2行目の email が1行目と同じ値に変わる'],
        answer: 0, exp: 'UNIQUE は重複禁止だが NULL は可。NULL は「値がない」ので重複とみなされない。',
      },
      {
        id: 'db-l9-q14', q: 'PRIMARY KEY の説明として正しいものはどれか。',
        choices: ['一意（重複禁止）かつ NULL 禁止で、テーブルの識別子になる', '重複してよいが NULL は禁止', '一意だが NULL を何行でも入れられる', '他のテーブルの主キーを参照する', '値を省略したときの初期値を決める'],
        answer: 0, exp: 'PRIMARY KEY ＝ UNIQUE ＋ NOT NULL。他テーブルの主キーを参照するのは FOREIGN KEY。',
      },
    ],
  },
  {
    id: 'db-l9-g05', lecture: 9, type: 'output', title: '外部キーと参照整合性', ...R,
    tables: [],
    questions: [
      {
        id: 'db-l9-q15', q: '次の SQL を順に実行したとき、最後の SELECT の結果はどれか。',
        code: code`
CREATE TABLE departments (
   dept_id INT PRIMARY KEY,
   dept_name VARCHAR(50)
);
CREATE TABLE employees (
   emp_id INT PRIMARY KEY,
   emp_name VARCHAR(50),
   dept_id INT,
   FOREIGN KEY (dept_id)
      REFERENCES departments(dept_id)
      ON UPDATE CASCADE
      ON DELETE SET NULL
);
INSERT INTO departments VALUES (10, '営業'), (20, '開発');
INSERT INTO employees VALUES
   (1, '青木', 10), (2, '井上', 20), (3, '上田', 20);
UPDATE departments SET dept_id = 30 WHERE dept_id = 20;
DELETE FROM departments WHERE dept_id = 10;
SELECT * FROM employees ORDER BY emp_id;`,
        sql: CLEAN + `CREATE TABLE departments (dept_id INT PRIMARY KEY, dept_name VARCHAR(50));
CREATE TABLE employees (emp_id INT PRIMARY KEY, emp_name VARCHAR(50), dept_id INT, FOREIGN KEY (dept_id) REFERENCES departments(dept_id) ON UPDATE CASCADE ON DELETE SET NULL);
INSERT INTO departments VALUES (10, '営業'), (20, '開発');
INSERT INTO employees VALUES (1, '青木', 10), (2, '井上', 20), (3, '上田', 20);
UPDATE departments SET dept_id = 30 WHERE dept_id = 20;
DELETE FROM departments WHERE dept_id = 10;
SELECT * FROM employees ORDER BY emp_id;`,
        choices: [
          'emp_id|emp_name|dept_id\n1|青木|NULL\n2|井上|30\n3|上田|30',
          'emp_id|emp_name|dept_id\n2|井上|30\n3|上田|30',
          'emp_id|emp_name|dept_id\n1|青木|NULL\n2|井上|20\n3|上田|20',
          'emp_id|emp_name|dept_id\n1|青木|10\n2|井上|30\n3|上田|30',
          'emp_id|emp_name|dept_id\n1|青木|10\n2|井上|20\n3|上田|20',
        ],
        answer: 0, exp: 'ON UPDATE CASCADE：親の 20→30 の変更が子にも伝わる。ON DELETE SET NULL：親の 10 が削除されると、子の dept_id は NULL になる（行は消えない）。',
      },
      {
        id: 'db-l9-q16', q: '上の2つのテーブルに INSERT INTO employees VALUES (4, \'江藤\', 99); を実行するとどうなるか（部署 99 は存在しない）。', tableChoices: false, mono: true,
        choices: ['外部キー制約に違反するのでエラーになる', '部署 99 が自動で departments に追加される', 'dept_id が NULL になって追加される', 'dept_id が 30 になって追加される', '問題なく追加される'],
        answer: 0, exp: '外部キーは「子テーブルの値が、親テーブルに存在する値だけであること」を保証する（参照整合性）。',
      },
      {
        id: 'db-l9-q17', q: 'ON DELETE を何も書かなかった場合（初期値の RESTRICT）、子の行から参照されている親の行を DELETE するとどうなるか。', tableChoices: false,
        choices: ['子がある限り親の削除は禁止され、エラーになる', '子の行も一緒に削除される', '子の外部キーが NULL になる', '親だけ削除され、子は存在しない部署を指したままになる', '警告だけで削除される'],
        answer: 0, exp: 'RESTRICT は子がある限り親の変更・削除を禁止する。CASCADE は伝播、SET NULL は NULL にする。NO ACTION は RESTRICT とほぼ同じ。',
      },
    ],
  },
  {
    id: 'db-l9-g06', lecture: 9, type: 'term', title: 'DROP TABLE と ALTER TABLE',
    questions: [
      {
        id: 'db-l9-q18', q: 'departments（親）と employees（子）が外部キーでつながっている。2つのテーブルを削除する順番として正しいものはどれか。',
        choices: ['employees（子）を先に削除し、次に departments（親）を削除する', 'departments（親）を先に削除し、次に employees（子）を削除する', 'どちらから削除してもよい', 'DELETE FROM で中身を消してから ALTER TABLE で削除する', '外部キーがあるテーブルは削除できない'],
        answer: 0, exp: '親が子から参照されていると、親を削除できないことがある。子から先に消す。',
      },
      {
        id: 'db-l9-q19', q: 'DROP TABLE employees; の説明として正しいものはどれか。',
        choices: ['テーブルの構造もデータもすべて削除され、元に戻せない', 'データだけが削除され、テーブルの構造は残る', 'テーブルの名前だけが変わる', '1行だけ削除される', 'あとで ROLLBACK すれば必ず戻せる'],
        answer: 0, exp: 'DROP TABLE はテーブルを完全に削除する。データだけ消すのは DML の DELETE。',
      },
      {
        id: 'db-l9-q20', q: 'employees テーブルに、重複を許さない email 列を追加する SQL として正しいものはどれか。', mono: true,
        choices: ['ALTER TABLE employees ADD email VARCHAR(100) UNIQUE;', 'ALTER TABLE employees DROP COLUMN email;', 'UPDATE employees ADD email VARCHAR(100) UNIQUE;', 'CREATE TABLE employees ADD email VARCHAR(100) UNIQUE;', 'INSERT INTO employees (email) VALUES (UNIQUE);'],
        answer: 0, exp: 'ALTER TABLE テーブル名 ADD カラム名 データ型 [制約];。既存のテーブルの構造を変えるのは ALTER TABLE（DDL）。',
      },
      {
        id: 'db-l9-q21', q: 'employees テーブルから age 列を削除する SQL として正しいものはどれか。', mono: true,
        choices: ['ALTER TABLE employees DROP COLUMN age;', 'DELETE age FROM employees;', 'DROP TABLE employees.age;', 'ALTER TABLE employees DELETE age;', 'UPDATE employees SET age = NULL;'],
        answer: 0, exp: 'ALTER TABLE テーブル名 DROP COLUMN カラム名;。UPDATE で NULL にしても列は残る。',
      },
      {
        id: 'db-l9-q22', q: 'すでにあるテーブルに後から制約を追加するときの書き方はどれか。', mono: true,
        choices: ['ALTER TABLE テーブル名 ADD CONSTRAINT 制約名 制約内容;', 'CREATE CONSTRAINT 制約名 ON テーブル名;', 'UPDATE テーブル名 SET CONSTRAINT 制約内容;', 'INSERT INTO テーブル名 CONSTRAINT 制約内容;', 'ALTER CONSTRAINT テーブル名 制約内容;'],
        answer: 0, exp: '削除は ALTER TABLE テーブル名 DROP CONSTRAINT 制約名;（MySQL の外部キーは DROP FOREIGN KEY）。',
      },
    ],
  },
  {
    id: 'db-l9-g07', lecture: 9, type: 'output', title: 'これまでの復習（機材テーブル）', ...R,
    tables: [equipment9, categories9, projects9],
    questions: [
      {
        id: 'db-l9-q23', q: '次の SQL の結果はどれか。',
        code: code`
SELECT equipment_name
  FROM equipment
 WHERE equipment_name LIKE '%ねじ%'
 ORDER BY equipment_id;`,
        choices: [
          'equipment_name\nねじセット\nねじ止め剤',
          'equipment_name\nねじセット',
          'equipment_name\nねじ止め剤\nねじセット',
          'equipment_name\nねじセット\nねじ止め剤\nドライバー',
          'equipment_name',
        ],
        answer: 0, exp: '% は0文字以上の任意の文字列。前後に % を付けると部分一致になる。',
      },
      {
        id: 'db-l9-q24', q: '次の SQL の結果はどれか。',
        code: code`
SELECT equipment_name,
       CASE WHEN stock <= 3 THEN '要補充'
            WHEN stock <= 10 THEN '注意'
            ELSE 'OK' END AS label
  FROM equipment
 ORDER BY equipment_id;`,
        choices: [
          'equipment_name|label\nセンサー X1|注意\nねじセット|OK\nモーター M2|要補充\nドライバー|OK\nねじ止め剤|注意',
          'equipment_name|label\nセンサー X1|要補充\nねじセット|OK\nモーター M2|要補充\nドライバー|注意\nねじ止め剤|注意',
          'equipment_name|label\nセンサー X1|注意\nねじセット|OK\nモーター M2|要補充\nドライバー|注意\nねじ止め剤|注意',
          'equipment_name|label\nセンサー X1|OK\nねじセット|OK\nモーター M2|要補充\nドライバー|OK\nねじ止め剤|OK',
          'equipment_name|label\nセンサー X1|注意\nねじセット|注意\nモーター M2|要補充\nドライバー|OK\nねじ止め剤|注意',
        ],
        answer: 0, exp: 'CASE は上の条件から順に調べ、最初に当てはまった値になる。在庫 5・8 は「注意」、12・60 は「OK」、2 は「要補充」。',
      },
      {
        id: 'db-l9-q25', q: '次の SQL の結果はどれか。',
        code: code`
SELECT category_id, SUM(stock) AS total
  FROM equipment
 GROUP BY category_id
HAVING SUM(stock) >= 50;`,
        choices: [
          'category_id|total\n2|80',
          'category_id|total\n1|7\n2|80',
          'category_id|total\n2|60',
          'category_id|total\n2|3',
          'category_id|total',
        ],
        answer: 0, exp: 'カテゴリ1：5＋2＝7、カテゴリ2：60＋12＋8＝80。HAVING でグループを絞り込むので 2 だけ残る。',
      },
      {
        id: 'db-l9-q26', q: '次の SQL の結果はどれか。',
        code: code`
SELECT e.equipment_name, p.project_name
  FROM equipment AS e
  LEFT JOIN projects AS p
    ON e.project_id = p.project_id
 ORDER BY e.equipment_id;`,
        choices: [
          'equipment_name|project_name\nセンサー X1|ロボット\nねじセット|NULL\nモーター M2|ドローン\nドライバー|ロボット\nねじ止め剤|NULL',
          'equipment_name|project_name\nセンサー X1|ロボット\nモーター M2|ドローン\nドライバー|ロボット',
          'equipment_name|project_name\nセンサー X1|ロボット\nねじセット|ロボット\nモーター M2|ドローン\nドライバー|ロボット\nねじ止め剤|ドローン',
          'equipment_name|project_name\nセンサー X1|ドローン\nねじセット|NULL\nモーター M2|ロボット\nドライバー|ドローン\nねじ止め剤|NULL',
          'equipment_name|project_name\nねじセット|NULL\nねじ止め剤|NULL',
        ],
        answer: 0, exp: 'LEFT JOIN は左表（equipment）の行をすべて出す。プロジェクトが割り当てられていない機材は project_name が NULL。',
      },
      {
        id: 'db-l9-q27', q: '次の SQL の結果はどれか。',
        code: code`
SELECT equipment_name
  FROM equipment AS e1
 WHERE price > (SELECT AVG(price)
                  FROM equipment AS e2
                 WHERE e2.category_id = e1.category_id)
 ORDER BY equipment_id;`,
        choices: [
          'equipment_name\nモーター M2\nドライバー',
          'equipment_name\nセンサー X1\nモーター M2',
          'equipment_name\nモーター M2',
          'equipment_name\nセンサー X1\nモーター M2\nドライバー',
          'equipment_name\nドライバー\nねじ止め剤',
        ],
        answer: 0, exp: '相関副問合せ：行ごとに同じカテゴリの平均と比べる。カテゴリ1の平均 1350 → 1500 のモーター、カテゴリ2の平均 360 → 700 のドライバー。',
      },
    ],
  },
]);
