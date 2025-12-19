import prisma from '../config/database';
import { Category } from '@prisma/client';

/**
 * Category Repository - Data Access Layer
 */
export class CategoryRepository {
  /**
   * Get all system categories (预设分类)
   */
  async findSystemCategories(type?: 'income' | 'expense'): Promise<Category[]> {
    return await prisma.category.findMany({
      where: {
        isSystem: true,
        ...(type && { type }),
      },
      orderBy: {
        id: 'asc',
      },
    });
  }

  /**
   * Get user custom categories
   */
  async findUserCategories(userId: number, type?: 'income' | 'expense'): Promise<Category[]> {
    return await prisma.category.findMany({
      where: {
        userId,
        ...(type && { type }),
      },
      orderBy: {
        id: 'asc',
      },
    });
  }

  /**
   * Get all categories (system + user custom)
   */
  async findAllCategories(userId: number, type?: 'income' | 'expense'): Promise<Category[]> {
    return await prisma.category.findMany({
      where: {
        OR: [
          { isSystem: true },
          { userId },
        ],
        ...(type && { type }),
      },
      orderBy: [
        { isSystem: 'desc' }, // System categories first
        { id: 'asc' },
      ],
    });
  }

  /**
   * Find category by ID
   */
  async findById(id: number): Promise<Category | null> {
    return await prisma.category.findUnique({
      where: { id },
    });
  }
}
