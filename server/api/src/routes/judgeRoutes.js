import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import validateMiddleware from '../middleware/validateMiddleware.js';
import judgeController from '../controllers/judgeController.js';
import { executeRules, statusParams } from '../validators/judgeValidator.js';

const router = express.Router();

router.post('/execute', authMiddleware, executeRules, validateMiddleware, judgeController.executeCode);
router.get('/status/:token', authMiddleware, statusParams, validateMiddleware, judgeController.getSubmissionStatus);
router.get('/history', authMiddleware, judgeController.getExecutionHistory);

export default router;
