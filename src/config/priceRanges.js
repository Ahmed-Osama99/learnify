// ranges are checked against the final price, after the discount
export const PRICE_RANGE = [
  { id: "free", label: "Free" },
  { id: "low", label: "Under $80" },
  { id: "mid", label: "$80 - $99" },
  { id: "high", label: "$100+" },
];

export const PRICE_MAP = new Map([
  ["free", (p) => p === 0],
  ["low", (p) => p > 0 && p < 80],
  ["mid", (p) => p >= 80 && p < 100],
  ["high", (p) => p >= 100],
]);
