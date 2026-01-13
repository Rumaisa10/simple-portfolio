import Blog from "../models/blog-model";

export async function getallBlogs() {
  const blogs = Blog.find().lean();
  return blogs;
  console.log(blogs);
}
