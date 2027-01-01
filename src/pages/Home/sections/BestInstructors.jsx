import { getAllInstructors } from "/src/services/instructorService";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import useFetch from "/src/hooks/useFetch";
import InstructorCard from "/src/components/ui/InstructorCard";
import LoadError from "/src/components/ui/LoadError";

const BestInstructors = () => {
  const {
    data: instructors,
    error,
    isLoading,
    refetch,
  } = useFetch(getAllInstructors);

  return (
    <section className="bg-gray-200 dark:bg-gray-900/50">
      <div tabIndex={-1} className="container text-center outline-none">
        <div>
          <h3 className="font-semibold text-primary-600 uppercase">
            Expert Instructors
          </h3>
          <p className="font-display mt-6 text-3xl font-bold lg:text-4xl">
            Learn From the Best
          </p>
          <p className="mt-6 text-gray-600 dark:text-gray-500">
            Our instructors are industry professionals from top companies,
            passionate about sharing their knowledge.
          </p>
        </div>
        {error && <LoadError what="instructors" onRetry={refetch} />}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading &&
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-3xl bg-white dark:bg-gray-800"
              ></div>
            ))}
          {instructors &&
            instructors.map((instructor) => (
              <InstructorCard key={instructor.id} instructor={instructor} />
            ))}
        </div>
        <Link
          to="/instructors"
          className="mx-auto mt-12 flex w-fit items-center gap-2 text-sm text-primary-600 dark:text-primary-400"
        >
          View All Instructors
          <FontAwesomeIcon icon={faArrowRight} size="sm" />
        </Link>
      </div>
    </section>
  );
};

export default BestInstructors;
