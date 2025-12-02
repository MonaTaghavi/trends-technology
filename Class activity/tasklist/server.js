import express from "express";

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// In-memory task list
let tasks = [];
let nextId = 1;

// --- Routes ---

// 1. Get all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// 1.5. Get a single task by id
app.get("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const task = tasks.find(t => t.id === parseInt(id));
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

// 2. Add a new task
app.post("/tasks", (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const newTask = { id: nextId++, title, completed: false };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// 3. Update task (mark complete or edit title)
app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  const task = tasks.find(t => t.id === parseInt(id));
  if (!task) return res.status(404).json({ error: "Task not found" });

  if (title !== undefined) task.title = title;
  if (completed !== undefined) task.completed = completed;

  res.json(task);
});

// 4. Delete a task
app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const index = tasks.findIndex(t => t.id === parseInt(id));

  if (index === -1) return res.status(404).json({ error: "Task not found" });

  tasks.splice(index, 1);
  res.json({ message: "Task deleted" });
});

// --- Start the server ---
app.listen(PORT, () => {
  console.log(`✅ Task Manager API running on http://localhost:${PORT}`);
});
