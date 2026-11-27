import CoursesDao from "./dao";
import EnrollmentsDao from "../Enrollments/dao";

export default function CourseRoutes(app, db) {
  const dao = CoursesDao(db);
  const enrollmentsDao = EnrollmentsDao(db);

  const findAllCourses = (req, res) => {
    res.json(dao.findAllCourses());
  };
  const findCourseById = (req, res) => {
    res.json(dao.findCourseById(req.params.courseId));
  };
  const findCoursesForEnrolledUser = (req, res) => {
    let { userId } = req.params;
    if (userId === "current") {
      const currentUser = req.session.currentUser;
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      userId = currentUser._id;
    }
    res.json(dao.findCoursesForEnrolledUser(userId));
  };
  const createCourse = (req, res) => {
    const newCourse = dao.createCourse(req.body);
    res.json(newCourse);
  };
  const createCourseForCurrentUser = (req, res) => {
    const currentUser = req.session.currentUser;
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const newCourse = dao.createCourse(req.body);
    enrollmentsDao.enrollUserInCourse(currentUser._id, newCourse._id);
    res.json(newCourse);
  };
  const updateCourse = (req, res) => {
    const { courseId } = req.params;
    const course = dao.updateCourse(courseId, req.body);
    res.json(course);
  };
  const deleteCourse = (req, res) => {
    dao.deleteCourse(req.params.courseId);
    res.sendStatus(200);
  };
  // on your own
  const enroll = (req, res) => {
    const { uid, cid } = req.params;
    const userId = uid === "current" ? req.session.currentUser?._id : uid;
    if (!userId) {
      res.sendStatus(401);
      return;
    }
    enrollmentsDao.enrollUserInCourse(userId, cid);
    res.sendStatus(200);
  };
  const unenroll = (req, res) => {
    const { uid, cid } = req.params;
    const userId = uid === "current" ? req.session.currentUser?._id : uid;
    if (!userId) {
      res.sendStatus(401);
      return;
    }
    enrollmentsDao.unenrollUserFromCourse(userId, cid);
    res.sendStatus(200);
  };

  app.get("/api/courses", findAllCourses);
  app.post("/api/courses", createCourse);
  app.get("/api/users/:userId/courses", findCoursesForEnrolledUser);
  app.post("/api/users/current/courses", createCourseForCurrentUser);
  app.post("/api/users/:uid/courses/:cid", enroll);
  app.delete("/api/users/:uid/courses/:cid", unenroll);
  app.get("/api/courses/:courseId", findCourseById);
  app.put("/api/courses/:courseId", updateCourse);
  app.delete("/api/courses/:courseId", deleteCourse);
}
