import { v4 as uuidv4 } from "uuid";
import model from "./model";

// on your own
const updatesOnly = (assignment) => {
  const { _id, __v, ...updates } = assignment;
  return updates;
};

export default function AssignmentsDao() {
  function findAssignmentsForCourse(courseId) {
    return model.find({ course: courseId }).lean();
  }
  function findAssignmentById(assignmentId) {
    return model.findById(assignmentId).lean();
  }
  async function createAssignment(assignment) {
    const { _id, ...rest } = assignment;
    const created = await model.create({ ...rest, _id: uuidv4() });
    return created.toObject();
  }
  async function updateAssignment(assignmentId, assignmentUpdates) {
    await model.updateOne(
      { _id: assignmentId },
      { $set: updatesOnly(assignmentUpdates) },
    );
    return model.findById(assignmentId).lean();
  }
  function deleteAssignment(assignmentId) {
    return model.deleteOne({ _id: assignmentId });
  }
  return {
    findAssignmentsForCourse,
    findAssignmentById,
    createAssignment,
    updateAssignment,
    deleteAssignment,
  };
}
