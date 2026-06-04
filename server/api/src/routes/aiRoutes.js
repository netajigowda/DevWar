import express from 'express'
import aiController from '../controllers/aiController.js'
import { aiAssistRules } from '../validators/aiValidator.js'
import validateMiddleware from '../middleware/validateMiddleware.js'
import authMiddleware from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/assist', authMiddleware, aiAssistRules, validateMiddleware, aiController.getAssistance)

export default router
