import express from 'express';
import { summarizeNotes, solveDoubt, enrichTopic, autoScheduleTasks } from '../controllers/aiController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/summarize', protect, summarizeNotes);
router.post('/doubt', protect, solveDoubt);
router.post('/enrich', protect, enrichTopic);
router.post('/schedule', protect, autoScheduleTasks);

export default router;
