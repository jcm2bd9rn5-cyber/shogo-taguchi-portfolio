import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatNewsDate, type NewsEntry } from "@/lib/news";

export function NewsCard({ entry }: { entry: NewsEntry }) {
  return (
    <article className="news-card">
      <Link className="news-card-link" href={`/news/${entry.slug}`}>
        <div className="news-card-image" style={{ "--news-image-width": `${entry.imageWidth}px` } as CSSProperties}>
          <Image src={entry.image} alt={entry.imageAlt} width={entry.imageWidth} height={entry.imageHeight} unoptimized />
        </div>
        <div className="news-card-copy">
          <div className="news-entry-meta">
            <time dateTime={entry.date}>{formatNewsDate(entry.date)}</time>
          </div>
          <h3>{entry.title}</h3>
          <p>{entry.summary}</p>
          <span className="news-read-more">記事を読む <span aria-hidden="true">↗</span></span>
        </div>
      </Link>
    </article>
  );
}
