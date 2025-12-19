import { AdminRepository } from '../repositories/admin.repository';
import { hashPassword, comparePassword } from '../utils/hash.util';
import { generateToken } from '../utils/jwt.util';

/**
 * Admin Login DTO
 */
export interface AdminLoginDto {
  username: string;
  password: string;
}

/**
 * Admin Auth Response DTO
 */
export interface AdminAuthResponse {
  token: string;
  admin: {
    id: number;
    username: string;
    nickname?: string;
  };
}

/**
 * Admin Service - Business Logic Layer
 */
export class AdminService {
  private adminRepository: AdminRepository;

  constructor() {
    this.adminRepository = new AdminRepository();
  }

  /**
   * Admin Login
   */
  async login(data: AdminLoginDto): Promise<AdminAuthResponse> {
    const { username, password } = data;

    // Find admin by username
    const admin = await this.adminRepository.findByUsername(username);

    // Admin not found
    if (!admin) {
      throw new Error('Invalid username or password');
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, admin.password);
    if (!isPasswordValid) {
      throw new Error('Invalid username or password');
    }

    // Generate JWT token with admin type
    const token = generateToken({ userId: admin.id, type: 'admin' });

    // Return response (exclude password)
    return {
      token,
      admin: {
        id: admin.id,
        username: admin.username,
        nickname: admin.nickname || undefined,
      },
    };
  }

  /**
   * Get admin by ID (for token verification)
   */
  async getAdminById(id: number) {
    const admin = await this.adminRepository.findById(id);
    if (!admin) {
      throw new Error('Admin not found');
    }

    return {
      id: admin.id,
      username: admin.username,
      nickname: admin.nickname || undefined,
    };
  }

  /**
   * Create initial admin (for setup)
   */
  async createAdmin(data: {
    username: string;
    password: string;
    nickname?: string;
  }) {
    // Check if username already exists
    const existingAdmin = await this.adminRepository.findByUsername(data.username);
    if (existingAdmin) {
      throw new Error('Username already exists');
    }

    // Hash password
    const hashedPassword = await hashPassword(data.password);

    // Create admin
    const admin = await this.adminRepository.create({
      username: data.username,
      password: hashedPassword,
      nickname: data.nickname,
    });

    return {
      id: admin.id,
      username: admin.username,
      nickname: admin.nickname || undefined,
    };
  }

  /**
   * Update admin profile
   */
  async updateProfile(
    adminId: number,
    data: { nickname?: string }
  ) {
    // Update admin profile
    const admin = await this.adminRepository.update(adminId, data);

    return {
      id: admin.id,
      username: admin.username,
      nickname: admin.nickname || undefined,
    };
  }

  /**
   * Change admin password
   */
  async changePassword(
    adminId: number,
    oldPassword: string,
    newPassword: string
  ) {
    // Get current admin
    const admin = await this.adminRepository.findById(adminId);
    if (!admin) {
      throw new Error('Admin not found');
    }

    // Verify old password
    const isPasswordValid = await comparePassword(oldPassword, admin.password);
    if (!isPasswordValid) {
      throw new Error('Invalid old password');
    }

    // Hash new password
    const hashedPassword = await hashPassword(newPassword);

    // Update password
    await this.adminRepository.update(adminId, { password: hashedPassword });

    return { success: true };
  }
}
