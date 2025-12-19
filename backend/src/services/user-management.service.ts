import { UserRepository } from '../repositories/user.repository';
import { User } from '@prisma/client';

/**
 * User Query DTO
 */
export interface UserQueryDto {
  page?: number;
  pageSize?: number;
  status?: number;
}

/**
 * User Management Service - For Admin Operations
 */
export class UserManagementService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  /**
   * Get users list with pagination
   */
  async getUsers(query: UserQueryDto): Promise<{
    users: Array<{
      id: number;
      email: string | null;
      phone: string | null;
      nickname: string | null;
      status: number;
      createdAt: Date;
    }>;
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  }> {
    const page = query.page || 1;
    const pageSize = query.pageSize || 20;

    const { users, total } = await this.userRepository.findAll({
      page,
      pageSize,
      status: query.status,
    });

    // Exclude password from response
    const safeUsers = users.map((user) => ({
      id: user.id,
      email: user.email,
      phone: user.phone,
      nickname: user.nickname,
      status: user.status,
      createdAt: user.createdAt,
    }));

    return {
      users: safeUsers,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  }

  /**
   * Get user by ID
   */
  async getUserById(id: number): Promise<{
    id: number;
    email: string | null;
    phone: string | null;
    nickname: string | null;
    avatar: string | null;
    status: number;
    createdAt: Date;
    updatedAt: Date;
  }> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new Error('User not found');
    }

    // Exclude password
    return {
      id: user.id,
      email: user.email,
      phone: user.phone,
      nickname: user.nickname,
      avatar: user.avatar,
      status: user.status,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  /**
   * Update user status (enable/disable)
   */
  async updateUserStatus(id: number, status: number): Promise<void> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new Error('User not found');
    }

    if (status !== 0 && status !== 1) {
      throw new Error('Invalid status value. Must be 0 (disabled) or 1 (enabled)');
    }

    await this.userRepository.updateStatus(id, status);
  }

  /**
   * Delete user
   */
  async deleteUser(id: number): Promise<void> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new Error('User not found');
    }

    await this.userRepository.delete(id);
  }

  /**
   * Get user statistics
   */
  async getStatistics(): Promise<{
    totalUsers: number;
    activeUsers: number;
    disabledUsers: number;
  }> {
    return await this.userRepository.getStatistics();
  }
}
