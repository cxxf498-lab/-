import { Request, Response } from 'express';
import { StatisticsService } from '../services/statistics.service';
import { dailyTrendQuerySchema } from '../validators/statistics.validator';

/**
 * Statistics Controller - For Admin Analytics
 */
export class StatisticsController {
  private statisticsService: StatisticsService;

  constructor() {
    this.statisticsService = new StatisticsService();
  }

  /**
   * Get global overview statistics
   */
  getOverview = async (_req: Request, res: Response): Promise<void> => {
    try {
      const data = await this.statisticsService.getOverview();

      res.json({
        success: true,
        message: 'Global statistics retrieved',
        data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error instanceof Error ? error.message : 'Failed to get statistics',
      });
    }
  };

  /**
   * Get category statistics
   */
  getCategoryStats = async (_req: Request, res: Response): Promise<void> => {
    try {
      const data = await this.statisticsService.getCategoryStats();

      res.json({
        success: true,
        message: 'Category statistics retrieved',
        data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error instanceof Error ? error.message : 'Failed to get category statistics',
      });
    }
  };

  /**
   * Get daily trend statistics
   */
  getDailyTrend = async (req: Request, res: Response): Promise<void> => {
    try {
      // Validate query parameters
      const { error, value } = dailyTrendQuerySchema.validate(req.query);

      if (error) {
        res.status(400).json({
          success: false,
          message: error.details[0].message,
        });
        return;
      }

      const { days } = value;
      const data = await this.statisticsService.getDailyTrend(days);

      res.json({
        success: true,
        message: 'Daily trend statistics retrieved',
        data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error instanceof Error ? error.message : 'Failed to get daily trend',
      });
    }
  };
}
