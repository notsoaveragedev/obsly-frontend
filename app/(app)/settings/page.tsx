import { redirect } from "next/navigation";
import { SECTIONS } from "@/lib/settings/sections";

export default function SettingsPage() {
  redirect(`/settings/${SECTIONS[0].slug}`);
}
