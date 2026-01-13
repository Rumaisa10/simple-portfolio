import { getallBlogs } from "@/app/query/blogquery";
import BlogCard from "./BlogCard";

export default async function BlogList() {
  const blogs = await getallBlogs();

  return (
    <>
      <div>
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog}></BlogCard>
        ))}
      </div>
    </>
  );
}
