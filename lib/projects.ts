export type ProjectLink = { label: string; href: string };
type ProjectImage = { src: string; alt: string; width: number; height: number };

export type ProjectInfo = {
  slug: string;
  name: string;
  category: string;
  description: string;
  overview: string;
  approach: readonly { title: string; text: string }[];
  tags: readonly string[];
  award?: string;
  images?: readonly ProjectImage[];
  links: readonly ProjectLink[];
  highlight?: { value: string; label: string };
};

export const projects: readonly ProjectInfo[] = [
  {
    slug: "strive",
    name: "Strive",
    category: "個人開発 / モバイルアプリ",
    description: "筋トレの記録から成長の可視化まで。自ら企画・開発し、iOS / Androidで公開。",
    overview: "筋トレの記録、分析、競争を通じてトレーニングの継続を支えるモバイルアプリです。自身の筋トレ経験を起点に、前回の記録をすぐ確認できる使いやすさと、自分の成長が伝わる体験を形にしました。",
    approach: [
      { title: "記録を守る設計", text: "クラウドへの書き込みより先に端末に保存する仕組みを採用。ネットワークエラー時の状態管理、再試行、履歴統合の設計とテストを公開リポジトリにまとめています。" },
      { title: "トレーニングを続ける体験", text: "過去の記録を振り返り、自己ベストやランキングを可視化。次回のトレーニングにつながる機能を提供しています。" },
      { title: "iOS / Androidへ公開", text: "FlutterとFirebaseを軸に開発し、RevenueCatによる課金や、iOSのLive Activitiesにも取り組んでいます。" },
    ],
    tags: ["Flutter", "Dart", "Firebase", "RevenueCat", "Live Activities"],
    award: "技育展2026 決勝大会出場",
    highlight: { value: "1,600+", label: "累計ダウンロード（2026年11月の登壇時点）" },
    images: [
      { src: "/images/works/strive-workout.webp", alt: "Striveのトレーニング記録画面", width: 340, height: 736 },
      { src: "/images/works/strive-analytics.webp", alt: "Striveの成長分析画面", width: 340, height: 737 },
    ],
    links: [
      { label: "公式サイト", href: "https://strive-lp-xi.vercel.app/" },
      { label: "App Store", href: "https://apps.apple.com/jp/app/strive/id6770878590" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.shogodev.strive" },
      { label: "設計・コード", href: "https://github.com/jcm2bd9rn5-cyber/strive-engineering-showcase" },
      { label: "登壇レポート", href: "/news/geek-exhibition-2026" },
    ],
  },
  {
    slug: "gurumeet",
    name: "GuruMeet",
    category: "チーム開発 / Webアプリ",
    description: "みんなでスワイプして行きたい店を決める、チーム開発のサービス。",
    overview: "食事会のお店がなかなか決まらないという場面を想定して、招待リンクを共有し、メンバー全員が気になる飲食店に投票できるサービスをチームで制作しました。",
    approach: [
      { title: "参加しやすいグループ", text: "招待URLや5桁のコードでグループに参加できます。場所や予算、参加人数を入力して候補を探せます。" },
      { title: "みんなで決める投票体験", text: "候補写真をスワイプして投票し、結果を共有します。人数・予算・ジャンルの条件に合わせて店舗候補を提示します。" },
      { title: "フロントエンドとAPI", text: "Flutter、FastAPI、PostgreSQLを組み合わせ、グループ、検索、投票、結果表示の一連の処理を実装しています。" },
    ],
    tags: ["Flutter", "FastAPI", "PostgreSQL", "Cloudflare"],
    award: "技育CAMP 2026 サポーターズ賞",
    images: [
      { src: "/images/works/gurumeet-swipe.webp", alt: "GuruMeetの飲食店スワイプ画面", width: 340, height: 736 },
      { src: "/images/works/gurumeet-result.webp", alt: "GuruMeetの投票結果画面", width: 340, height: 736 },
    ],
    links: [
      { label: "公式サイト", href: "https://lp.gurumeet.net/" },
      { label: "GitHub", href: "https://github.com/SHOGARI/GuruMeet" },
    ],
  },
  {
    slug: "construction",
    name: "Construction Drawing Intelligence",
    category: "プロトタイプ / AI・バックエンド",
    description: "建設図面を自然言語で検索し、AI回答の根拠を原本まで追跡できるGrounded RAGシステム。",
    overview: "図面や技術資料を自然な文章で検索し、回答の出典を元のPDFページや資料の該当箇所までさかのぼれるプロトタイプです。図面を扱う場面を想定し、検索結果と根拠の確認を一つの流れにまとめました。",
    approach: [
      { title: "資料の取り込みと管理", text: "PDFとMarkdownを取り込み、文書の識別子と内容によってバージョンを管理。検索対象をページやチャンクに整理します。" },
      { title: "ハイブリッド検索", text: "キーワードやメタデータ、利用可能な場合はベクトル検索も使って候補を抽出し、質問に関連する情報を集めます。" },
      { title: "根拠を追跡できる回答", text: "回答と出典の対応を検証し、PDFの出典箇所をビューアで強調表示します。根拠が十分に得られない場合は回答を控える設計です。" },
    ],
    tags: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Grounded RAG"],
    links: [
      { label: "GitHub", href: "https://github.com/jcm2bd9rn5-cyber/construction-drawing-intelligence" },
    ],
  },
];
