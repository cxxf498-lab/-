import Joi from 'joi';

/**
 * Daily trend query validation
 */
export const dailyTrendQuerySchema = Joi.object({
  days: Joi.number().integer().min(1).max(30).default(7),
});
