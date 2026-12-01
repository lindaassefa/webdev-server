import { v4 as uuidv4 } from "uuid";
import model from "./model";

const updatesOnly = (user) => {
  const { _id, __v, ...updates } = user;
  return updates;
};

export default function UsersDao() {
  const findAllUsers = () => model.find().lean();
  const findUserById = (userId) => model.findById(userId).lean();
  const findUserByUsername = (username) => model.findOne({ username }).lean();
  const findUserByCredentials = (username, password) =>
    model.findOne({ username, password }).lean();
  const findUsersByRole = (role) => model.find({ role }).lean();
  const findUsersByPartialName = (partialName) => {
    const regex = new RegExp(partialName, "i");
    return model.find({
      $or: [{ firstName: { $regex: regex } }, { lastName: { $regex: regex } }],
    }).lean();
  };
  const updateUser = (userId, user) =>
    model.updateOne({ _id: userId }, { $set: updatesOnly(user) });
  const deleteUser = (userId) => model.deleteOne({ _id: userId });
  const createUser = async (user) => {
    const { _id, ...rest } = user;
    const created = await model.create({ ...rest, _id: uuidv4() });
    return created.toObject();
  };
  return {
    createUser,
    findAllUsers,
    findUserById,
    findUserByUsername,
    findUserByCredentials,
    findUsersByRole,
    findUsersByPartialName,
    updateUser,
    deleteUser,
  };
}
