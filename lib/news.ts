export type NewsEntry = {
  slug: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  eventLabel?: { name: string; status: string };
  caption: string;
  paragraphs: readonly string[];
  projectUrl: string;
  projectName: string;
};

export const newsEntries: readonly [NewsEntry, ...NewsEntry[]] = [
  {
    slug: "geek-exhibition-2026",
    date: "2026-11-28",
    category: "EVENT / PRESENTATION",
    title: "Striveで技育展2026 決勝大会に出場しました",
    summary: "個人開発の筋トレ記録アプリ「Strive」で決勝大会に登壇。アプリの開発背景や機能、これまでの取り組みを発表しました。",
    image: "/images/news/geek-exhibition-2026.webp",
    imageAlt: "技育展2026の決勝大会でStriveのスライドを映しながら登壇している様子",
    caption: "技育展2026 決勝大会 / 登壇時の様子",
    imageWidth: 480,
    imageHeight: 360,
    eventLabel: { name: "GEEK EXHIBITION 2026", status: "FINALIST" },
    paragraphs: [
      "2026年11月28日、個人開発している筋トレ記録アプリ「Strive」で、技育展2026の決勝大会に出場しました。",
      "Striveは、筋トレの記録・分析・競争を通じてトレーニングの継続を支えるアプリです。自分自身の筋トレ経験をもとに企画し、iOS・Androidの両プラットフォームで公開しています。登壇時点で累計1,600ダウンロードを超えました。",
      "発表では、アプリを開発した背景やトレーニングの継続を支える機能、実際の開発での工夫を紹介しました。今後もユーザーが使い続けたくなるプロダクトを目指し、開発と改善に取り組んでいきます。",
      "発表を聴いてくださった皆さま、運営・関係者の皆さま、ありがとうございました。",
    ],
    projectUrl: "https://strive-lp-xi.vercel.app/",
    projectName: "Strive",
  },
];

export function formatNewsDate(date: string) {
  return date.replaceAll("-", ".");
}
