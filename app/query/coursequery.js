import Course from "../models/course-model";

export async function getAllCourses() {
  const couses = await Course.find().lean();
  return couses;
}
