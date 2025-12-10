const Task = require('../models/Task');

// GET all tasks (user sees only tasks of teams they belong to)
exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find().populate('assignedTo', 'name email').populate('team', 'name');
        res.json({ success: true, tasks });
    } catch {
        res.status(500).json({ success: false, message: "Failed to fetch tasks" });
    }
};

// GET single task
exports.getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id)
            .populate('assignedTo', 'name email')
            .populate('team', 'name');

        if (!task) return res.status(404).json({ success: false, message: "Task not found" });

        res.json({ success: true, task });
    } catch {
        res.status(500).json({ success: false, message: "Invalid Task ID" });
    }
};

// CREATE
exports.createTask = async (req, res) => {
    try {
        const task = new Task({
            ...req.body,
            createdBy: req.user.id
        });

        await task.save();
        res.status(201).json({ success: true, task });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// UPDATE
exports.updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if (!task) return res.status(404).json({ success: false, message: "Task not found" });

        res.json({ success: true, task });
    } catch {
        res.status(400).json({ success: false, message: "Update failed" });
    }
};

// DELETE
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) return res.status(404).json({ success: false, message: "Task not found" });

        res.json({ success: true, message: "Task deleted" });
    } catch {
        res.status(400).json({ success: false, message: "Deletion failed" });
    }
};
