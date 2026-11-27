import { v4 as uuidv4 } from "uuid";

export default function EnrollmentsDao(db) {
  function enrollUserInCourse(userId, courseId) {
    const already = db.enrollments.some(
      (enrollment) =>
        enrollment.user === userId && enrollment.course === courseId,
    );
    if (already) return;
    db.enrollments.push({ _id: uuidv4(), user: userId, course: courseId });
  }
  // on your own
  function unenrollUserFromCourse(userId, courseId) {
    db.enrollments = db.enrollments.filter(
      (enrollment) =>
        !(enrollment.user === userId && enrollment.course === courseId),
    );
  }
  return { enrollUserInCourse, unenrollUserFromCourse };
}
