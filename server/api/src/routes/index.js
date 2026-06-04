import express from 'express';
import authRoutes from './authRoutes.js';
import battleRoutes from './battleRoutes.js';
import matchmakingRoutes from './matchmakingRoutes.js';
import judgeRoutes from './judgeRoutes.js';
import aiRoutes from './aiRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/battles', battleRoutes);
router.use('/matchmaking', matchmakingRoutes);
router.use('/judge', judgeRoutes);
router.use('/ai', aiRoutes);

export default router;
