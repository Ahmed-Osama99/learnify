import CategoryGrid from "./CategoryGrid";

const CategorySection = () => {
  return (
    <section>
      <div className="container">
        <div className="text-center">
          <h3 className="font-semibold text-primary-600 uppercase">
            Browse Categories
          </h3>
          <p className="font-display mt-6 text-3xl font-bold lg:text-4xl">
            Explore Our Top Categories
          </p>
          <p className="mt-6 text-gray-600 dark:text-gray-500">
            Find the perfect course from our wide selection of categories taught
            by industry experts.
          </p>
          
        </div>
        <CategoryGrid />
      </div>
    </section>
  );
};

export default CategorySection;
