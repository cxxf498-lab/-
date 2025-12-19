import { Request, Response } from 'express';
import { AdminService } from '../services/admin.service';
import {
  adminLoginSchema,
  updateProfileSchema,
  changePasswordSchema
} from '../validators/admin.validator';

/**
 * Admin Controller - Request Handler Layer
 */
export class AdminController {
  private adminService: AdminService;

  constructor() {
    this.adminService = new AdminService();
  }

  /**
   * Admin Login Handler
   * POST /api/admin/login
   */
  login = async (req: Request, res: Response): Promise<void> => {
    try {
      // Validate request body
      const { error, value } = adminLoginSchema.validate(req.body);
      if (error) {
        res.status(400).json({
          success: false,
          message: error.details[0].message,
        });
        return;
      }

      // Call service
      const result = await this.adminService.login(value);

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: result,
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

  /**
   * Get Current Admin Info Handler
   * GET /api/admin/me
   */
  getCurrentAdmin = async (req: Request, res: Response): Promise<void> => {
    try {
      const adminId = req.user!.userId;

      const admin = await this.adminService.getAdminById(adminId);

      res.status(200).json({
        success: true,
        message: 'Admin info retrieved successfully',
        data: admin,
      });
    } catch (error) {
      if (error instanceof Error) {
        res.status(404).json({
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

  /**
   * Update Admin Profile Handler
   * PATCH /api/admin/profile
   */
  updateProfile = async (req: Request, res: Response): Promise<void> => {
    try {
      const adminId = req.user!.userId;

      // Validate request body
      const { error, value } = updateProfileSchema.validate(req.body);
      if (error) {
        res.status(400).json({
          success: false,
          message: error.details[0].message,
        });
        return;
      }

      // Call service
      const admin = await this.adminService.updateProfile(adminId, value);

      res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        data: admin,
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

  /**
   * Change Admin Password Handler
   * POST /api/admin/change-password
   */
  changePassword = async (req: Request, res: Response): Promise<void> => {
    try {
      const adminId = req.user!.userId;

      // Validate request body
      const { error, value } = changePasswordSchema.validate(req.body);
      if (error) {
        res.status(400).json({
          success: false,
          message: error.details[0].message,
        });
        return;
      }

      // Call service
      const { oldPassword, newPassword } = value;
      await this.adminService.changePassword(adminId, oldPassword, newPassword);

      res.status(200).json({
        success: true,
        message: 'Password changed successfully',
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
