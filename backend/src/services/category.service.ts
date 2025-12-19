import { CategoryRepository } from '../repositories/category.repository';
import { Category } from '@prisma/client';

/**
 * Category Service - Business Logic Layer
 */
export class CategoryService {
  private categoryRepository: CategoryRepository;

  constructor() {
    this.categoryRepository = new CategoryRepository();
  }

  /**
   * Get all categories for user
   * Includes both system categories and user's custom categories
   */
  async getCategories(
    userId: number,
    type?: 'income' | 'expense'
  ): Promise<Category[]> {
    return await this.categoryRepository.findAllCategories(userId, type);
  }

  /**
   * Get system categories only
   */
  async getSystemCategories(type?: 'income' | 'expense'): Promise<Category[]> {
    return await this.categoryRepository.findSystemCategories(type);
  }

  /**
   * Validate if category exists and is accessible by user
   */
  async validateCategory(categoryId: number, userId: number): Promise<boolean> {
    const category = await this.categoryRepository.findById(categoryId);

    if (!category) {
      return false;
    }

    // System category is accessible to all users
    if (category.isSystem) {
      return true;
    }

    // Custom category must belong to the user
    return category.userId === userId;
  }
}
