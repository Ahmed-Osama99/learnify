import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { getMostEnrolledCourses } from "/src/services/courseService";
import CourseCard from "/src/components/ui/CourseCard";
import LoadError from "/src/components/ui/LoadError";
import CourseCardSkeleton from "/src/components/layout/CourseCardSkeleton";
import useFetch from "/src/hooks/useFetch";

const PopularCourses = () => {
  const {
    data: courses,
    error,
    isLoading,
    refetch,
  } = useFetch(getMostEnrolledCourses);

  return (
    <section className="bg-gray-200 dark:bg-gray-900">
      <div tabIndex={-1} className="container outline-none">
        <div>
          <h3 className="font-semibold text-primary-600 uppercase">
            Featured Courses
          </h3>
          <p className="font-display mt-6 text-3xl font-bold lg:text-4xl">
            Most Popular Courses
          </p>
          <p className="mt-6 text-gray-600 dark:text-gray-500">
            Start learning from the highest-rated courses chosen by thousands of
            students worldwide.
          </p>
          <Link
            to="/courses"
            className="mt-4 flex items-center gap-2 text-sm text-primary-600 dark:text-primary-400"
          >
            View All Courses
            <FontAwesomeIcon icon={faArrowRight} size="sm" />
          </Link>
        </div>
        {error && <LoadError what="courses" onRetry={refetch} />}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* skeletons keep the page height steady, so /#pricing lands right */}
          {isLoading &&
            Array.from({ length: 4 }).map((_, i) => (
              <CourseCardSkeleton key={i} />
            ))}
          {courses &&
            courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
        </div>
      </div>
    </section>
  );
};
export default PopularCourses;
