import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required for a task."],
        trim: true,
    },
});

export default taskSchema;
