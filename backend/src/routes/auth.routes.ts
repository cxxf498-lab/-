import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';

const router = Router();
const authController = new AuthController();

/**
 * POST /api/auth/register
 * User registration
 */
router.post('/register', authController.register);

/**
 * POST /api/auth/login
 * User login
 */
router.post('/login', authController.login);

export default router;
