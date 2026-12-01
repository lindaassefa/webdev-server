import model from "./model";

export default function EnrollmentsDao() {
  async function findCoursesForUser(userId) {
    const enrollments = await model.find({ user: userId }).populate("course").lean();
    return enrollments.map((enrollment) => enrollment.course).filter(Boolean);
  }
  // on your own
  async function findUsersForCourse(courseId) {
    const enrollments = await model.find({ course: courseId }).populate("user").lean();
    return enrollments.map((enrollment) => enrollment.user).filter(Boolean);
  }
  function unenrollAllUsersFromCourse(courseId) {
    return model.deleteMany({ course: courseId });
  }
  // on your own
  async function enrollUserInCourse(userId, courseId) {
    const existing = await model.findOne({ user: userId, course: courseId }).lean();
    if (existing) return existing;
    const created = await model.create({
      user: userId,
      course: courseId,
      _id: `${userId}-${courseId}`,
    });
    return created.toObject();
  }
  // on your own
  function unenrollUserFromCourse(userId, courseId) {
    return model.deleteOne({ user: userId, course: courseId });
  }
  return {
    findCoursesForUser,
    findUsersForCourse,
    unenrollAllUsersFromCourse,
    enrollUserInCourse,
    unenrollUserFromCourse,
  };
}
