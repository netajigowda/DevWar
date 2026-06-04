import express from 'express';
import authController from '../controllers/authController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import validateMiddleware from '../middleware/validateMiddleware.js';
import { loginRules, registerRules } from '../validators/authValidator.js';

const router = express.Router();

router.post('/register', registerRules, validateMiddleware, authController.register);

router.post('/login', loginRules, validateMiddleware, authController.login);

router.get('/profile', authMiddleware, authController.profile);

export default router;
