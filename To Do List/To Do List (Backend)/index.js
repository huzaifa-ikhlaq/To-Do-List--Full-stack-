import express from "express";
import mongoose from "mongoose";
import cors from "cors"; // 👈 allows frontend to talk to backend
import taskModel from "./model/taskModel.js";

const app = express();
const port = process.env.PORT || 2009;

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/ToDoList")
    .then(() => console.log("✅ MongoDB connected successfully"))
    .catch((err) => console.error("❌ MongoDB connection failed:", err));

// Routes

//  Get all tasks
app.get("/tasks", async (req, res) => {
    try {
        const task = await taskModel.find();
        res.json(task)
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch tasks" });
    }
});

//  Add new task
app.post("/tasks", async (req, res) => {
    try {
        const { title } = req.body;
        const newTask = await taskModel.create({ title })
        await newTask.save();
        res.status(201).json(newTask);
    } catch (err) {
        res.status(400).json({ error: "Failed to add task" });
    }
});

//  Delete a task
app.delete("/tasks/:id", async (req, res) => {
    try {
        await taskModel.findByIdAndDelete(req.params.id);
        res.json({ message: "Task deleted successfully" });
    } catch (err) {
        res.status(400).json({ error: "Failed to delete task" });
    }
});

app.listen(port, () => {
    console.log("🚀 Server is running on port 2009");
});
