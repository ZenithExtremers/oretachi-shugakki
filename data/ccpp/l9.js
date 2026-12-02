// 第9回 関数（発展・応用編）（講義資料 ccpp_09 の List をもとにしたオリジナル問題）
import { code, spread } from '../lib.js';

export default spread([
  {
    id: 'ccpp-l9-g01', lecture: 9, type: 'output',
    title: '値渡しの swap は失敗する（List6-16）',
    code: code`
// 2つの整数の値を交換する（誤った例）
#include <iostream>
using namespace std;
//--- xとyの値を交換する（値渡し）---
void swap(int x, int y)
{
    int t = x;
    x = y;
    y = t;
}
int main()
{
    int a, b;
    cout << "変数a: "; cin >> a;
    cout << "変数b: "; cin >> b;
    swap(a, b);
    cout << "変数aの値は " << a << " です。\n";
    cout << "変数bの値は " << b << " です。\n";
}`,
    run: [{ stdin: '5\n10\n', contains: ['変数aの値は 5 です。\n', '変数bの値は 10 です。\n'] }],
    questions: [
      {
        id: 'ccpp-l9-q01', q: 'a に 5、b に 10 を入力したとき、17行目で表示されるものはどれか。', line: 17, lineHas: '変数aの値は',
        choices: ['変数aの値は 5 です。', '変数aの値は 10 です。', '変数aの値は 0 です。', '変数aの値は 15 です。', 'コンパイルエラーになる'],
        answer: 0, exp: '値渡しなので、swap が受け取るのは a と b のコピー（x と y）。交換されるのはコピーだけで、main の a と b は変わらない。',
      },
      {
        id: 'ccpp-l9-q02', q: 'この swap 関数で main の a と b が交換されない理由として正しいものはどれか。',
        choices: ['仮引数 x, y は実引数 a, b のコピーで、関数内の交換は元の変数に影響しないから', '関数の中で変数 t を宣言しているから', 'void 型の関数は値を変更できないから', 'swap という名前の関数は作れないから', '仮引数の名前が実引数の名前と違うから'],
        answer: 0, exp: '関数の引数はデフォルトで値渡し（pass by value）。関数は実引数のコピーを受け取るので、元の変数は変更できない。',
      },
    ],
  },
  {
    id: 'ccpp-l9-g02', lecture: 9, type: 'output',
    title: '参照は変数の別名（List6-17）',
    code: code`
// 参照オブジェクト
#include <iostream>
using namespace std;
int main()
{
    int x = 1;
    int y = 2;
    int& a = x;    // aはxの参照（別名）
    cout << "a = " << a << '\n';
    a = 5;         // aに5を代入する
    cout << "a = " << a << '\n';
    cout << "x = " << x << '\n';
    cout << "y = " << y << '\n';
}`,
    run: [{ stdin: '', contains: ['a = 1\na = 5\nx = 5\ny = 2\n'] }],
    questions: [
      {
        id: 'ccpp-l9-q03', q: '12行目で表示されるものはどれか。', line: 12, lineHas: '"x = "',
        choices: ['x = 1', 'x = 5', 'x = 2', 'x = 6', 'x のアドレス'],
        answer: 1, exp: 'a は x の別名。a = 5 は x = 5 と同じ操作なので、x も 5 になる。',
      },
      {
        id: 'ccpp-l9-q04', q: '8行目 int& a = x; の & の意味として正しいものはどれか。', line: 8, lineHas: 'int& a = x;',
        choices: ['a が int 型の参照であることを示す', 'x のアドレスを取り出す', 'ビットごとの論理積', 'a をポインタにする', 'a を定数にする'],
        answer: 0, exp: '宣言の中の & はアドレス演算子ではなく、「int 型の参照」であることを表す。a と x は同じメモリ位置を指す。',
      },
      {
        id: 'ccpp-l9-q05', q: '参照の説明として誤っているものはどれか。',
        choices: ['宣言した後で、別の変数の参照に付け替えることができる', '宣言時に必ず初期化しなければならない', '既存の変数に対する別名である', '参照に対する操作は元の変数に対する操作と同じ', '参照は C++ の機能で、C 言語にはない'],
        answer: 0, exp: '参照は一度ある変数に初期化されると、その変数に生涯結び付けられる。a = y; と書いても x に y の値が代入されるだけ。',
      },
    ],
  },
  {
    id: 'ccpp-l9-g03', lecture: 9, type: 'fill',
    title: '参照渡しの swap（C++スタイル）',
    code: code`
// C++スタイル：参照を用いて2つの整数の値を交換する
#include <iostream>
using namespace std;
void swap_cpp(????????)  // xとyは参照
{
    int t = x;
    x = y;
    y = t;
}
int main()
{
    int a = 5, b = 10;
    cout << "交換前: a = " << a << ", b = " << b << '\n';
    swap_cpp(a, b);  // 変数を直接渡す
    cout << "交換後: a = " << a << ", b = " << b << '\n';
}`,
    fill: ['int& x, int& y'],
    run: [{ stdin: '', contains: ['交換前: a = 5, b = 10\n', '交換後: a = 10, b = 5\n'] }],
    questions: [
      {
        id: 'ccpp-l9-q06', q: '4行目の ???????? に入るものはどれか。', line: 4, lineHas: '????????', mono: true,
        choices: ['int& x, int& y', 'int x, int y', 'int* x, int* y', '&x, &y', 'const int& x, const int& y'],
        answer: 0, exp: '引数を参照型 int& にすると、x と y は a と b の別名になり、関数の中で元の変数を直接変更できる。',
      },
      {
        id: 'ccpp-l9-q07', q: '15行目で表示されるものはどれか。', line: 15, lineHas: '交換後',
        choices: ['交換後: a = 10, b = 5', '交換後: a = 5, b = 10', '交換後: a = 10, b = 10', '交換後: a = 5, b = 5', '交換後: a = 0, b = 0'],
        answer: 0, exp: '参照渡しなので、swap_cpp の中の交換がそのまま a と b に反映される。',
      },
    ],
  },
  {
    id: 'ccpp-l9-g04', lecture: 9, type: 'fill',
    title: 'ポインタ渡しの swap（Cスタイル）',
    code: code`
// Cスタイル：ポインタを用いて2つの整数の値を交換する
#include <stdio.h>
void swap_c(int* x, int* y)  // xとyはポインタ
{
    int t = *x;
    *x = *y;
    *y = t;
}
int main(void)
{
    int a = 5, b = 10;
    printf("交換前: a = %d, b = %d\n", a, b);
    swap_c(????????);  // 変数のアドレスを渡す
    printf("交換後: a = %d, b = %d\n", a, b);
    return 0;
}`,
    fill: ['&a, &b'],
    run: [{ stdin: '', contains: ['交換前: a = 5, b = 10\n', '交換後: a = 10, b = 5\n'] }],
    questions: [
      {
        id: 'ccpp-l9-q08', q: '13行目の ???????? に入るものはどれか。', line: 13, lineHas: '????????', mono: true,
        choices: ['&a, &b', 'a, b', '*a, *b', 'int* a, int* b', '&a, b'],
        answer: 0, exp: 'ポインタ渡しでは、呼び出し側で変数のアドレス（&a, &b）を渡す。参照渡しの swap_cpp(a, b) との違いに注意。',
      },
      {
        id: 'ccpp-l9-q09', q: '5行目 int t = *x; の *x の意味として正しいものはどれか。', line: 5, lineHas: 'int t = *x;',
        choices: ['x が指す先の変数（a）の値', 'x のアドレス', 'x の値を2乗したもの', 'x を参照型にしたもの', 'x を0で初期化したもの'],
        answer: 0, exp: '式の中の * は逆参照（デリファレンス）。ポインタ x が指す先、つまり main の a の値を取り出す。',
      },
      {
        id: 'ccpp-l9-q10', q: 'C 言語で関数の外の変数を変更する方法として正しいものはどれか。',
        choices: ['ポインタ渡し（アドレスを渡す）', '参照渡し（int& を使う）', '関数のオーバーロード', '関数テンプレート', 'inline 関数'],
        answer: 0, exp: '参照は C++ の機能で C 言語にはない。C 言語ではポインタを使ってアドレスを渡す。',
      },
    ],
  },
  {
    id: 'ccpp-l9-g05', lecture: 9, type: 'meaning',
    title: 'const とポインタ・参照',
    code: code`
#include <iostream>
#include <string>
void func(const std::string& msg)
{
    std::cout << "受け取ったメッセージ: " << msg << std::endl;
    // msg[0] = 'X';
}
int main()
{
    int a = 10, b = 20;
    const int* p = &a;
    // *p = 15;
    p = &b;
    std::cout << *p << std::endl;
    func("Hello");
}`,
    run: [{ stdin: '', contains: ['受け取ったメッセージ: Hello\n', '20\n'] }],
    questions: [
      {
        id: 'ccpp-l9-q11', q: '12行目のコメントを外して *p = 15; とするとどうなるか。', line: 12, lineHas: '*p = 15;',
        choices: ['コンパイルエラーになる（p を通して指す先の値は変更できない）', 'a が 15 になる', 'b が 15 になる', 'p が 15 番地を指す', '実行時に何も起きない'],
        answer: 0, exp: 'const int* p は「定数へのポインタ」。p を通して指す先の値を変更することはできない。',
      },
      {
        id: 'ccpp-l9-q12', q: '13行目 p = &b; はどうなるか。', line: 13, lineHas: 'p = &b;',
        choices: ['正しく実行され、p は b を指す', 'コンパイルエラーになる', 'b が 10 になる', 'a が 20 になる', 'p が NULL になる'],
        answer: 0, exp: 'const int* p で変更できないのは「指す先の値」。p 自体は他のアドレスを指すことができる。',
      },
      {
        id: 'ccpp-l9-q13', q: '3行目の const std::string& msg（定数参照渡し）の利点の組として正しいものはどれか。', line: 3, lineHas: 'const std::string& msg',
        choices: ['文字列全体のコピーを避けられる・関数が元の文字列を変更しないことが保証される', '文字列の内容を関数の中で自由に書き換えられる', '関数を inline にできる', '戻り値の型を省略できる', 'どの型の引数でも受け取れるようになる'],
        answer: 0, exp: '定数参照渡しは、効率性（大きなオブジェクトをコピーしない）と安全性（元のオブジェクトを変更しない）の2つの利点がある。',
      },
      {
        id: 'ccpp-l9-q14', q: 'C++ スタイルで「出力パラメータ（入出力パラメータ）」を表す引数の型として適切なものはどれか。', mono: true,
        choices: ['int&', 'int', 'const string&', 'const char*', 'const int'],
        answer: 0, exp: '入力専用は int（値）や const string&（定数参照）。出力・入出力は int& や string&（参照）。C スタイルでは int* などのポインタ。',
      },
    ],
  },
  {
    id: 'ccpp-l9-g06', lecture: 9, type: 'output',
    title: '識別子のスコープ（List6-20）',
    code: code`
// 識別子のスコープを確認する
#include <iostream>
using namespace std;
int x = 75;  // ファイルスコープ
void print_x()
{
    cout << "print_x: x = " << x << '\n';
}
int main()
{
    cout << "x = " << x << '\n';
    int x = 999;  // ブロックスコープ
    cout << "x = " << x << '\n';
    for (int i = 1; i <= 5; i++)
    {
        int x = i * 11;
        cout << "x = " << x << '\n';
    }
    cout << "x = " << x << '\n';
    cout << "::x = " << ::x << '\n';
    print_x();
}`,
    run: [{ stdin: '', contains: ['x = 75\nx = 999\nx = 11\nx = 22\nx = 33\nx = 44\nx = 55\nx = 999\n::x = 75\nprint_x: x = 75\n'] }],
    questions: [
      {
        id: 'ccpp-l9-q15', q: '11行目で表示されるものはどれか。', line: 11, lineHas: '"x = "',
        choices: ['x = 75', 'x = 999', 'x = 0', 'x = 11', '不定の値'],
        answer: 0, exp: 'この時点では main の中の x（12行目）はまだ宣言されていない。ファイルスコープの x = 75 が使われる。',
      },
      {
        id: 'ccpp-l9-q16', q: '19行目で表示されるものはどれか。', line: 19, lineHas: '"x = "',
        choices: ['x = 999', 'x = 55', 'x = 75', 'x = 66', 'x = 11'],
        answer: 0, exp: 'for のブロック内の x はブロックを抜けると無効になる。19行目の x は12行目のブロックスコープの x = 999。',
      },
      {
        id: 'ccpp-l9-q17', q: '20行目と21行目で表示されるものの組はどれか。', line: 20, lineHas: '::x',
        choices: ['::x = 75 と print_x: x = 75', '::x = 999 と print_x: x = 999', '::x = 75 と print_x: x = 999', '::x = 55 と print_x: x = 75', '::x = 999 と print_x: x = 75'],
        answer: 0, exp: '::x はスコープ解決演算子でファイルスコープ（グローバル）の x を指定する。print_x の中の x も、main の x は見えないのでグローバルの 75。',
      },
      {
        id: 'ccpp-l9-q18', q: '内側のスコープに外側と同じ名前の識別子があるとき、外側の識別子が見えなくなることを何というか。',
        choices: ['隠蔽', 'オーバーロード', '具現化', 'カプセル化', '結合'],
        answer: 0, exp: '外側のスコープの識別子は隠蔽（Hiding）される。文法上は許されるが、読みにくくバグの原因になるので避けるべき。',
      },
    ],
  },
  {
    id: 'ccpp-l9-g07', lecture: 9, type: 'output',
    title: '記憶域期間と static（List6-22）',
    code: code`
#include <iostream>
using namespace std;
int fx = 0;  // 静的記憶域期間＋ファイル有効範囲
void func()
{
    static int sx = 0;  // 静的記憶域期間＋ブロック有効範囲
    int ax = 0;         // 自動記憶域期間＋ブロック有効範囲
    fx++;
    sx++;
    ax++;
    cout << fx << " " << sx << " " << ax << '\n';
}
int main()
{
    cout << "fx sx ax\n";
    cout << "--------\n";
    for (int i = 0; i < 8; i++)
        func();
}`,
    run: [{ stdin: '', contains: ['--------\n1 1 1\n2 2 1\n3 3 1\n', '8 8 1\n'] }],
    questions: [
      {
        id: 'ccpp-l9-q19', q: 'func() の3回目の呼び出しで表示されるものはどれか。', line: 11, lineHas: 'cout << fx',
        choices: ['3 3 1', '3 3 3', '3 1 1', '1 1 1', '3 1 3'],
        answer: 0, exp: 'sx は static なので、プログラムの最初に1回だけ作られて値が残る。ax は呼び出しのたびに作られて 0 から始まるので、いつも 1。',
      },
      {
        id: 'ccpp-l9-q20', q: '7行目の ax のような自動記憶域期間の変数の説明として正しいものはどれか。', line: 7, lineHas: 'int ax = 0;',
        choices: ['宣言に達したときに作られ、そのブロックを抜けるときに破棄される', 'プログラムの開始前に作られ、終了時に破棄される', '明示的に初期化しないと自動で0になる', '他のソースファイルから参照できる', 'new で確保しないと使えない'],
        answer: 0, exp: '自動記憶域期間の変数は、ブロックに入るたびに作られ、抜けるときに破棄される。値は次の呼び出しに残らない。',
      },
      {
        id: 'ccpp-l9-q21', q: '静的記憶域期間の変数（fx, sx）を明示的に初期化しなかった場合の初期値はどれか。',
        choices: ['0', '不定の値', '1', '-1', 'コンパイルエラーになる'],
        answer: 0, exp: '静的記憶域期間を持つ変数は、明示的に初期化されない場合、自動的に0で初期化される。',
      },
    ],
  },
  {
    id: 'ccpp-l9-g08', lecture: 9, type: 'output',
    title: '関数のオーバーロード（List6-25）',
    code: code`
// 関数のオーバーロードの例
#include <iostream>
using namespace std;
int calc_max(int a, int b)
{
    return a > b ? a : b;
}
float calc_max(float a, float b)
{
    return a > b ? a : b;
}
int calc_max(int a, int b, int c)
{
    int max_val = a;
    if (b > max_val) max_val = b;
    if (c > max_val) max_val = c;
    return max_val;
}
int main()
{
    cout << "max(10, 20) = " << calc_max(10, 20) << '\n';
    cout << "max(3.14f, 1.23f) = " << calc_max(3.14f, 1.23f) << '\n';
    cout << "max(10, 20, 30) = " << calc_max(10, 20, 30) << '\n';
}`,
    run: [{ stdin: '', contains: ['max(10, 20) = 20\n', 'max(3.14f, 1.23f) = 3.14\n', 'max(10, 20, 30) = 30\n'] }],
    questions: [
      {
        id: 'ccpp-l9-q22', q: '22行目で表示されるものはどれか。', line: 22, lineHas: '3.14f, 1.23f',
        choices: ['max(3.14f, 1.23f) = 3.14', 'max(3.14f, 1.23f) = 3', 'max(3.14f, 1.23f) = 1.23', 'max(3.14f, 1.23f) = 4', 'コンパイルエラーになる'],
        answer: 0, exp: '実引数が float なので、8行目の float 版 calc_max が選ばれる。int 版だと 3 に切り捨てられるが、ここではそうならない。',
      },
      {
        id: 'ccpp-l9-q23', q: 'オーバーロードした関数を区別する「関数シグネチャ」に含まれないものはどれか。',
        choices: ['戻り値の型', '引数の個数', '引数の型', '引数の型の順番', '関数名と引数の組み合わせ'],
        answer: 0, exp: 'シグネチャは引数の個数と型（順番も含む）で構成され、戻り値の型は含まれない。',
      },
      {
        id: 'ccpp-l9-q24', q: 'int sum(int a, int b); と double sum(int a, int b); を両方宣言するとどうなるか。', mono: true,
        choices: ['シグネチャが同じなのでコンパイルエラーになる', '戻り値の型で区別されて両方使える', '後に宣言した方だけが使われる', '実行時に呼び分けられる', 'double 版だけが自動で inline になる'],
        answer: 0, exp: '戻り値の型だけを変えてもオーバーロードできない。引数の個数か型を変える必要がある。',
      },
    ],
  },
  {
    id: 'ccpp-l9-g09', lecture: 9, type: 'behavior',
    title: 'インライン関数',
    code: code`
#include <iostream>
using namespace std;
//--- a, b の最大値（インライン関数版）---//
inline int calc_max(int a, int b) { return a > b ? a : b; }
int main()
{
    int fbi = 7, cia = 9;
    int x = calc_max(fbi, cia);
    cout << "x = " << x << '\n';
}`,
    run: [{ stdin: '', contains: ['x = 9\n'] }],
    questions: [
      {
        id: 'ccpp-l9-q25', q: 'コンパイラが inline の提案を受け入れたとき、8行目はどのように扱われる可能性があるか。', line: 8, lineHas: 'calc_max(fbi, cia)', mono: true,
        choices: ['x = fbi > cia ? fbi : cia; のように関数本体が展開される', '関数の呼び出しが2回行われる', 'calc_max が main の外に移動される', 'x に calc_max のアドレスが入る', '8行目が削除される'],
        answer: 0, exp: 'インライン関数は、呼び出し命令の代わりに関数本体のコードを呼び出し元に埋め込む（展開する）。呼び出しのオーバーヘッドがなくなる。',
      },
      {
        id: 'ccpp-l9-q26', q: 'インライン関数の説明として誤っているものはどれか。',
        choices: ['inline を付けると、コンパイラは必ずインライン展開しなければならない', 'inline はコンパイラへの「提案」にすぎない', 'main 関数はインラインとして宣言できない', '短くて頻繁に呼び出される関数に向いている', '長すぎる関数や再帰を含む関数は展開されないことがある'],
        answer: 0, exp: 'inline は強制的な命令ではない。コンパイラはさまざまな理由で提案を無視し、通常の関数呼び出しにすることがある。',
      },
    ],
  },
  {
    id: 'ccpp-l9-g10', lecture: 9, type: 'output',
    title: '関数テンプレート（List9C-1）',
    code: code`
// 関数テンプレートの明示的な呼び出し
#include <iostream>
using namespace std;
template <class Type>
Type average(Type a, Type b)
{
    Type sum = a + b;
    return sum / 2;
}
int main()
{
    cout << "平均値は" << average(3, 6) << "です。\n";
    cout << "平均値は" << average(3.0, 6.0) << "です。\n";
    cout << "平均値(int)は" << average<int>(3, 6.0) << "です。\n";
    cout << "平均値(double)は" << average<double>(3, 6.0) << "です。\n";
}`,
    run: [{ stdin: '', contains: ['平均値は4です。\n平均値は4.5です。\n平均値(int)は4です。\n平均値(double)は4.5です。\n'] }],
    questions: [
      {
        id: 'ccpp-l9-q27', q: '12行目と13行目で表示されるものの組はどれか。', line: 12, lineHas: 'average(3, 6)',
        choices: ['平均値は4です。 と 平均値は4.5です。', '平均値は4.5です。 と 平均値は4.5です。', '平均値は4です。 と 平均値は4です。', '平均値は5です。 と 平均値は4.5です。', '平均値は4.5です。 と 平均値は4です。'],
        answer: 0, exp: 'average(3, 6) では Type が int に具現化され、9 / 2 = 4（切り捨て）。average(3.0, 6.0) では double に具現化され 4.5。',
      },
      {
        id: 'ccpp-l9-q28', q: '14行目 average<int>(3, 6.0) で表示される値はどれか。', line: 14, lineHas: 'average<int>',
        choices: ['4', '4.5', '5', '9', 'コンパイルエラーになる'],
        answer: 0, exp: 'Type を int として明示的に具現化する。6.0 は int の 6 に変換され、(3 + 6) / 2 = 4。',
      },
      {
        id: 'ccpp-l9-q29', q: '<int> などを付けずに average(3, 6.0) と呼び出すとどうなるか。', mono: true,
        choices: ['Type を int と double のどちらにするか決められず、コンパイルエラーになる', '自動で double に具現化されて 4.5', '自動で int に具現化されて 4', '6.0 が無視されて 3', '実行時エラーになる'],
        answer: 0, exp: 'テンプレート引数推論で int と double が衝突する（deduced conflicting types）。この場合は average<double>(3, 6.0) のように明示する。',
      },
      {
        id: 'ccpp-l9-q30', q: '関数テンプレートから、渡された実引数の型に応じた関数をコンパイラが生成することを何というか。',
        choices: ['具現化（インスタンス化）', 'オーバーロード', 'インライン展開', '隠蔽', 'リンク'],
        answer: 0, exp: 'テンプレートから具体的な型の関数を生成することを具現化（Instantiation）という。template <class Type> の class は typename でもよい。',
      },
    ],
  },
  {
    id: 'ccpp-l9-g11', lecture: 9, type: 'behavior',
    title: '分割コンパイルとヘッダ（数当てゲーム kazuate.h）',
    code: code`
// kazuate.h  数当てゲーム（ヘッダ部）
#ifndef KAZUATE_H
#define KAZUATE_H
void initialize();     // 乱数の種を設定
void gen_no();         // 0～max_noの値を乱数で生成
int judge(int cand);   // candが正解かどうかを判定
int input();           // 0～max_noの値を入力させる
bool confirm_retry();  // 再ゲームを行うかを確認
extern int max_no;     // 当てるべき数の最大値
#endif`,
    questions: [
      {
        id: 'ccpp-l9-q31', q: '9行目 extern int max_no; の説明として正しいものはどれか。', line: 9, lineHas: 'extern int max_no;', mono: true,
        choices: ['他のソースファイルで定義された変数 max_no を使うための宣言', 'max_no を 0 で定義する', 'max_no をこのファイルの中だけで使えるようにする', 'max_no を定数にする', 'max_no を関数にする'],
        answer: 0, exp: '変数は extern を付けて宣言する。定義（int max_no = 9;）はプログラム全体で1か所（kazuate.cpp）だけ。extern を付けないと定義になってしまう。',
      },
      {
        id: 'ccpp-l9-q32', q: '2・3・10行目の #ifndef KAZUATE_H / #define KAZUATE_H / #endif の役割はどれか。', line: 2, lineHas: '#ifndef',
        choices: ['同じヘッダが2回インクルードされても、中身を1回しか処理しないようにする（インクルードガード）', 'KAZUATE_H という変数を定義する', 'ヘッダを他のファイルから見えなくする', 'デバッグのときだけヘッダを読み込む', 'ヘッダの中身を inline にする'],
        answer: 0, exp: '1回目は KAZUATE_H が未定義なので中身を処理して定義する。2回目は定義済みなので #endif まで飛ばし、再定義エラーを防ぐ。',
      },
      {
        id: 'ccpp-l9-q33', q: 'game.cpp で static int kotae = 0; と宣言した kotae の説明として正しいものはどれか。', mono: true,
        choices: ['内部結合を持ち、game.cpp の中でしか使えない', '外部結合を持ち、どのファイルからでも使える', '呼び出しのたびに 0 に戻る', 'ヘッダファイルに必ず書かなければならない', 'kotae は定数になる'],
        answer: 0, exp: 'グローバル変数や関数に static を付けると内部結合になり、他のソースファイルからは参照できない。',
      },
      {
        id: 'ccpp-l9-q34', q: '#include "kazuate.h" と #include <iostream> の違いとして正しいものはどれか。', mono: true,
        choices: ['" " はまず現在のソースファイルと同じディレクトリから探し、< > は標準ライブラリのディレクトリから探す', '" " は標準ライブラリ用、< > は自作ヘッダ用', '" " を使うとインクルードガードが不要になる', '違いはない', '< > は C 言語専用'],
        answer: 0, exp: '自分が作ったヘッダは " "、標準ライブラリのヘッダは < > で囲むのが普通。',
      },
      {
        id: 'ccpp-l9-q35', q: '同じ名前のグローバル変数を複数のソースファイルで（外部結合のまま）定義したとき、どうなるか。',
        choices: ['リンク時に多重定義エラー（ODR違反）になる', '最後にコンパイルしたファイルの値が使われる', '自動的に内部結合に変わる', '実行時に乱数で選ばれる', '問題なく動く'],
        answer: 0, exp: '定義はプログラム全体で1か所だけ（One Definition Rule）。内部結合（static）にすれば衝突を避けられる。',
      },
    ],
  },
  {
    id: 'ccpp-l9-g12', lecture: 9, type: 'output',
    title: '名前空間（List9-14, 9-15）',
    code: code`
// 2つの名前空間
#include <iostream>
using namespace std;
namespace English {
    int x = 1;
    void print_x() { cout << "The value of x is " << x << ".\n"; }
    void hello() { cout << "Hello!\n"; }
}
namespace Japanese {
    int x = 2;
    void print_x() { cout << "変数の値は" << x << "です。\n"; }
    void hello() { cout << "こんにちは！\n"; }
}
int main()
{
    cout << "English::x = " << English::x << '\n';
    Japanese::print_x();
    using Japanese::hello;
    English::hello();
    hello();
}`,
    run: [{ stdin: '', contains: ['English::x = 1\n変数の値は2です。\nHello!\nこんにちは！\n'] }],
    questions: [
      {
        id: 'ccpp-l9-q36', q: '17行目で表示されるものはどれか。', line: 17, lineHas: 'Japanese::print_x();',
        choices: ['変数の値は2です。', '変数の値は1です。', 'The value of x is 2.', 'The value of x is 1.', 'コンパイルエラーになる'],
        answer: 0, exp: '名前空間名::メンバ名 で、Japanese の print_x を呼ぶ。その中の x は Japanese::x = 2。',
      },
      {
        id: 'ccpp-l9-q37', q: '20行目 hello(); で表示されるものはどれか。', line: 20, lineHas: 'hello();',
        choices: ['こんにちは！', 'Hello!', 'Hello! と こんにちは！ の両方', '何も表示されない', 'コンパイルエラーになる'],
        answer: 0, exp: '18行目の using 宣言 using Japanese::hello; で、Japanese::hello をこのスコープに導入している。',
      },
      {
        id: 'ccpp-l9-q38', q: 'using 指令・using 宣言の使い方として、資料で勧められているものはどれか。',
        choices: ['using 指令はなるべく std 名前空間にとどめ、それ以外は using 宣言で個別に導入する', 'ヘッダファイルの先頭に using namespace std; を書く', 'すべての名前空間に using 指令を使う', 'using 宣言は使わない', '名前空間は入れ子にしない'],
        answer: 0, exp: 'using 指令は意図しない名前の衝突を起こすことがあるので、特にヘッダファイル内では避ける。',
      },
    ],
  },
]);
