import { apiGet } from "./apiClient";
// GET ALL Courses
export const getAllCourses = async () => {
  return apiGet("courses");
};

export const getCourseById = async (id) => {
  const data = await getAllCourses();
  return data.find((c) => c.id === id);
};

export const getMostEnrolledCourses = async () => {
  const data = await getAllCourses();
  const bestCourses = data.sort((a, b) => b.enrolled - a.enrolled);
  return bestCourses.slice(0, 4); // most 4 courses get enrolled
};

export const countByCategory = (courses) => {
  const map = new Map();
  for (const course of courses) {
    map.set(course.category, (map.get(course.category) || 0) + 1);
  }
  return Array.from(map.entries(), ([name, count]) => ({ name, count })).sort(
    (a, b) => b.count - a.count,
  );
};

export const getAllCategories = async () =>
  countByCategory(await getAllCourses());
