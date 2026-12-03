// データベースの問題で使う表（verify.mjs がこの内容で MariaDB に表を作って SQL を実行する）
const t = (name, cols, rows) => ({ name, cols, rows });

export const kakeibo = t('kakeibo', ['date', 'himoku', 'memo', 'deposit', 'withdraw'], [
  ['2024-02-03', '食費', 'コーヒーを購入', 0, 380],
  ['2024-02-10', '給料', '1月の給料', 280000, 0],
  ['2024-02-11', '教養娯楽費', '書籍を購入', 0, 2800],
  ['2024-02-14', '交際費', '同期会の会費', 0, 5000],
  ['2024-02-18', '水道光熱費', '1月の電気代', 0, 7560],
]);

export const weather = t('weather', ['month', 'rainfall', 'max_temp', 'min_temp', 'humidity'], [
  [1, 50, 12, -2, 45], [2, 60, 14, 0, 48], [3, 120, 18, 3, 55], [4, 130, 22, 8, 60],
  [5, 140, 27, 13, 65], [6, 210, 29, 18, 79], [7, 160, 33, 22, 78], [8, 170, 36, 24, 75],
  [9, 230, 31, 20, 80], [10, 200, 25, 14, 70], [11, 90, 19, 7, 62], [12, null, 14, 1, 50],
]);

export const shohin = t('shohin', ['number', 'name', 'category', 'price', 'stock'], [
  [1, 'ノートPC', 'A', 98000, 5],
  [2, 'マウス', 'B', 2500, 40],
  [3, 'キーボード', 'B', 4800, 25],
  [4, 'モニター', 'A', 32000, 8],
  [5, 'USBメモリ', 'C', 1200, null],
  [6, 'ヘッドホン', 'C', 5800, 12],
]);

export const tokyo = t('tokyo_ten', ['name'], [['りんご'], ['みかん'], ['ぶどう']]);
export const osaka = t('osaka_ten', ['name'], [['みかん'], ['もも'], ['りんご'], ['なし']]);

export const shiken = t('shiken', ['id', 'am', 'pm1', 'pm2', 'paper'], [
  [1, 80, 70, 60, 65], [2, 65, 90, 80, 60], [3, 75, 55, 60, 40], [4, 90, 60, 65, 70],
]);

export const member = t('member', ['id', 'mail', 'address', 'age'], [
  [1, 'taro@example.jp', 'D', 23], [2, 'anna@example.uk', 'C', 35], [3, 'li@example.cn', 'C', 41],
]);

export const kion = t('kion', ['name', 'month', 'rainfall', 'max_temp', 'min_temp'], [
  ['東京', 1, 50, 10, 2], ['東京', 8, 150, 35, 25], ['札幌', 1, 110, -1, -8],
  ['札幌', 8, 120, 26, 18], ['那覇', 1, 100, 20, 14], ['那覇', 8, 240, 32, 27],
]);

export const nyushitsu = t('nyushitsu', ['no', 'date', 'name', 'kubun', 'taishitsu'], [
  [1, '2024-11-01', '佐藤', '1', 1], [2, '2024-11-01', '鈴木', '3', 1], [3, '2024-11-02', '佐藤', '3', 1],
  [4, '2024-11-02', '高橋', '3', 1], [5, '2024-11-03', '佐藤', '2', null], [6, '2024-11-03', '鈴木', '9', null],
]);

// ---- 第08回 テーブルの結合 ----
export const kakeibo8 = t('kakeibo8', ['date', 'himoku_id', 'memo', 'withdraw'], [
  ['2024-02-03', 2, 'カフェラテを購入', 380],
  ['2024-02-05', 2, '昼食', 750],
  ['2024-02-10', 1, '1月の給料', 0],
  ['2024-02-12', 4, '映画', 1800],
  ['2024-02-15', null, '不明な出費', 500],
]);
export const himoku = t('himoku', ['id', 'name'], [[1, '給料'], [2, '食費'], [3, '水道光熱費']]);
export const himokuDup = t('himoku_dup', ['id', 'name'], [[1, '給料'], [2, '食費'], [1, '仕送り']]);

export const shiten = t('shiten', ['shiten_id', 'shiten_name', 'shitencho_id'], [[12, '東京', 'S002'], [24, '京都', 'S004']]);
export const busyo = t('busyo', ['busyo_id', 'busyo_name', 'kyoten_id'], [[1, '企画部', 12], [2, '開発部', 12], [3, '営業部', 24]]);
export const shain = t('shain', ['number', 'name', 'busyo_id', 'jyoshi_id', 'kinmuchi_id'], [
  ['S001', '青木', 2, 'S002', 12],
  ['S002', '井上', 1, null, 12],
  ['S003', '上田', 2, 'S004', 12],
  ['S004', '江藤', 3, null, 24],
  ['S005', '小野', 3, 'S004', 24],
]);

// ---- 第09回 テーブルの作成・支援機能（演習問題の「機材」をもとにした小さな表） ----
export const categories9 = t('categories', ['category_id', 'category_name'], [[1, '電子部品'], [2, '工具'], [3, '基板']]);
export const projects9 = t('projects', ['project_id', 'project_name'], [[1, 'ロボット'], [2, 'ドローン']]);
export const equipment9 = t('equipment', ['equipment_id', 'equipment_name', 'category_id', 'price', 'stock', 'project_id'], [
  [1, 'センサー X1', 1, 1200, 5, 1],
  [2, 'ねじセット', 2, 80, 60, null],
  [3, 'モーター M2', 1, 1500, 2, 2],
  [4, 'ドライバー', 2, 700, 12, 1],
  [5, 'ねじ止め剤', 2, 300, 8, null],
]);
