import { v4 as uuidv4 } from "uuid";
import model from "./model";

const updatesOnly = (course) => {
  const { _id, __v, ...updates } = course;
  return updates;
};

export default function CoursesDao() {
  function findAllCourses() {
    return model.find().lean();
  }
  function findCourseById(courseId) {
    return model.findById(courseId).lean();
  }
  function createCourse(course) {
    const { _id, ...rest } = course;
    return model.create({ ...rest, _id: uuidv4() }).then((doc) => doc.toObject());
  }
  function deleteCourse(courseId) {
    return model.deleteOne({ _id: courseId });
  }
  async function updateCourse(courseId, courseUpdates) {
    await model.updateOne({ _id: courseId }, { $set: updatesOnly(courseUpdates) });
    return model.findById(courseId).lean();
  }
  return { findAllCourses, findCourseById, createCourse, deleteCourse, updateCourse };
}
