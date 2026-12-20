import Link from "next/link";
import { KoiCanvas } from "@/components/KoiCanvas";
import { NewsCard } from "@/components/NewsCard";
import { SelectedWorks } from "@/components/SelectedWorks";
import { TechStack } from "@/components/TechStack";
import { newsEntries } from "@/lib/news";
import { profile } from "@/lib/profile";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero landing-frame" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-kicker" lang="en">Student Developer <span>Tokyo, JP</span></p>
          <h1 id="hero-title" lang="en">Shogo<br />Taguchi<span className="hero-dot" aria-hidden="true" /></h1>
          <div className="hero-profile">
            <p className="hero-affiliation"><strong>{profile.name}</strong><span>{profile.school} <small>{profile.graduation}卒業予定</small></span></p>
            <p className="hero-description">
              <span>身近な課題からプロダクトを企画・開発しています。</span>
              <span>Flutterを軸に、Web・AI・バックエンドにも挑戦中。</span>
            </p>
          </div>
          <div className="hero-actions">
            <Link className="hero-primary" href="#works">制作物を見る <span aria-hidden="true">↓</span></Link>
            <Link className="u373-link hero-secondary" href="/about">プロフィール詳細 <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <KoiCanvas />
      </section>

      <section className="works landing-section landing-frame" id="works" aria-labelledby="works-title">
        <div className="section-head">
          <h2 id="works-title"><span lang="en">Selected Works</span>制作物</h2>
          <Link className="u373-link update-all" href="/projects">すべて見る <span aria-hidden="true">↗</span></Link>
        </div>
        <SelectedWorks />
      </section>

      <section className="home-update landing-section landing-frame" id="news" aria-labelledby="news-title">
        <div className="section-head">
          <h2 id="news-title"><span lang="en">News</span>近況報告</h2>
          <Link className="u373-link update-all" href="/news">記事一覧 <span aria-hidden="true">↗</span></Link>
        </div>
        <NewsCard entry={newsEntries[0]} />
      </section>

      <section className="stack landing-section landing-frame" id="stack" aria-labelledby="stack-title">
        <div className="section-head">
          <h2 id="stack-title"><span lang="en">Skills</span>技術スタック</h2>
        </div>
        <TechStack />
      </section>
    </main>
  );
}
