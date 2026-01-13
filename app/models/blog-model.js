import mongoose, { Schema } from "mongoose";

const BlogSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  published: {
    type: Boolean,
    default: true,
  },
});
const Blog = mongoose.models.Blog || mongoose.model("Blog", BlogSchema);
export default Blog;
