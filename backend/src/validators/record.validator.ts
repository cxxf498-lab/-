import Joi from 'joi';

/**
 * Create Record Validation Schema
 */
export const createRecordSchema = Joi.object({
  categoryId: Joi.number()
    .integer()
    .positive()
    .required()
    .messages({
      'number.base': 'Category ID must be a number',
      'number.positive': 'Category ID must be positive',
      'any.required': 'Category ID is required',
    }),
  type: Joi.string()
    .valid('income', 'expense')
    .required()
    .messages({
      'string.base': 'Type must be a string',
      'any.only': 'Type must be either "income" or "expense"',
      'any.required': 'Type is required',
    }),
  amount: Joi.number()
    .positive()
    .precision(2)
    .required()
    .messages({
      'number.base': 'Amount must be a number',
      'number.positive': 'Amount must be greater than 0',
      'any.required': 'Amount is required',
    }),
  remark: Joi.string()
    .max(100)
    .allow('')
    .optional()
    .messages({
      'string.max': 'Remark cannot exceed 100 characters',
    }),
  date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .required()
    .messages({
      'string.pattern.base': 'Date must be in YYYY-MM-DD format',
      'any.required': 'Date is required',
    }),
});

/**
 * Update Record Validation Schema
 */
export const updateRecordSchema = Joi.object({
  categoryId: Joi.number()
    .integer()
    .positive()
    .messages({
      'number.base': 'Category ID must be a number',
      'number.positive': 'Category ID must be positive',
    }),
  type: Joi.string()
    .valid('income', 'expense')
    .messages({
      'string.base': 'Type must be a string',
      'any.only': 'Type must be either "income" or "expense"',
    }),
  amount: Joi.number()
    .positive()
    .precision(2)
    .messages({
      'number.base': 'Amount must be a number',
      'number.positive': 'Amount must be greater than 0',
    }),
  remark: Joi.string()
    .max(100)
    .allow('')
    .optional()
    .messages({
      'string.max': 'Remark cannot exceed 100 characters',
    }),
  date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .messages({
      'string.pattern.base': 'Date must be in YYYY-MM-DD format',
    }),
}).min(1).messages({
  'object.min': 'At least one field must be provided for update',
});

/**
 * Query Record Validation Schema
 */
export const queryRecordSchema = Joi.object({
  type: Joi.string()
    .valid('income', 'expense')
    .messages({
      'any.only': 'Type must be either "income" or "expense"',
    }),
  categoryId: Joi.number()
    .integer()
    .positive()
    .messages({
      'number.base': 'Category ID must be a number',
      'number.positive': 'Category ID must be positive',
    }),
  startDate: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .messages({
      'string.pattern.base': 'Start date must be in YYYY-MM-DD format',
    }),
  endDate: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .messages({
      'string.pattern.base': 'End date must be in YYYY-MM-DD format',
    }),
  page: Joi.number()
    .integer()
    .min(1)
    .messages({
      'number.base': 'Page must be a number',
      'number.min': 'Page must be at least 1',
    }),
  pageSize: Joi.number()
    .integer()
    .min(1)
    .max(100)
    .messages({
      'number.base': 'Page size must be a number',
      'number.min': 'Page size must be at least 1',
      'number.max': 'Page size cannot exceed 100',
    }),
});
