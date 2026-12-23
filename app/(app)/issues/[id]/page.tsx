import { notFound } from "next/navigation";
import { IssueDetailView } from "@/components/issues/detail/issue-detail-view";
import { ISSUES } from "@/lib/mock/issues";

type Params = Promise<{ id: string }>;

export function generateStaticParams() {
  return ISSUES.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: { params: Params }) {
  return { title: (await params).id };
}

export default async function IssueDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  if (!ISSUES.some((issue) => issue.id === id)) notFound();
  return <IssueDetailView id={id} />;
}
