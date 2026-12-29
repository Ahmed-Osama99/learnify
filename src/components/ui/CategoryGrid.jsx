import CategoryCard from "./CategoryCard";
import { CATEGORIES } from "/src/config/categories";
import { getAllCategories } from "/src/services/courseService.js";
import useFetch from "/src/hooks/useFetch";

const CategoryGrid = () => {
  const { data: counts } = useFetch(getAllCategories);

  return (
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {CATEGORIES.map((cat) => (
        <CategoryCard
          key={cat.id}
          path={`/courses?category=${encodeURIComponent(cat.title)}`}
          title={cat.title}
          icon={cat.icon}
          desc={cat.desc}
          iconStyle={cat.styleClass}
          courseNum={counts?.find((c) => c.name === cat.title)?.count}
        />
      ))}
    </div>
  );
};

export default CategoryGrid;
