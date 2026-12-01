import { v4 as uuidv4 } from "uuid";
import model from "./model";

const updatesOnly = (moduleUpdates) => {
  const { editing, _id, __v, ...updates } = moduleUpdates;
  return updates;
};

export default function ModulesDao() {
  function findModulesForCourse(courseId) {
    return model.find({ course: courseId }).lean();
  }
  async function createModule(module) {
    const { _id, ...rest } = module;
    const created = await model.create({ ...rest, _id: uuidv4() });
    return created.toObject();
  }
  function deleteModule(moduleId) {
    return model.deleteOne({ _id: moduleId });
  }
  async function updateModule(moduleId, moduleUpdates) {
    await model.updateOne({ _id: moduleId }, { $set: updatesOnly(moduleUpdates) });
    return model.findById(moduleId).lean();
  }
  return { findModulesForCourse, createModule, deleteModule, updateModule };
}
