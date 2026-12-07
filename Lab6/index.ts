import mongoose from "mongoose";
import model from "./model";

export default function Lab6(app) {
  const readStatus = (req, res) => {
    const readyState = mongoose.connection.readyState;
    const labels = ["disconnected", "connected", "connecting", "disconnecting"];
    res.json({
      status: labels[readyState] || "unknown",
      readyState,
      database: mongoose.connection.name || "",
      mongo: readyState === 1,
      connected: readyState === 1,
    });
  };
  app.get("/api/lab6/connection", readStatus);
  app.get("/lab6/status", readStatus);

  const findTodos = async (req, res) => {
    const filter = req.query.completed === "true" ? { completed: true } : {};
    const todos = await model.find(filter).lean();
    res.json(todos);
  };
  const findTodoById = async (req, res) => {
    const todo = await model.findById(req.params.id).lean();
    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }
    res.json(todo);
  };
  const createTodo = async (req, res) => {
    const todo = await model.create({
      title: req.body.title || "New Todo",
      description: req.body.description || "",
      completed: Boolean(req.body.completed),
    });
    res.json(todo);
  };
  const updateTodo = async (req, res) => {
    const todo = await model.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }
    res.json(todo);
  };
  const deleteTodo = async (req, res) => {
    const todo = await model.findByIdAndDelete(req.params.id);
    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }
    res.json(todo);
  };

  app.get("/api/lab6/todos", findTodos);
  app.get("/lab6/todos", findTodos);
  app.get("/api/lab6/todos/:id", findTodoById);
  app.get("/lab6/todos/:id", findTodoById);
  app.post("/api/lab6/todos", createTodo);
  app.post("/lab6/todos", createTodo);
  app.put("/api/lab6/todos/:id", updateTodo);
  app.put("/lab6/todos/:id", updateTodo);
  app.delete("/api/lab6/todos/:id", deleteTodo);
  app.delete("/lab6/todos/:id", deleteTodo);
}
