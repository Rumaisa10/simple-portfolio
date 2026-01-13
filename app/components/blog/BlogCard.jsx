import Link from "next/link";

export default function BlogCard({ blog }) {
  return (
    <div className="border rounded-lg p-6 hover:shadow-lg transition">
      <h2 className="text-xl font-semibold mb-3">{blog.title}</h2>

      <p className="text-gray-600 mb-4">{blog.content}</p>

      <Link href="/blog" className="text-blue-600 font-medium hover:underline">
        Read more →
      </Link>
    </div>
  );
}
