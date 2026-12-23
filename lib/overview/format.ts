export const formatCount = (value: number) => value.toLocaleString("en-US");

// never rounds a real number to a perfect 0% or 100%
export function formatPercent(value: number, digits: number) {
  const smallest = 10 ** -digits;
  if (value === 0 || value === 100) return `${value}%`;
  if (value < smallest / 2) return `<${smallest}%`;
  if (value > 100 - smallest / 2) return `>${(100 - smallest).toFixed(digits)}%`;
  return `${value.toFixed(digits)}%`;
}
