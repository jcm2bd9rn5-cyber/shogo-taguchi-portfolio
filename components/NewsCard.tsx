import Image from "next/image";
import Link from "next/link";
import { formatNewsDate, type NewsEntry } from "@/lib/news";

export function NewsCard({ entry }: { entry: NewsEntry }) {
  return (
    <article className="news-card">
      <Link className="news-card-link" href={`/news/${entry.slug}`}>
        <div className="news-card-image">
          <Image src={entry.image} alt={entry.imageAlt} width={entry.imageWidth} height={entry.imageHeight} unoptimized />
          <span className="news-photo-label" aria-hidden="true">FIELD NOTES / {entry.date.slice(0, 4)}</span>
        </div>
        <div className="news-card-copy">
          <div className="news-entry-meta">
            <time dateTime={entry.date}>{formatNewsDate(entry.date)}</time><span>{entry.category}</span>
          </div>
          <h3>{entry.title}</h3>
          <p>{entry.summary}</p>
          <span className="news-read-more">READ MORE <span aria-hidden="true">↗</span></span>
        </div>
      </Link>
    </article>
  );
}
