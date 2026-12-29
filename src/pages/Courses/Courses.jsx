import { useLocation } from "react-router-dom";
import PageIntro from "/src/components/ui/PageIntro";
import FilterAside from "./components/FilterAside";
import CourseCard from "/src/components/ui/CourseCard";
import CourseCardSkeleton from "/src/components/layout/CourseCardSkeleton";

import {
  getAllCourses,
  getAllCategories,
  getCoursesByCategory,
  getCoursesByLevel,
} from "/src/services/courseService.js";
import useFetch from "/src/hooks/useFetch";
import { PRICE_MAP } from "/src/config/priceRanges";
import { getFinalPrice } from "/src/utils/coursePrice";
import { Helmet } from "react-helmet-async";
import { useState } from "react";

const Courses = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const urlCategory = params.get("category");
  const urlLevel = params.get("level");
  const urlQuery = params.get("q")?.trim().toLowerCase();
  const [selectedPriceIDs, setSelectedPriceIDs] = useState([]);
  const activeParam = urlCategory || urlLevel || undefined;

  let getCoursesFn = getAllCourses;
  if (urlCategory) getCoursesFn = getCoursesByCategory;
  else if (urlLevel) getCoursesFn = getCoursesByLevel;

  const {
    data: coursesData,
    error: coursesError,
    isLoading: coursesLoading,
  } = useFetch(getCoursesFn, activeParam);

  const { data: categoryData } = useFetch(getAllCategories);

  // price and search work together with the category or level in the URL
  const visibleCourses = coursesData?.filter((c) => {
    const matchesPrice =
      selectedPriceIDs.length === 0 ||
      selectedPriceIDs.some((id) => PRICE_MAP.get(id)(getFinalPrice(c)));
    const matchesQuery =
      !urlQuery ||
      `${c.title} ${c.category} ${c.instructor}`
        .toLowerCase()
        .includes(urlQuery);
    return matchesPrice && matchesQuery;
  });

  return (
    <>
      <Helmet>
        <title>All Courses | Learnify</title>
      </Helmet>
      <main>
        <PageIntro
          pageName="Courses"
          pageTitle={urlQuery ? `Results for "${params.get("q").trim()}"` : "All Courses"}
          pageDesc={
            visibleCourses
              ? `${visibleCourses.length} ${visibleCourses.length === 1 ? "course" : "courses"} available`
              : "Loading courses..."
          }
        />
        <div className="container flex flex-col gap-8 py-12 lg:flex-row">
          {/* filtering section */}
          <FilterAside
            categoryData={categoryData}
            urlCategory={urlCategory}
            urlLevel={urlLevel}
            onPriceChange={setSelectedPriceIDs}
          />
          {/* courses section */}
          <div className="lg:w-4/5">
            {coursesLoading && (
              <div className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <CourseCardSkeleton key={i} />
                ))}
              </div>
            )}
            {coursesError && (
              <p className="mt-10 text-center text-xl font-bold">
                Error: {coursesError}
              </p>
            )}
            {visibleCourses?.length === 0 && (
              <p className="mt-12 text-center text-lg text-gray-600 dark:text-gray-400">
                No courses match these filters.
              </p>
            )}
            {visibleCourses && (
              <div className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
                {visibleCourses.map((c) => (
                  <CourseCard key={c.id} course={c} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
};

export default Courses;
