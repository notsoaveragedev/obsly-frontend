import { Missing } from "@/components/ui/missing";

export default function SectionMissing() {
  return (
    <Missing heading="h2" title="There is no such settings page" note="Check the address, or pick a page from the list." href="/settings/organization" label="Organization settings" />
  );
}
