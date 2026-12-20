import type { Metadata } from "next";
import { NewsCard } from "@/components/NewsCard";
import { newsEntries } from "@/lib/news";

export const metadata: Metadata = {
  title: "近況報告 — 田口 将伍",
  description: "個人開発・技術イベント・登壇など、田口将伍の活動記録。",
  alternates: { canonical: "/news" },
  openGraph: { title: "近況報告 — 田口 将伍", description: "開発と技術イベントの活動記録。", url: "/news", images: [{ url: newsEntries[0].image, width: newsEntries[0].imageWidth, height: newsEntries[0].imageHeight, alt: newsEntries[0].imageAlt }] },
};

export default function NewsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="news-page">
      <div className="news-page-inner">
        <div className="news-page-heading">
          <p className="landing-eyebrow" lang="en">News</p>
          <h1>近況報告<span>.</span></h1>
          <p>開発、登壇、技術イベント。日々の活動とその記録。</p>
        </div>
        <section aria-labelledby="news-year">
          <h2 id="news-year" className="news-list-heading">記事一覧</h2>
          <div className="news-list">{newsEntries.map((entry) => <NewsCard entry={entry} key={entry.slug} />)}</div>
        </section>
      </div>
    </main>
  );
}
