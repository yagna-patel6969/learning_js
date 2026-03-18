import Task from '../models/Task.js';
import User from '../models/User.js';

export const inviteToGroupTask = async (req, res) => {
  try {
    const { taskId, usernameToInvite } = req.body;
    
    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    
    // Check if user owns task
    if (task.user.toString() !== req.user.id) {
       return res.status(403).json({ message: 'Not authorized to invite to this task' });
    }

    const userToInvite = await User.findOne({ username: usernameToInvite });
    if (!userToInvite) return res.status(404).json({ message: 'User not found' });

    if (!task.groupMembers.includes(userToInvite._id)) {
      task.groupMembers.push(userToInvite._id);
      await task.save();
    }
    
    res.json({ message: 'User invited successfully', task });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
