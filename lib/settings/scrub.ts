// a piece of text, or the length of what was removed from it
export type Piece = { text: string } | { removed: number };
type Span = { from: number; to: number };

// the SDK always removes these headers, email addresses and card numbers
const HEADERS = ["cookie", "set-cookie", "authorization", "proxy-authorization"];
const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g;
const CARD = /\b[2-6](?:[ -]?\d){12,18}\b/g;

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const spanOf = (match: RegExpExecArray): Span => ({ from: match.index, to: match.index + match[0].length });

// the check every real card number passes: every second digit from the right is doubled
function isCard(text: string) {
  const digits = [...text.replace(/\D/g, "")].reverse().map(Number);
  const total = digits.reduce((sum, digit, i) => {
    const value = i % 2 ? digit * 2 : digit;
    return sum + (value > 9 ? value - 9 : value);
  }, 0);
  return total % 10 === 0;
}

// where a JSON value stops, with everything inside its brackets
function endOfValue(text: string, start: number) {
  const tokens = /"(?:[^"\\]|\\.)*"?|[{}[\]]|[,\s]|[^"{}[\],\s]+/g;
  tokens.lastIndex = start;
  let depth = 0;
  for (let match = tokens.exec(text); match; match = tokens.exec(text)) {
    const [token] = match;
    if (depth === 0 && /^[,\s}\]]/.test(token)) return match.index;
    if (/^[{[]/.test(token)) depth++;
    if (/^[}\]]/.test(token)) depth--;
    if (depth === 0) return tokens.lastIndex;
  }
  return text.length;
}

// "phone": "98…", whatever kind of value follows
function findJsonValues(text: string, names: string): Span[] {
  return [...text.matchAll(new RegExp(`"(?:${names})"\\s*:\\s*`, "gi"))].map((match) => {
    const from = match.index + match[0].length;
    return { from, to: endOfValue(text, from) };
  });
}

// Cookie: session=…, up to the end of the line or of the text around it
function findLines(text: string, names: string): Span[] {
  return [...text.matchAll(new RegExp(`(?<![\\w"-])(?:${names})[ \\t]*:[ \\t]*([^"\\n]+)`, "gi"))].map((match) => {
    const { to } = spanOf(match);
    return { from: to - match[1].length, to };
  });
}

function findPrivate(text: string, fields: string[]) {
  const names = [...HEADERS, ...fields].map(escape).join("|");
  const cards = [...text.matchAll(CARD)].filter(([number]) => isCard(number));
  const spans = [...findJsonValues(text, names), ...findLines(text, names), ...[...text.matchAll(EMAIL), ...cards].map(spanOf)];
  return spans.sort((a, b) => a.from - b.from);
}

export function scrub(text: string, fields: string[]): Piece[] {
  const pieces: Piece[] = [];
  let at = 0;
  for (const { from, to } of findPrivate(text, fields)) {
    if (to <= Math.max(from, at)) continue;
    if (from > at) pieces.push({ text: text.slice(at, from) });
    pieces.push({ removed: to - Math.max(from, at) });
    at = to;
  }
  return [...pieces, { text: text.slice(at) }];
}
