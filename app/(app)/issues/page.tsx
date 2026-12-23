import { connection } from "next/server";
import { IssuesView } from "@/components/issues/issues-view";

export const metadata = { title: "Issues" };

export default async function IssuesPage() {
  // the list depends on the filters in the address, so it is drawn for each request
  await connection();
  return <IssuesView />;
}
