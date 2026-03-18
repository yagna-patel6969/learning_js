import User from '../models/User.js';

// Calculate Level based on XP
const calculateLevel = (xp) => {
  return Math.floor(xp / 100) + 1; // 100 XP per level for simplicity
};

export const awardTaskCompletionXP = async (userId, taskPriority) => {
  try {
    const user = await User.findById(userId);
    if (!user) return;

    let xpGained = 10;
    if (taskPriority === 'low') xpGained = 10;
    if (taskPriority === 'medium') xpGained = 20;
    if (taskPriority === 'high') xpGained = 50;
    if (taskPriority === 'urgent') xpGained = 100;

    user.xp += xpGained;
    
    const previousLevel = user.level;
    user.level = calculateLevel(user.xp);

    // simple streak logic
    user.streaks.current += 1;
    if (user.streaks.current > user.streaks.highest) {
      user.streaks.highest = user.streaks.current;
    }

    await user.save();
    return { xpGained, currentXp: user.xp, levelUp: user.level > previousLevel };
  } catch (error) {
    console.error('Error awarding XP:', error.message);
  }
};

export const getLeaderboard = async (req, res) => {
  try {
    // Sort users by XP descending
    const topUsers = await User.find({})
      .sort({ xp: -1 })
      .limit(50)
      .select('username xp level badges');

    res.json(topUsers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
