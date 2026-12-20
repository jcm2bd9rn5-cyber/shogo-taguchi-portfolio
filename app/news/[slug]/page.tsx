import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatNewsDate, newsEntries } from "@/lib/news";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return newsEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = newsEntries.find((item) => item.slug === slug);
  if (!entry) return {};
  const url = `/news/${entry.slug}`;
  return {
    title: `${entry.title} — 田口 将伍`,
    description: entry.summary,
    alternates: { canonical: url },
    openGraph: { title: entry.title, description: entry.summary, url, type: "article", publishedTime: entry.date, images: [{ url: entry.image, width: entry.imageWidth, height: entry.imageHeight, alt: entry.imageAlt }] },
    twitter: { card: "summary_large_image", title: entry.title, description: entry.summary, images: [entry.image] },
  };
}

export default async function NewsArticle({ params }: Props) {
  const { slug } = await params;
  const entry = newsEntries.find((item) => item.slug === slug);
  if (!entry) notFound();
  return (
    <main id="main-content" tabIndex={-1} className="news-page">
      <article className="news-page-inner news-article">
        <Link href="/news" className="news-back u373-link"><span aria-hidden="true">←</span> 近況報告一覧</Link>
        <header className="news-article-heading">
          <div className="news-entry-meta"><time dateTime={entry.date}>{formatNewsDate(entry.date)}</time><span>{entry.category}</span></div>
          <h1>{entry.title}</h1>
          <p>{entry.summary}</p>
        </header>
        <div className="news-article-grid">
          <figure className="news-article-figure">
            <Image src={entry.image} alt={entry.imageAlt} width={entry.imageWidth} height={entry.imageHeight} unoptimized />
            <figcaption>{entry.caption}</figcaption>
            {entry.eventLabel && <div className="news-event-label"><span>{entry.eventLabel.name}</span><strong>{entry.eventLabel.status}</strong></div>}
          </figure>
          <div className="news-article-body">
            <h2>活動報告</h2>
            {entry.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className="news-project-link" href={entry.projectUrl} target="_blank" rel="noopener noreferrer"><span><small>RELATED PROJECT</small><strong>{entry.projectName}</strong></span><span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="news-article-footer"><Link className="u373-link" href="/news">← 近況報告一覧へ戻る</Link><Link className="u373-link" href="/">ポートフォリオ ↗</Link></div>
      </article>
    </main>
  );
}
