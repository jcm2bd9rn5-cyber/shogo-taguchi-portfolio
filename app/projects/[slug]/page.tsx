import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectPreview } from "@/components/ProjectPreview";
import { projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: `${project.name} — 田口 将伍`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const otherProjects = projects.filter((item) => item.slug !== project.slug);

  return (
    <main id="main-content" tabIndex={-1} className="interior-page landing-frame">
      <nav aria-label="パンくずリスト" className="breadcrumbs">
        <Link href="/">Home</Link><span aria-hidden="true">/</span>
        <Link href="/projects">Projects</Link><span aria-hidden="true">/</span>
        <span aria-current="page" lang="en">{project.name}</span>
      </nav>

      <article className="case-study">
        <header className="case-heading">
          <div className="case-copy">
            <p className="landing-eyebrow">{project.category}</p>
            <h1 lang="en">{project.name}</h1>
            <p className="case-overview">{project.overview}</p>
            {project.award && <p className="case-award"><span aria-hidden="true">◆</span> {project.award}</p>}
            <div className="case-links">
              {project.links.map((link, index) => link.href.startsWith("/") ? (
                <Link key={link.href} className="case-link" href={link.href}>{link.label} <span aria-hidden="true">↗</span></Link>
              ) : (
                <a key={link.href} className={`case-link${index === 0 ? " case-link-primary" : ""}`} href={link.href} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>
              ))}
            </div>
          </div>

          {project.images ? (
            <div className={`case-screens work-preview--${project.slug}`}>
              {project.images.map((image) => (
                <Image key={image.src} src={image.src} alt={image.alt} width={image.width} height={image.height} unoptimized />
              ))}
            </div>
          ) : (
            <div className="case-system-preview"><ProjectPreview project={project} /></div>
          )}
        </header>

        <div className="case-facts">
          <section aria-labelledby="case-technologies" className="case-technologies">
            <h2 id="case-technologies">使用技術</h2>
            <ul className="work-tags" aria-label="使用技術">
              {project.tags.map((tag) => <li className="work-tag" key={tag}>{tag}</li>)}
            </ul>
          </section>
          {project.highlight && (
            <div className="case-highlight">
              <strong>{project.highlight.value}</strong>
              <span>{project.highlight.label}</span>
            </div>
          )}
        </div>

        <section className="interior-section" aria-labelledby="case-approach">
          <div className="landing-heading">
            <p lang="en">Development</p>
            <h2 id="case-approach">開発内容</h2>
          </div>
          <div className="case-details">
            {project.approach.map((detail) => (
              <section key={detail.title}>
                <h3>{detail.title}</h3>
                <p>{detail.text}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="related-projects" aria-labelledby="related-heading">
          <h2 id="related-heading">他の制作物</h2>
          {otherProjects.map((item) => (
            <Link className="related-project" href={`/projects/${item.slug}`} key={item.slug}>
              <div><p>{item.category}</p><strong lang="en">{item.name}</strong></div>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </section>
      </article>
    </main>
  );
}
