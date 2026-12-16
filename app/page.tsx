import Link from "next/link";
import { KoiCanvas } from "@/components/KoiCanvas";
import { MobileMenu } from "@/components/MobileMenu";
import { MotionSystem } from "@/components/MotionSystem";
import { NewsCard } from "@/components/NewsCard";
import { SelectedWorks } from "@/components/SelectedWorks";
import { TechStack } from "@/components/TechStack";
import { newsEntries } from "@/lib/news";

const githubUrl = "https://github.com/jcm2bd9rn5-cyber";
const navigation = [
  { href: "#news", label: "News" },
  { href: "#works", label: "Works" },
  { href: "#about", label: "About" },
  { href: "#stack", label: "Skills" },
] as const;

export default function Home() {
  const latestNews = newsEntries[0];

  return (
    <>
      <MotionSystem />
      <a className="skip-link" href="#main-content">本文へ移動</a>
      <div className="u212" id="top">
        <header className="site-header u212-hd">
          <div className="header-inner landing-frame">
            <a className="landing-wordmark" href="#top" aria-label="SHOGO TAGUCHI（ページ上部へ）">
              <span className="wordmark-mark" aria-hidden="true">&gt;_</span>
              <span lang="en">SHOGO TAGUCHI</span>
            </a>
            <nav className="desktop-nav" aria-label="メインナビゲーション">
              {navigation.map(({ href, label }) => <a className="u373-link" key={href} href={href} lang="en">{label}</a>)}
            </nav>
            <a className="header-github" href={githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <MobileMenu links={navigation} githubUrl={githubUrl} />
          </div>
          <div className="u212-pg" aria-hidden="true" />
        </header>
      </div>
      <main id="main-content" tabIndex={-1}>
        <section className="hero landing-frame" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-kicker" lang="en">STUDENT DEVELOPER <span className="kicker-rule" aria-hidden="true" /></p>
            <h1 id="hero-title" aria-label="田口 将伍">
              <span lang="en" aria-hidden="true">Shogo<br /><em>Taguchi<span className="hero-dot">.</span></em></span>
            </h1>
            <p className="hero-name" aria-hidden="true">田口 将伍</p>
            <p className="hero-description">身近な課題を起点に、<br className="hero-mobile-break" />プロダクトを企画・開発しています。</p>
            <div className="hero-actions">
              <a className="hero-primary" href="#works">制作物を見る <span aria-hidden="true">↘</span></a>
              <a className="u373-link hero-secondary" href="#about">プロフィール <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <KoiCanvas />
        </section>

        <section className="home-update landing-frame" id="news" aria-labelledby="news-title">
          <div className="update-heading">
            <h2 id="news-title">近況報告</h2>
            <Link className="u373-link update-all" href="/news">記事一覧 <span aria-hidden="true">↗</span></Link>
          </div>
          <NewsCard entry={latestNews} />
        </section>

        <section className="works landing-section landing-frame" id="works" aria-labelledby="works-title">
          <div className="landing-heading">
            <p lang="en">Selected works</p>
            <h2 id="works-title">制作物</h2>
          </div>
          <SelectedWorks />
        </section>

        <section className="about landing-section" id="about" aria-labelledby="about-title">
          <div className="landing-frame about-layout">
            <div className="landing-heading">
              <p lang="en">About</p>
              <h2 id="about-title">プロフィール</h2>
            </div>
            <div className="about-copy">
              <p className="about-lead">東京電機大学 情報システム工学科に在籍する学生エンジニアです。</p>
              <p>身近な課題を起点に、企画・設計・実装・公開・改善まで取り組んでいます。</p>
              <dl className="profile-facts">
                <div><dt>拠点</dt><dd>東京</dd></div>
                <div><dt>関心領域</dt><dd lang="en">Product Engineering</dd></div>
                <div><dt>卒業予定</dt><dd>2028年</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="stack landing-section landing-frame" id="stack" aria-labelledby="stack-title">
          <div className="landing-heading">
            <p lang="en">Skills</p>
            <h2 id="stack-title">技術スタック</h2>
          </div>
          <TechStack />
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-meta landing-frame">
          <span>© 2026 田口 将伍</span>
          <a className="u373-link" href={githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a className="u373-link" href="#top">トップへ <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}
