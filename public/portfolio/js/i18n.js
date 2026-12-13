/* ==========================================================================
   Bilingual Dictionary & Switcher (Japanese / English)
   Edit your personal details, links, and project descriptions below.
   ========================================================================== */

const I18N = {
  ja: {
    // --- Page Titles ---
    "meta.titleHome": "ナオコ (Naoko) | ゲームプログラマー ポートフォリオ",
    "meta.titleCase": "Cocos → Unity 移行・通信層再構築 | ナオコ (Naoko)",

    // --- Header & Brand ---
    "brand.name": "ナオコ",
    "brand.sub": "Naoko",
    "brand.role": "ゲームプログラマー",
    "nav.experience": "実務経験",
    "nav.works": "個人制作",
    "nav.lab": "技術デモ",
    "nav.skills": "スキル",
    "nav.profile": "プロフィール",

    // --- Hero ---
    "hero.rail": "ポートフォリオ",
    "hero.eyebrow": "UNITY · C# · SWITCH / VR · NETWORKING",
    "hero.status": "Unity / C# / Nintendo Switch / VR · 日本での就職希望",
    "hero.title": "複雑な技術課題に真正面から向き合う、ゲームプログラミング。",
    "hero.lead": "仕様書もサーバー開示もないレガシー移行案件をゼロから解析・完遂した実務経験をもとに、堅牢な設計と粘り強い問題解決力でゲーム開発に貢献します。",
    "hero.ctaPrimary": "商業作品・実務経験を見る",
    "hero.ctaSecondary": "連絡先・GitHub",
    "meishi.barLeft": "ENGINEER SPEC · デジタル名刺",
    "meishi.barRight": "日本勤務希望",
    "meishi.expK": "実務経験",
    "meishi.expV": "2023 – 2026（商業案件 5件）",
    "meishi.stackK": "主要技術",
    "meishi.stackV": "Unity (C#), C++, Lua, JS, Git",
    "meishi.platK": "対応環境",
    "meishi.platV": "Nintendo Switch, Meta Quest VR, PC, Android, WebGL",
    "meishi.eduK": "学歴",
    "meishi.eduV": "ファセンス大学 デジタルゲーム学科卒（2026）",
    "meishi.langK": "言語",
    "meishi.langV": "PT母語 · ENビジネス · JP N5（N3結果待ち）",
    "meishi.footerLeft": "エンリケ・カルヴァーリョ（ナオコ）",

    // --- Commercial Project 01: O Bom de Trânsito (Complete Remake, Sole Programmer) ---
    "bdt.badgeNum": "01 · 商業リメイク（未公開・リリース前）",
    "bdt.badgeType": "2026年3月 – 9月（7ヶ月）",
    "bdt.title": "O Bom de Trânsito — 3D交通シミュレーション＆運転ゲーム（全面リメイク）",
    "bdt.subtitle": "社内で凍結されていた旧作を新規クライアント要件に合わせて一から全面リメイク。単独プログラマーとして一人称3D運転モードからアイソメトリック交通標識管理・AI交通システムまで全工程を1人で実装。",
    "bdt.specPeriodK": "担当期間",
    "bdt.specPeriodV": "2026年3月 – 2026年9月（7ヶ月）",
    "bdt.specRoleK": "担当範囲",
    "bdt.specRoleV": "単独プログラマー（Unity / C# · 全システム実装）",
    "bdt.specScopeK": "開発内容",
    "bdt.specScopeV": "旧作の全面作り直し・新クライアント向け仕様刷新",
    "bdt.specStatusK": "公開状況",
    "bdt.specStatusV": "リリース前（トレイラー映像あり）",
    "bdt.h1Title": "旧作の全面再構築とクライアント要件への柔軟な仕様転換",
    "bdt.h1Body": "長期間凍結されていた旧プロジェクトの老朽化を受け、単なる改修ではなくクライアントの要望に合わせて構造・ゲームループから全面リメイク。単独プログラマーとして企画変更にも迅速に対応。",
    "bdt.h2Title": "2つのゲームモード（一人称3D運転＋都市交通管理）を1人で完遂",
    "bdt.h2Body": "コックピット視点での3D運転・法規判定・UIと、街全体を見渡すアイソメトリック視点での標識配置・カメラ操作・AI車両/歩行者シミュレーションという異なる2モードを一貫して実装。",
    "bdt.galleryNote": "プレビュー（クリックで切替）：ゲームプレイ動画ループ（WebP）＋実機スクリーンショット5枚",
    "bdt.statusLabel": "SOLE PROGRAMMER · FULL 3D REMAKE",

    // --- Commercial Project 02: Mega Button Soccer (Nintendo Switch Port Recovery) ---
    "mbs.badgeNum": "02 · コンソール移植復旧・PoC",
    "mbs.badgeType": "2026年2月 · LIGA Facens",
    "mbs.title": "Mega Button Soccer — Nintendo Switch 移植復旧・Git整理・マルチプレイPoC",
    "mbs.subtitle": "PC / Nintendo Switch 向けタイトル（Unity / C#）において、長期間放置されビルド不能になっていた Switch 向けブランチの SDK 再導入・動作復旧、煩雑化した Git ブランチ整理、およびオンライン対戦 PoC 検証を担当。",
    "mbs.specPeriodK": "担当期間",
    "mbs.specPeriodV": "2026年2月中心（年初）",
    "mbs.specRoleK": "担当範囲",
    "mbs.specRoleV": "Switch 移植復旧・Git運用整理・通信 PoC（※本編メカニクス実装外）",
    "mbs.specPlatK": "対象プラットフォーム",
    "mbs.specPlatV": "Nintendo Switch / PC (Steam)",
    "mbs.specStackK": "使用技術",
    "mbs.specStackV": "Unity, C#, Nintendo Switch SDK, Git",
    "mbs.h1Title": "旧 Nintendo Switch ブランチへの SDK 再導入と動作復旧",
    "mbs.h1Body": "長期間更新が止まりビルド・起動できなくなっていた Switch 移植ブランチに対し、Nintendo Switch SDK を再導入して互換性エラーや不整合を一つずつ修正し、実機／ビルド環境で動作する状態まで復旧。",
    "mbs.h2Title": "重複ブランチ（Git）の棚卸し整理とオンラインマルチ PoC 検証",
    "mbs.h2Body": "用途不明なブランチや重複した develop 系ブランチが混在していたリポジトリを調査・整理して開発基盤を健全化。その後、オンラインマルチプレイ化の技術的実現性を評価する小規模 PoC を実装。",
    "mbs.footerNote": "※ ゲーム本編のメカニクス開発ではなく、コンソール移植復旧・リポジトリ整備・通信技術検証に特化して参画。",
    "mbs.ligaLabel": "公式トレイラー（LIGA Facens） ↗",
    "mbs.linkLabel": "Steam ストアページ ↗",

    // --- Flagship Commercial Experience (03: Migration, 04: Pirajá VR, 05: Boicorá) ---
    "exp.heading": "実務経験・商業作品",
    "exp.sub": "COMMERCIAL EXPERIENCE",
    "exp.badgeNda": "03 · NDA / 未公開タイトル",
    "exp.badgeType": "2023年秋 – 2025年秋（約2年間）",
    "exp.title": "オンラインゲームプラットフォーム 全面移行開発（Cocos → Unity）",
    "exp.subtitle": "仕様書なし・サーバー非公開のブラックボックス環境における通信プロトコル解析、レガシー通信層の C# 移植、および2年間の移行推進",
    "exp.diagramTitle": "MIGRATION ARCHITECTURE (ABSTRACTION)",
    "exp.diagramNda": "NO CLIENT IP SHOWN",

    "exp.specPeriodK": "担当期間",
    "exp.specPeriodV": "2023年10月頃 – 2025年秋（12月正式採用）",
    "exp.specMigK": "移行構成",
    "exp.specMigV": "Cocos (JS) → Unity (C#)",
    "exp.specRoleK": "役割・立ち位置",
    "exp.specRoleV": "ジュニアプログラマー（開発8〜12名・コア移植/通信担当）",
    "exp.specStackK": "主な技術",
    "exp.specStackV": "Unity, C#, JS, Pomelo (Fork), 通信解析",

    "exp.h1Title": "自ら志願した技術検証から契約獲得・正式採用へ",
    "exp.h1Body": "2023年秋、社内で長年行き詰まっていた Cocos 案件の解析・動作検証に自ら手を挙げて突破口を開き、初回納品を経てクライアントとの大規模な本契約締結および2023年12月の正式採用につながった。",
    "exp.h2Title": "ブラックボックス環境での通信解析と Pomelo C# 改修",
    "exp.h2Body": "仕様書・引継ぎ資料・サーバー側アクセスが一切ない状態でリクエストと各キーの意味を網羅的に解析。数年放置されていた Pomelo C# をフォーク・改修し、現行サーバーと Unity の安定接続を実現。",
    "exp.h3Title": "実務1年未満ながら高い技術的信頼を獲得・顧客会議にも参画",
    "exp.h3Body": "開発8〜12名体制の中で最年少のジュニア開発者（実務1年未満）として参画しつつ、低レイヤー通信や複雑な移植課題でチームメンバーやテックリードから頻繁に意見を求められた。クライアント定例会議にも同席し、納期見積もりや担当分担の検討に技術面から大きく貢献。",
    "exp.h4Title": "2年間の移植完遂とクライアント内製化への引き継ぎ",
    "exp.h4Body": "ゼロからのリバースエンジニアリングと移植を粘り強く推進し、約2年でクライアントが自社開発チームを立ち上げて継続運用できる品質水準まで仕上げた。",

    "exp.ndaNote": "※ 守秘義務によりタイトル・画面は非公開です。守秘義務の範囲内で面接時に詳細な設計・検証プロセスをご説明可能です。",
    "exp.readCase": "技術ケーススタディの詳細を読む →",

    // --- Commercial Project 04: 2 de Julho — A Batalha de Pirajá VR ---
    "vr.badgeNum": "04 · 商業VRステルス作品",
    "vr.badgeType": "2024年11月 – 2025年3月 · Jideuan Studios",
    "vr.title": "2 de Julho: A Batalha de Pirajá VR — 歴史ステルスVRゲーム",
    "vr.subtitle": "Meta Quest 2 / 3 向け一人称歴史ステルスVR作品（Jideuan Studios 参画）。プログラマー2名体制の中で敵AIのプレイヤー検知・警戒ステート遷移を主担当しつつ、幅広いゲームプレイ実装を担当。",
    "vr.specStudioK": "期間・参画先",
    "vr.specStudioV": "2024年11月 – 2025年3月（Jideuan Studios）",
    "vr.specRoleK": "体制・主担当",
    "vr.specRoleV": "プログラマー2名（敵ステルスAI主担当＋全般実装）",
    "vr.specPlatK": "対応プラットフォーム",
    "vr.specPlatV": "Meta Quest 2 / 3（Standalone VR）",
    "vr.specStackK": "使用技術",
    "vr.specStackV": "Unity, C#, VR, Unity Editor (Gizmos / Handles)",
    "vr.h1Title": "VRステルス向け敵AI・プレイヤー検知と警戒ステート設計",
    "vr.h1Body": "敵兵の巡回・プレイヤー視認/検知・警戒段階の遷移・捜索や警報反応といったステルスゲームの核となるAIステートマシンを設計・実装し、VR空間で緊張感のある潜入体験を構築。",
    "vr.h2Title": "Unityエディタ拡張（巡回ルート・視界可視化ツール）と横断実装",
    "vr.h2Body": "Sceneビュー上で巡回ウェイポイントの配置・進行方向や敵の視界範囲を直感的に編集・可視化できるカスタムエディタツール（Handles / Gizmos）を開発。2名体制での周辺ゲームプレイ実装も担当。",
    "vr.galleryNote": "スクリーンショット（6枚・クリックで切替）：Unityエディタ用巡回ルート/視界ツール & VR実機画面",
    "vr.linkLabel": "プロジェクトページ（itch.io） ↗",

    // --- Commercial Project 05: BOICORÁ (Shipped Freelance Title) ---
    "boi.badgeNum": "05 · 商業リリース作品",
    "boi.badgeType": "2023年7月 – 11月（フリーランス）",
    "boi.title": "BOICORÁ — 分数パズル・スネーク教育ゲーム",
    "boi.subtitle": "初の商業ゲーム開発案件（ブラジリア大学 / MGames 公開作品）。スネークゲームに円グラフ分数の加算・等価分数ミッションを融合し、単独プログラマーとして企画実装から3プラットフォーム配信まで完遂。",
    "boi.specPeriodK": "制作期間",
    "boi.specPeriodV": "2023年7月 – 2023年11月（5ヶ月）",
    "boi.specRoleK": "担当範囲",
    "boi.specRoleV": "単独プログラマー（Unity / C# · 全工程担当）",
    "boi.specPlatK": "配信プラットフォーム",
    "boi.specPlatV": "Web / Windows / Android（MGames 公開中）",
    "boi.specTypeK": "案件形態",
    "boi.specTypeV": "フリーランス商業案件（初のプロ作品）",
    "boi.h1Title": "分数計算とスネーク挙動を融合したゲームロジック",
    "boi.h1Body": "円の分数ピースを集めて帯分数・等価分数の目標値（例：3 2/8、3 7/8）を超過せずに厳密一致させる判定ロジック、グリッド移動、妨害キャラクター挙動を一貫して実装。",
    "boi.h2Title": "単独プログラマーとして3プラットフォームへ出荷",
    "boi.h2Body": "設計からデバッグ、ビルド出力まで全プログラム工程を1人で完遂。Web・Windows・Android の各入力方式（キーボード／タッチ）と画面比率に対応し、教育プラットフォーム MGames にて公開。",
    "boi.galleryNote": "スクリーンショット（クリックで切替）：タイトル画面 / 分数ミッション / 各ステージ",
    "boi.linkLabel": "プロジェクトページ・プレイ（MGames） ↗",

    // --- Selected Works (Public Code / Game Jams / Personal) ---
    "works.heading": "個人・ゲームジャム制作（公開コード）",
    "works.sub": "SELECTED WORKS & PUBLIC CODE",
    "works.note": "GitHub でソースコードを公開しているゲームジャム・個人制作作品",

    "w1.title": "King's Pawn",
    "w1.sub": "4人対戦ヘックス盤面ストラテジー · Facens 第15回ゲームジャム（2022年11月）",
    "w1.desc": "Lua と LÖVE2D で制作したファンタジー風ヘックスタイル戦略ゲーム。server.lua / client.lua による独自 TCP クライアント・サーバー通信を実装し、4人でのターン制オンライン対戦を実現。",
    "w1.periodK": "制作時期",
    "w1.periodV": "2022年11月（Facens 第15回ゲームジャム）",
    "w1.roleK": "技術ポイント",
    "w1.roleV": "独自 TCP サーバー/クライアント通信・ヘックス盤面設計",
    "w1.linkLabel": "GitHub でコードを見る ↗",

    "w2.title": "entneko",
    "w2.sub": "C++ シングルヘッダー ECS ライブラリ · 個人エンジン開発向け（2022年12月）",
    "w2.desc": "自作ゲームエンジン開発の中で「シンプルで直感的に使えるECS」を目指して設計した stb 風シングルヘッダー（entneko.h）C++ ライブラリ。テンプレートによる型安全なコンポーネント追加・参照・クエリ反復を最小構成で実装。",
    "w2.periodK": "制作時期",
    "w2.periodV": "2022年12月（個人開発・OSS）",
    "w2.roleK": "技術ポイント",
    "w2.roleV": "stb 風シングルヘッダー設計・C++ テンプレートクエリ・CMake",
    "w2.linkLabel": "GitHub でコードを見る ↗",

    // --- Technical Lab & Skills ---
    "lab.heading": "技術デモ・低レイヤー研究",
    "lab.sub": "TECHNICAL LAB & R&D",
    "lab.l1Title": "OpenGL / Vulkan レンダラ・エンジン設計研究",
    "lab.l1Meta": "C++ · 描画パイプライン・シェーダー・構造検証",
    "lab.l2Title": "コンソール自作開発（PS1 / GBA / PSP Homebrew）",
    "lab.l2Meta": "C / C++ · ハードウェア制約下での低レイヤー実験",
    "lab.l3Title": "Unity エディタ拡張（巡回ルート・視界範囲可視化）",
    "lab.l3Meta": "C# / Unity Editor · Sceneビュー Handles & Gizmos",

    "skills.heading": "技術スタック",
    "skills.sub": "SKILLS & ENVIRONMENT",
    "skills.s1Cat": "実務・メイン開発（PRODUCTION）",
    "skills.s1Val": "C#, Unity, Nintendo Switch (SDK), VR (Meta Quest), JavaScript (Cocos), Git, ネットワーク通信層・プロトコル解析",
    "skills.s2Cat": "低レイヤー・個人研究（ENGINE / R&D）",
    "skills.s2Val": "C / C++ (ECS / CMake), OpenGL, Vulkan (基礎), Lua (LÖVE2D), PS1 / GBA / PSP Homebrew, Unityエディタ拡張",
    "skills.s3Cat": "言語・コミュニケーション（LANGUAGES）",
    "skills.s3Val": "ポルトガル語（ネイティブ）、英語（ビジネスレベル：読み書き・会話可）、日本語（JLPT N5取得・N3受験済／結果待ち）",

    // --- Profile & Contact ---
    "profile.heading": "プロフィール・連絡先",
    "profile.sub": "PROFILE & CONTACT",
    "profile.bioHead": "自己紹介",
    "profile.bioP1": "複雑な仕様やドキュメントのない環境でも、原因を構造的に切り分けて解決までやり抜くことを強みとするゲームプログラマーです。",
    "profile.bioP2": "単独プログラマーとして商業タイトル（O Bom de Trânsito、BOICORÁ）を一から完遂した経験に加え、2年間の Cocos → Unity 大規模移行における通信プロトコル解析、Nintendo Switch 移植復旧、Meta Quest VR 向け敵ステルスAI・エディタ拡張開発まで幅広く携わってきました。日本のゲーム開発現場でも、技術力と誠実なコミュニケーションでチームに貢献したいと考えています。",
    "profile.fullNameK": "本名 / NAME",
    "profile.fullNameV": "エンリケ・カルヴァーリョ",
    "profile.fullNameSub": "Henrique Carvalho",
    "profile.emailK": "EMAIL",
    "profile.githubK": "GITHUB",
    "profile.locationK": "LOCATION / VISA",
    "profile.locationV": "日本勤務希望（詳細は履歴書に記載）",

    // --- Education ---
    "edu.heading": "学歴",
    "edu.sub": "EDUCATION",
    "edu.e1Period": "2023 – 2026",
    "edu.e1School": "Facens（ファセンス大学）",
    "edu.e1Program": "Jogos Digitais（デジタルゲーム学科）",
    "edu.e1Status": "卒業",
    "edu.e2Period": "2022 – 2023",
    "edu.e2School": "Facens（ファセンス大学）",
    "edu.e2Program": "Análise e Desenvolvimento de Sistemas（システム分析・開発学科）",
    "edu.e2Status": "デジタルゲーム学科へ転科",
    "edu.e3Period": "2018 – 2020",
    "edu.e3School": "ETEC Sales Gomes",
    "edu.e3Program": "Curso Técnico em Informática（情報技術専門課程）",
    "edu.e3Status": "修了",

    // --- Footer ---
    "footer.left": "© 2026 Naoko · Built with Pure Static HTML/CSS/JS for Neocities",
    "footer.right": "PRINT / PDF READY",

    // =====================================================================
    // Case Study Page: works/cocos-unity-migration.html
    // =====================================================================
    "case.back": "← トップページへ戻る",
    "case.kicker": "CASE STUDY · COMMERCIAL EXPERIENCE (NDA)",
    "case.title": "オンラインゲームプラットフォーム移行開発（Cocos → Unity）",
    "case.lead": "仕様書なし・サーバー非公開のレガシープロジェクトを起点に、技術検証による契約獲得から通信層の C# 再構築、クライアント折衝、2年後の内製化引き継ぎまでを担った実務記録。",

    "case.s1Title": "背景とプロジェクトの始まり（自発的な挑戦）",
    "case.s1P1": "2023年秋（10〜11月頃）、所属先（元恩師の会社）には長年解決の糸口が見つからず停滞していたレガシー Cocos（JavaScript）製オンラインゲーム案件がありました。自ら志願して技術的な調査・動作検証を引き受け、初回納品を通じて最大の技術的障壁を突破したことで、クライアントとの大規模な移行契約が成立し、2023年12月に正式採用へとつながりました。",
    "case.s1P2": "移行プロジェクト開始時点で、元開発チームへの問い合わせルートや仕様書は存在せず、サーバー側ソースコードへのアクセスもない完全なブラックボックス環境からのスタートでした。",

    "case.s2Title": "技術的課題とアプローチ",
    "case.t1Phase": "PHASE 01\n通信層再構築",
    "case.t1Head": "廃止状態だった Pomelo C# クライアントのフォーク・近代化",
    "case.t1Body": "現行サーバーが古い通信フレームワーク「Pomelo」を使用していたため、数年前に更新が止まっていた Pomelo C# ブランチをフォーク。現行サーバーのハンドシェイク・パケット仕様および Unity ランタイムで安定動作するよう、通信層を一から改修しました。",
    "case.t2Phase": "PHASE 02\nプロトコル解析",
    "case.t2Head": "ブラックボックス環境での全リクエスト・キー仕様の解明",
    "case.t2Body": "既存 Cocos クライアントの挙動と送受信ペイロードを一つずつ分析し、ログイン認証フロー・セッション管理・各通信キーの意味と依存関係をすべて逆算して仕様書レベルまで整理しました。",
    "case.t3Phase": "PHASE 03\n全面移植・運用",
    "case.t3Head": "JavaScript（Cocos）から C#（Unity）への段階的移行",
    "case.t3Body": "動的型付けの JS 実装を C# / Unity 向けに安全に再設計しながら、通信・ゲームフロー・UI 連携を段階的に移植。既存のライブ環境との互換性を保ちながら品質を積み上げました。",

    "case.s3Title": "ジュニアながら担った技術的信頼とクライアント会議での貢献",
    "case.s3P1": "役職上は8〜12名の開発チーム内で最年少・実務経験1年未満のジュニア開発者でしたが、プロジェクト初期から最深部の通信層とレガシー仕様を把握していたため、複雑な移植課題や低レイヤーの不具合調査では他の開発者から頼られる存在となりました。最終判断を担うテックリードからも、重要な技術判断の際に真っ先に意見を求められ、提案を重視してもらえる信頼関係を築きました。",
    "case.s3P2": "また、開発業務に加えてクライアントとの定例会議にも参加し、テックリードやチームと共に技術的根拠に基づく工数見積もり、現実的な納期設定、担当範囲の切り分けに積極的に意見を出しました。",

    "case.s4Title": "成果と得られた学び",
    "case.calloutTitle": "2023年秋〜2025年秋の移行完遂 → クライアントの自社開発チーム立ち上げへ",
    "case.calloutBody": "約2年間にわたる継続的な開発・品質改善の結果、プロジェクトはクライアントが自社専任チームを新たに組成して引き継げる水準に到達。技術的な難易度の高さだけでなく、不確実な状況下でチームと顧客の信頼を築きながらプロジェクトを前に進める力を体得しました。"
  },

  en: {
    // --- Page Titles ---
    "meta.titleHome": "Naoko | Game Programmer Portfolio",
    "meta.titleCase": "Cocos to Unity Migration | Naoko",

    // --- Header & Brand ---
    "brand.name": "Naoko",
    "brand.sub": "ナオコ",
    "brand.role": "Game Programmer",
    "nav.experience": "Experience",
    "nav.works": "Works",
    "nav.lab": "Tech Lab",
    "nav.skills": "Skills",
    "nav.profile": "Profile",

    // --- Hero ---
    "hero.rail": "PORTFOLIO",
    "hero.eyebrow": "UNITY · C# · SWITCH / VR · NETWORKING",
    "hero.status": "Unity / C# / Nintendo Switch / VR · Seeking Game Dev Roles in Japan",
    "hero.title": "Game programming built on deep problem-solving and ownership.",
    "hero.lead": "Proven in a two-year commercial engine migration with zero documentation and no server access—combining low-level networking, clean architecture, and trusted technical ownership.",
    "hero.ctaPrimary": "View Commercial Experience",
    "hero.ctaSecondary": "Contact & GitHub",
    "meishi.barLeft": "ENGINEER SPEC · DIGITAL MEISHI",
    "meishi.barRight": "OPEN TO JAPAN",
    "meishi.expK": "EXPERIENCE",
    "meishi.expV": "2023 – 2026 · 5 Commercial Projects",
    "meishi.stackK": "CORE STACK",
    "meishi.stackV": "Unity (C#), C++, Lua, JS, Git",
    "meishi.platK": "PLATFORMS",
    "meishi.platV": "Nintendo Switch, Meta Quest VR, PC, Android, WebGL",
    "meishi.eduK": "EDUCATION",
    "meishi.eduV": "Facens — Digital Games (Graduated 2026)",
    "meishi.langK": "LANGUAGES",
    "meishi.langV": "PT Native · EN Business · JP N5 (N3 Pending)",
    "meishi.footerLeft": "Henrique Carvalho (Naoko)",

    // --- Commercial Project 01: O Bom de Trânsito (Complete Remake, Sole Programmer) ---
    "bdt.badgeNum": "01 · COMMERCIAL REMAKE (UNRELEASED)",
    "bdt.badgeType": "MAR – SEP 2026 (7 MONTHS)",
    "bdt.title": "O Bom de Trânsito — 3D Driving & City Traffic Strategy Remake",
    "bdt.subtitle": "Ground-up commercial remake of an archived company title, redesigned around new client requirements. As the sole programmer, implemented every system from scratch—spanning first-person 3D driving and isometric city traffic management.",
    "bdt.specPeriodK": "Duration",
    "bdt.specPeriodV": "Mar 2026 – Sep 2026 (7 Months)",
    "bdt.specRoleK": "Role & Scope",
    "bdt.specRoleV": "Sole Programmer (Unity / C# · All Systems)",
    "bdt.specScopeK": "Project Type",
    "bdt.specScopeV": "Full Ground-Up Remake for New Client",
    "bdt.specStatusK": "Status",
    "bdt.specStatusV": "Unreleased (Trailer Footage Available)",
    "bdt.h1Title": "Full Ground-Up Rebuild Tailored to New Client Goals",
    "bdt.h1Body": "Revived a long-archived project by reworking the codebase and core features from the ground up to meet the new client's vision—owning all technical architecture and rapid iteration solo.",
    "bdt.h2Title": "Dual-Mode 3D Gameplay: First-Person Driving + Isometric Traffic Sim",
    "bdt.h2Body": "Engineered both distinct gameplay pillars end-to-end: a first-person 3D driving mode with rule-violation scoring & dashboard UI, and an isometric city signage-placement mode with camera controls and AI traffic/pedestrian flow.",
    "bdt.galleryNote": "Trailer preview (click thumbnails): Animated WebP gameplay loop + 5 in-game stills",
    "bdt.statusLabel": "SOLE PROGRAMMER · FULL 3D REMAKE",

    // --- Commercial Project 02: Mega Button Soccer (Nintendo Switch Port Recovery) ---
    "mbs.badgeNum": "02 · CONSOLE PORT RECOVERY & POC",
    "mbs.badgeType": "FEB 2026 · LIGA FACENS",
    "mbs.title": "Mega Button Soccer — Nintendo Switch Port Recovery, Git Cleanup & Online PoC",
    "mbs.subtitle": "Stepped into a PC / Nintendo Switch Unity (C#) title to revive an outdated, broken Switch port branch—re-integrating the Nintendo SDK, untangling fragmented Git branches, and building an exploratory online multiplayer PoC.",
    "mbs.specPeriodK": "Duration",
    "mbs.specPeriodV": "Early 2026 (Primarily Feb 2026)",
    "mbs.specRoleK": "Scope",
    "mbs.specRoleV": "Switch Port Recovery, Git Hygiene & Online PoC (Non-Gameplay)",
    "mbs.specPlatK": "Platforms",
    "mbs.specPlatV": "Nintendo Switch / PC (Steam)",
    "mbs.specStackK": "Tech Stack",
    "mbs.specStackV": "Unity, C#, Nintendo Switch SDK, Git",
    "mbs.h1Title": "Nintendo Switch SDK Re-Integration & Broken Port Recovery",
    "mbs.h1Body": "Revived an abandoned, non-functional Switch port branch by re-integrating the Nintendo Switch SDK and systematically resolving build and compatibility errors until the port ran cleanly again.",
    "mbs.h2Title": "Git Branch Audit/Consolidation & Exploratory Online Multiplayer PoC",
    "mbs.h2Body": "Audited and cleaned up a disorganized multi-branch repository (including ambiguous duplicate develop branches) to restore clear release hygiene, then implemented a small online multiplayer proof-of-concept to evaluate feasibility.",
    "mbs.footerNote": "* Focused strictly on console porting maintenance, repository engineering, and networking feasibility (not core gameplay mechanics).",
    "mbs.ligaLabel": "Official Trailer (LIGA Facens) ↗",
    "mbs.linkLabel": "Steam Store Page ↗",

    // --- Flagship Commercial Experience (03: Migration, 04: Pirajá VR, 05: Boicorá) ---
    "exp.heading": "Commercial Experience",
    "exp.sub": "実務経験・商業作品",
    "exp.badgeNda": "03 · NDA / UNRELEASED",
    "exp.badgeType": "LATE 2023 – LATE 2025 (~2 YEARS)",
    "exp.title": "Online Game Platform Full Engine Migration (Cocos → Unity)",
    "exp.subtitle": "Black-box protocol reverse engineering, legacy networking modernization (Pomelo C#), and two-year production migration with zero original documentation.",
    "exp.diagramTitle": "MIGRATION ARCHITECTURE (ABSTRACTION)",
    "exp.diagramNda": "NO CLIENT IP SHOWN",

    "exp.specPeriodK": "Duration",
    "exp.specPeriodV": "Oct/Nov 2023 – Late 2025 (Hired Dec 2023)",
    "exp.specMigK": "Migration",
    "exp.specMigV": "Cocos (JS) → Unity (C#)",
    "exp.specRoleK": "Role & Scope",
    "exp.specRoleV": "Junior Developer · Team of 8–12 (Core Migration & Networking)",
    "exp.specStackK": "Core Stack",
    "exp.specStackV": "Unity, C#, JS, Pomelo (C# Fork), Protocol Analysis",

    "exp.h1Title": "Proactive Breakthrough That Secured the Contract & Role",
    "exp.h1Body": "In late 2023, volunteered to investigate a long-stalled legacy Cocos codebase. Unblocking the project and completing the first client delivery secured a major migration contract and led to my full-time hire in December 2023.",
    "exp.h2Title": "Black-Box Protocol Analysis & Pomelo C# Modernization",
    "exp.h2Body": "With no handover docs and no server-side access, systematically reverse-engineered login flows, requests, and undocumented keys. Forked an abandoned Pomelo C# client and rebuilt it for modern Unity and the live server.",
    "exp.h3Title": "High Technical Trust & Client Planning Input as a Junior",
    "exp.h3Body": "As the youngest junior developer (under a year of prior experience) on a team of 8–12 engineers, regularly advised teammates and the Tech Lead on complex migration and low-level networking issues, and contributed key technical input in client meetings on deadlines and task ownership.",
    "exp.h4Title": "Two-Year Delivery Enabling Client In-House Transition",
    "exp.h4Body": "Sustained the Cocos (JS) → Unity (C#) rewrite over two years until reaching production stability—giving the client the confidence to build their own dedicated in-house engineering team around the new codebase.",

    "exp.ndaNote": "* Title and visuals are withheld under NDA. Technical design and reverse-engineering workflows can be discussed in detail during interviews within NDA boundaries.",
    "exp.readCase": "Read Full Technical Case Study →",

    // --- Commercial Project 04: 2 de Julho — A Batalha de Pirajá VR ---
    "vr.badgeNum": "04 · SHIPPED VR STEALTH TITLE",
    "vr.badgeType": "NOV 2024 – MAR 2025 · JIDEUAN STUDIOS",
    "vr.title": "2 de Julho: A Batalha de Pirajá VR — Historical Stealth VR Game",
    "vr.subtitle": "First-person historical stealth VR experience for Meta Quest 2 & 3 (developed with Jideuan Studios). On a two-programmer team, focused primarily on enemy detection and alert-state AI while supporting broader gameplay systems.",
    "vr.specStudioK": "Duration & Studio",
    "vr.specStudioV": "Nov 2024 – Mar 2025 · Jideuan Studios",
    "vr.specRoleK": "Team & Focus",
    "vr.specRoleV": "2 Programmers (Primary: Stealth AI + General Gameplay)",
    "vr.specPlatK": "Target Platform",
    "vr.specPlatV": "Meta Quest 2 / 3 (Standalone VR)",
    "vr.specStackK": "Tech Stack",
    "vr.specStackV": "Unity, C#, VR, Unity Editor (Gizmos / Handles)",
    "vr.h1Title": "Enemy Stealth AI: Player Detection & Alert State Machine",
    "vr.h1Body": "Designed and programmed the core enemy stealth behaviors—player detection logic, awareness & alert state transitions, searching, and guard reactions—creating readable tension in first-person VR.",
    "vr.h2Title": "Custom Unity Editor Tools (Patrol Routes & Sight Range) + Small-Team Support",
    "vr.h2Body": "Built custom Scene View editor tools (Handles & Gizmos) to place/direct patrol routes on the NavMesh and visualize enemy sight ranges in real time, while also supporting broader gameplay systems on a 2-programmer team.",
    "vr.galleryNote": "Screenshots (6 views — click thumbnails): Custom Unity Editor patrol/sight tool & in-game VR builds",
    "vr.linkLabel": "Official Project Page (itch.io) ↗",

    // --- Commercial Project 05: BOICORÁ (Shipped Freelance Title) ---
    "boi.badgeNum": "05 · SHIPPED COMMERCIAL TITLE",
    "boi.badgeType": "JUL – NOV 2023 (FREELANCE)",
    "boi.title": "BOICORÁ — Fraction Math Snake Educational Game",
    "boi.subtitle": "My first professional game project (published on MGames / University of Brasília math platform). Reimagined classic Snake around matching exact circle-fraction sums—programmed solo from start to finish and shipped across Web, Windows, and Android.",
    "boi.specPeriodK": "Duration",
    "boi.specPeriodV": "Jul 2023 – Nov 2023 (5 Months)",
    "boi.specRoleK": "Role & Scope",
    "boi.specRoleV": "Sole Programmer (Unity / C# · End-to-End)",
    "boi.specPlatK": "Shipped Platforms",
    "boi.specPlatV": "Web / Windows / Android (Live on MGames)",
    "boi.specTypeK": "Engagement",
    "boi.specTypeV": "Freelance Commercial Release (First Pro Title)",
    "boi.h1Title": "Exact Fraction Arithmetic Meets Classic Snake Gameplay",
    "boi.h1Body": "Implemented grid-based snake movement, equivalent-fraction & mixed-number pie matching (e.g., 3 2/8, 3 7/8) without overshooting target sums, mission progression, and enemy hazard behaviors from scratch.",
    "boi.h2Title": "Solo Full-Cycle Delivery Across Three Platforms",
    "boi.h2Body": "Owned 100% of programming from initial prototype to final shipping builds—handling desktop keyboard and mobile touch controls plus responsive UI across Web, Windows, and Android.",
    "boi.galleryNote": "Shipped build screenshots (click thumbnails to switch): Title screen & fraction mission stages",
    "boi.linkLabel": "Official Page / Play on MGames ↗",

    // --- Selected Works (Public Code / Game Jams / Personal) ---
    "works.heading": "Personal & Game Jam Works (Public Code)",
    "works.sub": "個人・ゲームジャム制作",
    "works.note": "Game jam and personal projects with publicly readable source code on GitHub",

    "w1.title": "King's Pawn",
    "w1.sub": "4-Player Hex-Grid Strategy · 15th Facens Plugin Game Jam (Nov 2022)",
    "w1.desc": "Turn-based fantasy strategy game on a hexagonal tile board built from scratch in Lua & LÖVE2D, featuring custom TCP client-server networking (server.lua / client.lua) for 4-player online matches.",
    "w1.periodK": "Event & Date",
    "w1.periodV": "Nov 2022 (15th Facens Plugin Game Jam)",
    "w1.roleK": "Highlights",
    "w1.roleV": "Custom TCP Server/Client Sync · Hex-Grid Board",
    "w1.linkLabel": "View Source on GitHub ↗",

    "w2.title": "entneko",
    "w2.sub": "Header-Only C++ ECS Library · Built for Hobby Game Engine (Dec 2022)",
    "w2.desc": "Minimalist, stb-style single-header C++ Entity-Component-System library (entneko.h) created while building a hobby game engine—prioritizing a clean, straightforward templated API for entity lifecycle, components, and world queries.",
    "w2.periodK": "Created",
    "w2.periodV": "Dec 2022 (Personal Open-Source Library)",
    "w2.roleK": "Highlights",
    "w2.roleV": "stb-Style Single Header · C++ Templates · CMake",
    "w2.linkLabel": "View Source on GitHub ↗",

    // --- Technical Lab & Skills ---
    "lab.heading": "Technical Lab & Low-Level R&D",
    "lab.sub": "技術デモ・低レイヤー研究",
    "lab.l1Title": "OpenGL / Vulkan Renderers & Engine Architecture Studies",
    "lab.l1Meta": "C++ · Graphics pipelines, shaders & modular architecture",
    "lab.l2Title": "Console Homebrew Experiments (PS1 / GBA / PSP)",
    "lab.l2Meta": "C / C++ · Low-level programming under hardware constraints",
    "lab.l3Title": "Unity Editor Tooling (Patrol Route & Sight Visualizer)",
    "lab.l3Meta": "C# / Unity Editor · Custom Scene View Handles & Gizmos",

    "skills.heading": "Skills & Environment",
    "skills.sub": "技術スタック",
    "skills.s1Cat": "PRODUCTION STACK",
    "skills.s1Val": "C#, Unity, Nintendo Switch (SDK), VR (Meta Quest), JavaScript (Cocos), Git, Client-Server Networking & Protocol Analysis",
    "skills.s2Cat": "LOW-LEVEL / ENGINE R&D",
    "skills.s2Val": "C / C++ (ECS / CMake), OpenGL, Vulkan (Foundations), Lua (LÖVE2D), PS1 / GBA / PSP Homebrew, Unity Editor Tooling",
    "skills.s3Cat": "LANGUAGES",
    "skills.s3Val": "Portuguese (Native), English (Business / Working Proficiency), Japanese (JLPT N5 Certified · N3 Taken, Awaiting Results)",

    // --- Profile & Contact ---
    "profile.heading": "Profile & Contact",
    "profile.sub": "プロフィール・連絡先",
    "profile.bioHead": "About Me",
    "profile.bioP1": "I am a game programmer who thrives in complex, under-documented technical environments—breaking down opaque systems into clean, maintainable implementations.",
    "profile.bioP2": "Across five commercial projects since 2023, I have built full Unity/C# titles solo (O Bom de Trânsito, BOICORÁ), driven a two-year black-box Cocos-to-Unity migration with custom Pomelo networking, restored a Nintendo Switch port, and developed stealth AI & Unity Editor tools for Meta Quest VR. Alongside commercial work, I explore C++ engine architecture, OpenGL/Vulkan, and retro console homebrew. I am now looking to bring that rigor and ownership to a game studio in Japan.",
    "profile.fullNameK": "FULL NAME",
    "profile.fullNameV": "Henrique Carvalho",
    "profile.fullNameSub": "エンリケ・カルヴァーリョ",
    "profile.emailK": "EMAIL",
    "profile.githubK": "GITHUB",
    "profile.locationK": "LOCATION / VISA",
    "profile.locationV": "Open to Relocation to Japan",

    // --- Education ---
    "edu.heading": "Education",
    "edu.sub": "学歴",
    "edu.e1Period": "2023 – 2026",
    "edu.e1School": "Facens",
    "edu.e1Program": "Digital Games (Jogos Digitais)",
    "edu.e1Status": "Graduated",
    "edu.e2Period": "2022 – 2023",
    "edu.e2School": "Facens",
    "edu.e2Program": "Systems Analysis & Development (Análise e Desenvolvimento de Sistemas)",
    "edu.e2Status": "Transferred to Digital Games",
    "edu.e3Period": "2018 – 2020",
    "edu.e3School": "ETEC Sales Gomes",
    "edu.e3Program": "Technical Diploma in Informatics / IT (Curso Técnico em Informática)",
    "edu.e3Status": "Graduated",

    // --- Footer ---
    "footer.left": "© 2026 Naoko · Built with Pure Static HTML/CSS/JS for Neocities",
    "footer.right": "PRINT / PDF READY",

    // =====================================================================
    // Case Study Page: works/cocos-unity-migration.html
    // =====================================================================
    "case.back": "← Back to Portfolio",
    "case.kicker": "CASE STUDY · COMMERCIAL EXPERIENCE (NDA)",
    "case.title": "Online Game Platform Engine Migration (Cocos → Unity)",
    "case.lead": "From volunteering on a stalled legacy codebase that won a commercial contract, to modernizing an abandoned networking framework and guiding a two-year black-box migration to client handover.",

    "case.s1Title": "Context & How It Started (Proactive Initiative)",
    "case.s1P1": "In late 2023 (around October–November), my former teacher's company had a stalled legacy Cocos (JavaScript) online game platform project that nobody had been able to untangle. After asking for the chance to investigate it, I worked through the initial blockers and helped complete the first delivery—securing a major commercial migration contract with the client and earning my official hire in December 2023.",
    "case.s1P2": "When full migration began, we operated in a complete black-box environment: no design or API documentation, no contact with the original development team, and zero access to the server-side source code.",

    "case.s2Title": "Technical Challenges & Engineering Execution",
    "case.t1Phase": "PHASE 01\nNETWORKING",
    "case.t1Head": "Forking & Modernizing an Abandoned Pomelo C# Client",
    "case.t1Body": "The live platform relied on an outdated networking framework (Pomelo). Together with a small initial team, I forked a years-old Pomelo C# branch and reworked its transport, handshake, and serialization compatibility to run reliably inside modern Unity against the live server.",
    "case.t2Phase": "PHASE 02\nREVERSING",
    "case.t2Head": "Ground-Up Protocol & Payload Reverse Engineering",
    "case.t2Body": "Without server source code or specs, I systematically analyzed client requests and live responses—mapping authentication sequences, session states, and the meaning of every undocumented payload key into actionable documentation for the team.",
    "case.t3Phase": "PHASE 03\nMIGRATION",
    "case.t3Head": "Full Rewrite from Dynamic JavaScript (Cocos) to Typed C# (Unity)",
    "case.t3Body": "Translated legacy Cocos JavaScript architecture into strongly typed, maintainable Unity C# systems while maintaining strict behavioral parity with the live backend throughout two years of iterative delivery.",

    "case.s3Title": "Earning High Technical Trust & Client Input as a Junior",
    "case.s3P1": "Although my official role was a junior developer—the youngest on a team ranging from 8 to 12 engineers, with under a year of prior professional game development experience—my deep grasp of the communication layer and legacy codebase made me the person teammates turned to for complex migration and low-level blockers. While our Tech Lead held final decision-making authority, he consistently consulted me for technical input and gave significant weight to my recommendations.",
    "case.s3P2": "Beyond coding, I had a strong voice alongside the Tech Lead in client meetings—contributing technical estimates, helping shape realistic deadlines, and advising on how to divide responsibilities across the team.",

    "case.s4Title": "Outcome & Impact",
    "case.calloutTitle": "Late 2023 – Late 2025 Delivery → Client In-House Engineering Team",
    "case.calloutBody": "After roughly two years of sustained engineering, the Unity platform reached a stable, satisfactory production state—enabling the client to confidently recruit and launch their own in-house team to continue operating and expanding the product."
  }
};

(function () {
  const STORAGE_KEY = "portfolio_lang";

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("lang");
    if (fromUrl === "ja" || fromUrl === "en") return fromUrl;

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ja" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage restrictions
    }
    // Default to Japanese for Japanese company applications
    return "ja";
  }

  function applyLang(lang) {
    const dict = I18N[lang] || I18N.ja;
    document.documentElement.lang = lang;

    // Update page title based on body data-page attribute
    const pageType = document.body.getAttribute("data-page");
    if (pageType === "case" && dict["meta.titleCase"]) {
      document.title = dict["meta.titleCase"];
    } else if (dict["meta.titleHome"]) {
      document.title = dict["meta.titleHome"];
    }

    // Update all text nodes with data-i18n
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // Sync toggle buttons
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  window.setPortfolioLang = function (lang) {
    applyLang(lang);
  };

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLang(btn.getAttribute("data-lang-btn"));
      });
    });
    applyLang(detectInitialLang());
  });
})();
