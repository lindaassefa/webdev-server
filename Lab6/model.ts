import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    completed: Boolean,
  },
  { collection: "lab6todos" },
);

const model = mongoose.model("Lab6TodoModel", todoSchema);
export default model;
