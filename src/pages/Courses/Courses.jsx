import { startTransition, useOptimistic, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSliders } from "@fortawesome/free-solid-svg-icons";
import PageIntro from "/src/components/ui/PageIntro";
import CourseCard from "/src/components/ui/CourseCard";
import CourseCardSkeleton from "/src/components/layout/CourseCardSkeleton";
import ActiveFilters from "./components/ActiveFilters";
import FilterControls from "./components/FilterControls";
import FilterDrawer from "./components/FilterDrawer";
import ResultsMessage from "./components/ResultsMessage";
import { countByCategory, getAllCourses } from "/src/services/courseService.js";
import useFetch from "/src/hooks/useFetch";
import {
  buildCoursesPath,
  countActive,
  filterCourses,
  readFilters,
} from "/src/utils/courseFilters";

const GRID = "mt-6 grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4";

const Courses = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const resultsRef = useRef(null);

  // fetched once, then filtered locally so every filter responds instantly
  const { data: courses, error, isLoading, refetch } = useFetch(getAllCourses);

  const filters = readFilters(params);
  const activeCount = countActive(filters);
  const visibleCourses = courses ? filterCourses(courses, filters) : [];

  // counts follow the other filters, so the number is what a click will show
  const matchingCounts = new Map(
    countByCategory(
      filterCourses(courses ?? [], { ...filters, category: "" }),
    ).map(({ name, count }) => [name, count]),
  );
  const categories = countByCategory(courses ?? []).map(({ name }) => ({
    name,
    count: matchingCounts.get(name) ?? 0,
  }));

  const countLabel = `${visibleCourses.length} ${visibleCourses.length === 1 ? "course" : "courses"}`;
  let status = countLabel;
  if (isLoading) status = "Loading courses...";
  else if (error) status = "";

  const updateFilters = (change) =>
    navigate(buildCoursesPath({ ...filters, ...change }), { replace: true });

  // the router updates the URL in a transition; tick the checkbox right away
  const [shownPrices, setShownPrices] = useOptimistic(filters.prices);
  const changePrices = (prices) =>
    startTransition(() => {
      setShownPrices(prices);
      updateFilters({ prices });
    });

  // the clicked button disappears, so keep keyboard focus in the results
  const focusResults = () => resultsRef.current?.focus({ preventScroll: true });

  const removeFilter = (change) => {
    updateFilters(change);
    focusResults();
  };
  const clearFilters = () => {
    navigate("/courses");
    focusResults();
  };
  const retry = () => {
    refetch();
    focusResults();
  };

  const controls = (
    <FilterControls
      categories={categories}
      filters={filters}
      shownPrices={shownPrices}
      onPriceChange={changePrices}
    />
  );

  return (
    <>
      <Helmet>
        <title>All Courses | Learnify</title>
      </Helmet>
      <main>
        <PageIntro
          pageName="Courses"
          pageTitle={
            filters.query ? `Results for "${filters.query}"` : "All Courses"
          }
        />
        <div className="container flex flex-col gap-8 py-8 lg:flex-row lg:py-12">
          <aside className="hidden lg:block lg:w-1/5">
            <div className="sticky top-24">{controls}</div>
          </aside>

          <div
            ref={resultsRef}
            tabIndex={-1}
            role="region"
            aria-label="Course results"
            aria-busy={isLoading}
            className="min-w-0 outline-none lg:w-4/5"
          >
            <div className="flex min-h-11 items-center justify-between gap-4">
              <p role="status" className="text-lg font-semibold">
                {status}
              </p>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                aria-haspopup="dialog"
                className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-gray-300 px-4 text-sm font-semibold transition duration-150 active:scale-95 lg:hidden dark:border-gray-700"
              >
                <FontAwesomeIcon icon={faSliders} />
                Filters{activeCount > 0 && ` (${activeCount})`}
              </button>
            </div>

            <ActiveFilters
              filters={filters}
              onChange={removeFilter}
              onClear={clearFilters}
            />

            {isLoading && (
              <div className={GRID}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <CourseCardSkeleton key={i} />
                ))}
              </div>
            )}
            {error && (
              <ResultsMessage
                role="alert"
                title="We couldn't load the courses"
                text="Check your connection, then try again."
                actionLabel="Try again"
                onAction={retry}
              />
            )}
            {courses && visibleCourses.length === 0 && (
              <ResultsMessage
                title="No courses match"
                text="Remove a filter or start over."
                actionLabel="Clear filters"
                onAction={clearFilters}
              />
            )}
            {visibleCourses.length > 0 && (
              <div className={GRID}>
                {visibleCourses.map((c) => (
                  <CourseCard key={c.id} course={c} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {isDrawerOpen && (
        <FilterDrawer
          onClose={() => setIsDrawerOpen(false)}
          resultsLabel={courses ? `Show ${countLabel}` : "Done"}
        >
          {controls}
        </FilterDrawer>
      )}
    </>
  );
};

export default Courses;
