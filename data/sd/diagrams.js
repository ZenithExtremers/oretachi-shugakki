// ソフトウェア設計の問題で使う UML 図（講義の例題・確認クイズをもとに作図）
import { usecase, classDiagram, sequence, communication, stateMachine, activity, packageDiagram } from '../uml.js';

// 図書館システムのユースケース図
export const ucLibrary = usecase({
  w: 640, h: 400,
  boundary: { x: 130, y: 10, w: 370, h: 380, name: '図書館システム' },
  actors: [
    { id: 'u', name: '利用者', x: 60, y: 60 },
    { id: 's', name: '学生', x: 30, y: 270 },
    { id: 't', name: '教員', x: 100, y: 270 },
    { id: 'm', name: 'メール配信システム', x: 570, y: 250 },
  ],
  cases: [
    { id: 'c1', name: '本を検索する', x: 300, y: 70 },
    { id: 'c2', name: '本を予約する', x: 300, y: 150 },
    { id: 'c3', name: '本を借りる', x: 260, y: 240 },
    { id: 'c4', name: '利用者を認証する', x: 330, y: 340 },
    { id: 'c5', name: '延滞を通知する', x: 410, y: 240, w: 140 },
  ],
  links: [
    { from: 'u', to: 'c1' }, { from: 'u', to: 'c3' },
    { from: 'c2', to: 'c1', type: 'extend' },
    { from: 'c3', to: 'c4', type: 'include' },
    { from: 's', to: 'u', type: 'gen' }, { from: 't', to: 'u', type: 'gen' },
    { from: 'm', to: 'c5' },
  ],
});

// 図書館のクラス図（第05回の冒頭の図）
export const cdLibrary = classDiagram({
  w: 640, h: 480,
  classes: [
    { id: 'lib', name: '図書館', x: 20, y: 20, attrs: ['-名称：文字列'], ops: ['+貸し出す(本, 会員)'] },
    { id: 'book', name: '本', x: 370, y: 20, attrs: ['-ISBN：文字列', '-書名：文字列'], ops: ['+貸出可能か()：真偽値'] },
    { id: 'mem', name: '会員', x: 370, y: 230, attrs: ['-会員番号：整数', '-氏名：文字列'], ops: ['+借りる(本)', '+返す(本)'] },
    { id: 'st', name: '学生会員', x: 250, y: 390, attrs: ['-学籍番号：文字列'], ops: [], w: 150 },
    { id: 'gn', name: '一般会員', x: 460, y: 390, attrs: ['-住所：文字列'], ops: [], w: 150 },
  ],
  links: [
    { from: 'lib', to: 'book', type: 'agg', toMult: '0..*' },
    { from: 'mem', to: 'book', label: '借りる', fromMult: '0..1', toMult: '0..5', multSide: -1 },
    { from: 'st', to: 'mem', type: 'gen' }, { from: 'gn', to: 'mem', type: 'gen' },
  ],
});

// 会社・部署・社員のクラス図
export const cdCompany = classDiagram({
  w: 600, h: 470,
  classes: [
    { id: 'co', name: '会社', x: 20, y: 30, attrs: [], ops: ['+雇う(氏名)'] },
    { id: 'dep', name: '部署', x: 260, y: 30, attrs: ['-部署名'], ops: [] },
    { id: 'emp', name: '社員', x: 250, y: 220, attrs: ['-氏名', '-社員番号'], ops: ['+出社する()', '+退社する()'] },
    { id: 'mgr', name: 'マネージャ', x: 430, y: 370, attrs: [], ops: ['+経費を承認する()'] },
  ],
  links: [
    { from: 'co', to: 'dep', type: 'comp', toMult: '1..*' },
    { from: 'dep', to: 'emp', label: '所属する', fromMult: '1', toMult: '1..*', multSide: -1 },
    { from: 'mgr', to: 'emp', type: 'gen' },
    { from: 'co', to: 'emp', type: 'dep', label: '«create»' },
  ],
});

// 口座クラス（可視性）
export const cdAccount = classDiagram({
  w: 320, h: 190,
  classes: [{ id: 'a', name: '口座', x: 20, y: 10, attrs: ['+口座番号：文字列', '-残高：整数 = 0'], ops: ['+入金する(金額：整数)', '+残高を照会する()：整数', '-手数料を計算する()：整数'] }],
});

// 顧客と注文（多重度）
export const cdOrder = classDiagram({
  w: 520, h: 120,
  classes: [
    { id: 'c', name: '顧客', x: 20, y: 20, attrs: ['-氏名'], ops: [] },
    { id: 'o', name: '注文', x: 360, y: 20, attrs: ['-注文日'], ops: [] },
  ],
  links: [{ from: 'c', to: 'o', label: '注文する', fromMult: '1', toMult: '0..*' }],
});

// オブジェクト図（第04回の例題）
export const odClass = classDiagram({
  w: 620, h: 230,
  classes: [
    { id: 's', name: '佐藤さん：学生', object: true, x: 20, y: 20, attrs: ['学部＝“工学部”', '学年＝“3年生”'] },
    { id: 'c', name: 'AIプロジェクト：授業', object: true, x: 230, y: 120, attrs: ['開講＝“2025年度”', '単位数＝“2単位”'] },
    { id: 't', name: '中村先生：教員', object: true, x: 440, y: 20, attrs: ['役職＝“教授”', '所属＝“工学部”'] },
    { id: 'd', name: '：部署', object: true, x: 20, y: 150, attrs: [] },
  ],
  links: [{ from: 's', to: 'c' }, { from: 't', to: 'c' }],
});

// シーケンス図：本を借りる（第06回の冒頭の図）
export const sqLend = sequence({
  w: 640,
  lifelines: [
    { id: 'm', name: '：会員', x: 60 }, { id: 'g', name: '：貸出画面', x: 190 }, { id: 'k', name: '：貸出管理', x: 330 },
    { id: 'b', name: '：本', x: 460 }, { id: 'r', name: '：貸出記録', x: 575 },
  ],
  msgs: [
    { from: 'm', to: 'g', text: '申し込む(本ID)' },
    { from: 'g', to: 'k', text: '貸し出す(本ID)' },
    { from: 'k', to: 'b', text: '貸出可能か()' },
    { from: 'b', to: 'k', text: '可否', kind: 'reply' },
    { from: 'k', to: 'b', text: '貸出中にする()' },
    { from: 'k', to: 'r', kind: 'create' },
    { from: 'k', to: 'g', text: '結果', kind: 'reply' },
  ],
  frames: [{ op: 'opt', cond: '可否 = 可', from: 4, to: 5, x1: 300, x2: 635 }],
});

// シーケンス図：検索（確認クイズ①）
export const sqSearch = sequence({
  w: 560,
  lifelines: [
    { id: 'g', name: '：検索画面', x: 70 }, { id: 'k', name: '：検索管理', x: 220 }, { id: 'r', name: '：検索結果', x: 360 }, { id: 'l', name: '：ログ', x: 490 },
  ],
  msgs: [
    { from: 'g', to: 'k', text: '① 検索する(語)' },
    { from: 'k', to: 'r', kind: 'create' },
    { from: 'k', to: 'g', text: '③ 結果', kind: 'reply' },
    { from: 'g', to: 'l', text: '④ 記録する(語)', kind: 'async' },
  ],
});

// コミュニケーション図：本を借りる（第07回の冒頭の図）
export const cmLend = communication({
  w: 660, h: 360,
  nodes: [
    { id: 'm', name: '：会員', x: 60, y: 50 }, { id: 'g', name: '：貸出画面', x: 300, y: 50 },
    { id: 'k', name: '：貸出管理', x: 300, y: 200 }, { id: 'b', name: '：本', x: 600, y: 200 }, { id: 'r', name: '：貸出記録', x: 300, y: 330 },
  ],
  links: [
    { from: 'm', to: 'g', msgs: [{ text: '1：申し込む(本ID)' }], side: -1 },
    { from: 'g', to: 'k', msgs: [{ text: '1.1：貸し出す(本ID)' }] },
    { from: 'k', to: 'b', msgs: [{ text: '1.1.1：可否 = 貸出可能か()' }, { text: '1.1.2 [可否 = 可]：貸出中にする()' }] },
    { from: 'k', to: 'r', msgs: [{ text: '1.1.3 [可否 = 可]：«create»' }] },
  ],
});

// ステートマシン図：図書館の「本」の一生（第08回の冒頭の図）
export const smBook = stateMachine({
  w: 680, h: 360,
  states: [
    { id: 'a', name: '貸出可能', x: 120, y: 60, w: 200, acts: ['entry / 棚に戻す'] },
    { id: 'b', name: '貸出中', x: 460, y: 60, w: 200, acts: ['do / 返却期限を見張る'] },
    { id: 'c', name: '延滞中', x: 460, y: 270, w: 200, acts: ['entry / 督促メールを送る'] },
  ],
  starts: [{ x: 22, y: 78 }], finals: [{ x: 180, y: 325 }],
  trans: [
    { pts: [[32, 78], [120, 78]], label: '登録する', lx: 72, ly: 66 },
    { pts: [[320, 74], [460, 74]], label: '貸し出す / 貸出記録を作る', lx: 390, ly: 50 },
    { pts: [[460, 100], [320, 100]], label: '返却する', lx: 390, ly: 120 },
    { pts: [[580, 116], [580, 270]], label: '返却期限を過ぎる', lx: 570, ly: 200, anchor: 'end' },
    { pts: [[460, 300], [270, 300], [270, 116]], label: '返却する / 延滞料を記録する', lx: 370, ly: 290 },
    { pts: [[180, 116], [180, 313]], label: '廃棄する [破損あり]', lx: 170, ly: 220, anchor: 'end' },
  ],
});

// ステートマシン図：モバイルオーダーの「注文」の一生（第08回 演習課題1をもとに作図）
export const smOrder = stateMachine({
  w: 680, h: 380,
  states: [
    { id: 'a', name: '受付済', x: 130, y: 40, w: 140 },
    { id: 'b', name: '調理中', x: 420, y: 40, w: 140 },
    { id: 'c', name: '受取待ち', x: 420, y: 170, w: 200, acts: ['entry / 通知を送る'] },
    { id: 'd', name: '保管中', x: 420, y: 310, w: 140 },
  ],
  starts: [{ x: 22, y: 57 }], finals: [{ x: 200, y: 262 }],
  trans: [
    { pts: [[32, 57], [130, 57]], label: '注文を確定する', lx: 78, ly: 30 },
    { pts: [[270, 57], [420, 57]], label: '調理を始める', lx: 345, ly: 47 },
    { pts: [[490, 74], [490, 170]], label: '調理が終わる', lx: 500, ly: 127, anchor: 'start' },
    { pts: [[510, 226], [510, 310]], label: '30分過ぎる', lx: 520, ly: 273, anchor: 'start' },
    { pts: [[200, 74], [200, 250]], label: '取り消す / 返金する', lx: 190, ly: 165, anchor: 'end' },
    { pts: [[420, 205], [290, 205], [290, 262], [212, 262]], label: '受け取る [番号が一致]', lx: 340, ly: 196 },
    { pts: [[420, 327], [200, 327], [200, 274]], label: '受け取る', lx: 310, ly: 317 },
  ],
});

// アクティビティ図：券売機で切符を買う（第09回 確認クイズ①をもとに作図）
export const adTicket = activity({
  w: 440, h: 460,
  starts: [{ x: 130, y: 24 }], finals: [{ x: 130, y: 430 }],
  acts: [
    { x: 70, y: 50, w: 120, label: '行き先を選ぶ' },
    { x: 70, y: 150, w: 120, label: 'お金を入れる' },
    { x: 260, y: 203, w: 150, label: '不足額を表示する' },
    { x: 20, y: 310, w: 110, label: '切符を出す' },
    { x: 140, y: 310, w: 110, label: 'おつりを出す' },
  ],
  dec: [{ x: 130, y: 120 }, { x: 130, y: 220 }],
  bars: [{ x: 40, y: 270, w: 180, h: 6 }, { x: 40, y: 380, w: 180, h: 6 }],
  edges: [
    { pts: [[130, 34], [130, 50]] },
    { pts: [[130, 84], [130, 106]] },
    { pts: [[130, 134], [130, 150]] },
    { pts: [[130, 184], [130, 206]] },
    { pts: [[148, 220], [260, 220]], label: '[投入額 < 運賃]', lx: 204, ly: 212 },
    { pts: [[335, 203], [335, 120], [148, 120]] },
    { pts: [[130, 234], [130, 270]], label: '[投入額 ≥ 運賃]', lx: 138, ly: 256, anchor: 'start' },
    { pts: [[75, 276], [75, 310]] }, { pts: [[195, 276], [195, 310]] },
    { pts: [[75, 344], [75, 380]] }, { pts: [[195, 344], [195, 380]] },
    { pts: [[130, 386], [130, 418]] },
  ],
});

// アクティビティ図：図書館で本を借りる（第09回 冒頭の図・確認クイズ②をもとに作図）
export const adLend = activity({
  w: 700, h: 450,
  lanes: [{ x: 4, w: 200, name: '会員' }, { x: 204, w: 492, name: '図書館システム' }],
  starts: [{ x: 104, y: 60 }], finals: [{ x: 550, y: 420 }, { x: 344, y: 420 }],
  acts: [
    { x: 44, y: 80, w: 120, label: '本を選ぶ' },
    { x: 29, y: 140, w: 150, label: '会員証を提示する' },
    { x: 274, y: 140, w: 140, label: '会員を確認する' },
    { x: 470, y: 198, w: 140, label: '貸出記録を作る' },
    { x: 420, y: 300, w: 135, label: '返却期限を表示する' },
    { x: 565, y: 300, w: 120, label: '確認メールを送る' },
    { x: 274, y: 300, w: 140, label: '貸出不可を表示する' },
  ],
  dec: [{ x: 344, y: 215 }],
  bars: [{ x: 440, y: 265, w: 220, h: 6 }, { x: 440, y: 370, w: 220, h: 6 }],
  edges: [
    { pts: [[104, 70], [104, 80]] },
    { pts: [[104, 114], [104, 140]] },
    { pts: [[179, 157], [274, 157]] },
    { pts: [[344, 174], [344, 201]] },
    { pts: [[362, 215], [470, 215]], label: '[貸出数 < 上限]', lx: 416, ly: 207 },
    { pts: [[540, 232], [540, 265]] },
    { pts: [[487, 271], [487, 300]] }, { pts: [[625, 271], [625, 300]] },
    { pts: [[487, 334], [487, 370]] }, { pts: [[625, 334], [625, 370]] },
    { pts: [[550, 376], [550, 408]] },
    { pts: [[344, 229], [344, 300]], label: '[貸出数 = 上限]', lx: 352, ly: 270, anchor: 'start' },
    { pts: [[344, 334], [344, 408]] },
  ],
});

// アクティビティ図：図書館で本を返却する（第09回 例題をもとに作図）
export const adReturn = activity({
  w: 700, h: 530,
  lanes: [{ x: 4, w: 150, name: '会員' }, { x: 154, w: 270, name: '司書' }, { x: 424, w: 272, name: 'システム' }],
  starts: [{ x: 79, y: 55 }], finals: [{ x: 289, y: 505 }],
  acts: [
    { x: 24, y: 75, w: 110, label: '本を返す' },
    { x: 204, y: 75, w: 170, label: 'バーコードを読み取る' },
    { x: 480, y: 75, w: 160, label: '貸出記録を照合する' },
    { x: 480, y: 210, w: 160, label: '延滞料を記録する' },
    { x: 164, y: 370, w: 130, label: '予約者に連絡する' },
    { x: 300, y: 370, w: 115, label: '本を棚に戻す' },
  ],
  dec: [{ x: 560, y: 160 }, { x: 560, y: 300 }, { x: 289, y: 330 }, { x: 289, y: 450 }],
  edges: [
    { pts: [[79, 65], [79, 75]] },
    { pts: [[134, 92], [204, 92]] },
    { pts: [[374, 92], [480, 92]] },
    { pts: [[560, 109], [560, 146]] },
    { pts: [[560, 174], [560, 210]], label: '[延滞あり]', lx: 568, ly: 196, anchor: 'start' },
    { pts: [[578, 160], [670, 160], [670, 300], [578, 300]], label: '[延滞なし]', lx: 624, ly: 152 },
    { pts: [[560, 244], [560, 286]] },
    { pts: [[542, 300], [289, 300], [289, 316]] },
    { pts: [[271, 330], [229, 330], [229, 370]], label: '[予約あり]', lx: 222, ly: 356, anchor: 'end' },
    { pts: [[307, 330], [357, 330], [357, 370]], label: '[予約なし]', lx: 364, ly: 356, anchor: 'start' },
    { pts: [[229, 404], [229, 450], [271, 450]] },
    { pts: [[357, 404], [357, 450], [307, 450]] },
    { pts: [[289, 464], [289, 493]] },
  ],
});

// アクティビティ図：オンライン書店で書籍を注文する（第09回 演習課題1の解答例をもとに作図）
export const adOrder = activity({
  w: 700, h: 520,
  lanes: [{ x: 4, w: 300, name: '顧客' }, { x: 304, w: 392, name: 'システム' }],
  starts: [{ x: 154, y: 55 }], finals: [{ x: 500, y: 495 }],
  acts: [
    { x: 84, y: 75, w: 140, label: '書籍を検索する' },
    { x: 84, y: 135, w: 140, label: 'カートに追加する' },
    { x: 74, y: 195, w: 160, label: '注文情報を入力する' },
    { x: 430, y: 195, w: 140, label: '在庫を確認する' },
    { x: 330, y: 315, w: 130, label: '決済処理を行う' },
    { x: 550, y: 315, w: 140, label: '注文処理を中止する' },
    { x: 325, y: 375, w: 140, label: '注文完了を表示する' },
    { x: 540, y: 375, w: 155, label: '「在庫なし」を通知する' },
  ],
  dec: [{ x: 500, y: 270 }, { x: 500, y: 450 }],
  edges: [
    { pts: [[154, 65], [154, 75]] },
    { pts: [[154, 109], [154, 135]] },
    { pts: [[154, 169], [154, 195]] },
    { pts: [[234, 212], [430, 212]] },
    { pts: [[500, 229], [500, 256]] },
    { pts: [[482, 270], [395, 270], [395, 315]], label: '[在庫あり]', lx: 440, ly: 262 },
    { pts: [[518, 270], [620, 270], [620, 315]], label: '[在庫なし]', lx: 566, ly: 262 },
    { pts: [[395, 349], [395, 375]] }, { pts: [[620, 349], [620, 375]] },
    { pts: [[395, 409], [395, 450], [482, 450]] },
    { pts: [[617, 409], [617, 450], [518, 450]] },
    { pts: [[500, 464], [500, 483]] },
  ],
});

// パッケージ図：図書館システムを4つのパッケージに分けた例（第10回の冒頭の図をもとに作図）
export const pdLib = packageDiagram({
  w: 680, h: 370,
  pkgs: [
    { x: 10, y: 20, w: 150, h: 200, name: 'ui', classes: [{ x: 25, y: 70, w: 120, label: '貸出画面' }, { x: 25, y: 140, w: 120, label: '返却画面' }] },
    { x: 230, y: 20, w: 160, h: 200, name: 'service', classes: [{ x: 245, y: 70, w: 130, label: '貸出管理' }, { x: 245, y: 140, w: 130, label: '返却管理' }] },
    { x: 470, y: 20, w: 200, h: 200, name: 'domain', classes: [{ x: 485, y: 60, w: 170, label: '会員' }, { x: 485, y: 110, w: 170, label: '本' }, { x: 485, y: 160, w: 170, label: '貸出記録' }] },
    { x: 230, y: 260, w: 160, h: 80, name: 'notice', classes: [{ x: 245, y: 290, w: 130, label: '延滞通知' }] },
  ],
  deps: [
    { pts: [[160, 130], [230, 130]] },
    { pts: [[390, 130], [470, 130]] },
    { pts: [[390, 310], [570, 310], [570, 238]] },
  ],
});

// パッケージ図：依存関係と影響範囲を読む練習（第10回 確認クイズ①をもとに作図）
export const pdQuiz = packageDiagram({
  w: 600, h: 250,
  pkgs: [
    { x: 10, y: 30, w: 100, h: 50, name: 'app' }, { x: 150, y: 30, w: 100, h: 50, name: 'ui' },
    { x: 290, y: 30, w: 110, h: 50, name: 'service' }, { x: 470, y: 30, w: 110, h: 50, name: 'domain' },
    { x: 380, y: 170, w: 100, h: 50, name: 'util' },
  ],
  deps: [
    { pts: [[110, 73], [150, 73]] }, { pts: [[250, 73], [290, 73]] }, { pts: [[400, 73], [470, 73]] },
    { pts: [[345, 98], [405, 170]] }, { pts: [[525, 98], [455, 170]] },
  ],
});

// パッケージ図：双方向の依存（第10回 例題の Before）
export const pdBefore = packageDiagram({
  w: 680, h: 230,
  pkgs: [
    { x: 10, y: 20, w: 200, h: 150, name: 'ui', classes: [{ x: 25, y: 60, w: 170, label: '貸出画面' }, { x: 25, y: 115, w: 170, label: '貸出フォーム' }] },
    { x: 300, y: 20, w: 150, h: 150, name: 'service', classes: [{ x: 315, y: 85, w: 120, label: '貸出管理' }] },
    { x: 520, y: 20, w: 150, h: 170, name: 'domain', classes: [{ x: 535, y: 55, w: 120, label: '会員' }, { x: 535, y: 105, w: 120, label: '本' }, { x: 535, y: 155, w: 120, label: '貸出記録' }] },
  ],
  deps: [
    { pts: [[210, 70], [300, 70]] },
    { pts: [[300, 150], [210, 150]] },
    { pts: [[450, 100], [520, 100]] },
  ],
});

// パッケージ図：貸出フォームを form に切り出したあと（第10回 例題の After）
export const pdAfter = packageDiagram({
  w: 680, h: 320,
  pkgs: [
    { x: 10, y: 20, w: 200, h: 110, name: 'ui', classes: [{ x: 25, y: 70, w: 170, label: '貸出画面' }] },
    { x: 300, y: 20, w: 150, h: 110, name: 'service', classes: [{ x: 315, y: 70, w: 120, label: '貸出管理' }] },
    { x: 520, y: 20, w: 150, h: 170, name: 'domain', classes: [{ x: 535, y: 55, w: 120, label: '会員' }, { x: 535, y: 105, w: 120, label: '本' }, { x: 535, y: 155, w: 120, label: '貸出記録' }] },
    { x: 150, y: 210, w: 200, h: 80, name: 'form', classes: [{ x: 165, y: 245, w: 170, label: '貸出フォーム' }] },
  ],
  deps: [
    { pts: [[210, 85], [300, 85]] },
    { pts: [[60, 148], [60, 265], [150, 265]] },
    { pts: [[375, 148], [320, 228]] },
    { pts: [[450, 85], [520, 85]] },
  ],
});

// ===== 第11回 ケーススタディ：授業支援システム（講義の題材をもとに作図・架空のシステム） =====
// ユースケース図
export const ucClass = usecase({
  w: 700, h: 470,
  boundary: { x: 130, y: 10, w: 440, h: 450, name: '授業支援システム' },
  actors: [
    { id: 's', name: '学生', x: 60, y: 170 },
    { id: 't', name: '教員', x: 640, y: 170 },
  ],
  cases: [
    { id: 'c1', name: '履修科目を見る', x: 260, y: 70 },
    { id: 'c2', name: '授業資料をダウンロードする', x: 270, y: 150, w: 210 },
    { id: 'c3', name: '課題を提出する', x: 250, y: 230 },
    { id: 'c4', name: '提出状況を確認する', x: 260, y: 310 },
    { id: 'c5', name: '授業資料を登録する', x: 450, y: 110 },
    { id: 'c6', name: '課題を出す', x: 460, y: 200 },
    { id: 'c7', name: '提出物を採点する', x: 450, y: 290 },
    { id: 'c8', name: 'ログインする', x: 350, y: 410 },
  ],
  links: [
    { from: 's', to: 'c1' }, { from: 's', to: 'c2' }, { from: 's', to: 'c3' }, { from: 's', to: 'c4' }, { from: 's', to: 'c8' },
    { from: 't', to: 'c5' }, { from: 't', to: 'c6' }, { from: 't', to: 'c7' }, { from: 't', to: 'c8' },
  ],
});

// アクティビティ図：課題を提出する（基本フロー＋代替フロー 2a・4a）
export const adSubmit = activity({
  w: 700, h: 480,
  lanes: [{ x: 4, w: 220, name: '学生' }, { x: 224, w: 472, name: 'システム' }],
  starts: [{ x: 114, y: 54 }], finals: [{ x: 680, y: 140 }, { x: 395, y: 452 }],
  acts: [
    { x: 44, y: 70, w: 140, label: '課題を選ぶ' },
    { x: 290, y: 70, w: 170, label: '課題の詳細を表示する' },
    { x: 440, y: 123, w: 210, label: '期限切れを表示する' },
    { x: 24, y: 210, w: 180, label: '提出するファイルを選ぶ' },
    { x: 270, y: 210, w: 250, label: 'ファイルの形式とサイズを確認する' },
    { x: 520, y: 263, w: 150, label: 'エラーを表示する' },
    { x: 235, y: 320, w: 320, label: '提出物を保存し、提出状況を「提出済」にする' },
    { x: 290, y: 380, w: 210, label: '受付完了画面を表示する' },
  ],
  dec: [{ x: 375, y: 140 }, { x: 114, y: 180 }, { x: 395, y: 280 }],
  edges: [
    { pts: [[114, 64], [114, 70]] },
    { pts: [[184, 87], [290, 87]] },
    { pts: [[375, 104], [375, 126]] },
    { pts: [[393, 140], [440, 140]], label: '[期限切れ]', lx: 417, ly: 118 },
    { pts: [[650, 140], [668, 140]] },
    { pts: [[357, 140], [114, 140], [114, 166]], label: '[期限内]', lx: 236, ly: 132 },
    { pts: [[114, 194], [114, 210]] },
    { pts: [[204, 227], [270, 227]] },
    { pts: [[395, 244], [395, 266]] },
    { pts: [[413, 280], [520, 280]], label: '[形式・サイズNG]', lx: 466, ly: 272 },
    { pts: [[595, 263], [595, 180], [132, 180]] },
    { pts: [[395, 294], [395, 320]], label: '[OK]', lx: 403, ly: 312, anchor: 'start' },
    { pts: [[395, 354], [395, 380]] },
    { pts: [[395, 414], [395, 440]] },
  ],
});

// 概念モデル（クラス図）：操作はまだ書かない
export const cdClass = classDiagram({
  w: 720, h: 520,
  classes: [
    { id: 'u', name: '利用者', x: 140, y: 10, attrs: ['ID', 'パスワード'], ops: [] },
    { id: 't', name: '教員', x: 20, y: 160, attrs: ['教員番号'], ops: [] },
    { id: 's', name: '学生', x: 250, y: 160, attrs: ['学籍番号'], ops: [] },
    { id: 'k', name: '科目', x: 130, y: 340, attrs: ['科目名', '年度'], ops: [] },
    { id: 'm', name: '授業資料', x: 420, y: 300, attrs: ['資料名', '公開日'], ops: [] },
    { id: 'a', name: '課題', x: 420, y: 420, attrs: ['課題名', '期限'], ops: [] },
    { id: 'p', name: '提出物', x: 560, y: 150, attrs: ['提出日時', 'ファイル', '点数', 'コメント'], ops: [] },
  ],
  links: [
    { from: 't', to: 'u', type: 'gen' }, { from: 's', to: 'u', type: 'gen' },
    { from: 't', to: 'k', label: '担当する', fromMult: '1..*', toMult: '0..*' },
    { from: 's', to: 'k', label: '履修する', fromMult: '0..*', toMult: '0..*', multSide: -1 },
    { from: 'k', to: 'm', fromMult: '1', toMult: '0..*' },
    { from: 'k', to: 'a', fromMult: '1', toMult: '0..*' },
    { from: 'a', to: 'p', fromMult: '1', toMult: '0..*' },
    { from: 's', to: 'p', label: '提出する', fromMult: '1', toMult: '0..*' },
  ],
});

// ===== 第12回 ケーススタディ②：授業支援システムの設計（講義の題材をもとに作図） =====
// コミュニケーション図（BCE）：課題を提出する
export const cmSubmit = communication({
  w: 700, h: 400,
  nodes: [
    { id: 's', name: '学生', x: 60, y: 50 }, { id: 'p', name: '：課題詳細画面', x: 330, y: 50 },
    { id: 'c', name: '：提出管理', x: 330, y: 200 }, { id: 'a', name: '：課題', x: 610, y: 200 },
    { id: 'b', name: '：提出物', x: 330, y: 350 }, { id: 'r', name: '：受付完了画面', x: 600, y: 50 },
  ],
  links: [
    { from: 's', to: 'p', msgs: [{ text: '1：提出する(ファイル)' }], side: -1 },
    { from: 'p', to: 'c', msgs: [{ text: '1.1：提出する(課題, ファイル)' }] },
    { from: 'c', to: 'a', msgs: [{ text: '1.1.1：期限内か()' }, { text: '1.1.2 [期限内]：形式を確認する' }] },
    { from: 'c', to: 'b', msgs: [{ text: '1.1.3：«create»(ファイル)' }] },
    { from: 'p', to: 'r', msgs: [{ text: '1.2：表示する(受付日時)' }], side: -1 },
  ],
});

// シーケンス図：課題を提出する
export const sqSubmit = sequence({
  w: 700,
  lifelines: [
    { id: 's', name: '学生', x: 50 }, { id: 'p', name: ':AssignmentPage', x: 175 }, { id: 'c', name: ':SubmitControl', x: 330 },
    { id: 'a', name: ':Assignment', x: 480 }, { id: 'b', name: ':Submission', x: 620 },
  ],
  msgs: [
    { from: 's', to: 'p', text: '1: submit(file)' },
    { from: 'p', to: 'c', text: '2: submit(assignmentId, file)' },
    { from: 'c', to: 'a', text: '3: is_open()' },
    { from: 'a', to: 'c', text: 'open', kind: 'reply' },
    { from: 'c', to: 'b', kind: 'create' },
    { from: 'c', to: 'a', text: '6: add_submission(sub)' },
    { from: 'c', to: 'p', text: 'receipt（受付日時）', kind: 'reply' },
  ],
  frames: [{ op: 'alt', cond: 'open', from: 4, to: 6, x1: 135, x2: 695 }],
});

// ステートマシン図：「提出物」の一生（第12回 演習課題1をもとに作図）
export const smSubmission = stateMachine({
  w: 700, h: 360,
  states: [
    { id: 'a', name: '提出済', x: 120, y: 40, w: 150 },
    { id: 'b', name: '無効', x: 120, y: 250, w: 150 },
    { id: 'c', name: '採点待ち', x: 400, y: 40, w: 150 },
    { id: 'd', name: '採点済', x: 400, y: 200, w: 290, acts: ['entry / 学生に通知を送る', '点数を修正する / 点数を更新する'] },
  ],
  starts: [{ x: 22, y: 57 }],
  trans: [
    { pts: [[32, 57], [120, 57]], label: '提出する', lx: 76, ly: 45 },
    { pts: [[195, 74], [195, 250]], label: '提出し直される', lx: 185, ly: 165, anchor: 'end' },
    { pts: [[270, 57], [400, 57]], label: '期限が過ぎる', lx: 335, ly: 45 },
    { pts: [[475, 74], [475, 200]], label: '採点する', lx: 485, ly: 140, anchor: 'start' },
  ],
});

// パッケージ図：提出フォームを form に切り出したあと（第12回 アーキテクチャ設計の After）
export const pdSubmitAfter = packageDiagram({
  w: 690, h: 330,
  pkgs: [
    { x: 10, y: 20, w: 200, h: 150, name: 'ui', classes: [{ x: 25, y: 60, w: 170, label: '課題詳細画面' }, { x: 25, y: 115, w: 170, label: '受付完了画面' }] },
    { x: 300, y: 20, w: 150, h: 110, name: 'service', classes: [{ x: 315, y: 70, w: 120, label: '提出管理' }] },
    { x: 530, y: 20, w: 150, h: 130, name: 'domain', classes: [{ x: 545, y: 55, w: 120, label: '課題' }, { x: 545, y: 105, w: 120, label: '提出物' }] },
    { x: 150, y: 220, w: 200, h: 80, name: 'form', classes: [{ x: 165, y: 255, w: 170, label: '提出フォーム' }] },
  ],
  deps: [
    { pts: [[210, 85], [300, 85]] },
    { pts: [[60, 188], [60, 275], [150, 275]] },
    { pts: [[375, 148], [320, 238]] },
    { pts: [[450, 85], [530, 85]] },
  ],
});
