import { MetricsView } from "@/components/metrics/metrics-view";

export const metadata = { title: "Metrics" };

type SearchParams = Promise<{ metric?: string }>;

// /metrics?metric=response-time opens that chart, so other pages can point at it
export default async function MetricsPage({ searchParams }: { searchParams: SearchParams }) {
  const { metric } = await searchParams;
  return <MetricsView key={metric} startWith={metric} />;
}
