import { notFound } from "next/navigation";
import { Appearance } from "@/components/settings/appearance";
import { DataRules } from "@/components/settings/data-rules";
import { Members } from "@/components/settings/members";
import { Notifications } from "@/components/settings/notifications";
import { Organization } from "@/components/settings/organization";
import { Profile } from "@/components/settings/profile";
import { Roles } from "@/components/settings/roles";
import { SignIn } from "@/components/settings/sign-in";
import { Usage } from "@/components/settings/usage";
import { SECTIONS } from "@/lib/settings/sections";

const PAGES: Record<string, React.ReactNode> = {
  organization: <Organization />,
  members: <Members />,
  roles: <Roles />,
  usage: <Usage />,
  data: <DataRules />,
  profile: <Profile />,
  "sign-in": <SignIn />,
  notifications: <Notifications />,
  appearance: <Appearance />,
};

type Params = Promise<{ section: string }>;

export function generateStaticParams() {
  return SECTIONS.map(({ slug }) => ({ section: slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { section } = await params;
  return { title: SECTIONS.find(({ slug }) => slug === section)?.label ?? "Settings" };
}

export default async function SettingsSectionPage({ params }: { params: Params }) {
  const { section } = await params;
  if (!SECTIONS.some(({ slug }) => slug === section)) notFound();
  return PAGES[section];
}
