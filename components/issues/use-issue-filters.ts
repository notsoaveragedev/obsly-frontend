import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useIssues } from "@/components/issues/issues-provider";
import { readFilters, toUrl, type IssueFilters } from "@/lib/issues/filters";

// the filters live in the address too, so a filtered list can be shared and survives going back
export function useIssueFilters() {
  const params = useSearchParams();
  const [filters, setFilters] = useState(() => readFilters(params));

  // choosing Issues in the menu while already here empties the address, so start over
  const isPlain = params.size === 0;
  const [wasPlain, setWasPlain] = useState(isPlain);
  if (isPlain !== wasPlain) {
    setWasPlain(isPlain);
    if (isPlain) setFilters(readFilters(params));
  }

  const { setListHref } = useIssues();
  useEffect(() => setListHref(toUrl(filters)), [filters, setListHref]);

  const update = (change: Partial<IssueFilters>) => {
    const next = { ...filters, ...change };
    setFilters(next);
    window.history.replaceState(null, "", toUrl(next));
  };

  return [filters, update] as const;
}
