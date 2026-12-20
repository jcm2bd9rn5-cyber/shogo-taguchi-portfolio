import Link from "next/link";
import { projects } from "@/lib/projects";
import { ProjectPreview } from "./ProjectPreview";

export function SelectedWorks() {
  return (
    <ul className="work-list" aria-label="制作物一覧">
      {projects.map((project) => (
        <li className="work-item" key={project.slug}>
          <article className="work-card">
            <ProjectPreview project={project} />
            <div className="work-body">
              <p className="work-category">{project.category}</p>
              <h3>
                <Link className="work-link" href={`/projects/${project.slug}`}>
                  <span lang="en">{project.name}</span>
                </Link>
              </h3>
              <p className="work-description">{project.description}</p>
              {project.award && <p className="work-award"><span aria-hidden="true">◆</span> {project.award}</p>}
              <ul className="work-tags" aria-label="使用技術">
                {project.tags.map((tag) => <li className="work-tag" key={tag}>{tag}</li>)}
              </ul>
              <span className="work-url" aria-hidden="true">詳細を見る <span>↗</span></span>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
