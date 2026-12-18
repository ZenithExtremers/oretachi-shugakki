# 引き継ぎメモ（新しいチャットで最初に読む）

最終更新：2026-12-18（v4.35.0）

## 基本
- リポジトリ：ZenithExtremers/oretachi-shugakki、作業ブランチ `ccr-166814dd-wt64cg`（ここにだけ push）
- 公開ページ：https://zenithextremers.github.io/oretachi-shugakki/
- 構成：素の JavaScript（ES モジュール）＋ハッシュルーター。PWA（sw.js でオフライン）

## いつものルール
- 返事は日本語で短く
- 新機能や見た目を変えるときは、先に選択式で質問する（質問の中身は選択肢の説明に書く。質問の前に書いた文章はユーザーに見えない）。素材の追加だけなら質問なし
- docs/IDEAS.md のメモにある案は「アプデして」と言われてから実装
- 変更のたびに：data/patchnotes.js の先頭に追加（先頭のバージョンがアプリのバージョン）、sw.js の CACHE を1つ上げる（今は oretachi-v142）、390px 幅で Playwright 確認、コミットして push
- バージョン：左＝大きな節目、真ん中＝機能の追加、右＝小さな修正
- ユーザーの個人情報は使わない。キャラ・ロゴ・歌詞など既存作品のものは使わず、すべてオリジナル
- 強さの調整の基準：全員 Lv.50（★1・★2 は上限）、得意なし、正答率 80〜90%、ゲキムズ。結果を伝えるときは主人公 Lv・仲間 Lv・正答率・難易度を必ず書く。Lv.150 の主人公に合わせて敵を強くしない

## 主なファイル
- app.js：本編（ホーム・科目・問題・結果・苦手分析・追いこみ・学習カレンダー・設定）
- himakoroshi.js：ヒマコロシ（フクロウ・勉強・ゲーム・単語）。rpg.js・charart.js・history.js はヒマコロシを開いたときに読み込む
- rpg.js：冒険（バトル・ガチャ3種・図鑑・中間ボス・ラスボス・主人公のセリフ HLINE）
- charart.js：仲間のイラスト（SVG）／enemyart.js：敵のイラスト（「科目|名前」がキー、ヌルポだけ絵文字のまま）
- enemies.js・enemies-stage.js：敵のデータ
- data/<科目>/：問題・基礎コース。data/subjects.js に試験日（C/C++ 1/15・DB 1/6・設計 1/7）
- history.js・history-map.js・data/history/：歴史ゲーム
- C/C++ の講義は第1〜6・8〜11回（第7回の資料はない）。DB は第2〜12回（第1回はガイダンス）、設計は第1・2・4〜12回（第3回は見学）。DB・設計は第13回が期末確認テストなので講義はここまで。ユーザーの方針：過去の抜けた回は気にしない、これからの回を足す。ラスボス：DB＝デッドロック双頭竜（最終形態は twin：頭2つを同時に出し、片方だけ削ると🔒でダメージ3割＋狙いをもう片方へ、もう片方のHPが3割より多いと倒しても3割で復活）、設計＝UMLキメラ（hpM 1.05・atkM 1.3。ゲキムズ・Lv.50・正答率85%で、設計の★3（spec,kenchiku,taka）5/6、DB は kenja,yankee,zou で 4/4）。報酬は倒したボスそのもの（soutouryu「双頭の牙」・umlchimera「8つの図の咆哮」）。C/C++ は第13回まで講義がある（テストは 1/15）。第12・13回の資料が届いたら足し、第13回まで入れてからラスボスを決める。テスト：DB 1/6・設計 1/7（第13回が期末確認テスト）・C/C++ 1/15。回を足すときは：問題 l<回>.js＋index.js の lectures/groups、基礎コース lessons.js、単語帳 hima-words.js（＋RIVALS）、敵 enemies.js（lec 2体・boss）と enemies-stage.js（2ステージ×3体）、enemyart.js の絵
- 第9・10回の資料（v4.23.2）は教科書のような文章形式。複数ファイルのプログラム（kazuate・Account.h）は実行チェックなしの「動作の説明」の問題にした
- DB の SQL は tools/verify.mjs が MariaDB で実行して確かめる（apt で mariadb-server を入れて mysqld_safe で起動）。DDL を含む問題は q.sql に DROP TABLE IF EXISTS を付けた実行用 SQL を入れる。q.tableChoices: false で、出力グループ内でも文章の選択肢にできる
- 総合模試は index.js の mocks に { all: 30 } と書くと、すべての回から均等に出題（名前の {range} が「第1〜11回」になる）。苦手だけ特訓は weakIds（w ≥ c かつ w > 0）。テストのカウントダウンは examCountdown（科目ページ）と examStrip（ホーム）
- 設計のアクティビティ図は data/uml.js の activity()、パッケージ図は packageDiagram()
- 太陽系（taiyo, v4.24.0）：data/taiyo（4択240問）。冒険は第8章で nsOf=3（1回3ステージ＋ボス、★は1難易度96・合計288）。ラスボス LAST.taiyo（灼熱王ソル、仕掛け flare＝まちがえ続けるほど反撃×1.3→最大×2.2、正解でリセット）。隠しボスは MID.taiyo（hidden: true, need: 248＝冥王星の公転年数、3難易度の★の合計で出現、hpM/atkM で強さ）。報酬 sol（スキル solar）・pluto（スキル charon）・★集め hoshimeguri（スキル pinball）。隠しボスは現れるまで存在ごとかくす（hiddenKnown：★248到達・遭遇済み・仲間入りのどれか。それまでマップの枠・敵図鑑・仲間図鑑・仲間数に出さない。更新情報にも書かない）。得意科目は SPACE（uchu・taiyo）をひとまとめにして判定（subjHit）。方針：隠しボスの冥王星は太陽（ラスボス）より弱いままにする（「太陽様にかなうわけがない」）
- エクストラ章（v4.26.0）：CHAPTERS に extra: true をつけた章。章の一覧で「本編」「エクストラ」を切り替え（r.chTab）。番号は chNo（本編＝第N章、エクストラ＝EXn）。MAIN_CH／EXTRA_CH。敵の強さは本編クリア後（主人公・仲間 Lv.100）向け：lvIdx＝32＋（回−1）×1.5（v4.26.1）。ラスボスはゲキムズ・Lv.100・正答率90%で、章の仲間（ティラノ・トリケラ・ダンクル）なら4/5勝、宇宙の編成（ホライズン・天文博士・ライナー）では0/5勝。称号「秋学期の覇者」は本編の章だけで判定。ゲキムズは敵の強さ×EX_GEKI（1.9）で、推奨は序盤 Lv.150・ラスボス Lv.200（exRec で出撃画面に表示）。自動バトル（Lv.200・章の仲間3人・正答率90%）：恐竜ラスボス2/5勝、毒と兵器ラスボス4〜5/5勝。報酬の仲間（★集め・中間ボス・ラスボス）は joinAt で主人公と同じレベル（上限が足りないぶんは lb を付ける）。v4.28.0 で、すでにいる報酬の仲間も一度だけ主人公のレベルへ（フラグ joinv1）。登場演出：中間ボスの最後の敵に entry（dying・arsenal は midShow の EXTRA_MS）、ラスボスは lastShow の ls-chicx（隕石）・ls-bella（毒の霧と花びら）。UI：勉強ホームは SUBJ_GROUPS で見出し分け（新しい科目は app.js の SUBJ_GROUPS に足す）、編成に pfil の絞り込み、敵図鑑の科目は本編／EXのチップ。v4.29.0：目標の未達成表示とまとめて受け取り、復讐の2列・解説（showExp）、ガチャタブはチップ、マップに勉強ボーナス（rp-studyb）、ヘッダーのコイン・戻り先、gnav の赤丸（gachaReady・revReady）、章の N/H/G と「続きから」（r.lastPlay）、編成の対象章（psubj）・得意優先（autoParty(subj, true)）・⬆（canUp）、仲間図鑑の未登録/ガチャ/章の報酬フィルターと hintShort。v4.30.0：バトルの見やすさ（cutIn は ciQ で順番・不透明、主人公以外のスキルはカットインだけ、pop はダメージ以外を #rp-note へ、ラスボスの仕掛けは gimTags のタグ）。v4.31.0：恐竜ガチャ・毒と兵器ガチャ（GACHAS に pickup 付きで追加。pickup のあるガチャは共通の★★★★が出ない）。★〜★★★は既存スキル、限定★★★★の新スキル：evolve（st.evo、atkOf に×(1+0.25×evo)）・fossil（cd+2・時間+10・nullify）・extinct（HP25%以下を一掃、いなければ全体×3）・antidote（st.immune：被ダメ半分・毒にならない）・deter（st.deter：被ダメ−30%＋反撃）・treaty「不平等条約」（st.treaty：3ターン攻撃されない＋味方の攻撃×1.3、v4.31.1でデメリットをなくした。v4.31.2：条約のあいだトリーティーのゲージはたまらない）。v4.31.3：守りのスキルの無敵対策（DEF_ON・st.lock）。homeo・inertia・antidote・deter・treaty と「ダメージ0」系（shield・stealth・decon・fossil・traffic）は、効果中は使った仲間のゲージがたまらない（v4.31.4 で全部トリーティーと同じ0に）。効果が切れた次のターンまでタキオン・ドア・イン・ザ・フェイス・コスモスでゲージを足せない。ダメージ0系は使われなくても3ターンで止まりが解け、ためこめるのは NULL_MAX＝3回まで。毒と兵器ラスボス Lv.200 ゲキムズ 章の仲間（衛生兵・査察官・エース）で 4/6勝。新しい守りのスキルを足すときは DEF_ON にも足す。v4.32.0：EX3「世界大戦」（data/taisen、色 #9f1239、MID.taisen＝鉄と泥の戦線・entry fortline、LAST.taisen＝戦火の化身 art senka・lastShow の ls-sky/ls-embers、timeCut は「💥 砲撃」、flare は「🔥 空襲」）。仲間：mina（scoop＝roots と同じしくみ、st.rootsBy で表示を分ける）・louis（decode）・elza（peace、st.peace で被ダメ×0.75）。世界大戦ガチャ：mobilize（st.mob）・supply（st.supply、DEF_ON）・armistice（st.armistice、DEF_ON）。ガチャのタブは選んでいるタブまで自動で横スクロール。ラスボス自動バトル（Lv.200 ゲキムズ・正答率90%）：章の仲間 4/5勝、宇宙の編成 1/3勝。v4.33.0：EX4「世界の神話」（data/shinwa、色 #b45309、MID.shinwa＝冥界の審判・entry apophis、LAST.shinwa＝終末ラグナロク art ragnarok・lastShow は ls-sky（オーロラ）と ls-embers、timeCut は「🐺 遠吠え」、flare は「🔥 スルトの炎」）。仲間：brynn（valkyrie＝revive＋nullify）・kyubi（bewitch：被ダメ半分＋残りを敵へ）・phoenix（rebirth：全体×2＋全回復＋復活）。神話ガチャ：zeus（thunder、st.thunder 攻撃+25%）・odin（allknow、正解の選択肢に .rp-know、st.knowQ で1問ずつ減らす）・quetzal（feather）。守りの DEF_ON に bewitch・allknow・valkyrie・rebirth を追加。ラスボス自動バトル：章の仲間 4/5勝。神話の問題は、今も信仰されている宗教にかかわる内容を神話・伝承として紹介する。
- 恐竜・古生物（kyoryu, v4.26.0・EX1）：data/kyoryu（4択240問、8回×30問）。単語帳 kyoryu（55語）・RIVALS。冒険は nsOf=2。中間ボス MID.kyoryu（第4回のあと「古代の海の王たち」：アノマロカリス → ダンクルオステウス → 大絶滅グレート・ダイイング、報酬 dunkle＝装甲魚ダンクル★★★、スキル crush）。ラスボス LAST.kyoryu（隕石王チクシュルーブ：大気圏突入 timeCut → 衝突 flare（文言は「津波」）→ 衝突の冬 dark＋chain。dark は body.rp-darkfx で画面を暗くし、.q-text を .rp-dktext の円形マスク（--dk）で約6秒かけて見せる）。報酬 tyranno＝暴君ティラノ★★★★（スキル tyrant：敵のHPが減っているほど強い）。★集め torikera＝三本角トリケラ★★★（スキル horns：攻撃＋次の2回ダメージ半分）。絵は enemyart.js の体の型（thero・sauro・quad・fishy・trilo・ammo・ptero）を組み合わせて描く。新キャラ名・スキル・入手方法は更新情報に書かない
- 毒と兵器（doku, v4.27.0・EX2）：data/doku（4択245問、第4回だけ35問）。方針：歴史・事件・条約・見分け方・一般知識まで。作り方・量・効かせ方・兵器の性能を上げる話は入れない。毒のある生き物は出さない。仲間は人物（実在の人物は使わない）。単語帳 doku（56語）・RIVALS。中間ボス MID.doku（第4回のあと「毒ガスの塹壕」：黄緑の塩素雲 → 塹壕の亡霊兵 → 禁忌の兵器庫、報酬 sasatsukan＝査察官★★★、スキル inspect）。ラスボス LAST.doku（毒の女王ベラドンナ：3形態すべて poison＝まちがえると毒がたまり（最大5）毎問HPが最大値の3%×毒の数へる・毒では倒れない、2形態目 timeCut、3形態目 chain）。報酬 ace＝エースパイロット★★★★（スキル stealth：次の2回ダメージ0＋攻撃力×2）。★集め eiseihei＝化学防護の衛生兵★★★（スキル decon：毒を消す＋30%回復＋次の1回ダメージ0）
- 更新情報（data/patchnotes.js）には新しい仲間の名前・スキル・手に入れ方を書かない（「新しい仲間が…？」のようにぼかす）。ラスボス・隠しボスの報酬もふせる
- レベルの最大は LV_MAX＝300（主人公も仲間も capOf で頭打ち）。★★★★のかぶりは上限+10（LB_PLUS、移行フラグ r.lbv10 で前のぶんを2倍）
- docs/IDEAS.md：あとでやる案・保留リスト・バランスの基準

## 宇宙知識（v4.17.0 で追加）
- 本編の科目 `uchu`（data/uchu/、4択・全6回150問・基礎コース6・模試1）。冒険の第7章（v4.17.1 から、ほかの章と同じく後ろの章ほど強い＝いちばん強い章。最高難易度はホライズンのゲキムズ）
- 章限定の仲間 tenmon（天文博士）、ラスボス LAST.uchu（ホライズン、新しいルール gravity：同じ形態のあいだ問題ごとに制限時間 −6%、最低55%）、報酬 horizon（新スキル kind 'horizon'）

## 冒険の報酬（v4.18.0）
- 勝利時の報酬は lvScale（敵の強さ）に合わせる：経験値∝lvScale、コイン∝lvScale^0.8、🌰＝基本(初回2/通常1)＋floor((lvScale−1)/4)＋ボス1

## 単語の4択のハズレ（v4.20.0）
- data/distract.js の pickWrong：答えと似た形（数字・単位・年・英語・長さ・同じ回）を選ぶ。data/word-wrongs.js に「単語帳id|単語」で手書きのまちがい（意味を答えるときに優先）。単語を足すとき数字の答えならここにも足す。まぎらわしい単語のグループは word-wrongs.js の RIVALS（必ずおたがいの選択肢に入る）

## v4.21.0 の仕組み
- 章の★：chStars(cid, d) で難易度ごと。受け取り記録は r.chRew[rewKey(cid,d)]（ノーマルは前と同じキー cid、ハード以降は cid#d）。rewOf で難易度ごとの報酬
- かぶり：dupe(id)（★4だけ上限+5・Lv+5・r.shards+1、ほかは上限+1）。前のデータは r.lbv5 で★4の lb×5、r.lbfix で v4.21.0 の誤りを戻す。欠片10個 → openShard で交換
- 復讐ステージ：startRevStage('exp'|'coin')、r.revDay で1日3回。結果は finish の isRev の中（rev.stage）
- 仲間の説明文は charprof.js（CHARS に prof がない仲間に入る）。新しい仲間を足すときはここにも
- 宇宙ガチャ（gk 'uchu'）：pickup に限定★4（chaos・cosmos・asteroid、CHARS の gLimited）。共通の★4（gacha:'all'）は出ない。欠片の交換は gLimited を除く
- カオス（CHARS.chaos）：startBattle で HP・攻撃 ×2^(−1〜1)、スキル st.chaos（answer の hit／enemyTurn をとばす）。コスモス：仲間の平均・スキル harmony。アステロイド：st.belt
- 保存した編成：r.presets（[{name, party}]、PRESET_MAX=5）。称号：r.titleSel（3個まで、heroTitles()）
- 図鑑の報酬：zrewList（10体ごと、ZSTEP）、受け取り記録は r.zrew[`ally@10`] など
- 周回：r.runs[dk]（勝った回数）で報酬×max(0.3, 1−0.1×回数)

## 残っていること
- おすすめ機能3つ（冒険と本編の連動・TOEIC 単語の発音・バックアップのお知らせ）は v4.16.0 で実装済み。次の案は docs/IDEAS.md から選んで、やる前に質問する
- 連動のしくみ：本編で正解するたびに store.lecToday（{d: 今日, 科目: {回: 正解数}}）に記録 → rpg.js の lecBonus が読む（5問以上で攻撃×1.2、中間ボス・ラスボス・復讐は対象外）

難易度の再調整は「大丈夫」とのことで保留なし（今のまま）。
