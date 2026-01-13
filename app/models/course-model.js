import mongoose, { Schema } from "mongoose";

const CourseSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  class: {
    type: String,
    required: true,
  },
  subject: {
    type: String,
    required: true,
  },
  chapter: {
    type: Number,
    required: true,
  },
  description: { type: String },
  published: { type: Boolean, default: true },
});
const Course = mongoose.models.Course || mongoose.model("Course", CourseSchema);

export default Course;
