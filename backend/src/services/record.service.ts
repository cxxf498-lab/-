import { RecordRepository, RecordQueryOptions } from '../repositories/record.repository';
import { Record } from '@prisma/client';

/**
 * Create Record DTO
 */
export interface CreateRecordDto {
  categoryId: number;
  type: 'income' | 'expense';
  amount: number;
  note?: string;
  recordDate: string; // YYYY-MM-DD format
}

/**
 * Update Record DTO
 */
export interface UpdateRecordDto {
  categoryId?: number;
  type?: 'income' | 'expense';
  amount?: number;
  note?: string;
  recordDate?: string; // YYYY-MM-DD format
}

/**
 * Query Record DTO
 */
export interface QueryRecordDto {
  type?: 'income' | 'expense';
  categoryId?: number;
  startDate?: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  page?: number;
  pageSize?: number;
}

/**
 * Record Service - Business Logic Layer
 */
export class RecordService {
  private recordRepository: RecordRepository;

  constructor() {
    this.recordRepository = new RecordRepository();
  }

  /**
   * Create new record
   */
  async createRecord(userId: number, data: CreateRecordDto): Promise<Record> {
    // Validate amount
    if (data.amount <= 0) {
      throw new Error('Amount must be greater than 0');
    }

    // Parse date
    const recordDate = new Date(data.recordDate);
    if (isNaN(recordDate.getTime())) {
      throw new Error('Invalid date format');
    }

    return await this.recordRepository.create({
      userId,
      categoryId: data.categoryId,
      type: data.type,
      amount: data.amount,
      note: data.note,
      recordDate,
    });
  }

  /**
   * Get record by ID
   */
  async getRecordById(userId: number, recordId: number): Promise<Record> {
    const record = await this.recordRepository.findById(recordId, userId);

    if (!record) {
      throw new Error('Record not found');
    }

    return record;
  }

  /**
   * Get records list with filters
   */
  async getRecords(
    userId: number,
    query: QueryRecordDto
  ): Promise<{
    records: Record[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  }> {
    const options: RecordQueryOptions = {
      userId,
      type: query.type,
      categoryId: query.categoryId,
      page: query.page || 1,
      pageSize: query.pageSize || 20,
    };

    // Parse date range
    if (query.startDate) {
      options.startDate = new Date(query.startDate);
      if (isNaN(options.startDate.getTime())) {
        throw new Error('Invalid start date format');
      }
    }

    if (query.endDate) {
      options.endDate = new Date(query.endDate);
      if (isNaN(options.endDate.getTime())) {
        throw new Error('Invalid end date format');
      }
    }

    const { records, total } = await this.recordRepository.findMany(options);

    return {
      records,
      total,
      page: options.page!,
      pageSize: options.pageSize!,
      totalPages: Math.ceil(total / options.pageSize!),
    };
  }

  /**
   * Update record
   */
  async updateRecord(
    userId: number,
    recordId: number,
    data: UpdateRecordDto
  ): Promise<Record> {
    // Check if record exists
    const existingRecord = await this.recordRepository.findById(recordId, userId);
    if (!existingRecord) {
      throw new Error('Record not found');
    }

    // Validate amount if provided
    if (data.amount !== undefined && data.amount <= 0) {
      throw new Error('Amount must be greater than 0');
    }

    // Parse date if provided
    let recordDate: Date | undefined;
    if (data.recordDate) {
      recordDate = new Date(data.recordDate);
      if (isNaN(recordDate.getTime())) {
        throw new Error('Invalid date format');
      }
    }

    return await this.recordRepository.update(recordId, userId, {
      ...data,
      recordDate,
    });
  }

  /**
   * Delete record
   */
  async deleteRecord(userId: number, recordId: number): Promise<void> {
    // Check if record exists
    const existingRecord = await this.recordRepository.findById(recordId, userId);
    if (!existingRecord) {
      throw new Error('Record not found');
    }

    await this.recordRepository.delete(recordId, userId);
  }

  /**
   * Get statistics
   */
  async getStatistics(
    userId: number,
    startDate: string,
    endDate: string
  ): Promise<{
    totalIncome: number;
    totalExpense: number;
    balance: number;
  }> {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      throw new Error('Invalid date format');
    }

    return await this.recordRepository.getStatistics(userId, start, end);
  }
}
