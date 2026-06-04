import express from 'express';
import battleController from '../controllers/battleController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import validateMiddleware from '../middleware/validateMiddleware.js';
import { battleIdParam, createBattleRules } from '../validators/battleValidator.js';

const router = express.Router();

router.get('/', battleController.getBattles);
router.get('/:battleId', battleIdParam, validateMiddleware, battleController.getBattle);
router.post('/', authMiddleware, createBattleRules, validateMiddleware, battleController.createBattle);
router.post('/:battleId/join', authMiddleware, battleIdParam, validateMiddleware, battleController.joinBattle);

export default router;
