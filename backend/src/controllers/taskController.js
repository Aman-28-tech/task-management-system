const Task = require("../models/Task");

// @desc    Get tasks (Users see their own, Admins see all)
// @route   GET /api/v1/tasks
// @access  Private
const getTasks = async (req, res) => {
  try {
    let tasks;
    
    // If user is admin, fetch all tasks. Otherwise fetch only user's tasks
    if (req.user.role === "admin") {
      tasks = await Task.find().populate("createdBy", "name email");
    } else {
      tasks = await Task.find({ createdBy: req.user.id });
    }

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single task
// @route   GET /api/v1/tasks/:id
// @access  Private
const getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Ensure user owns the task OR is admin
    if ((!task.createdBy || task.createdBy.toString() !== req.user.id) && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to access this task" });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new task
// @route   POST /api/v1/tasks
// @access  Private
const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    const task = await Task.create({
      title,
      description,
      status,
      createdBy: req.user.id,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update task
// @route   PUT /api/v1/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Ensure user owns the task OR is admin
    if ((!task.createdBy || task.createdBy.toString() !== req.user.id) && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to update this task" });
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete task
// @route   DELETE /api/v1/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Admins can delete any task. Users can only delete their own.
    if ((!task.createdBy || task.createdBy.toString() !== req.user.id) && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to delete this task" });
    }

    await task.deleteOne();

    res.status(200).json({ id: req.params.id, message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
};
