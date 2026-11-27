import AssignmentsDao from "./dao";

// on your own
export default function AssignmentRoutes(app, db) {
  const dao = AssignmentsDao(db);
  const findAssignmentsForCourse = (req, res) => {
    res.json(dao.findAssignmentsForCourse(req.params.courseId));
  };
  const findAssignmentById = (req, res) => {
    res.json(dao.findAssignmentById(req.params.assignmentId));
  };
  const createAssignmentForCourse = (req, res) => {
    const assignment = { ...req.body, course: req.params.courseId };
    res.json(dao.createAssignment(assignment));
  };
  const updateAssignment = (req, res) => {
    res.json(dao.updateAssignment(req.params.assignmentId, req.body));
  };
  const deleteAssignment = (req, res) => {
    dao.deleteAssignment(req.params.assignmentId);
    res.sendStatus(200);
  };
  app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
  app.post("/api/courses/:courseId/assignments", createAssignmentForCourse);
  app.get("/api/assignments/:assignmentId", findAssignmentById);
  app.put("/api/assignments/:assignmentId", updateAssignment);
  app.delete("/api/assignments/:assignmentId", deleteAssignment);
}
