import Image from "next/image";

const works = [
  {
    id: "strive",
    name: "Strive",
    description: "筋トレの記録から成長の可視化まで。自ら企画・開発し、iOS / Androidで公開。",
    href: "https://strive-lp-xi.vercel.app/",
    linkLabel: "公式サイト",
    tags: ["Flutter", "Firebase", "RevenueCat", "Live Activities"],
    award: "技育展2026 決勝大会出場",
    preview: ["strive-workout", "strive-analytics"],
  },
  {
    id: "gurumeet",
    name: "GuruMeet",
    description: "みんなでスワイプして行きたい店を決める、チーム開発のサービス。",
    href: "https://lp.gurumeet.net/",
    linkLabel: "公式サイト",
    tags: ["Flutter", "FastAPI", "チーム開発"],
    award: "技育CAMP 2026 サポーターズ賞",
    preview: ["gurumeet-swipe", "gurumeet-result"],
  },
  {
    id: "construction",
    name: "Construction Drawing Intelligence",
    description: "建設図面を自然言語で検索し、AI回答の根拠を原本まで追跡できるGrounded RAGシステム。",
    href: "https://github.com/jcm2bd9rn5-cyber/construction-drawing-intelligence",
    linkLabel: "GitHub",
    tags: ["FastAPI", "PostgreSQL", "pgvector", "Grounded RAG"],
    award: null,
    preview: null,
  },
] as const;

const drawing = `+----------------------+
|     ┌─────┬────┐     |
|     │ A-1 │ A-2├──┐  |
|  ┌──┴──┬──┴────┘  │  |
|  │ B-1 │     B-2  │  |
|  └─────┴──────────┘  |
+----------------------+`;

export function SelectedWorks() {
  return (
    <ul className="work-list" aria-label="制作物一覧">
      {works.map((work) => (
        <li className="work-item" key={work.id}>
          <article className="work-card">
            <div className={`work-preview work-preview--${work.id}`} aria-hidden="true">
              {work.preview ? work.preview.map((image) => (
                <Image key={image} src={`/images/works/${image}.webp`} alt="" width={340} height={image === "strive-analytics" ? 737 : 736} unoptimized />
              )) : (
                <div className="work-drawing" lang="en">
                  <div className="drawing-title"><span>▦</span> DRAWING INDEX</div>
                  <pre>{drawing}</pre>
                  <div className="drawing-result">&gt; query → evidence → source<span>_</span></div>
                </div>
              )}
            </div>
            <div className="work-body">
              <h3>
                <a className="work-link" href={work.href} target="_blank" rel="noopener noreferrer">
                  <span lang="en">{work.name}</span><span className="sr-only"> — {work.linkLabel}（新しいタブ）</span>
                </a>
              </h3>
              <p className="work-description">{work.description}</p>
              {work.award && <p className="work-award"><span aria-hidden="true">◆</span> {work.award}</p>}
              <ul className="work-tags" aria-label="使用技術">
                {work.tags.map((tag) => <li className="work-tag" key={tag}>{tag}</li>)}
              </ul>
              <span className="work-url" aria-hidden="true">{work.linkLabel} <span>↗</span></span>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
