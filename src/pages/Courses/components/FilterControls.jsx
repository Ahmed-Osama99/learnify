import { Link } from "react-router-dom";
import PriceFilter from "./PriceFilter";
import { buildCoursesPath } from "/src/utils/courseFilters";

const LEVELS = ["beginner", "intermediate", "advanced"];

const FilterControls = ({
  categories,
  filters,
  shownPrices,
  onPriceChange,
}) => {
  const { category, level } = filters;
  const pathWith = (change) => buildCoursesPath({ ...filters, ...change });

  const categoryClass = (isActive) =>
    `flex items-center justify-between rounded-lg px-3 py-2 text-sm transition duration-150 active:scale-[0.98] ${isActive ? "bg-primary-200 font-semibold text-primary-700 dark:bg-primary-900/30 dark:text-primary-400" : "text-gray-600 hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-gray-800"}`;
  const levelClass = (isActive) =>
    `small-card capitalize transition duration-150 active:scale-95 ${isActive ? "!bg-primary-600 !text-white" : ""}`;

  return (
    <>
      <h2 className="mb-2 text-lg font-bold">Categories</h2>
      <div className="flex flex-col gap-1">
        <Link
          to={pathWith({ category: "" })}
          aria-current={!category || undefined}
          className={categoryClass(!category)}
        >
          All Categories
        </Link>
        {categories.map(({ name, count }) => (
          <Link
            key={name}
            to={pathWith({ category: name })}
            aria-current={category === name || undefined}
            className={categoryClass(category === name)}
          >
            {name}
            <span>({count})</span>
          </Link>
        ))}
      </div>

      <h2 className="my-2 text-lg font-bold">Level</h2>
      <div className="flex flex-wrap gap-2">
        <Link
          to={pathWith({ level: "" })}
          aria-current={!level || undefined}
          className={levelClass(!level)}
        >
          Any level
        </Link>
        {LEVELS.map((name) => (
          <Link
            key={name}
            to={pathWith({ level: name })}
            aria-current={level === name || undefined}
            className={levelClass(level === name)}
          >
            {name}
          </Link>
        ))}
      </div>

      <PriceFilter selected={shownPrices} onChange={onPriceChange} />
    </>
  );
};

export default FilterControls;
