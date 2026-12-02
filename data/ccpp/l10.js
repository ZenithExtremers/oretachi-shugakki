// 第10回 クラス入門（講義資料 ccpp_10 の List をもとにしたオリジナル問題）
import { code, spread } from '../lib.js';

export default spread([
  {
    id: 'ccpp-l10-g01', lecture: 10, type: 'output',
    title: '銀行口座クラス 第1版（List10-2）',
    code: code`
// 銀行口座クラス（第1版）とその使用
#include <string>
#include <iostream>
using namespace std;
class Account {
public:
    string name;    // 口座名義
    string number;  // 口座番号
    long balance;   // 預金残高
};
int main()
{
    Account suzuki;
    Account takeda;
    suzuki.name = "鈴木龍一";
    suzuki.number = "12345678";
    suzuki.balance = 1000;
    takeda.name = "武田浩文";
    takeda.number = "87654321";
    takeda.balance = 200;
    suzuki.balance -= 200;  // 鈴木君が200円おろす
    takeda.balance += 100;  // 武田君が100円預ける
    cout << suzuki.name << " " << suzuki.balance << "円\n";
    cout << takeda.name << " " << takeda.balance << "円\n";
}`,
    run: [{ stdin: '', contains: ['鈴木龍一 800円\n武田浩文 300円\n'] }],
    questions: [
      {
        id: 'ccpp-l10-q01', q: '23行目と24行目で表示されるものの組はどれか。', line: 23, lineHas: 'suzuki.balance',
        choices: ['鈴木龍一 800円 と 武田浩文 300円', '鈴木龍一 1000円 と 武田浩文 200円', '鈴木龍一 1200円 と 武田浩文 100円', '鈴木龍一 800円 と 武田浩文 200円', '鈴木龍一 1000円 と 武田浩文 300円'],
        answer: 0, exp: 'suzuki.balance は 1000 − 200 = 800、takeda.balance は 200 + 100 = 300。それぞれのオブジェクトが自分のデータを持つ。',
      },
      {
        id: 'ccpp-l10-q02', q: '7〜9行目の name, number, balance のように、クラスの中で宣言された変数を何というか。', line: 7, lineHas: 'string name;',
        choices: ['データメンバ', 'メンバ関数', 'コンストラクタ', '仮引数', 'ローカル変数'],
        answer: 0, exp: 'クラス定義の内部で宣言された変数はデータメンバ。オブジェクトの状態を表す。',
      },
      {
        id: 'ccpp-l10-q03', q: '13行目 Account suzuki; は何をしているか。', line: 13, lineHas: 'Account suzuki;',
        choices: ['Account クラスのオブジェクト（インスタンス）suzuki を生成している', 'Account クラスを定義している', 'suzuki という関数を呼び出している', 'Account 型のポインタを作っている', 'suzuki を Account の別名にしている'],
        answer: 0, exp: 'クラスは設計図（たこ焼きの型）、オブジェクトはそれから作られた実体（1つ1つのたこ焼き）。int x; と同じ書き方で生成する。',
      },
      {
        id: 'ccpp-l10-q04', q: '10行目のクラス定義の末尾 }; のセミコロンを取るとどうなるか。', line: 10, lineHas: '};',
        choices: ['コンパイルエラーになる', '問題なく動く', '最後のデータメンバが消える', 'クラスが private になる', '実行時エラーになる'],
        answer: 0, exp: 'class Account { ... }; の末尾のセミコロンは必須。',
      },
    ],
  },
  {
    id: 'ccpp-l10-g02', lecture: 10, type: 'meaning',
    title: '銀行口座クラス 第2版：private とメンバ関数（List10-3）',
    code: code`
#include <string>
#include <iostream>
using namespace std;
class Account {
private:
    string full_name;   // 名義氏名
    string number;      // 口座番号
    long crnt_balance;  // 預金残高
public:
    Account(string name, string num, long amnt) {
        full_name = name;
        number = num;
        crnt_balance = amnt;
    }
    string name() { return full_name; }
    string no() { return number; }
    long balance() { return crnt_balance; }
    void deposit(long amnt) { crnt_balance += amnt; }
    void withdraw(long amnt) { crnt_balance -= amnt; }
};
int main()
{
    Account suzuki("鈴木龍一", "12345678", 1000);
    suzuki.withdraw(200);
    suzuki.deposit(50);
    cout << suzuki.name() << " (" << suzuki.no() << ") " << suzuki.balance() << "円\n";
}`,
    run: [{ stdin: '', contains: ['鈴木龍一 (12345678) 850円\n'] }],
    questions: [
      {
        id: 'ccpp-l10-q05', q: '26行目で表示されるものはどれか。', line: 26, lineHas: 'suzuki.balance()',
        choices: ['鈴木龍一 (12345678) 850円', '鈴木龍一 (12345678) 800円', '鈴木龍一 (12345678) 1000円', '鈴木龍一 (12345678) 1250円', '鈴木龍一 (12345678) 750円'],
        answer: 0, exp: '1000 − 200 + 50 = 850。データは private なので、withdraw・deposit というメンバ関数を通して変更する。',
      },
      {
        id: 'ccpp-l10-q06', q: 'main の中に suzuki.crnt_balance = 0; と書くとどうなるか。', mono: true,
        choices: ['crnt_balance は private なのでコンパイルエラーになる', '残高が 0 になる', '残高が 1000 に戻る', 'crnt_balance という新しい変数ができる', '警告だけで実行できる'],
        answer: 0, exp: 'private メンバはクラスの内部（メンバ関数の中）からしかアクセスできない。外部から直接改ざんできないようにするのがデータ隠蔽。',
      },
      {
        id: 'ccpp-l10-q07', q: '10行目のコンストラクタの説明として誤っているものはどれか。', line: 10, lineHas: 'Account(string name',
        choices: ['戻り値の型として void を書かなければならない', '名前はクラス名と同じ', 'オブジェクトが生成されるときに自動的に呼び出される', '戻り値の型はない', 'オブジェクトを生成と同時に初期化できる'],
        answer: 0, exp: 'コンストラクタは名前がクラス名と同じで、戻り値の型はない（void も書かない）。',
      },
      {
        id: 'ccpp-l10-q08', q: '15〜17行目の name(), no(), balance() のように、private なデータメンバの値を読み取るためのメンバ関数を何というか。', line: 15, lineHas: 'string name()',
        choices: ['ゲッター', 'セッター', 'コンストラクタ', 'デストラクタ', 'テンプレート'],
        answer: 0, exp: 'ゲッターは値を読み取る関数、セッターは書き込む関数。両方をまとめてアクセサという。deposit・withdraw は意味の明確なミューテータ。',
      },
      {
        id: 'ccpp-l10-q09', q: 'データとそれを操作する関数を一つにまとめ、実装の詳細を外部から隠すことを何というか。',
        choices: ['カプセル化', 'オーバーロード', '具現化', 'インライン展開', '分割コンパイル'],
        answer: 0, exp: 'カプセル化（Encapsulation）はオブジェクト指向プログラミングの基礎。安全性・保守性・明確さが向上する。',
      },
    ],
  },
  {
    id: 'ccpp-l10-g03', lecture: 10, type: 'meaning',
    title: 'コンストラクタとデフォルトコンストラクタ',
    code: code`
#include <string>
using namespace std;
class Account {
    string full_name;
    string number;
    long crnt_balance;
public:
    Account(string name, string num, long amnt) {
        full_name = name;
        number = num;
        crnt_balance = amnt;
    }
};
int main()
{
    Account suzuki("鈴木龍一", "12345678", 1000);
    // Account my_account;
    // Account another("武田");
}`,
    run: [{ stdin: '', contains: [] }],
    questions: [
      {
        id: 'ccpp-l10-q10', q: '17行目のコメントを外して Account my_account; とするとどうなるか。', line: 17, lineHas: 'Account my_account;',
        choices: ['引数なしのコンストラクタがないのでコンパイルエラーになる', '中身が空のオブジェクトが作られる', '残高が 0 のオブジェクトが作られる', 'suzuki と同じ内容になる', '実行時エラーになる'],
        answer: 0, exp: 'コンストラクタを一つでも定義すると、コンパイラはデフォルトコンストラクタを自動生成しない。引数なしで作りたいなら自分で用意する。',
      },
      {
        id: 'ccpp-l10-q11', q: '18行目のコメントを外して Account another("武田"); とするとどうなるか。', line: 18, lineHas: 'another',
        choices: ['引数の数が足りないのでコンパイルエラーになる', '名義だけが設定され、残りは 0 になる', '名義だけが設定され、残りは不定になる', '"武田" が口座番号になる', '問題なく動く'],
        answer: 0, exp: '引数を必要とするコンストラクタがあると、生成時にその引数を提供するよう強制される。不完全な初期化を防げる。',
      },
      {
        id: 'ccpp-l10-q12', q: '第1版の Account（コンストラクタを書いていない）で Account suzuki; がコンパイルできた理由はどれか。',
        choices: ['コンパイラが引数なし・中身が空の public なデフォルトコンストラクタを自動生成したから', 'データメンバがすべて string だったから', 'main 関数の中で宣言したから', 'クラスにはコンストラクタが不要だから', '#include <string> があったから'],
        answer: 0, exp: 'コンストラクタを一つも定義しないと、コンパイラが Account() { } を自動で追加する。これをデフォルトコンストラクタという。',
      },
    ],
  },
  {
    id: 'ccpp-l10-g04', lecture: 10, type: 'fill',
    title: 'メンバ関数をクラスの外で定義する（List10-4）',
    code: code`
// 銀行口座クラス（第3版：メンバ関数の定義を分離）
#include <string>
#include <iostream>
using namespace std;
class Account {
    string full_name;
    string number;
    long crnt_balance;
public:
    Account(string name, string num, long amnt);
    long balance() { return crnt_balance; }
    void deposit(long amnt);
    void withdraw(long amnt);
};
Account::Account(string name, string num, long amnt)
{
    full_name = name;
    number = num;
    crnt_balance = amnt;
}
void ????????(long amnt)
{
    crnt_balance += amnt;
}
void Account::withdraw(long amnt)
{
    crnt_balance -= amnt;
}
int main()
{
    Account takeda("武田浩文", "87654321", 200);
    takeda.deposit(100);
    takeda.withdraw(50);
    cout << takeda.balance() << "円\n";
}`,
    fill: ['Account::deposit'],
    run: [{ stdin: '', contains: ['250円\n'] }],
    questions: [
      {
        id: 'ccpp-l10-q13', q: '21行目の ???????? に入るものはどれか。', line: 21, lineHas: '????????', mono: true,
        choices: ['Account::deposit', 'deposit', 'Account.deposit', 'Account->deposit', '::deposit'],
        answer: 0, exp: 'クラスの外でメンバ関数を定義するときは、スコープ解決演算子 :: で「どのクラスのものか」を示す。戻り値の型 クラス名::関数名(引数)。',
      },
      {
        id: 'ccpp-l10-q14', q: '34行目で表示されるものはどれか。', line: 34, lineHas: 'takeda.balance()',
        choices: ['250円', '300円', '200円', '150円', '350円'],
        answer: 0, exp: '200 + 100 − 50 = 250。',
      },
      {
        id: 'ccpp-l10-q15', q: 'inline について正しいものはどれか。',
        choices: ['11行目の balance() のようにクラス定義の内部で実装したメンバ関数は、自動的に inline とみなされる', 'クラス定義の外部で実装したメンバ関数は、自動的に inline になる', 'コンストラクタは inline にできない', 'inline を付けると private になる', 'メンバ関数はすべて inline にしなければならない'],
        answer: 0, exp: 'クラス内で実装したものは暗黙の inline。クラス外で実装したものは inline ではないので、したければ明示的に inline を付ける。',
      },
    ],
  },
  {
    id: 'ccpp-l10-g05', lecture: 10, type: 'behavior',
    title: 'ヘッダファイルとソースファイルの分離（Account.h）',
    code: code`
// Account.h - 銀行口座クラスのヘッダファイル
#ifndef ACCOUNT_H
#define ACCOUNT_H
#include <string>
class Account {
private:
    std::string full_name;
    std::string number;
    long crnt_balance;
public:
    Account(std::string name, std::string num, long amnt);
    std::string name() { return full_name; }
    std::string no() { return number; }
    long balance() { return crnt_balance; }
    void deposit(long amnt);
    void withdraw(long amnt);
};
#endif`,
    questions: [
      {
        id: 'ccpp-l10-q16', q: 'このヘッダで string ではなく std::string と書いている理由として正しいものはどれか。', line: 7, lineHas: 'std::string',
        choices: ['ヘッダに using namespace std; を書くと、インクルードしたすべてのファイルに漏れて名前の衝突を起こすから', 'std::string の方が実行が速いから', 'ヘッダでは string 型が使えないから', 'private メンバには std:: が必要だから', 'インクルードガードのため'],
        answer: 0, exp: 'ヘッダファイル内では using 指令・宣言を使わず、完全修飾名 std::string を使う。ソースファイル（.cpp）では using namespace std; を使ってよい。',
      },
      {
        id: 'ccpp-l10-q17', q: 'deposit の定義（inline でないもの）をクラスの外に書いて、このヘッダに入れてしまった。Account.cpp と main.cpp の両方でインクルードするとどうなるか。',
        choices: ['リンク時に multiple definition（多重定義）エラーになる', '問題なく動く', 'deposit が2回実行される', 'main.cpp の deposit だけが使われる', 'コンパイル時に deposit が自動で inline になる'],
        answer: 0, exp: 'ヘッダの中身は #include でそれぞれの .cpp にコピーされる。inline でない関数の定義が2つの .cpp にできるので ODR 違反になる。',
      },
      {
        id: 'ccpp-l10-q18', q: 'Account.h（宣言）と Account.cpp（定義）を使うプログラムで、Main.cpp だけをコンパイルするとどうなるか。',
        choices: ['deposit などの定義が見つからず、undefined reference のリンクエラーになる', 'Account.cpp が自動でコンパイルされる', '問題なく動く', 'ヘッダの中の宣言が定義として使われる', 'コンストラクタだけが動く'],
        answer: 0, exp: 'g++ Main.cpp Account.cpp -o Main のように、関連するソースファイルをまとめてコンパイル・リンクする必要がある。',
      },
      {
        id: 'ccpp-l10-q19', q: 'ヘッダファイルとソースファイルに分ける慣習のルールとして正しいものはどれか。',
        choices: ['クラスの宣言と inline メンバ関数の実装はヘッダ、それ以外の関数の実装はソースファイルに書く', 'すべての関数の実装をヘッダに書く', 'クラスの宣言はソースファイル、実装はヘッダに書く', 'ヘッダには main 関数を書く', 'ヘッダには using namespace std; を必ず書く'],
        answer: 0, exp: 'ヘッダはクラスの公開インターフェース（仕様書）、ソースファイルは内部の実装。コンパイル効率・多重定義の回避・情報隠蔽のため。',
      },
    ],
  },
  {
    id: 'ccpp-l10-g06', lecture: 10, type: 'fill',
    title: 'アロー演算子 ->（List10-7）',
    code: code`
#include <string>
#include <iostream>
using namespace std;
class Account {
    string full_name;
    long crnt_balance;
public:
    Account(string name, long amnt) { full_name = name; crnt_balance = amnt; }
    string name() { return full_name; }
    long balance() { return crnt_balance; }
    void withdraw(long amnt) { crnt_balance -= amnt; }
};
void print_Account(string title, Account* p)
{
    cout << title << ": " << ???????? << " " << p->balance() << "円\n";
}
int main()
{
    Account suzuki("鈴木龍一", 1000);
    suzuki.withdraw(200);
    print_Account("■鈴木さんの口座", &suzuki);
}`,
    fill: ['p->name()'],
    run: [{ stdin: '', contains: ['■鈴木さんの口座: 鈴木龍一 800円\n'] }],
    questions: [
      {
        id: 'ccpp-l10-q20', q: '15行目の ???????? に入るものはどれか（p が指すオブジェクトの名義を表示する）。', line: 15, lineHas: '????????', mono: true,
        choices: ['p->name()', 'p.name()', '*p.name()', '&p->name()', 'p::name()'],
        answer: 0, exp: 'ポインタを介してメンバにアクセスするにはアロー演算子 -> を使う。p->name() は (*p).name() と同じ。*p.name() は *(p.name()) と解釈されるので誤り。',
      },
      {
        id: 'ccpp-l10-q21', q: '21行目 print_Account("■鈴木さんの口座", &suzuki); の &suzuki の意味はどれか。', line: 21, lineHas: '&suzuki',
        choices: ['suzuki オブジェクトのアドレスを渡している', 'suzuki の参照を作っている', 'suzuki のコピーを渡している', 'suzuki と別のオブジェクトの論理積', 'suzuki の残高を渡している'],
        answer: 0, exp: '仮引数が Account* p（Account へのポインタ）なので、オブジェクトのアドレスを渡す。',
      },
    ],
  },
  {
    id: 'ccpp-l10-g07', lecture: 10, type: 'output',
    title: 'Car クラス（List10-8, 10-9）',
    code: code`
#include <cmath>
#include <string>
#include <iostream>
using namespace std;
class Car {
    string name;
    double xp, yp;       // 現在位置
    double fuel_level;   // 残り燃料
public:
    Car(string n, double f) { name = n; fuel_level = f; xp = yp = 0.0; }
    double x() { return xp; }
    double y() { return yp; }
    double fuel() { return fuel_level; }
    bool move(double dx, double dy) {
        double dist = sqrt(dx * dx + dy * dy);  // 移動距離
        if (dist > fuel_level) {
            return false;
        } else {
            fuel_level -= dist;
            xp += dx;
            yp += dy;
            return true;
        }
    }
};
int main()
{
    Car myCar("ミニ", 10.0);
    myCar.move(3.0, 4.0);
    cout << "位置: (" << myCar.x() << ", " << myCar.y() << ") 燃料: " << myCar.fuel() << "\n";
    if (!myCar.move(6.0, 8.0)) cout << "燃料が足りません！\n";
    cout << "位置: (" << myCar.x() << ", " << myCar.y() << ") 燃料: " << myCar.fuel() << "\n";
}`,
    run: [{ stdin: '', contains: ['位置: (3, 4) 燃料: 5\n燃料が足りません！\n位置: (3, 4) 燃料: 5\n'] }],
    questions: [
      {
        id: 'ccpp-l10-q22', q: '30行目で表示されるものはどれか。', line: 30, lineHas: '位置: (',
        choices: ['位置: (3, 4) 燃料: 5', '位置: (3, 4) 燃料: 3', '位置: (0, 0) 燃料: 10', '位置: (3, 4) 燃料: 7', '位置: (4, 3) 燃料: 5'],
        answer: 0, exp: '移動距離は √(3² + 4²) = 5。燃料 10 から 5 減って 5、位置は (0, 0) から (3, 4) へ。',
      },
      {
        id: 'ccpp-l10-q23', q: '31行目の move(6.0, 8.0) の結果として正しいものはどれか。', line: 31, lineHas: 'move(6.0, 8.0)',
        choices: ['距離 10 が残り燃料 5 より大きいので false を返し、「燃料が足りません！」と表示される', '位置が (9, 12) になる', '燃料が −5 になる', '5 だけ進んで止まる', 'true を返し、何も表示されない'],
        answer: 0, exp: 'dist > fuel_level なら位置も燃料も変えずに false を返す。32行目も (3, 4)・燃料 5 のまま。',
      },
      {
        id: 'ccpp-l10-q24', q: 'データメンバとメンバ関数をオブジェクト指向の言葉で表すと、それぞれ何を表すか。',
        choices: ['データメンバは状態（State）、メンバ関数は振る舞い（Behavior）', 'データメンバは振る舞い、メンバ関数は状態', 'どちらも状態を表す', 'どちらも設計図を表す', 'データメンバはクラス、メンバ関数はインスタンス'],
        answer: 0, exp: 'fuel_level の値は車の状態、move は状態を変える振る舞い。メンバ関数の呼び出しは、オブジェクトに「メッセージを送る」ことに例えられる。',
      },
    ],
  },
]);
