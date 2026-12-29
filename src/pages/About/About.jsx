import { Helmet } from "react-helmet-async";
import PageIntro from "/src/components/ui/PageIntro";

const FEATURES = [
  "Course list with category, level, price and search filters",
  "Course details page for every course",
  "Light and dark mode, saved between visits",
  "Responsive layout for phones, tablets and desktops",
];

const linkClass =
  "font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400";

const About = () => {
  return (
    <>
      <Helmet>
        <title>About | Learnify</title>
      </Helmet>
      <main>
        <PageIntro
          pageName="About"
          pageTitle="About Learnify"
          pageDesc="A front-end demo of an online course platform."
        />
        <div className="container max-w-3xl! py-12 text-lg text-gray-700 dark:text-gray-300">
          <p>
            Learnify is a portfolio project built by Ahmed Osama
            with React and Tailwind CSS. The courses, instructors, reviews and
            numbers are sample data.
          </p>
          <h2 className="font-display mt-10 text-2xl font-bold text-gray-900 dark:text-gray-100">
            What you can try
          </h2>
          <ul className="mt-4 list-disc space-y-2 ps-6">
            {FEATURES.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <h2 className="font-display mt-10 text-2xl font-bold text-gray-900 dark:text-gray-100">
            Contact
          </h2>
          <p className="mt-4">
            Need something similar? Email{" "}
            <a href="mailto:ahmed.osama.web@outlook.com" className={linkClass}>
              ahmed.osama.web@outlook.com
            </a>{" "}
            or see the code on{" "}
            <a
              href="https://github.com/Ahmed-Osama99/learnify"
              className={linkClass}
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </main>
    </>
  );
};

export default About;
