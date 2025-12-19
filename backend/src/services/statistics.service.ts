import { RecordRepository } from '../repositories/record.repository';

/**
 * Statistics Service - For Admin Data Analytics
 */
export class StatisticsService {
  private recordRepository: RecordRepository;

  constructor() {
    this.recordRepository = new RecordRepository();
  }

  /**
   * Get global overview statistics
   */
  async getOverview(): Promise<{
    totalRecords: number;
    totalIncome: number;
    totalExpense: number;
    totalUsers: number;
    balance: number;
  }> {
    const stats = await this.recordRepository.getGlobalStatistics();

    return {
      ...stats,
      balance: stats.totalIncome - stats.totalExpense,
    };
  }

  /**
   * Get category statistics
   */
  async getCategoryStats(): Promise<
    Array<{
      categoryId: number;
      categoryName: string;
      type: string;
      totalAmount: number;
      recordCount: number;
      percentage: number;
    }>
  > {
    const stats = await this.recordRepository.getCategoryStatistics();

    // Calculate total for percentage
    const totalAmount = stats.reduce((sum, item) => sum + item.totalAmount, 0);

    return stats.map((item) => ({
      ...item,
      percentage: totalAmount > 0 ? (item.totalAmount / totalAmount) * 100 : 0,
    }));
  }

  /**
   * Get daily trend statistics
   */
  async getDailyTrend(days: number = 7): Promise<
    Array<{
      date: string;
      income: number;
      expense: number;
      recordCount: number;
      balance: number;
    }>
  > {
    if (days < 1 || days > 30) {
      throw new Error('Days must be between 1 and 30');
    }

    const stats = await this.recordRepository.getDailyStatistics(days);

    return stats.map((item) => ({
      ...item,
      balance: item.income - item.expense,
    }));
  }
}
