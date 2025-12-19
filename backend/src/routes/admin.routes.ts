import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller';
import { UserManagementController } from '../controllers/user-management.controller';
import { StatisticsController } from '../controllers/statistics.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();
const adminController = new AdminController();
const userManagementController = new UserManagementController();
const statisticsController = new StatisticsController();

/**
 * Admin Authentication Routes
 */

// Admin login (public)
router.post('/login', adminController.login);

// Get current admin info (protected)
router.get('/me', authenticate, adminController.getCurrentAdmin);

// Update admin profile (protected)
router.patch('/profile', authenticate, adminController.updateProfile);

// Change admin password (protected)
router.post('/change-password', authenticate, adminController.changePassword);

/**
 * User Management Routes (All protected)
 */

// Get user statistics
router.get('/users/statistics', authenticate, userManagementController.getStatistics);

// Get users list
router.get('/users', authenticate, userManagementController.getUsers);

// Get user by ID
router.get('/users/:id', authenticate, userManagementController.getUserById);

// Update user status
router.patch('/users/:id/status', authenticate, userManagementController.updateUserStatus);

// Delete user
router.delete('/users/:id', authenticate, userManagementController.deleteUser);

/**
 * Statistics Routes (All protected)
 */

// Get global overview statistics
router.get('/statistics/overview', authenticate, statisticsController.getOverview);

// Get category statistics
router.get('/statistics/categories', authenticate, statisticsController.getCategoryStats);

// Get daily trend statistics
router.get('/statistics/daily', authenticate, statisticsController.getDailyTrend);

export default router;
