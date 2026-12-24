import { useState } from "react";

// the value, or the one before it was cleared, so a closing dialog keeps its words
export function useLast<T>(value: T | null) {
  const [last, setLast] = useState(value);
  if (value !== null && value !== last) setLast(value);
  return value ?? last;
}
