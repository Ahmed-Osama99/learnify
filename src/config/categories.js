import {
  faMobileScreen,
  faSwatchbook,
  faSignal,
  faCode,
  faServer,
  faDatabase,
  faCloud,
  faCodeBranch,
} from "@fortawesome/free-solid-svg-icons";

// titles must match the "category" values in public/data/courses.json
export const CATEGORIES = [
  {
    id: "cat-web",
    icon: faCode,
    title: "Web Development",
    styleClass: "cat-web",
    desc: "Build modern websites and web applications",
  },
  {
    id: "cat-data-science",
    icon: faSignal,
    title: "Data Science",
    styleClass: "cat-data",
    desc: "Analyze data and build ML models",
  },
  {
    id: "cat-uiux-design",
    icon: faSwatchbook,
    title: "UI/UX Design",
    styleClass: "cat-uiux",
    desc: "Create beautiful user experiences",
  },
  {
    id: "cat-cloud",
    icon: faCloud,
    title: "Cloud & DevOps",
    styleClass: "cat-cloud",
    desc: "AWS, Docker, Kubernetes and Linux",
  },
  {
    id: "cat-backend",
    icon: faServer,
    title: "Backend Development",
    styleClass: "cat-business",
    desc: "Build APIs with Node.js and GraphQL",
  },
  {
    id: "cat-mobile-dev",
    icon: faMobileScreen,
    title: "Mobile Development",
    styleClass: "cat-mobile",
    desc: "Build iOS and Android apps",
  },
  {
    id: "cat-database",
    icon: faDatabase,
    title: "Database",
    styleClass: "cat-market",
    desc: "Design databases and write SQL",
  },
  {
    id: "cat-dev-tools",
    icon: faCodeBranch,
    title: "Developer Tools",
    styleClass: "cat-photo",
    desc: "Work better with Git and GitHub",
  },
];
