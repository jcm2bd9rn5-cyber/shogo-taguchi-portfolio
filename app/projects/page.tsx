import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { SelectedWorks } from "@/components/SelectedWorks";

export const metadata: Metadata = {
  title: "制作物 — 田口 将伍",
  description: "Strive、GuruMeet、Construction Drawing Intelligenceの制作内容・技術・開発実績。",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="interior-page landing-frame">
      <PageHeading name="Projects" title="制作物" description="個人開発、チーム開発、AIのプロトタイプ。それぞれの設計と開発に取り組んできたプロジェクトです。" />
      <div className="project-gallery"><SelectedWorks /></div>
    </main>
  );
}
