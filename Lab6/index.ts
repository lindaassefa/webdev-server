import mongoose from "mongoose";
import model from "./model";

export default function Lab6(app) {
  app.get("/api/lab6/connection", (req, res) => {
    const readyState = mongoose.connection.readyState;
    const labels = ["disconnected", "connected", "connecting", "disconnecting"];
    res.json({
      status: labels[readyState] || "unknown",
      readyState,
      database: mongoose.connection.name || "",
    });
  });

  app.get("/api/lab6/todos", async (req, res) => {
    const filter = req.query.completed === "true" ? { completed: true } : {};
    const todos = await model.find(filter).lean();
    res.json(todos);
  });
  app.post("/api/lab6/todos", async (req, res) => {
    const todo = await model.create({
      title: req.body.title || "New Todo",
      description: req.body.description || "",
      completed: Boolean(req.body.completed),
    });
    res.json(todo);
  });
  app.put("/api/lab6/todos/:id", async (req, res) => {
    const todo = await model.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }
    res.json(todo);
  });
  app.delete("/api/lab6/todos/:id", async (req, res) => {
    const todo = await model.findByIdAndDelete(req.params.id);
    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }
    res.json(todo);
  });
}
