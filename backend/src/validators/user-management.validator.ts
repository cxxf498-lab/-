import Joi from 'joi';

/**
 * User Query Validation Schema
 */
export const userQuerySchema = Joi.object({
  page: Joi.number()
    .integer()
    .min(1)
    .optional()
    .messages({
      'number.base': 'Page must be a number',
      'number.min': 'Page must be at least 1',
    }),
  pageSize: Joi.number()
    .integer()
    .min(1)
    .max(100)
    .optional()
    .messages({
      'number.base': 'Page size must be a number',
      'number.min': 'Page size must be at least 1',
      'number.max': 'Page size cannot exceed 100',
    }),
  status: Joi.number()
    .integer()
    .valid(0, 1)
    .optional()
    .messages({
      'number.base': 'Status must be a number',
      'any.only': 'Status must be 0 (disabled) or 1 (enabled)',
    }),
});

/**
 * Update User Status Validation Schema
 */
export const updateUserStatusSchema = Joi.object({
  status: Joi.number()
    .integer()
    .valid(0, 1)
    .required()
    .messages({
      'number.base': 'Status must be a number',
      'any.only': 'Status must be 0 (disabled) or 1 (enabled)',
      'any.required': 'Status is required',
    }),
});
