// 第11回 クラスの作成（講義資料 ccpp_11 の List をもとにしたオリジナル問題）
import { code, spread } from '../lib.js';

export default spread([
  {
    id: 'ccpp-l11-g01', lecture: 11, type: 'cloze', title: '初期化・代入・コンストラクタ',
    intro: '次の文章の空欄［A］〜［E］に入る語句を選べ。',
    passage: '同じクラスのオブジェクトで初期化する Date b = a; では、［A］が呼ばれ、すべてのデータメンバの値がコピーされる。すでにあるオブジェクトに c = a; と代入するときは［B］が働く。引数なしで呼べるコンストラクタを［C］といい、Date darray[3]; のようにオブジェクトの配列を作るときに必要になる。Date(int yy = 1, int mm = 1, int dd = 1) のように仮引数に［D］を与えると、Date p; Date q(2021); Date r(2022, 2); のどれでも生成できる。ただし、これと Date() を両方定義すると、Date p; がどちらを呼ぶか決められず［E］エラーになる。',
    sharedChoices: ['あいまい（ambiguous）', 'コピー代入演算子', 'デフォルト実引数', 'デフォルトコンストラクタ', 'コピーコンストラクタ'],
    questions: [
      { id: 'ccpp-l11-q01', q: '［A］', answer: 4, exp: 'コピーコンストラクタは書かなくてもコンパイラが自動で作り、メンバを1つずつコピーする。' },
      { id: 'ccpp-l11-q02', q: '［B］', answer: 1, exp: '初期化（生成と同時）はコピーコンストラクタ、代入（生成後）はコピー代入演算子。どちらも自動で作られる。' },
      { id: 'ccpp-l11-q03', q: '［C］', answer: 3, exp: '配列の各要素は引数なしで生成されるので、デフォルトコンストラクタがないとエラー。' },
      { id: 'ccpp-l11-q04', q: '［D］', answer: 2, exp: 'デフォルト実引数を使うと、1つのコンストラクタで複数の呼び方に対応できる。' },
      { id: 'ccpp-l11-q05', q: '［E］', answer: 0, exp: '引数なしで呼べるコンストラクタが2つになるため、呼び出しがあいまいになる。' },
    ],
  },
  {
    id: 'ccpp-l11-g02', lecture: 11, type: 'output',
    title: 'デフォルト実引数つきのコンストラクタ（Date）',
    code: code`
#include <iostream>
#include <sstream>
#include <string>
using namespace std;
class Date {
    int y, m, d;
public:
    Date(int yy = 1, int mm = 1, int dd = 1) { y = yy; m = mm; d = dd; }
    int year() const { return y; }
    string to_string() const {
        ostringstream s;
        s << y << "年" << m << "月" << d << "日";
        return s.str();
    }
};
int main()
{
    Date p;
    Date q(2021);
    Date r(2022, 2);
    Date s = r;
    cout << p.to_string() << "\n";
    cout << q.to_string() << "\n";
    cout << s.to_string() << "\n";
}`,
    run: [{ stdin: '', contains: ['1年1月1日\n2021年1月1日\n2022年2月1日\n'] }],
    questions: [
      {
        id: 'ccpp-l11-q06', q: '23行目で表示されるものはどれか。', line: 23, lineHas: 'q.to_string()',
        choices: ['2021年1月1日', '2021年0月0日', '1年1月2021日', '2021年', 'コンパイルエラー'],
        answer: 0, exp: '実引数を1つだけ渡すと yy = 2021、残りの mm と dd はデフォルトの 1 になる。',
      },
      {
        id: 'ccpp-l11-q07', q: '24行目で表示されるものはどれか。', line: 24, lineHas: 's.to_string()',
        choices: ['2022年2月1日', '1年1月1日', '2022年1月1日', '2022年2月2日', 'コンパイルエラー（コピーコンストラクタがない）'],
        answer: 0, exp: 'Date s = r; は r による初期化。自動で作られるコピーコンストラクタが y・m・d をそのままコピーする。',
      },
      {
        id: 'ccpp-l11-q08', q: '11〜13行目の ostringstream について正しいものはどれか。', line: 11, lineHas: 'ostringstream s;',
        choices: ['cout と同じように << で書き込み、str() で文字列として取り出せる', '画面に直接表示する', 'キーボードから読み込む', 'ファイルに書き込む', '数値しか書き込めない'],
        answer: 0, exp: '<sstream> の文字列ストリーム。読み込み用は istringstream、両方できるのは stringstream。',
      },
    ],
  },
  {
    id: 'ccpp-l11-g03', lecture: 11, type: 'behavior',
    title: 'const オブジェクトと const メンバ関数',
    code: code`
class Date {
    int y, m, d;
public:
    Date(int yy = 1, int mm = 1, int dd = 1) { y = yy; m = mm; d = dd; }
    int year() const { return y; }
    void next_year() { y++; }
};
int main()
{
    const Date birthday(2005, 8, 3);
    Date a(2026), b(2026);
}`,
    questions: [
      {
        id: 'ccpp-l11-q09', q: 'main に birthday.next_year(); を書き足すとどうなるか。', line: 10, lineHas: 'const Date birthday',
        choices: ['コンパイルエラー（const オブジェクトに const でないメンバ関数は呼べない）', 'y が 2006 になる', '実行時エラー', '何も起きない', '警告だけ出て y が増える'],
        answer: 0, exp: 'const オブジェクトに対しては、const メンバ関数（値を書き換えないと約束した関数）しか呼べない。',
      },
      {
        id: 'ccpp-l11-q10', q: 'birthday.year() は呼べるか。', line: 5, lineHas: 'year() const',
        choices: ['呼べる。year() は const メンバ関数だから', '呼べない。birthday が const だから', '呼べない。year() が private だから', '呼べるが 0 が返る', 'birthday はコピーしないと呼べない'],
        answer: 0, exp: '関数の () の後ろの const は「この関数はデータメンバを書き換えない」という宣言。値を読むだけの関数には付けておく。',
      },
      {
        id: 'ccpp-l11-q11', q: 'main に if (a == b) と書くとどうなるか。', line: 11, lineHas: 'Date a(2026)',
        choices: ['コンパイルエラー（== は自動では作られない）', 'true になる', 'false になる', 'アドレスを比べる', 'year() だけを比べる'],
        answer: 0, exp: 'コピーと代入は自動で作られるが、== は演算子をオーバーロードしないと使えない。',
      },
      {
        id: 'ccpp-l11-q12', q: 'このクラスに Date() { y = m = d = 1; } を書き足し、main で Date p; とするとどうなるか。',
        choices: ['どちらのコンストラクタを呼ぶか決められず、コンパイルエラー', 'Date() が優先される', 'デフォルト実引数のほうが優先される', '両方とも呼ばれる', '問題なく動く'],
        answer: 0, exp: '引数なしで呼べるコンストラクタが2つになり、呼び出しがあいまい（ambiguous）になる。',
      },
    ],
  },
  {
    id: 'ccpp-l11-g04', lecture: 11, type: 'output',
    title: 'this ポインタと名前の隠蔽',
    code: code`
#include <iostream>
using namespace std;
class Counter {
    int n;
public:
    Counter(int n) { this->n = n; }
    void add(int n) { n += n; }
    void add2(int n) { this->n += n; }
    int get() const { return n; }
};
int main()
{
    Counter c(10);
    c.add(5);
    cout << c.get() << "\n";
    c.add2(5);
    cout << c.get() << "\n";
}`,
    run: [{ stdin: '', contains: ['10\n15\n'] }],
    questions: [
      {
        id: 'ccpp-l11-q13', q: '15行目で表示されるものはどれか。', line: 15, lineHas: 'c.get()',
        choices: ['10', '15', '20', '5', '0'],
        answer: 0, exp: 'add の中の n は仮引数 n を指す（データメンバの n は隠される）。仮引数が 10 になるだけで、メンバは変わらない。',
      },
      {
        id: 'ccpp-l11-q14', q: '17行目で表示されるものはどれか。', line: 17, lineHas: 'c.get()',
        choices: ['15', '10', '20', '25', '5'],
        answer: 0, exp: 'this->n はデータメンバ。10 + 5 = 15。',
      },
      {
        id: 'ccpp-l11-q15', q: 'Counter のふつうのメンバ関数の中での this の型はどれか。', line: 6, lineHas: 'this->n',
        choices: ['Counter* const', 'Counter', 'Counter&', 'const Counter', 'int*'],
        answer: 0, exp: 'this は呼び出したオブジェクトを指すポインタで、指す先は変えられない。const メンバ関数の中では const Counter* const になる。',
      },
    ],
  },
  {
    id: 'ccpp-l11-g05', lecture: 11, type: 'output',
    title: '前日を求める preceding_day と <<',
    code: code`
#include <iostream>
#include <sstream>
#include <string>
using namespace std;
class Date {
    int y, m, d;
public:
    Date(int yy, int mm, int dd) { y = yy; m = mm; d = dd; }
    Date preceding_day() const {
        int dmax[] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
        Date temp = *this;
        if (temp.d > 1) {
            temp.d--;
        } else {
            if (--temp.m < 1) {
                temp.y--;
                temp.m = 12;
            }
            temp.d = dmax[temp.m - 1];
        }
        return temp;
    }
    string to_string() const {
        ostringstream s;
        s << y << "年" << m << "月" << d << "日";
        return s.str();
    }
};
ostream& operator<<(ostream& s, const Date& x)
{
    return s << x.to_string();
}
int main()
{
    Date a(2026, 1, 1);
    Date b(2026, 3, 1);
    cout << a.preceding_day() << "\n";
    cout << b.preceding_day() << "\n";
    cout << a << "\n";
}`,
    run: [{ stdin: '', contains: ['2025年12月31日\n2026年2月28日\n2026年1月1日\n'] }],
    questions: [
      {
        id: 'ccpp-l11-q16', q: '37行目で表示されるものはどれか。', line: 37, lineHas: 'a.preceding_day()',
        choices: ['2025年12月31日', '2026年0月31日', '2026年1月0日', '2025年12月30日', '2026年12月31日'],
        answer: 0, exp: 'd が 1 なので月を1つ戻す。0 月になるので年を1つ戻して 12 月にし、d は dmax[11] = 31。',
      },
      {
        id: 'ccpp-l11-q17', q: '39行目で表示されるものはどれか。', line: 39, lineHas: 'cout << a <<',
        choices: ['2026年1月1日', '2025年12月31日', '2025年12月30日', '2026年1月0日', 'コンパイルエラー'],
        answer: 0, exp: 'preceding_day は *this のコピー temp を変えて返す const メンバ関数なので、a 自身は変わらない。',
      },
      {
        id: 'ccpp-l11-q18', q: '29〜32行目の operator<< の戻り値が ostream& である理由として正しいものはどれか。', line: 29, lineHas: 'ostream& operator<<',
        choices: ['cout << a << "\\n"; のように << を続けて書けるようにするため', '画面を消すため', 'Date を書き換えるため', '速く表示するため', '戻り値は何でもよい'],
        answer: 0, exp: '(cout << a) の結果が cout そのもの（参照）なので、続けて << "\\n" できる。x は書き換えないので const Date&。',
      },
    ],
  },
  {
    id: 'ccpp-l11-g06', lecture: 11, type: 'fill',
    title: '文字列ストリームから読み込む operator>>',
    code: code`
#include <iostream>
#include <sstream>
#include <string>
using namespace std;
class Date {
    int y, m, d;
public:
    Date(int yy = 1, int mm = 1, int dd = 1) { y = yy; m = mm; d = dd; }
    string to_string() const {
        ostringstream s;
        s << y << "年" << m << "月" << d << "日";
        return s.str();
    }
};
istream& operator>>(istream& s, ????????)
{
    int yy, mm, dd;
    char ch;
    s >> yy >> ch >> mm >> ch >> dd;
    x = Date(yy, mm, dd);
    return s;
}
int main()
{
    istringstream is("2027/1/15");
    Date t;
    is >> t;
    cout << "テスト日: " << t.to_string() << "\n";
}`,
    fill: ['Date& x'],
    run: [{ stdin: '', contains: ['テスト日: 2027年1月15日\n'] }],
    questions: [
      {
        id: 'ccpp-l11-q19', q: '15行目の ???????? に入るものはどれか。', line: 15, lineHas: '????????', mono: true,
        choices: ['Date& x', 'Date x', 'const Date& x', 'Date* x', 'const Date x'],
        answer: 0, exp: '読み込んだ値で呼び出し側の t を書き換えるので、const の付かない参照にする。Date x だとコピーが変わるだけ。',
      },
      {
        id: 'ccpp-l11-q20', q: '28行目で表示されるものはどれか。', line: 28, lineHas: 'テスト日',
        choices: ['テスト日: 2027年1月15日', 'テスト日: 1年1月1日', 'テスト日: 2027年/1月/15日', 'テスト日: 2027/1/15', 'テスト日: 2027年1月1日'],
        answer: 0, exp: 'char ch が区切りの / を読み捨てるので、yy = 2027, mm = 1, dd = 15 が読める。',
      },
    ],
  },
  {
    id: 'ccpp-l11-g07', lecture: 11, type: 'fill',
    title: 'メンバ初期化子（Account 第6版）',
    code: code`
#include <iostream>
#include <string>
using namespace std;
class Date {
    int y, m, d;
public:
    Date(int yy, int mm, int dd) { y = yy; m = mm; d = dd; }
    int year() const { return y; }
};
class Account {
    string full_name;
    long crnt_balance;
    const Date& op;   // 口座開設日（参照）
public:
    Account(string name, long amnt, const Date& d)
        : ????????
    { }
    long balance() const { return crnt_balance; }
    const Date& opening_date() const { return op; }
};
int main()
{
    Date d(2026, 4, 1);
    Account suzuki("鈴木龍一", 1000, d);
    cout << suzuki.opening_date().year() << "年に開設 " << suzuki.balance() << "円\n";
}`,
    fill: ['full_name(name), crnt_balance(amnt), op(d)'],
    run: [{ stdin: '', contains: ['2026年に開設 1000円\n'] }],
    questions: [
      {
        id: 'ccpp-l11-q21', q: '16行目の ???????? に入るものはどれか。', line: 16, lineHas: '????????', mono: true,
        choices: ['full_name(name), crnt_balance(amnt), op(d)', 'full_name = name, crnt_balance = amnt, op = d', 'full_name(name); crnt_balance(amnt); op(d);', 'name(full_name), amnt(crnt_balance), d(op)', 'Account(name, amnt, d)'],
        answer: 0, exp: 'コンストラクタの ) と { の間に「: メンバ(値), …」と書くのがメンバ初期化子。',
      },
      {
        id: 'ccpp-l11-q22', q: 'op を { } の中で op = d; と代入するように書き換えるとどうなるか。', line: 13, lineHas: 'const Date& op;',
        choices: ['コンパイルエラー（参照メンバはメンバ初期化子で初期化しなければならない）', '問題なく動く', 'op が d のコピーになる', '実行時エラー', 'op が NULL になる'],
        answer: 0, exp: 'const メンバ・参照メンバ・デフォルトコンストラクタのないクラス型のメンバは、メンバ初期化子でしか初期化できない。',
      },
      {
        id: 'ccpp-l11-q23', q: 'Account 第5版のように Date open; をデータメンバに持つと、Account と Date の関係は何か。',
        choices: ['has-a（コンポジション）：Date はメンバ部分オブジェクト', 'is-a（継承）', 'Date が Account を持つ', 'friend 関係', '関係はない'],
        answer: 0, exp: '「口座は開設日を持つ」。この Date には引数なしのコンストラクタがないので、Account のメンバ初期化子で open(…) と初期化する必要がある。',
      },
    ],
  },
  {
    id: 'ccpp-l11-g08', lecture: 11, type: 'behavior',
    title: '構造体（struct）とクラス',
    code: code`
struct Point {
    int x, y;
};
class Pixel {
    int x, y;
};
int main()
{
    Point p;
    Pixel q;
}`,
    questions: [
      {
        id: 'ccpp-l11-q24', q: 'main に p.x = 3; と q.x = 3; を書き足した。正しいものはどれか。', line: 9, lineHas: 'Point p;',
        choices: ['p.x = 3; は通るが、q.x = 3; はコンパイルエラー', '両方ともコンパイルエラー', '両方とも通る', 'p.x = 3; だけエラー', '実行時エラーになる'],
        answer: 0, exp: 'struct はアクセス指定を省略すると public、class は private。違いはこれだけで、struct にもメンバ関数やコンストラクタを書ける。',
      },
      {
        id: 'ccpp-l11-q25', q: '共用体（union）の説明として正しいものはどれか。',
        choices: ['すべてのメンバが同じ記憶域を共有する（同時に1つの値しか持てない）', 'すべてのメンバが別々の記憶域を持つ', 'メンバ関数しか持てない', 'struct の別名', 'private メンバしか持てない'],
        answer: 0, exp: '大きさは最大のメンバのぶん。ある時点で意味を持つのは最後に書き込んだメンバだけ。',
      },
    ],
  },
]);
