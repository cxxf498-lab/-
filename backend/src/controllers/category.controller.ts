import { Request, Response } from 'express';
import { CategoryService } from '../services/category.service';

/**
 * Category Controller - Request Handler Layer
 */
export class CategoryController {
  private categoryService: CategoryService;

  constructor() {
    this.categoryService = new CategoryService();
  }

  /**
   * Get Categories Handler
   * GET /api/categories?type=income|expense
   */
  getCategories = async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = req.user!.userId;
      const type = req.query.type as 'income' | 'expense' | undefined;

      // Validate type parameter
      if (type && type !== 'income' && type !== 'expense') {
        res.status(400).json({
          success: false,
          message: 'Type must be either "income" or "expense"',
        });
        return;
      }

      const categories = await this.categoryService.getCategories(userId, type);

      res.status(200).json({
        success: true,
        message: 'Categories retrieved successfully',
        data: categories,
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({
          success: false,
          message: error.message,
        });
      } else {
        res.status(500).json({
          success: false,
          message: 'Internal server error',
        });
      }
    }
  };
}
