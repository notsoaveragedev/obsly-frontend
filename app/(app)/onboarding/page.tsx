import { connection } from "next/server";
import { SetupView } from "@/components/setup/setup-view";

export const metadata = { title: "Setup" };

export default async function OnboardingPage() {
  // the chosen project is in the address, so the page is drawn for each request
  await connection();
  return <SetupView />;
}
