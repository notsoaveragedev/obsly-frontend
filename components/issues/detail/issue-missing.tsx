import { Missing } from "@/components/ui/missing";

export function IssueMissing() {
  return (
    <Missing title="This issue does not exist" note="Check the number in the address, or find it in the list." href="/issues" label="All issues" />
  );
}
