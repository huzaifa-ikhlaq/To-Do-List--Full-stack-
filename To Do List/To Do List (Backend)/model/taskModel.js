import mongoose from "mongoose";
import taskSchema from "../schema/taskSchema.js";

const taskModel = mongoose.model("task", taskSchema);

export default taskModel;