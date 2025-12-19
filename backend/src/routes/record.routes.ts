import { Router } from 'express';
import { RecordController } from '../controllers/record.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();
const recordController = new RecordController();

// All record routes require authentication
router.use(authenticate);

/**
 * POST /api/records
 * Create new record
 */
router.post('/', recordController.createRecord);

/**
 * GET /api/records
 * Get records list with filters and pagination
 */
router.get('/', recordController.getRecords);

/**
 * GET /api/records/:id
 * Get record by ID
 */
router.get('/:id', recordController.getRecordById);

/**
 * PUT /api/records/:id
 * Update record
 */
router.put('/:id', recordController.updateRecord);

/**
 * DELETE /api/records/:id
 * Delete record
 */
router.delete('/:id', recordController.deleteRecord);

export default router;
