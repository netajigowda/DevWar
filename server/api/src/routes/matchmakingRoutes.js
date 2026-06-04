import express from 'express';
import matchmakingController from '../controllers/matchmakingController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import validateMiddleware from '../middleware/validateMiddleware.js';
import { joinQueueRules } from '../validators/matchmakingValidator.js';

const router = express.Router();

router.post('/join', authMiddleware, joinQueueRules, validateMiddleware, matchmakingController.joinQueue);

router.post('/leave', authMiddleware, matchmakingController.leaveQueue);
router.get('/status', authMiddleware, matchmakingController.getQueueStatus);

export default router;
