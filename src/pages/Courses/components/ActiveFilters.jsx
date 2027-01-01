import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { PRICE_RANGE } from "/src/config/priceRanges";

const ActiveFilters = ({ filters, onChange, onClear }) => {
  const { category, level, prices, query } = filters;

  const chips = [
    query && { id: "q", label: `"${query}"`, change: { query: "" } },
    category && { id: "category", label: category, change: { category: "" } },
    level && { id: "level", label: level, change: { level: "" } },
    ...PRICE_RANGE.filter(({ id }) => prices.includes(id)).map(
      ({ id, label }) => ({
        id,
        label,
        change: { prices: prices.filter((p) => p !== id) },
      }),
    ),
  ].filter(Boolean);

  if (chips.length === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {chips.map(({ id, label, change }) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(change)}
          aria-label={`Remove filter: ${label}`}
          className="small-card flex min-h-8 max-w-full cursor-pointer items-center gap-2 transition duration-150 active:scale-95"
        >
          <span className={`truncate ${id === "level" ? "capitalize" : ""}`}>
            {label}
          </span>
          <FontAwesomeIcon icon={faXmark} size="sm" />
        </button>
      ))}
      <button
        type="button"
        onClick={onClear}
        className="min-h-8 cursor-pointer px-2 text-sm font-semibold text-primary-600 hover:underline dark:text-primary-400"
      >
        Clear all
      </button>
    </div>
  );
};

export default ActiveFilters;
