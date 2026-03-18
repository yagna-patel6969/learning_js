import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['pending', 'ongoing', 'completed', 'postponed'],
    default: 'pending'
  },
  deadline: {
    type: Date,
  },
  estimatedTimeMinutes: {
    type: Number,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  groupMembers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  aiGenerated: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

export default mongoose.model('Task', taskSchema);
