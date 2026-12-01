import ModulesDao from "./dao";

export default function ModuleRoutes(app) {
  const dao = ModulesDao();
  const findModulesForCourse = async (req, res) => {
    const modules = await dao.findModulesForCourse(req.params.courseId);
    res.json(modules);
  };
  const createModuleForCourse = async (req, res) => {
    const module = { ...req.body, course: req.params.courseId };
    const newModule = await dao.createModule(module);
    res.json(newModule);
  };
  const deleteModule = async (req, res) => {
    await dao.deleteModule(req.params.moduleId);
    res.sendStatus(200);
  };
  const updateModule = async (req, res) => {
    const module = await dao.updateModule(req.params.moduleId, req.body);
    res.json(module);
  };
  app.get("/api/courses/:courseId/modules", findModulesForCourse);
  app.post("/api/courses/:courseId/modules", createModuleForCourse);
  app.delete("/api/modules/:moduleId", deleteModule);
  app.put("/api/modules/:moduleId", updateModule);
}
