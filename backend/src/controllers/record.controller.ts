import { Request, Response } from 'express';
import { RecordService } from '../services/record.service';
import {
  createRecordSchema,
  updateRecordSchema,
  queryRecordSchema,
} from '../validators/record.validator';
import { Record } from '@prisma/client';

/**
 * Transform Prisma Record to Frontend format
 * Maps: recordDate -> date, note -> remark
 */
const transformRecord = (record: Record) => {
  return {
    id: record.id,
    userId: record.userId,
    categoryId: record.categoryId,
    type: record.type,
    amount: Number(record.amount),
    date: record.recordDate.toISOString().split('T')[0],
    remark: record.note || undefined,
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  };
};

/**
 * Record Controller - Request Handler Layer
 */
export class RecordController {
  private recordService: RecordService;

  constructor() {
    this.recordService = new RecordService();
  }

  /**
   * Create Record Handler
   * POST /api/records
   */
  createRecord = async (req: Request, res: Response): Promise<void> => {
    try {
      // Validate request body
      const { error, value } = createRecordSchema.validate(req.body);
      if (error) {
        res.status(400).json({
          success: false,
          message: error.details[0].message,
        });
        return;
      }

      // Get user ID from authenticated user
      const userId = req.user!.userId;

      // Map fields from validator to service DTO
      const createDto = {
        categoryId: value.categoryId,
        type: value.type,
        amount: value.amount,
        note: value.remark,
        recordDate: value.date,
      };

      // Call service
      const record = await this.recordService.createRecord(userId, createDto);

      res.status(201).json({
        success: true,
        message: 'Record created successfully',
        data: transformRecord(record),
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
   * Get Records List Handler
   * GET /api/records
   */
  getRecords = async (req: Request, res: Response): Promise<void> => {
    try {
      // Validate query parameters
      const { error, value } = queryRecordSchema.validate(req.query);
      if (error) {
        res.status(400).json({
          success: false,
          message: error.details[0].message,
        });
        return;
      }

      // Get user ID from authenticated user
      const userId = req.user!.userId;

      // Call service
      const result = await this.recordService.getRecords(userId, value);

      res.status(200).json({
        success: true,
        message: 'Records retrieved successfully',
        data: {
          ...result,
          records: result.records.map(transformRecord),
        },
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
   * Get Record By ID Handler
   * GET /api/records/:id
   */
  getRecordById = async (req: Request, res: Response): Promise<void> => {
    try {
      const recordId = parseInt(req.params.id);
      if (isNaN(recordId)) {
        res.status(400).json({
          success: false,
          message: 'Invalid record ID',
        });
        return;
      }

      const userId = req.user!.userId;

      const record = await this.recordService.getRecordById(userId, recordId);

      res.status(200).json({
        success: true,
        message: 'Record retrieved successfully',
        data: transformRecord(record),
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
   * Update Record Handler
   * PUT /api/records/:id
   */
  updateRecord = async (req: Request, res: Response): Promise<void> => {
    try {
      const recordId = parseInt(req.params.id);
      if (isNaN(recordId)) {
        res.status(400).json({
          success: false,
          message: 'Invalid record ID',
        });
        return;
      }

      // Validate request body
      const { error, value } = updateRecordSchema.validate(req.body);
      if (error) {
        res.status(400).json({
          success: false,
          message: error.details[0].message,
        });
        return;
      }

      const userId = req.user!.userId;

      // Map fields from validator to service DTO
      const updateDto: any = {};
      if (value.categoryId !== undefined) updateDto.categoryId = value.categoryId;
      if (value.type !== undefined) updateDto.type = value.type;
      if (value.amount !== undefined) updateDto.amount = value.amount;
      if (value.remark !== undefined) updateDto.note = value.remark;
      if (value.date !== undefined) updateDto.recordDate = value.date;

      const record = await this.recordService.updateRecord(userId, recordId, updateDto);

      res.status(200).json({
        success: true,
        message: 'Record updated successfully',
        data: transformRecord(record),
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
   * Delete Record Handler
   * DELETE /api/records/:id
   */
  deleteRecord = async (req: Request, res: Response): Promise<void> => {
    try {
      const recordId = parseInt(req.params.id);
      if (isNaN(recordId)) {
        res.status(400).json({
          success: false,
          message: 'Invalid record ID',
        });
        return;
      }

      const userId = req.user!.userId;

      await this.recordService.deleteRecord(userId, recordId);

      res.status(200).json({
        success: true,
        message: 'Record deleted successfully',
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
}
