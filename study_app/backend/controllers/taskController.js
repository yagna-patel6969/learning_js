import Task from '../models/Task.js';
import { awardTaskCompletionXP } from './gamificationController.js';

// Get user tasks
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new task
export const createTask = async (req, res) => {
  try {
    const { title, description, priority, deadline, estimatedTimeMinutes } = req.body;
    
    const task = new Task({
      user: req.user.id,
      title,
      description,
      priority,
      deadline,
      estimatedTimeMinutes
    });

    const createdTask = await task.save();
    res.status(201).json(createdTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update task
export const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (task && task.user.toString() === req.user.id) {
      task.title = req.body.title || task.title;
      task.description = req.body.description || task.description;
      task.priority = req.body.priority || task.priority;
      task.status = req.body.status || task.status;
      task.deadline = req.body.deadline || task.deadline;

      let xpResult = null;
      // Award XP when newly completed
      if (req.body.status === 'completed' && task.status === 'completed') {
         xpResult = await awardTaskCompletionXP(req.user.id, task.priority);
      }

      const updatedTask = await task.save();
      res.json({ updatedTask, xpResult });
    } else {
      res.status(404).json({ message: 'Task not found or unauthorized' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete task
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (task && task.user.toString() === req.user.id) {
      await task.deleteOne();
      res.json({ message: 'Task removed' });
    } else {
      res.status(404).json({ message: 'Task not found or unauthorized' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
