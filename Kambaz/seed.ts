import mongoose from "mongoose";
import db from "./Database/index";
import UserModel from "./Users/model";
import CourseModel from "./Courses/model";
import ModuleModel from "./Modules/model";
import AssignmentModel from "./Assignments/model";
import EnrollmentModel from "./Enrollments/model";

export default async function seed() {
  if (mongoose.connection.readyState !== 1) return;
  const count = await UserModel.countDocuments();
  if (count > 0) return;
  await CourseModel.insertMany(db.courses);
  await ModuleModel.insertMany(db.modules);
  await AssignmentModel.insertMany(db.assignments);
  await EnrollmentModel.insertMany(db.enrollments);
  try {
    await UserModel.insertMany(db.users, { ordered: false });
  } catch {
    // the sample file lists nick_fury twice
  }
  await UserModel.updateOne({ username: "nick_fury" }, { $set: { role: "ADMIN" } });
}
