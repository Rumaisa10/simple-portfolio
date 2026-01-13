import Link from "next/link";
export default function CourseCard({ course }) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 duration-300 p-9 flex flex-col">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        {course.title}
      </h2>

      <p className="text-gray-700 dark:text-gray-300 mb-3 grow">
        {course.description.length > 100
          ? course.description.slice(0, 100) + "..."
          : course.description}
      </p>

      <div className="flex justify-between text-gray-500 text-sm mb-3">
        <span>{course.class}</span>
        <span>{course.subject}</span>
        <span>Chapter {course.chapter}</span>
      </div>

      <Link
        href={`/courses/${course.title}`}
        className="mt-auto inline-block bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg text-center transition"
      >
        View Course →
      </Link>
    </div>
  );
}
