import Link from "next/link";

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="news-shell">
      <header className="news-nav">
        <Link className="wordmark" href="/">SHOGO TAGUCHI</Link>
        <nav aria-label="メインナビゲーション">
          <Link className="u373-link" href="/#works">制作物</Link>
          <Link className="u373-link" href="/news">近況報告</Link>
          <Link className="u373-link" href="/">Home ↗</Link>
        </nav>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-meta"><span>田口 将伍</span><Link className="u373-link" href="/">Portfolio ↗</Link><span>© 2026</span></div>
      </footer>
    </div>
  );
}
