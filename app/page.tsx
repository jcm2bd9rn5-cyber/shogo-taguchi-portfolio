import Link from "next/link";
import { KoiCanvas } from "@/components/KoiCanvas";
import { NewsCard } from "@/components/NewsCard";
import { SelectedWorks } from "@/components/SelectedWorks";
import { TechStack } from "@/components/TechStack";
import { newsEntries } from "@/lib/news";
import { profile } from "@/lib/profile";

export default function Home() {
  const latestNews = newsEntries[0];

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero landing-frame" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-kicker" lang="en">STUDENT DEVELOPER <span className="kicker-rule" aria-hidden="true" /></p>
          <h1 id="hero-title" aria-label={profile.name}>
            <span lang="en" aria-hidden="true">Shogo<br /><em>Taguchi<span className="hero-dot">.</span></em></span>
          </h1>
          <p className="hero-name" aria-hidden="true">{profile.name}</p>
          <div className="hero-profile">
            <div className="hero-affiliation">
              <p>{profile.school}</p>
              <p className="hero-profile-info">
                <span>{profile.graduation}卒業予定</span>
                <span>{profile.location}</span>
              </p>
            </div>
            <p className="hero-description">{profile.headline.map((line) => <span key={line}>{line}</span>)}</p>
            <p className="hero-bio">{profile.bio.map((line) => <span key={line}>{line}</span>)}</p>
          </div>
          <div className="hero-actions">
            <Link className="hero-primary" href="/projects">制作物を見る <span aria-hidden="true">↗</span></Link>
            <Link className="u373-link hero-secondary" href="/about">プロフィール詳細 <span aria-hidden="true">↗</span></Link>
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
        <div className="landing-heading heading-with-link">
          <div>
            <p lang="en">Selected works</p>
            <h2 id="works-title">制作物</h2>
          </div>
          <Link className="u373-link update-all" href="/projects">すべての制作物 <span aria-hidden="true">↗</span></Link>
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
            <p className="about-lead">{profile.approach}</p>
            <p>個人で制作したStriveの公開・改善から、GuruMeetでのチーム開発、AIを用いた図面検索まで、さまざまな課題を扱ってきました。</p>
            <Link className="u373-link about-more" href="/about">プロフィール・活動年表を見る <span aria-hidden="true">↗</span></Link>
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
  );
}
