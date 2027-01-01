import { PRICE_RANGE } from "/src/config/priceRanges";

const PriceFilter = ({ selected, onChange }) => {
  const toggle = (id) =>
    onChange(
      selected.includes(id)
        ? selected.filter((s) => s !== id)
        : [...selected, id],
    );

  return (
    <fieldset>
      <legend className="my-2 text-lg font-bold">Price</legend>
      {PRICE_RANGE.map((range) => (
        <label
          key={range.id}
          className="flex cursor-pointer items-center gap-2 rounded-lg py-1.5 text-sm text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
        >
          <input
            type="checkbox"
            className="h-4 w-4 accent-primary-600"
            checked={selected.includes(range.id)}
            onChange={() => toggle(range.id)}
          />
          {range.label}
        </label>
      ))}
    </fieldset>
  );
};

export default PriceFilter;
