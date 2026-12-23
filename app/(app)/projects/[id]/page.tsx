import { ProjectDetailView } from "@/components/projects/detail/project-detail-view";
import { PROJECTS } from "@/lib/mock/projects";

type Params = Promise<{ id: string }>;

export function generateStaticParams() {
  return PROJECTS.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { id } = await params;
  return { title: PROJECTS.some((project) => project.id === id) ? id : "Project" };
}

// projects added in the browser are only known there, so the view decides what is missing
export default async function ProjectDetailPage({ params }: { params: Params }) {
  return <ProjectDetailView id={(await params).id} />;
}
