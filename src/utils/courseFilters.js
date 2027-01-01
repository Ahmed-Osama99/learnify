import { PRICE_MAP } from "/src/config/priceRanges";
import { getFinalPrice } from "/src/utils/coursePrice";

// The URL is the single source of truth, so filters survive reload, back and sharing.
// e.g. ?category=Data%20Science&level=beginner&price=free,low&q=python
export const readFilters = (params) => ({
  category: params.get("category") || "",
  level: params.get("level") || "",
  prices: (params.get("price") || "")
    .split(",")
    .filter((id) => PRICE_MAP.has(id)),
  query: params.get("q")?.trim() || "",
});

export const buildCoursesPath = ({ category, level, prices, query }) => {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (level) params.set("level", level);
  if (prices?.length) params.set("price", prices.join(","));
  if (query) params.set("q", query);
  const search = params.toString();
  return search ? `/courses?${search}` : "/courses";
};

export const countActive = ({ category, level, prices, query }) =>
  [category, level, query].filter(Boolean).length + prices.length;

export const filterCourses = (courses, { category, level, prices, query }) => {
  const text = query.toLowerCase();
  return courses.filter(
    (c) =>
      (!category || c.category === category) &&
      (!level || c.level === level) &&
      (prices.length === 0 ||
        prices.some((id) => PRICE_MAP.get(id)(getFinalPrice(c)))) &&
      (!text ||
        `${c.title} ${c.category} ${c.instructor}`
          .toLowerCase()
          .includes(text)),
  );
};
