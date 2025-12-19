import prisma from '../config/database';
import { Record, Prisma } from '@prisma/client';

/**
 * Record Query Options
 */
export interface RecordQueryOptions {
  userId: number;
  type?: 'income' | 'expense';
  categoryId?: number;
  startDate?: Date;
  endDate?: Date;
  page?: number;
  pageSize?: number;
}

/**
 * Record Repository - Data Access Layer
 */
export class RecordRepository {
  /**
   * Create new record
   */
  async create(data: {
    userId: number;
    categoryId: number;
    type: 'income' | 'expense';
    amount: number;
    note?: string;
    recordDate: Date;
  }): Promise<Record> {
    return await prisma.record.create({
      data,
      include: {
        category: true,
      },
    });
  }

  /**
   * Find record by ID
   */
  async findById(id: number, userId: number): Promise<Record | null> {
    return await prisma.record.findFirst({
      where: {
        id,
        userId,
      },
      include: {
        category: true,
      },
    });
  }

  /**
   * Find records with filters and pagination
   */
  async findMany(options: RecordQueryOptions): Promise<{
    records: Record[];
    total: number;
  }> {
    const {
      userId,
      type,
      categoryId,
      startDate,
      endDate,
      page = 1,
      pageSize = 20,
    } = options;

    // Build where clause
    const where: Prisma.RecordWhereInput = {
      userId,
      ...(type && { type }),
      ...(categoryId && { categoryId }),
      ...(startDate && endDate && {
        recordDate: {
          gte: startDate,
          lte: endDate,
        },
      }),
    };

    // Get total count
    const total = await prisma.record.count({ where });

    // Get records with pagination
    const records = await prisma.record.findMany({
      where,
      include: {
        category: true,
      },
      orderBy: {
        recordDate: 'desc',
      },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return { records, total };
  }

  /**
   * Update record
   */
  async update(
    id: number,
    userId: number,
    data: Partial<{
      categoryId: number;
      type: 'income' | 'expense';
      amount: number;
      note: string;
      recordDate: Date;
    }>
  ): Promise<Record> {
    return await prisma.record.update({
      where: {
        id,
        userId,
      },
      data,
      include: {
        category: true,
      },
    });
  }

  /**
   * Delete record
   */
  async delete(id: number, userId: number): Promise<void> {
    await prisma.record.delete({
      where: {
        id,
        userId,
      },
    });
  }

  /**
   * Get statistics by date range
   */
  async getStatistics(
    userId: number,
    startDate: Date,
    endDate: Date
  ): Promise<{
    totalIncome: number;
    totalExpense: number;
    balance: number;
  }> {
    const records = await prisma.record.findMany({
      where: {
        userId,
        recordDate: {
          gte: startDate,
          lte: endDate,
        },
      },
    });

    let totalIncome = 0;
    let totalExpense = 0;

    records.forEach((record) => {
      const amount = Number(record.amount);
      if (record.type === 'income') {
        totalIncome += amount;
      } else {
        totalExpense += amount;
      }
    });

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
    };
  }

  /**
   * Get global statistics (for admin)
   * Optimized: Uses database aggregation instead of loading all records
   */
  async getGlobalStatistics(): Promise<{
    totalRecords: number;
    totalIncome: number;
    totalExpense: number;
    totalUsers: number;
  }> {
    const [totalRecords, aggregation, totalUsers] = await Promise.all([
      prisma.record.count(),
      prisma.record.groupBy({
        by: ['type'],
        _sum: {
          amount: true,
        },
      }),
      prisma.user.count(),
    ]);

    let totalIncome = 0;
    let totalExpense = 0;

    aggregation.forEach((item) => {
      const amount = Number(item._sum.amount || 0);
      if (item.type === 'income') {
        totalIncome = amount;
      } else {
        totalExpense = amount;
      }
    });

    return {
      totalRecords,
      totalIncome,
      totalExpense,
      totalUsers,
    };
  }

  /**
   * Get category statistics (for admin)
   * Optimized: Uses database aggregation instead of loading all records
   */
  async getCategoryStatistics(): Promise<
    Array<{
      categoryId: number;
      categoryName: string;
      type: string;
      totalAmount: number;
      recordCount: number;
    }>
  > {
    // Use database aggregation to group by category and type
    const aggregation = await prisma.record.groupBy({
      by: ['categoryId', 'type'],
      _sum: {
        amount: true,
      },
      _count: {
        id: true,
      },
    });

    // Get category names in a single query
    const categoryIds = [...new Set(aggregation.map((item) => item.categoryId))];
    const categories = await prisma.category.findMany({
      where: {
        id: { in: categoryIds },
      },
      select: {
        id: true,
        name: true,
      },
    });

    const categoryMap = new Map(categories.map((cat) => [cat.id, cat.name]));

    // Map aggregation results to expected format
    const result = aggregation.map((item) => ({
      categoryId: item.categoryId,
      categoryName: categoryMap.get(item.categoryId) || 'Unknown',
      type: item.type,
      totalAmount: Number(item._sum.amount || 0),
      recordCount: item._count.id,
    }));

    // Sort by total amount descending
    return result.sort((a, b) => b.totalAmount - a.totalAmount);
  }

  /**
   * Get daily statistics (for admin)
   */
  async getDailyStatistics(days: number = 7): Promise<
    Array<{
      date: string;
      income: number;
      expense: number;
      recordCount: number;
    }>
  > {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const records = await prisma.record.findMany({
      where: {
        recordDate: {
          gte: startDate,
          lte: endDate,
        },
      },
    });

    const statsMap = new Map<
      string,
      { date: string; income: number; expense: number; recordCount: number }
    >();

    // Initialize all dates
    for (let i = 0; i < days; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      statsMap.set(dateStr, {
        date: dateStr,
        income: 0,
        expense: 0,
        recordCount: 0,
      });
    }

    // Fill in data
    records.forEach((record) => {
      const dateStr = record.recordDate.toISOString().split('T')[0];
      const stats = statsMap.get(dateStr);
      if (stats) {
        const amount = Number(record.amount);
        if (record.type === 'income') {
          stats.income += amount;
        } else {
          stats.expense += amount;
        }
        stats.recordCount += 1;
      }
    });

    return Array.from(statsMap.values()).sort((a, b) =>
      a.date.localeCompare(b.date)
    );
  }
}
