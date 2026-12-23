import { SORTS } from "./sort";

export type IssueFilters = { query: string; sort: string; from: string | null; to: string | null };

const isDay = (text: string | null) => /^\d{4}-\d{2}-\d{2}$/.test(text ?? "") && !Number.isNaN(Date.parse(text!));

export function readFilters(params: URLSearchParams): IssueFilters {
  const [from, to] = [params.get("from"), params.get("to")];
  const hasDates = isDay(from) && isDay(to);

  // a day from the calendar counts closed issues too, so it starts without a status
  const query = params.get("q") ?? (hasDates ? "" : "is:unresolved");
  return {
    query: query && `${query} `,
    sort: SORTS.find(({ value }) => value === params.get("sort"))?.value ?? SORTS[0].value,
    from: hasDates ? from : null,
    to: hasDates ? to : null,
  };
}

export function toUrl({ query, sort, from, to }: IssueFilters) {
  const params = new URLSearchParams({ q: query.trim() });
  if (sort !== SORTS[0].value) params.set("sort", sort);
  if (from && to) {
    params.set("from", from);
    params.set("to", to);
  }
  return `/issues?${params}`;
}
