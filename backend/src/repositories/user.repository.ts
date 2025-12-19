import prisma from '../config/database';
import { User } from '@prisma/client';

/**
 * User Repository - Data Access Layer
 */
export class UserRepository {
  /**
   * Find user by phone
   */
  async findByPhone(phone: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { phone },
    });
  }

  /**
   * Find user by email
   */
  async findByEmail(email: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { email },
    });
  }

  /**
   * Find user by ID
   */
  async findById(id: number): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { id },
    });
  }

  /**
   * Create new user
   */
  async create(data: {
    phone?: string;
    email?: string;
    password: string;
    nickname?: string;
  }): Promise<User> {
    return await prisma.user.create({
      data,
    });
  }

  /**
   * Update user information
   */
  async update(id: number, data: Partial<User>): Promise<User> {
    return await prisma.user.update({
      where: { id },
      data,
    });
  }

  /**
   * Get all users with pagination
   */
  async findAll(options: {
    page?: number;
    pageSize?: number;
    status?: number;
  }): Promise<{ users: User[]; total: number }> {
    const { page = 1, pageSize = 20, status } = options;
    const skip = (page - 1) * pageSize;

    const where = status !== undefined ? { status } : {};

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.count({ where }),
    ]);

    return { users, total };
  }

  /**
   * Update user status (enable/disable)
   */
  async updateStatus(id: number, status: number): Promise<User> {
    return await prisma.user.update({
      where: { id },
      data: { status },
    });
  }

  /**
   * Delete user
   */
  async delete(id: number): Promise<void> {
    await prisma.user.delete({
      where: { id },
    });
  }

  /**
   * Get user statistics
   */
  async getStatistics(): Promise<{
    totalUsers: number;
    activeUsers: number;
    disabledUsers: number;
  }> {
    const [totalUsers, activeUsers, disabledUsers] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { status: 1 } }),
      prisma.user.count({ where: { status: 0 } }),
    ]);

    return {
      totalUsers,
      activeUsers,
      disabledUsers,
    };
  }
}
