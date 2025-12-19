import { PrismaClient, Admin } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Admin Repository - Data Access Layer
 */
export class AdminRepository {
  /**
   * Find admin by username
   */
  async findByUsername(username: string): Promise<Admin | null> {
    return await prisma.admin.findUnique({
      where: { username },
    });
  }

  /**
   * Find admin by ID
   */
  async findById(id: number): Promise<Admin | null> {
    return await prisma.admin.findUnique({
      where: { id },
    });
  }

  /**
   * Create new admin
   */
  async create(data: {
    username: string;
    password: string;
    nickname?: string;
  }): Promise<Admin> {
    return await prisma.admin.create({
      data,
    });
  }

  /**
   * Update admin
   */
  async update(
    id: number,
    data: {
      password?: string;
      nickname?: string;
    }
  ): Promise<Admin> {
    return await prisma.admin.update({
      where: { id },
      data,
    });
  }

  /**
   * Delete admin
   */
  async delete(id: number): Promise<void> {
    await prisma.admin.delete({
      where: { id },
    });
  }

  /**
   * Get all admins
   */
  async findAll(): Promise<Admin[]> {
    return await prisma.admin.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }
}
