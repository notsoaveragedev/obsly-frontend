import { connection } from "next/server";
import { MetricsView } from "@/components/metrics/metrics-view";

export const metadata = { title: "Metrics" };

export default async function MetricsPage() {
  // the chosen metric is in the address, so the page is drawn for each request
  await connection();
  return <MetricsView />;
}
