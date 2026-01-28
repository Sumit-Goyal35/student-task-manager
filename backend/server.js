import express from "express";
import fs from "fs";
import path from "path";
import cors from "cors";
import { fileURLToPath } from "url";

const app = express();
const PORT = 5000;

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());

// Middleware to parse JSON
app.use(express.json());

// Path to tasks.json
const tasksFilePath = path.join(__dirname, "tasks.json");

// Helper function to read tasks
function readTasks() {
  const data = fs.readFileSync(tasksFilePath, "utf-8");
  return JSON.parse(data);
}

// Helper function to write tasks
function writeTasks(tasks) {
  fs.writeFileSync(tasksFilePath, JSON.stringify(tasks, null, 2));
}

// GET API - List all tasks
app.get("/tasks", (req, res) => {
  try {
    const tasks = readTasks();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Error reading tasks" });
  }
});

// POST API - Add new task
app.post("/add-task", (req, res) => {
  try {
    const { task } = req.body;

    if (!task) {
      return res.status(400).json({ message: "Task is required" });
    }

    const tasks = readTasks();

    tasks.push({
      id: Date.now(),
      task: task,
    });

    writeTasks(tasks);

    res.json({ message: "Task added successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error saving task" });
  }
});

// DELETE API - Remove task by id
app.delete("/delete-task/:id", (req, res) => {
  try {
    const taskId = Number(req.params.id);

    let tasks = readTasks();

    tasks = tasks.filter((t) => t.id !== taskId);

    writeTasks(tasks);

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting task" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
