import Image from "next/image";
import type { ProjectInfo } from "@/lib/projects";

const drawing = `+----------------------+
|     ┌─────┬────┐     |
|     │ A-1 │ A-2├──┐  |
|  ┌──┴──┬──┴────┘  │  |
|  │ B-1 │     B-2  │  |
|  └─────┴──────────┘  |
+----------------------+`;

export function ProjectPreview({ project }: { project: ProjectInfo }) {
  return (
    <div className={`work-preview work-preview--${project.slug}`} aria-hidden="true">
      {project.images ? project.images.map((image) => (
        <Image key={image.src} src={image.src} alt="" width={image.width} height={image.height} unoptimized />
      )) : (
        <div className="work-drawing" lang="en">
          <div className="drawing-title"><span>▦</span> DRAWING INDEX</div>
          <pre>{drawing}</pre>
          <div className="drawing-result">&gt; query → evidence → source<span>_</span></div>
        </div>
      )}
    </div>
  );
}
