import AssignmentsDao from "./dao";

// on your own
export default function AssignmentRoutes(app) {
  const dao = AssignmentsDao();
  const findAssignmentsForCourse = async (req, res) => {
    const assignments = await dao.findAssignmentsForCourse(req.params.courseId);
    res.json(assignments);
  };
  const findAssignmentById = async (req, res) => {
    const assignment = await dao.findAssignmentById(req.params.assignmentId);
    res.json(assignment);
  };
  const createAssignmentForCourse = async (req, res) => {
    const assignment = { ...req.body, course: req.params.courseId };
    const created = await dao.createAssignment(assignment);
    res.json(created);
  };
  const updateAssignment = async (req, res) => {
    const assignment = await dao.updateAssignment(req.params.assignmentId, req.body);
    res.json(assignment);
  };
  const deleteAssignment = async (req, res) => {
    await dao.deleteAssignment(req.params.assignmentId);
    res.sendStatus(200);
  };
  app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
  app.post("/api/courses/:courseId/assignments", createAssignmentForCourse);
  app.get("/api/assignments/:assignmentId", findAssignmentById);
  app.put("/api/assignments/:assignmentId", updateAssignment);
  app.delete("/api/assignments/:assignmentId", deleteAssignment);
}
