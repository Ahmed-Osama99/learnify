import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Page not found | Learnify</title>
      </Helmet>
      <main>
        <section className="container text-center">
          <h1 className="font-display text-4xl font-bold lg:text-5xl">
            Page not found
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            This page doesn't exist or has moved.
          </p>
          <Link to="/courses" className="primary-btn mx-auto block max-w-xs">
            Browse Courses
          </Link>
        </section>
      </main>
    </>
  );
};

export default NotFound;
