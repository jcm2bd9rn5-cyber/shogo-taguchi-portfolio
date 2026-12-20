import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeading } from "@/components/PageHeading";
import { TechStack } from "@/components/TechStack";
import { milestones, profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: "プロフィール — 田口 将伍",
  description: "東京電機大学に在籍し、個人開発・チーム開発に取り組む田口将伍のプロフィール、技術スタック、活動記録。",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1} className="interior-page landing-frame">
      <PageHeading name="About" title="プロフィール" description="自身の開発への関心、使用している技術、これまでの活動を紹介します。" />
      <section className="profile-panel" aria-labelledby="profile-heading">
        <Image className="profile-avatar" src="/images/profile/avatar.jpg" alt="田口将伍のGitHubプロフィールアイコン" width={320} height={320} unoptimized />
        <div className="profile-story">
          <p className="landing-eyebrow">{profile.school}</p>
          <h2 id="profile-heading">{profile.name}</h2>
          <p className="profile-roman" lang="en">{profile.nameEn}</p>
          <p className="profile-description">{profile.headline.join("")} {profile.bio.join("")} {profile.approach}</p>
          <dl className="profile-facts">
            <div><dt>拠点</dt><dd>{profile.location}</dd></div>
            <div><dt>関心領域</dt><dd lang="en">{profile.focus}</dd></div>
            <div><dt>卒業予定</dt><dd>{profile.graduation}</dd></div>
          </dl>
          <a className="u373-link profile-github" href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="interior-section" id="skills" aria-labelledby="skills-heading">
        <div className="landing-heading">
          <p lang="en">Tech stack</p>
          <h2 id="skills-heading">技術スタック</h2>
        </div>
        <TechStack />
      </section>

      <section className="interior-section" aria-labelledby="timeline-heading">
        <div className="landing-heading">
          <p lang="en">Timeline</p>
          <h2 id="timeline-heading">これまでの活動</h2>
        </div>
        <ol className="activity-timeline">
          {milestones.map((item) => (
            <li key={item.title}>
              <time dateTime={item.dateTime}>{item.date}</time>
              <div className="timeline-marker" aria-hidden="true" />
              <Link href={item.href} className="timeline-entry">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
