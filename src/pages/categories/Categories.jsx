import { Helmet } from "react-helmet-async";
import PageIntro from "/src/components/ui/PageIntro";
import CategoryGrid from "/src/components/ui/CategoryGrid";

const Categories = () => {
  return (
    <>
      <Helmet>
        <title>Categories | Learnify</title>
      </Helmet>
      <main>
        <PageIntro
          pageName="Categories"
          pageTitle="Course Categories"
          pageDesc="Find your perfect learning path from our wide selection of categories."
        />
        <div className="container py-12">
          <CategoryGrid />
        </div>
      </main>
    </>
  );
};

export default Categories;
