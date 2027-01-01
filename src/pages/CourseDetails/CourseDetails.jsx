import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSignal, faStar } from "@fortawesome/free-solid-svg-icons";
import { faCirclePlay, faClock } from "@fortawesome/free-regular-svg-icons";
import PageIntro from "/src/components/ui/PageIntro";
import LoadError from "/src/components/ui/LoadError";
import NotFound from "/src/pages/NotFound/NotFound";
import { getCourseById } from "/src/services/courseService.js";
import useFetch from "/src/hooks/useFetch";
import { getFinalPrice } from "/src/utils/coursePrice";

const CourseDetails = () => {
  const { courseId } = useParams();
  const {
    data: course,
    error,
    isLoading,
    refetch,
  } = useFetch(getCourseById, courseId);

  if (isLoading || error) {
    return (
      <main tabIndex={-1} className="container min-h-screen py-24 outline-none">
        {error ? (
          <LoadError what="course" onRetry={refetch} />
        ) : (
          <p role="status" className="text-center text-xl font-bold">
            Loading course...
          </p>
        )}
      </main>
    );
  }
  if (!course) return <NotFound />;

  const stats = [
    { icon: faStar, text: `${course.review.stars} (${course.review.count})` },
    { icon: faSignal, text: course.level },
    { icon: faCirclePlay, text: `${course.lessons} lessons` },
    { icon: faClock, text: `${course.hoursCount} hours` },
  ];

  return (
    <>
      <Helmet>
        <title>{`${course.title} | Learnify`}</title>
      </Helmet>
      <main>
        <PageIntro
          pageName={course.category}
          pageTitle={course.title}
          pageDesc={`${course.enrolled.toLocaleString("en")} students enrolled`}
        />
        <div className="container grid items-start gap-8 py-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <img src={course.image} alt="" className="w-full rounded-2xl" />
            <div className="mt-6 flex items-center gap-3">
              <img
                src={course.instructorImage}
                alt=""
                className="h-12 w-12 rounded-full object-cover"
              />
              <p>
                <span className="block text-sm text-gray-600 dark:text-gray-400">
                  Instructor
                </span>
                <span className="font-semibold">{course.instructor}</span>
              </p>
            </div>
          </div>
          <aside className="rounded-2xl border border-gray-300 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <p className="flex items-center gap-3">
              <span className="font-display text-4xl font-bold">
                {course.price === 0 ? "Free" : `$${getFinalPrice(course)}`}
              </span>
              {course.discount > 0 && (
                <span className="text-gray-600 line-through dark:text-gray-400">
                  ${course.price}
                </span>
              )}
            </p>
            <ul className="mt-6 space-y-4 text-gray-700 dark:text-gray-300">
              {stats.map(({ icon, text }) => (
                <li key={text} className="flex items-center gap-3 capitalize">
                  <FontAwesomeIcon icon={icon} className="text-primary-600" />
                  {text}
                </li>
              ))}
            </ul>
            <Link to="/signup" className="primary-btn block text-center">
              Enroll Now
            </Link>
            <Link
              to={`/courses?category=${encodeURIComponent(course.category)}`}
              className="mt-4 block text-center text-sm font-medium text-primary-600 dark:text-primary-400"
            >
              More in {course.category}
            </Link>
          </aside>
        </div>
      </main>
    </>
  );
};

export default CourseDetails;
