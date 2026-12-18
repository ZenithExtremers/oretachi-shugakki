// ソフトウェア設計 第12回 ケーススタディ②（授業支援システムを設計する）（講義資料をもとにしたオリジナル問題）
import { cmSubmit, sqSubmit, smSubmission, pdSubmitAfter } from './diagrams.js';
import { spread } from '../lib.js';

export default spread([
  {
    id: 'sd-l12-g01', lecture: 12, type: 'cloze', title: '分析から設計へ',
    intro: '次の文章の空欄［A］〜［E］に入る語句を選べ。',
    passage: '分析では「システムは何を覚えておくか」を概念モデルで表した。設計では「誰が、何を頼んで、どう動くか」を決める。まず、画面などの窓口である［A］、1つのユースケースの手順を進める［B］、覚えておく情報である［C］の3つに役割を分ける。この分け方は、ui・service・domain という［D］の考え方にそのままつながる。最後に、シーケンス図で受け取るメッセージを操作にし、型や可視性を書き加えた［E］を作る。',
    sharedChoices: ['設計クラス図', 'Control（制御）', 'レイヤ（層）', 'Boundary（境界）', 'Entity（実体）'],
    questions: [
      { id: 'sd-l12-q01', q: '［A］', answer: 3, exp: '例：課題詳細画面、受付完了画面。アクターが話すのは Boundary だけ。' },
      { id: 'sd-l12-q02', q: '［B］', answer: 1, exp: 'ユースケースごとに1つ置くのが基本。「課題を提出する」なら「提出管理」。' },
      { id: 'sd-l12-q03', q: '［C］', answer: 4, exp: '概念モデルのクラス（課題・提出物・学生など）。Entity 同士はつながってよい。' },
      { id: 'sd-l12-q04', q: '［D］', answer: 2, exp: '上の層は下の層を使い、下から上は使わない。画面を変えても domain は変わらない。' },
      { id: 'sd-l12-q05', q: '［E］', answer: 0, exp: '属性は - (private)、引数と戻り値に型、メッセージを送る向きに関連の矢印を付ける。' },
    ],
  },
  {
    id: 'sd-l12-g02', lecture: 12, type: 'diagram', title: 'BCE のコミュニケーション図を読む',
    intro: '「課題を提出する」を、Boundary・Control・Entity に分けて描いたコミュニケーション図である。',
    diagram: cmSubmit,
    questions: [
      {
        id: 'sd-l12-q06', q: '学生が直接メッセージを送る相手はどれか。',
        choices: ['課題詳細画面だけ', '提出管理', '課題と提出物', '受付完了画面と提出管理', 'すべてのオブジェクト'],
        answer: 0, exp: 'アクターが話すのは Boundary（画面）だけ。',
      },
      {
        id: 'sd-l12-q07', q: '1.1.1 と 1.1.3 では、どちらが先に送られるか。',
        choices: ['1.1.1', '1.1.3', '同時', '決まっていない', '1.1.3 のあとに 1.1.1 が必ずくり返される'],
        answer: 0, exp: '同じ 1.1 の途中で送るメッセージは、末尾の番号の小さい順。',
      },
      {
        id: 'sd-l12-q08', q: '課題詳細画面が提出物を直接作らない理由として正しいものはどれか。',
        choices: ['Boundary から Entity を直接さわると、画面を変えたときにデータの扱いまで壊れるおそれがあるから', '画面は «create» を送れない決まりだから', '提出物は学生が作るから', 'コミュニケーション図では画面から線を引けないから', '提出物は domain にないから'],
        answer: 0, exp: 'Boundary は Control に頼み、Control が Entity を使う。',
      },
      {
        id: 'sd-l12-q09', q: '期限切れのとき、1.1.2 と 1.1.3 はどうなるか。',
        choices: ['どちらも送られない', '1.1.2 だけ送られる', '1.1.3 だけ送られる', '両方送られる', '1.1.1 の前に送られる'],
        answer: 0, exp: '[期限内] のガードが成り立たないので、形式の確認も提出物の生成も行われない。',
      },
    ],
  },
  {
    id: 'sd-l12-g03', lecture: 12, type: 'diagram', title: 'レイヤとパッケージ図',
    intro: '提出管理が提出フォーム（入力内容をまとめる入れ物）を読むため、最初 ui の中にあった提出フォームを form に切り出したあとのパッケージ図である。',
    diagram: pdSubmitAfter,
    questions: [
      {
        id: 'sd-l12-q10', q: '提出フォームが ui の中にあったとき、何が問題だったか。',
        choices: ['提出管理 → 提出フォームの使う関係で service → ui の依存ができ、ui と service が双方向になった', 'domain が ui を使っていた', 'form パッケージがなかったので図が描けなかった', '提出物が二重になった', '問題はなかった'],
        answer: 0, exp: '第10回の貸出フォームの例題とまったく同じ形。',
      },
      {
        id: 'sd-l12-q11', q: 'domain の「提出物」を変更したとき、影響を受ける可能性があるものはどれか。',
        choices: ['service と（間接的に）ui', 'ui だけ', 'form だけ', 'どこにも影響しない', 'domain の中の課題だけ'],
        answer: 0, exp: '依存の矢印を逆向きにたどると影響範囲になる。',
      },
      {
        id: 'sd-l12-q12', q: 'ui の画面デザインを作り直したとき、影響を受けるパッケージはどれか。',
        choices: ['どこにも影響しない', 'service', 'domain', 'service と domain', 'form'],
        answer: 0, exp: 'ui を使うパッケージはないので、画面の作り直しが安全にできる。',
      },
    ],
  },
  {
    id: 'sd-l12-g04', lecture: 12, type: 'diagram', title: '「課題を提出する」のシーケンス図',
    intro: 'コミュニケーション図の番号を時間の順に並べ直したシーケンス図である（形式の確認 4: check_file(file) と、else の側は省略）。',
    diagram: sqSubmit,
    questions: [
      {
        id: 'sd-l12-q13', q: ':Submission のライフラインが途中から始まっている理由はどれか。',
        choices: ['«create» で、そのときに作られるから', '最初から存在するが描き忘れたから', '別のシステムだから', 'alt の外にあるから', 'Boundary だから'],
        answer: 0, exp: '生成メッセージの矢印はライフラインの頭に向ける。',
      },
      {
        id: 'sd-l12-q14', q: '期限切れのとき、:Submission は作られるか。',
        choices: ['作られない（alt の [open] の側にしかない）', '作られる', '2つ作られる', '作られてからすぐ消える', 'Assignment が代わりに作る'],
        answer: 0, exp: '[else] の側では error("期限切れ") を返すだけ。',
      },
      {
        id: 'sd-l12-q15', q: 'コミュニケーション図の 1.1.1「期限内か()」は、このシーケンス図の何番か。',
        choices: ['3: is_open()', '1: submit(file)', '2: submit(assignmentId, file)', '6: add_submission(sub)', 'receipt'],
        answer: 0, exp: '番号の付け方は違っても、同じやり取りを時間の順に縦に並べたもの。',
      },
      {
        id: 'sd-l12-q16', q: 'このシーケンス図から設計クラス図を作るとき、Assignment に書く操作はどれか。',
        choices: ['is_open() と add_submission(s)', 'submit(file)', 'submit(assignment_id, file)', 'check_file(file)', '操作は書かない'],
        answer: 0, exp: '受け取るメッセージが、受け手のクラスの操作になる。受け取らない操作は書かない。',
      },
    ],
  },
  {
    id: 'sd-l12-g05', lecture: 12, type: 'term', title: 'シーケンス図とコード',
    questions: [
      {
        id: 'sd-l12-q17', q: 'シーケンス図の alt に対応するプログラムの書き方はどれか。',
        choices: ['if / else', 'for / while', 'return', 'コンストラクタ', 'self.〜()'],
        answer: 0, exp: 'loop は for / while、戻り値は return、«create» はコンストラクタ、自己メッセージは self.〜()。',
      },
      {
        id: 'sd-l12-q18', q: 'SubmitControl が Submission を «create» で作る関係は、設計クラス図ではどう描くか。',
        choices: ['SubmitControl から Submission への依存（破線の矢印）', 'Submission から SubmitControl への汎化', 'コンポジション', '関連の多重度 1..*', '描かない'],
        answer: 0, exp: 'メッセージを送り続ける向きは実線の関連、作る・一時的に使うは破線の依存。',
      },
      {
        id: 'sd-l12-q19', q: 'check_file の「拡張子が pdf か drawio で、10MB 以下」という条件は、どこから来たものか。',
        choices: ['要求 R5（提出ファイルは PDF か drawio、10MB まで）', '要求 R1（ログイン）', '要求 R8（採点）', 'パッケージ図', 'オブジェクト図'],
        answer: 0, exp: '要求の文章から、図を通って、コードまで1本につながる。',
      },
    ],
  },
  {
    id: 'sd-l12-g06', lecture: 12, type: 'diagram', title: '状態の設計：「提出物」の一生',
    intro: '提出物の状態の移り変わりを描いたステートマシン図である（第12回 演習課題1）。',
    diagram: smSubmission,
    questions: [
      {
        id: 'sd-l12-q20', q: '「点数を修正する」を採点済の中に書いた（内部遷移にした）理由はどれか。',
        choices: ['状態が変わらないので、外に出て戻る矢印にすると entry の通知がもう一度送られてしまうから', '矢印を描く場所がなかったから', '教員しか点数を修正できないから', '採点済は終了状態だから', '内部遷移はガードが書けないから'],
        answer: 0, exp: '外に出て戻ると、entry / 学生に通知を送る がまた実行される。',
      },
      {
        id: 'sd-l12-q21', q: '「無効」から出る矢印がない理由として正しいものはどれか。',
        choices: ['無効になった提出物は採点されず、その先の状態がないから', '描き忘れ', '無効からは提出済に戻るのが決まりだから', 'ステートマシン図では矢印を3本までしか描けないから', '期限が過ぎると採点待ちになるから'],
        answer: 0, exp: '仕様どおり。終了状態を付けてもよい。',
      },
      {
        id: 'sd-l12-q22', q: 'この状態を設計クラス図で表すとき、正しいものはどれか。',
        choices: ['«enumeration» SubmissionStatus（SUBMITTED・INVALID・WAITING・GRADED）を作り、Submission に - status: SubmissionStatus を持たせる', '状態ごとに Submission の子クラスを4つ作る', '状態はクラス図に書けない', 'status を int にして 0〜100 を入れる', '採点済クラスと Submission をコンポジションでつなぐ'],
        answer: 0, exp: '状態 → 列挙型の値、トリガ → 操作（メソッド）、ガード → if の条件、エフェクト → 操作の中の処理。',
      },
      {
        id: 'sd-l12-q23', q: 'ログインのロック（R1）を設計したとき、ステートマシン図の「ガード [5回目]」はコードでは何になるか。',
        choices: ['if の条件（if self.failed >= 5）', 'メソッドの名前', '列挙型の値', 'クラス名', 'コメント'],
        answer: 0, exp: 'トリガ「ログインに失敗する」が login_failed() になり、その中でガードを if で判定する。',
      },
    ],
  },
  {
    id: 'sd-l12-g07', lecture: 12, type: 'term', title: '8つの図の早見表',
    questions: [
      {
        id: 'sd-l12-q24', q: '「1つのものの一生（状態の変化）」を描くのに使う図はどれか。',
        choices: ['ステートマシン図', 'シーケンス図', 'アクティビティ図', 'オブジェクト図', 'パッケージ図'],
        answer: 0, exp: '迷ったら：時間の順ならシーケンス図、1つのものの一生ならステートマシン図、流れと担当ならアクティビティ図。',
      },
      {
        id: 'sd-l12-q25', q: '「ある瞬間の実データ」を描く図と、その読み下しの型の組み合わせとして正しいものはどれか。',
        choices: ['オブジェクト図：「［obj］は［obj］とつながる」', 'クラス図：「［状態］で〈トリガ〉なら［次］へ」', 'パッケージ図：「番号順に〈msg〉が送られる」', 'ユースケース図：「1つの［A］は［数］個の［B］と…」', 'シーケンス図：「A は B を使う」'],
        answer: 0, exp: '名前：クラス（下線）とリンクで描く。',
      },
      {
        id: 'sd-l12-q26', q: '「誰と誰が協力するか」をつながり中心に、番号付きメッセージで描く図はどれか。',
        choices: ['コミュニケーション図', 'シーケンス図', 'アクティビティ図', 'クラス図', 'ユースケース図'],
        answer: 0, exp: 'シーケンス図と同じ相互作用の別の見方。順番重視ならシーケンス図。',
      },
    ],
  },
]);
