# 出典品質の棚卸しと SEO 改善第2弾の記録（2026年12月4日）

この文書は、SEO 改善第2弾（出典品質・検証体制・コンテンツ構造）の作業記録です。前半は優先5ページの再検証の結果、後半は `pnpm audit:sources --md` による全 claim の自動集計です。集計は内容を書き換えずに問題箇所を一覧化したもので、後半の「要確認」リストは今後の見直し対象です。

## 1. 優先5ページの再検証

### カルナ（/articles/karna/）

- Ganguli 英訳（Project Gutenberg 版）で、出生（始まりの巻67節）、鎧と耳飾り（森の巻300・307・308節）、アンガ王即位（始まりの巻138–139節）、クリシュナ・クンティーとの対面（努力の巻140・145–146節）、二つの呪い（平和の巻2–3節）、ガトートカチャ（ドローナの巻179–180節）の各節番号を照合した。パラシュラーマの呪いの節を「3節」から「2–3節」に訂正
- 「カルナ」の名の由来：原典（始まりの巻67・111節、森の巻308節）は「鎧（と耳飾り）を切り取った行いからカルナと呼ばれた」と語る。本文の説明は原典と一致。Ganguli が111節で補った「(the cutter or peeler of his own cover)」は訳者の補足であること、サンスクリット語 karṇa は一般に「耳」を意味し言語学的な語源とは区別すべきことを注記
- 「ヴァイカルタナ」について、Ganguli の訳注（本来は「ヴィカルタナ＝太陽の子」の意でありうる）を注記
- 引用の翻訳注記に、Ganguli 英訳の節番号は批判校訂版など他の版と章立てが異なることを追記
- 『Fate/Apocrypha』の設定（creative）は、公式サイトで「赤のランサー＝カルナ」のみ確認でき、宝具名などは Wikipedia 経由のため `partially_verified` に変更

### クッレルヴォ（/articles/kullervo/）

- Crawford 英訳（Project Gutenberg 版）で第31〜36章の章題と各エピソード（売られた代価、石入りのパン、ナイフ、妹の入水、黒い犬、剣との問答、ワイナミョイネンの結び）を照合。章番号は変更なし
- 『カレワラ』の章立て・配列はリョンロートの編集によるものであることを本文と claim の注記で明確化
- トールキン関連の出典を英語版 Wikipedia から書簡集（_The Letters of J. R. R. Tolkien_）に置き換え
  - 第163信（オーデン宛、1955年）：Tolkien Estate 公式サイトの抜粋で原文を確認 → `verified`
  - 第1信（エディス宛、1914年）・第131信（ウォルドマン宛、1951年）：研究資料での引用のみで確認 → `partially_verified`
- 「トールキンはこの物語をもとにトゥーリンを生み出した」という単純化した記述を修正。トールキン自身がトゥーリンの源泉としてシグルズ、オイディプス、クッレルヴォを挙げつつ、そうした源泉探しを「あまり役に立たない」と書いていることを紹介
- 「詩作から散文を書きはじめた最初の作品」という記述は裏付けを確認できなかったため削除

### 銀河鉄道999（/works/galaxy-express-999/）

- Wikipedia を根拠にしていた作者の発言を、本人の発言を伝える資料に置き換えた
  - 上京体験：『週刊現代』（現代ビジネス 2023年3月3日）が引く本人の発言「煙の匂いや窓越しの夜景…これが『銀河鉄道999』の原点」、本人のエッセイ「出会いの旅」（JR西日本『Blue Signal』）
  - 999号の列車は九州から上京したときの列車が原型：GCORES のインタビュー（中国語訳）、オリコン記事（2018年11月20日）
  - 「999」の意味：GCORES のインタビューで「まだ終わっていない旅なので1000に満たない999、それは自分の青春でもある」。よく紹介される「1000＝大人」という言い方そのものの作者の発言は未確認と明記（editorial）
  - 星野鉄郎の名：2019年のインタビュー（荒木俊馬『大宇宙の旅』の主人公の姓「星野」）。Wikipedia のみが根拠だった「星の海を鉄道で行く少年」の説明は削除
- 『銀河鉄道の夜』『青い鳥』をヒントにしたという作者の発言は、原資料（掲載誌など）を見つけられなかった。本文を「作品の紹介でよく説明される」「原資料は未確認」に改め、`partially_verified` とした。旧国鉄モデル説は削除
- メーテルの名の由来（1978年はメーテルリンク、のちにギリシア語の母＋機械）は、Wikipedia が挙げる『アニメ画集 銀河鉄道999』（1978年）の原本を確認できないため、時期と発言元を示したうえで `partially_verified` とした
- 『青い鳥』と999号の旅の類似は編集部の解釈（editorial）として分離

### 桃源暗鬼（/works/tougen-anki/）

- アニメ公式サイトで基本設定を確認。一ノ瀬剛志は四季の「養父」であり、「父から鬼の血を受け継いだ」という記述は誤りだったため、作品ページ・一ノ瀬四季・桃太郎機関のページを修正
- 血蝕解放・炎鬼・隊員の姓など、公式サイトで確認できない設定は Wikipedia 経由のため `partially_verified`
- 桃太郎の成立史：Wikipedia から、立命館大学 ArtWiki「昔話桃太郎」と佐野佳那実「上方絵本『桃太郎』考」（『尾道市立大学日本文学論叢』15号、2019年）に置き換え。最古の刊本（享保8年『もゝ太郎』）、江戸期は回春型が大半、文化年間には果生型も見られ明治以降は果生型が主流、という整理に修正
- 「物語の原型は室町時代末期〜江戸初期」は研究書で確認できず本文から削除。「犬・猿・雉が『家来』とされるのは明治から」は Wikipedia 以外の裏付けがなく削除
- 1887年の教科書採用は学部ゼミ論文（滑川道夫『桃太郎像の変容』を引用）と Wikipedia のみのため `partially_verified`
- 「おに」の語源：「隠（おぬ）」説を語源説の一つとし、山口建治（2013）の「瘟」の字音説を併記して `disputed` に変更。「作品がこの説を踏まえている」とは読めないよう、編集部の解釈の注記を修正
- 芥川龍之介「桃太郎」の記述を青空文庫の本文（二〜四）と照合。作品と芥川作品の間に直接の影響関係があると読めない構成（「先例」としての紹介）は維持
- 巖谷小波『日本昔噺』第1編の本文は未照合のため `partially_verified`

### ペルソナ4（/characters/persona-4-yosuke-hanamura/）

- 花村陽介を主人公として扱う記述はなく、主人公（鳴上悠）との情報の混同もないことを確認
- 「ペルソナ4 主人公」の検索意図は主人公ページ（/characters/persona-4-protagonist/）が担うべきと判断。陽介ページから主人公のペルソナ「イザナギ」の解説節を外して主人公ページへのリンクに置き換え、title・description からも主人公の検索意図に寄せた表現を外した
- 主人公ページに固有の title・description を設定（自動生成では「主人公（鳴上悠）（ペルソナ4）の元ネタは？」と括弧が重なっていた）
- canonical はどちらも自ページを指しており問題なし。URL は変更していない
- ゲームの設定（creative）と『児雷也豪傑譚』の梗概（fact）は Wikipedia 経由の確認のため `partially_verified`

## 2. 検証体制の変更

- `verificationStatus` に `partially_verified` を追加し、4段階の判定基準を README と編集方針ページに明文化。既存データの値（verified / unverified / disputed）はそのまま使えるため移行処理は不要
- 出典に信頼度の区分 `reliability`（一次資料／学術資料／信頼できる二次資料／一般的な参考資料）を追加。省略時は `type` から推定
- `pnpm validate` に、出典品質と検証ステータスの矛盾、見出し階層、内部リンク、空の本文、未使用の出典などの検証を追加（詳細は README「バリデーションで検出するもの」）
- 根拠一覧で `verified` 以外の主張に「一部確認」「諸説あり」のラベルを表示

## 3. 自動集計（`pnpm audit:sources --md`）

対象：記事 94・人物 238・作品 116・キャラクター 317 の claim 3121 件、出典 248 件

### 分類 × 検証ステータス

- fact / verified：1776
- creative / verified：739
- editorial / verified：549
- scholarship / verified：21
- variant / verified：16
- creative / partially_verified：11
- fact / partially_verified：5
- scholarship / partially_verified：2
- variant / partially_verified：1
- scholarship / disputed：1

### 出典付きの主張（fact / scholarship / variant）の最良の根拠

- 一次資料：1803
- 学術資料：12
- 一般的な参考資料：4
- 信頼できる二次資料：3

### 出典の種類と信頼度

- work → 一次資料：116
- primary → 一次資料：114
- web → 一般的な参考資料：5
- web → 信頼できる二次資料：5
- secondary → 学術資料：4
- web → 一次資料：3
- translation → 一次資料：1

### 要確認の理由（件数）

- Wikipedia 経由で確認：718
- ステータス: partially_verified：19
- Wikipedia を出典に使用：5
- 一般的な参考資料のみ：4
- ステータス: disputed：1

### 要確認：Wikipedia 経由で確認した verified の fact / scholarship / variant

原資料を確認して verified のままにするか、partially_verified に見直す必要がある主張。

- `articles/anubis.json` an-jackal（fact）：アヌビスはジャッカル（イヌ科の動物）の姿、またはジャッカルの頭をもつ人の姿で表される墓の守護神である。…
- `articles/anubis.json` an-titles（scholarship）：アヌビスは防腐処理の神で、「防腐処理の場にいる者」「聖なる地の主」「西方の者たちの第一人者」などの称号をもつ。…
- `articles/anubis.json` an-ammit（fact）：アメミトはワニの頭、ライオンまたはヒョウの上半身、カバの下半身をもつ女神で、名は「死者を食らうもの」を意味する。…
- `articles/jujutsu-kaisen-ten-shadows.json` at-treasures（fact）：饒速日命は天降る際、天神御祖から天璽瑞宝十種（沖津鏡・辺津鏡・八握剣・生玉・死返玉・足玉・道返玉・蛇比礼・蜂比礼・品物之…
- `figures/gowther.json` fg-gowther-1（fact）：子に恵まれないオーストリア公の妃は、夫だと思った者と果樹園で交わってゴウザーを身ごもる。ゴウザーはマーリンの異母兄弟とさ…
- `figures/gowther.json` fg-gowther-2（fact）：ゴウザーは母から出生の秘密を聞き、ローマで赦しを求める。贖罪は口をきかず、犬の口に入ったものしか食べないことで、皇帝の宮…
- `figures/gowther.json` fg-gowther-3（fact）：皇帝の口のきけない娘を求めるスルタンとの戦いで、ゴウザーは三日にわたり黒・赤・白の鎧で正体を隠して戦い、スルタンの首をは…
- `figures/jiraiya.json` fg-jiraiya-1（fact）：肥後の尾形家の遺児・尾形周馬弘行は信濃で育ち、妙香山で蝦蟇の精霊・仙素道人から蝦蟇をあやつる妖術を授かって児雷也と名乗る…
- `figures/jiraiya.json` fg-jiraiya-sansukumi（fact）：児雷也・大蛇丸・綱手は蝦蟇・蛇・蛞蝓の三すくみの術を使う。蛇の術は蝦蟇の術に強く、蛞蝓の術は蛇の術に強い。…
- `figures/jiraiya.json` fg-jiraiya-2（scholarship）：自来也が物語に初めて登場するのは感和亭鬼武の読本『自来也説話』（1806年）で、名は宋代の盗賊「我来也」の話にもとづくと…
- `figures/orochimaru.json` fg-orochimaru-1（fact）：越後国で大蛇と男のあいだに生まれた子が悪賊・大蛇丸となり、大蛇の妖術を使う。…
- `figures/orochimaru.json` fg-orochimaru-sansukumi（fact）：児雷也・大蛇丸・綱手は蝦蟇・蛇・蛞蝓の三すくみの術を使う。蛇の術は蝦蟇の術に強く、蛞蝓の術は蛇の術に強い。…
- `figures/tsunade.json` fg-tsunade-1（fact）：綱手は尾形家の系譜に連なる娘で、蛞蝓仙人から武術と妙術を授かり、蛞蝓の術を使う。児雷也の妻となる。…
- `figures/tsunade.json` fg-tsunade-sansukumi（fact）：児雷也・大蛇丸・綱手は蝦蟇・蛇・蛞蝓の三すくみの術を使う。蛇の術は蝦蟇の術に強く、蛞蝓の術は蛇の術に強い。…
- `characters/jujutsu-kaisen/jujutsu-kaisen-ten-shadows.json` jjk-ts-myth（fact）：饒速日命は天降る際、天神御祖から天璽瑞宝十種（沖津鏡・辺津鏡・八握剣・生玉・死返玉・足玉・道返玉・蛇比礼・蜂比礼・品物之…
- `characters/nanatsu-no-taizai/nanatsu-no-taizai-gowther.json` nnt-gw-myth-birth（fact）：子に恵まれないオーストリア公の妃は、夫だと思った者と交わってゴウザーを身ごもる。ゴウザーはマーリンの異母兄弟とされる。…
- `characters/nanatsu-no-taizai/nanatsu-no-taizai-gowther.json` nnt-gw-myth-penance（fact）：ゴウザーは出生の秘密を知ってローマで赦しを求め、口をきかず、犬の口に入ったものしか食べない贖罪を果たし、のちに神の赦しを…
- `characters/naruto/naruto-jiraiya.json` nrjr-myth（fact）：尾形周馬弘行は妙香山で蝦蟇の精霊・仙素道人から蝦蟇をあやつる妖術を授かり、児雷也と名乗る。…
- `characters/naruto/naruto-jiraiya.json` nrjr-myth-sansukumi（fact）：児雷也・大蛇丸・綱手は蝦蟇・蛇・蛞蝓の三すくみの術を使う。蛇の術は蝦蟇の術に強く、蛞蝓の術は蛇の術に強い。…
- `characters/naruto/naruto-orochimaru.json` nror-myth（fact）：越後国で大蛇と男のあいだに生まれた子が悪賊・大蛇丸となり、大蛇の妖術を使う。…
- `characters/naruto/naruto-orochimaru.json` nror-myth-sansukumi（fact）：児雷也・大蛇丸・綱手は蝦蟇・蛇・蛞蝓の三すくみの術を使う。蛇の術は蝦蟇の術に強く、蛞蝓の術は蛇の術に強い。…
- `characters/naruto/naruto-tsunade.json` nrts-myth（fact）：綱手は蛞蝓仙人から武術と妙術を授かり、蛞蝓の術を使う。児雷也の妻となる。…
- `characters/naruto/naruto-tsunade.json` nrts-myth-sansukumi（fact）：児雷也・大蛇丸・綱手は蝦蟇・蛇・蛞蝓の三すくみの術を使う。蛇の術は蝦蟇の術に強く、蛞蝓の術は蛇の術に強い。…

### 要確認：Wikipedia 経由で確認した verified の creative / editorial（ファイル別）

作品の設定（creative）を作品本編や公式資料ではなく Wikipedia で確認しているもの。作品・公式資料で確認するか、partially_verified に見直す。

合計 681 件 / 314 ファイル

- `articles/disney-hercules.json`：7
- `articles/jojo-egyptian-gods.json`：7
- `articles/persona-3-greek-mythology.json`：7
- `articles/hoshin-engi.json`：6
- `articles/naruto-japanese-mythology.json`：6
- `characters/fate-zero/fate-zero-rider.json`：6
- `characters/kaguya-hime-no-monogatari/kaguya-hime-no-monogatari-kaguya.json`：6
- `articles/alexander-the-great.json`：5
- `articles/jujutsu-kaisen-ten-shadows.json`：5
- `articles/king-arthur.json`：5
- `characters/dragon-ball/dragon-ball-son-goku.json`：5
- `characters/fate-stay-night/fate-stay-night-saber.json`：5
- `characters/maidragon/maidragon-lucoa.json`：5
- `characters/moana/moana-maui.json`：5
- `characters/ne-zha-2/ne-zha-2-nezha.json`：5
- `characters/okami/okami-amaterasu.json`：5
- `characters/okami/okami-susano.json`：5
- `characters/paripi-koumei/paripi-koumei-zhuge-liang.json`：5
- `characters/record-of-ragnarok/record-of-ragnarok-lu-bu.json`：5
- `articles/genshin-impact-goetia.json`：4
- `articles/persona-4-japanese-mythology.json`：4
- `articles/quetzalcoatl.json`：4
- `articles/shiva.json`：4
- `articles/ymir.json`：4
- `characters/300/300-leonidas.json`：4
- `characters/attack-on-titan/attack-on-titan-ymir-fritz.json`：4
- `characters/disney-hercules/disney-hercules-hercules.json`：4
- `characters/disney-hunchback/disney-hunchback-quasimodo.json`：4
- `characters/fate-apocrypha/fate-apocrypha-red-berserker.json`：4
- `characters/fate-apocrypha/fate-apocrypha-red-lancer.json`：4
- `characters/fate-stay-night/fate-stay-night-gilgamesh.json`：4
- `characters/fate-stay-night/fate-stay-night-lancer.json`：4
- `characters/jujutsu-kaisen/jujutsu-kaisen-ten-shadows.json`：4
- `characters/mighty-thor/mighty-thor-thor.json`：4
- `characters/naruto/naruto-uchiha-itachi.json`：4
- `characters/naruto/naruto-uchiha-sasuke.json`：4
- `characters/ne-zha-2/ne-zha-2-shen-gongbao.json`：4
- `characters/record-of-ragnarok/record-of-ragnarok-heracles.json`：4
- `characters/record-of-ragnarok/record-of-ragnarok-qin-shi-huang.json`：4
- `characters/record-of-ragnarok/record-of-ragnarok-shiva.json`：4
- `articles/cu-chulainn.json`：3
- `articles/gilgamesh.json`：3
- `articles/god-of-war-norse-mythology.json`：3
- `articles/hestia.json`：3
- `characters/alice-in-borderland/alice-in-borderland-arisu.json`：3
- `characters/alice-in-borderland/alice-in-borderland-chishiya.json`：3
- `characters/black-myth-wukong/black-myth-wukong-destined-one.json`：3
- `characters/clash-of-the-titans/clash-of-the-titans-perseus.json`：3
- `characters/danmachi/danmachi-freya.json`：3
- `characters/danmachi/danmachi-hephaistos.json`：3
- `characters/danmachi/danmachi-hermes.json`：3
- `characters/danmachi/danmachi-hestia.json`：3
- `characters/detective-conan/detective-conan-conan.json`：3
- `characters/disney-hunchback/disney-hunchback-frollo.json`：3
- `characters/dragon-ball/dragon-ball-gyumaoh.json`：3
- `characters/fate-apocrypha/fate-apocrypha-ruler.json`：3
- `characters/final-fantasy-xvi/final-fantasy-xvi-eikons.json`：3
- `characters/frozen/frozen-elsa.json`：3
- `characters/god-of-war-ragnarok/god-of-war-ragnarok-odin.json`：3
- `characters/hoshin-engi/hoshin-engi-daji.json`：3
- `characters/hoshin-engi/hoshin-engi-nataku.json`：3
- `characters/hoshin-engi/hoshin-engi-taikobo.json`：3
- `characters/jojo-stardust-crusaders/jojo-alessi.json`：3
- `characters/jojo-stardust-crusaders/jojo-anubis.json`：3
- `characters/jojo-stardust-crusaders/jojo-boingo.json`：3
- `characters/jojo-stardust-crusaders/jojo-daniel-j-darby.json`：3
- `characters/jojo-stardust-crusaders/jojo-mariah.json`：3
- `characters/jojo-stardust-crusaders/jojo-pet-shop.json`：3
- `characters/jujutsu-kaisen/jujutsu-kaisen-sukuna.json`：3
- `characters/kaos/kaos-orpheus.json`：3
- `characters/kaos/kaos-prometheus.json`：3
- `characters/kaos/kaos-zeus.json`：3
- `characters/merlin-bbc/merlin-bbc-merlin.json`：3
- `characters/mighty-thor/mighty-thor-hela.json`：3
- `characters/mighty-thor/mighty-thor-loki.json`：3
- `characters/nanatsu-no-taizai/nanatsu-no-taizai-merlin.json`：3
- `characters/naruto/naruto-jiraiya.json`：3
- `characters/naruto/naruto-orochimaru.json`：3
- `characters/naruto/naruto-tsunade.json`：3
- `characters/one-piece/one-piece-boa-hancock.json`：3
- `characters/one-piece/one-piece-boa-marigold.json`：3
- `characters/one-piece/one-piece-boa-sandersonia.json`：3
- `characters/one-piece/one-piece-shirahoshi.json`：3
- `characters/onmyoji-film/onmyoji-film-abe-no-seimei.json`：3
- `characters/percy-jackson/percy-jackson-percy.json`：3
- `characters/persona-3/persona-3-protagonist.json`：3
- `characters/persona-3/persona-3-shinjiro-aragaki.json`：3
- `characters/persona-4/persona-4-naoto-shirogane.json`：3
- `characters/persona-4/persona-4-yukiko-amagi.json`：3
- `characters/phantom-of-the-opera-2004/phantom-of-the-opera-2004-phantom.json`：3
- `characters/ponyo/ponyo-ponyo.json`：3
- `characters/record-of-ragnarok/record-of-ragnarok-hades.json`：3
- `characters/record-of-ragnarok/record-of-ragnarok-hermes.json`：3
- `characters/record-of-ragnarok/record-of-ragnarok-poseidon.json`：3
- `characters/record-of-ragnarok/record-of-ragnarok-thor.json`：3
- `characters/record-of-ragnarok/record-of-ragnarok-zeus.json`：3
- `characters/shonen-onmyouji/shonen-onmyouji-seimei.json`：3
- `characters/silmarillion/silmarillion-turin.json`：3
- `characters/the-northman/the-northman-amleth.json`：3
- `characters/yokoyama-sangokushi/yokoyama-sangokushi-zhuge-liang.json`：3
- `articles/amaterasu.json`：2
- `articles/anubis.json`：2
- `articles/brynhildr.json`：2
- `articles/fgo-qin-shi-huang.json`：2
- `articles/freyja.json`：2
- `articles/heracles.json`：2
- `articles/loki.json`：2
- `articles/maui.json`：2
- `articles/ryomen-sukuna.json`：2
- `articles/sun-wukong.json`：2
- `articles/thor.json`：2
- `characters/alexander-2004/alexander-2004-alexander.json`：2
- `characters/alice-in-borderland/alice-in-borderland-boshiya.json`：2
- `characters/alice-in-borderland/alice-in-borderland-usagi.json`：2
- `characters/american-gods/american-gods-wednesday.json`：2
- `characters/black-myth-wukong/black-myth-wukong-zhu-bajie.json`：2
- `characters/bram-stokers-dracula/bram-stokers-dracula-dracula.json`：2
- `characters/clash-of-the-titans/clash-of-the-titans-medusa.json`：2
- `characters/cleopatra-1963/cleopatra-1963-cleopatra.json`：2
- `characters/danmachi/danmachi-loki.json`：2
- `characters/disney-alice/disney-alice-cheshire-cat.json`：2
- `characters/disney-hercules/disney-hercules-hades.json`：2
- `characters/disney-hunchback/disney-hunchback-esmeralda.json`：2
- `characters/drifters/drifters-jeanne.json`：2
- `characters/drifters/drifters-nobunaga.json`：2
- `characters/fate-apocrypha/fate-apocrypha-black-berserker.json`：2
- `characters/fate-apocrypha/fate-apocrypha-black-lancer.json`：2
- `characters/fate-apocrypha/fate-apocrypha-shirou-kotomine.json`：2
- `characters/fate-stay-night/fate-stay-night-assassin.json`：2
- `characters/frankenstein-1931/frankenstein-1931-monster.json`：2
- `characters/genshin-impact/genshin-impact-furina.json`：2
- `characters/genshin-impact/genshin-impact-raiden-shogun.json`：2
- `characters/genso-suikoden/genso-suikoden-108-stars.json`：2
- `characters/girls-und-panzer/girls-und-panzer-mika.json`：2
- `characters/god-of-war-ragnarok/god-of-war-ragnarok-thor.json`：2
- `characters/god-of-war/god-of-war-atreus.json`：2
- `characters/gods-of-egypt/gods-of-egypt-horus.json`：2
- `characters/hades-2/hades-2-chronos.json`：2
- `characters/hades-2/hades-2-hecate.json`：2
- `characters/hades/hades-hades.json`：2
- `characters/hellblade/hellblade-hela.json`：2
- `characters/hero-2002/hero-2002-king-of-qin.json`：2
- `characters/hook-1991/hook-1991-captain-hook.json`：2
- `characters/hook-1991/hook-1991-peter-banning.json`：2
- `characters/hozuki-no-reitetsu/hozuki-no-reitetsu-daji.json`：2
- `characters/immortals-fenyx-rising/immortals-fenyx-rising-prometheus.json`：2
- `characters/immortals-fenyx-rising/immortals-fenyx-rising-typhon.json`：2
- `characters/jigokuraku/jigokuraku-rien.json`：2
- `characters/john-wick/john-wick-john-wick.json`：2
- `characters/jujutsu-kaisen/jujutsu-kaisen-death-paintings.json`：2
- `characters/laputa/laputa-laputa.json`：2
- `characters/laputa/laputa-muska.json`：2
- `characters/les-miserables-2012/les-miserables-2012-javert.json`：2
- `characters/les-miserables-2012/les-miserables-2012-jean-valjean.json`：2
- `characters/lupin-netflix/lupin-netflix-assane.json`：2
- `characters/magi/magi-aladdin.json`：2
- `characters/magi/magi-alibaba.json`：2
- `characters/magi/magi-morgiana.json`：2
- `characters/magi/magi-sinbad.json`：2
- `characters/nadia/nadia-nemo.json`：2
- `characters/nanatsu-no-taizai/nanatsu-no-taizai-arthur.json`：2
- `characters/nanatsu-no-taizai/nanatsu-no-taizai-gowther.json`：2
- `characters/nanatsu-no-taizai/nanatsu-no-taizai-meliodas.json`：2
- `characters/ne-zha-2/ne-zha-2-ao-bing.json`：2
- `characters/ne-zha/ne-zha-nezha.json`：2
- `characters/nihon-tanjo/nihon-tanjo-susanoo.json`：2
- `characters/nihon-tanjo/nihon-tanjo-yamato-takeru.json`：2
- `characters/nurarihyon-no-mago/nurarihyon-no-mago-seimei.json`：2
- `characters/one-piece/one-piece-blackbeard.json`：2
- `characters/persona-3/persona-3-aigis.json`：2
- `characters/persona-3/persona-3-akihiko-sanada.json`：2
- `characters/persona-3/persona-3-koromaru.json`：2
- `characters/persona-3/persona-3-yukari-takeba.json`：2
- `characters/persona-4/persona-4-izanami.json`：2
- `characters/persona-4/persona-4-protagonist.json`：2
- `characters/ragnarok-netflix/ragnarok-netflix-magne.json`：2
- `characters/record-of-ragnarok/record-of-ragnarok-brunhilde.json`：2
- `characters/record-of-ragnarok/record-of-ragnarok-leonidas.json`：2
- `characters/record-of-ragnarok/record-of-ragnarok-loki.json`：2
- `characters/rome-hbo/rome-hbo-caesar.json`：2
- `characters/saiyuki-1978/saiyuki-1978-son-goku.json`：2
- `characters/sherlock-holmes-2009/sherlock-holmes-2009-holmes.json`：2
- `characters/sinbad-legend-of-the-seven-seas/sinbad-legend-of-the-seven-seas-sinbad.json`：2
- `characters/snow-queen-1957/snow-queen-1957-snow-queen.json`：2
- `characters/soten-koro/soten-koro-cao-cao.json`：2
- `characters/spartacus-starz/spartacus-starz-crixus.json`：2
- `characters/spartacus-starz/spartacus-starz-spartacus.json`：2
- `characters/the-lion-king/the-lion-king-simba.json`：2
- `characters/the-mask-of-zorro/the-mask-of-zorro-diego.json`：2
- `characters/the-three-musketeers-2011/the-three-musketeers-2011-milady.json`：2
- `characters/treasure-planet/treasure-planet-jim-hawkins.json`：2
- `characters/treasure-planet/treasure-planet-john-silver.json`：2
- `characters/twenty-thousand-leagues-1954/twenty-thousand-leagues-1954-nemo.json`：2
- `characters/valkyrie-profile/valkyrie-profile-odin.json`：2
- `characters/wonder-woman/wonder-woman-diana.json`：2
- `characters/yamato-takeru-1994/yamato-takeru-1994-ousu.json`：2
- `characters/yokoyama-sangokushi/yokoyama-sangokushi-guan-yu.json`：2
- `characters/yoshitsune-taiga/yoshitsune-taiga-yoshitsune.json`：2
- `articles/baba-yaga.json`：1
- `articles/egyptian-mythology-overview.json`：1
- `articles/enuma-elish.json`：1
- `articles/fgo-jeanne-alter.json`：1
- `articles/izanagi-and-orpheus.json`：1
- `articles/nuwa.json`：1
- `articles/odin.json`：1
- `articles/osiris.json`：1
- `articles/ragnarok.json`：1
- `articles/three-kingdoms-overview.json`：1
- `articles/vainamoinen.json`：1
- `articles/yamata-no-orochi.json`：1
- `articles/zhuge-liang.json`：1
- `characters/alexander-2004/alexander-2004-hephaestion.json`：1
- `characters/alice-in-borderland/alice-in-borderland-mira.json`：1
- `characters/american-gods/american-gods-czernobog.json`：1
- `characters/american-gods/american-gods-mr-nancy.json`：1
- `characters/chao/chao-chao.json`：1
- `characters/cho-kaguya-hime/cho-kaguya-hime-kaguya.json`：1
- `characters/cleopatra-1963/cleopatra-1963-caesar.json`：1
- `characters/danmachi/danmachi-ottar.json`：1
- `characters/disney-hercules/disney-hercules-meg.json`：1
- `characters/disney-hercules/disney-hercules-pegasus.json`：1
- `characters/disney-hercules/disney-hercules-phil.json`：1
- `characters/fate-grand-order/fate-grand-order-da-vinci.json`：1
- `characters/fate-grand-order/fgo-jeanne-alter.json`：1
- `characters/fate-grand-order/fgo-qin-shi-huang.json`：1
- `characters/fate-stay-night/fate-stay-night-holy-grail-war.json`：1
- `characters/fate-strange-fake/fate-strange-fake-alcides.json`：1
- `characters/fate-strange-fake/fate-strange-fake-enkidu.json`：1
- `characters/fate-strange-fake/fate-strange-fake-gilgamesh.json`：1
- `characters/fate-strange-fake/fate-strange-fake-hippolyta.json`：1
- `characters/galaxy-express-999/galaxy-express-999-tetsuro.json`：1
- `characters/gankutsuou/gankutsuou-count.json`：1
- `characters/genshin-impact/genshin-impact-barbatos.json`：1
- `characters/genshin-impact/genshin-impact-nahida.json`：1
- `characters/genshin-impact/genshin-impact-paimon.json`：1
- `characters/genshin-impact/genshin-impact-zhongli.json`：1
- `characters/god-of-war/god-of-war-freya.json`：1
- `characters/god-of-war/god-of-war-helheim.json`：1
- `characters/god-of-war/god-of-war-kratos.json`：1
- `characters/god-of-war/god-of-war-mimir.json`：1
- `characters/hades-2/hades-2-prometheus.json`：1
- `characters/hades-2/hades-2-typhon.json`：1
- `characters/hades/hades-zagreus.json`：1
- `characters/haigakura/haigakura-goshinzan.json`：1
- `characters/haigakura/haigakura-hakushurin.json`：1
- `characters/haigakura/haigakura-shikyo.json`：1
- `characters/haigakura/haigakura-souryu.json`：1
- `characters/hateshinaki-scarlet/hateshinaki-scarlet-scarlet.json`：1
- `characters/hercules-2014/hercules-2014-amphiaraus.json`：1
- `characters/hercules-2014/hercules-2014-hercules.json`：1
- `characters/kamigami-no-asobi/kamigami-anubis.json`：1
- `characters/kamigami-no-asobi/kamigami-balder.json`：1
- `characters/kamigami-no-asobi/kamigami-hades.json`：1
- `characters/kamigami-no-asobi/kamigami-loki.json`：1
- `characters/kamigami-no-asobi/kamigami-takeru.json`：1
- `characters/kamigami-no-asobi/kamigami-thor.json`：1
- `characters/kamigami-no-asobi/kamigami-thoth.json`：1
- `characters/kamigami-no-asobi/kamigami-tsukito.json`：1
- `characters/kingdom/kingdom-ei-sei.json`：1
- `characters/league-of-extraordinary-gentlemen/league-of-extraordinary-gentlemen-dorian-gray.json`：1
- `characters/league-of-extraordinary-gentlemen/league-of-extraordinary-gentlemen-jekyll.json`：1
- `characters/league-of-extraordinary-gentlemen/league-of-extraordinary-gentlemen-m.json`：1
- `characters/league-of-extraordinary-gentlemen/league-of-extraordinary-gentlemen-mina-harker.json`：1
- `characters/league-of-extraordinary-gentlemen/league-of-extraordinary-gentlemen-nemo.json`：1
- `characters/merlin-bbc/merlin-bbc-arthur.json`：1
- `characters/merlin-bbc/merlin-bbc-morgana.json`：1
- `characters/moriarty-the-patriot/moriarty-the-patriot-sherlock.json`：1
- `characters/moriarty-the-patriot/moriarty-the-patriot-william.json`：1
- `characters/nanatsu-no-taizai/nanatsu-no-taizai-escanor.json`：1
- `characters/nue-no-onmyouji/nue-no-onmyouji-nue.json`：1
- `characters/one-piece/one-piece-loki.json`：1
- `characters/one-piece/one-piece-mars.json`：1
- `characters/one-piece/one-piece-warcury.json`：1
- `characters/persona-3/persona-3-nyx.json`：1
- `characters/persona-3/persona-3-tartarus.json`：1
- `characters/persona-5/persona-5-joker.json`：1
- `characters/persona-5/persona-5-mona.json`：1
- `characters/persona-5/persona-5-noir.json`：1
- `characters/persona-5/persona-5-panther.json`：1
- `characters/phantom-of-the-opera-2004/phantom-of-the-opera-2004-christine-daae.json`：1
- `characters/pokemon-sv/pokemon-sv-momowarou.json`：1
- `characters/pokemon-sv/pokemon-sv-tomokko.json`：1
- `characters/quo-vadis-1951/quo-vadis-1951-nero.json`：1
- `characters/ragnarok-netflix/ragnarok-netflix-laurits.json`：1
- `characters/record-of-ragnarok/record-of-ragnarok-apollo.json`：1
- `characters/record-of-ragnarok/record-of-ragnarok-jinki-rensei.json`：1
- `characters/record-of-ragnarok/record-of-ragnarok-odin.json`：1
- `characters/record-of-ragnarok/record-of-ragnarok-ragnarok.json`：1
- `characters/record-of-ragnarok/record-of-ragnarok-susanoo.json`：1
- `characters/rome-hbo/rome-hbo-cleopatra.json`：1
- `characters/saint-seiya/saint-seiya-elysion.json`：1
- `characters/saiyuki-1978/saiyuki-1978-cho-hakkai.json`：1
- `characters/saiyuki/saiyuki-gyumaoh-revival.json`：1
- `characters/saiyuki/saiyuki-togenkyo.json`：1
- `characters/sherlock-holmes-2009/sherlock-holmes-2009-irene-adler.json`：1
- `characters/shin-megami-tensei-5/smt5-aogami.json`：1
- `characters/shin-megami-tensei-5/smt5-koshimizu.json`：1
- `characters/shin-megami-tensei-5/smt5-lahmu.json`：1
- `characters/shin-megami-tensei-5/smt5-nuwa.json`：1
- `characters/shin-megami-tensei-5/smt5-tiamat.json`：1
- `characters/soten-koro/soten-koro-guan-yu.json`：1
- `characters/soten-koro/soten-koro-liu-bei.json`：1
- `characters/the-three-musketeers-2011/the-three-musketeers-2011-dartagnan.json`：1
- `characters/tougen-anki/tougen-anki-momotaro-kikan.json`：1
- `characters/tougen-anki/tougen-anki-shiki.json`：1
- `characters/trickster-2016/trickster-2016-akechi-kogoro.json`：1
- `characters/trickster-2016/trickster-2016-nijumenso.json`：1
- `characters/undead-girl-murder-farce/undead-girl-holmes.json`：1
- `characters/undead-girl-murder-farce/undead-girl-lupin.json`：1
- `characters/undead-girl-murder-farce/undead-girl-moriarty.json`：1
- `characters/valkyrie-profile/valkyrie-profile-loki.json`：1
- `characters/wonder-woman/wonder-woman-hippolyta.json`：1
- `characters/yamato-takeru-1994/yamato-takeru-1994-tsukuyomi.json`：1
- `characters/yokoyama-sangokushi/yokoyama-sangokushi-liu-bei.json`：1
