import Image from "next/image";
import type { ProjectInfo } from "@/lib/projects";

const plan = `     ├─── 4200 ───┼────── 6100 ──────┤
     ┌────────────┬──────────────────┐
  ┬  │ ┌───┬───┐  │    ┌───────┐     │
  │  │ ├───┴───┤  │    └───────┘     │
  │  │ └───────┘  │              ║   │
  ┼  ├─────  ─────┘    ┌──────  ─╨───┤
  │  │            ╭    │             │
  │  ├───────┐    │    │             │
  ┴  │ ─┬─┬─ │    │    │             │
     └──┴─┴──┴────┴────┴─────────────┘`;

export function ProjectPreview({ project }: { project: ProjectInfo }) {
  return (
    <div className={`work-preview work-preview--${project.slug}`} aria-hidden="true">
      {project.images ? project.images.map((image) => (
        <Image key={image.src} src={image.src} alt="" width={image.width} height={image.height} unoptimized />
      )) : (
        <div className="work-drawing" lang="en">
          <pre>{plan}</pre>
          <div className="drawing-result">B-2</div>
        </div>
      )}
    </div>
  );
}
