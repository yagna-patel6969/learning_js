import express from 'express';
import { getLeaderboard } from '../controllers/gamificationController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/leaderboard', protect, getLeaderboard);

export default router;
