import { Router } from 'express';
import { CategoryController } from '../controllers/category.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();
const categoryController = new CategoryController();

// All category routes require authentication
router.use(authenticate);

/**
 * GET /api/categories
 * Get all categories (system + user custom)
 * Query params: type=income|expense (optional)
 */
router.get('/', categoryController.getCategories);

export default router;
