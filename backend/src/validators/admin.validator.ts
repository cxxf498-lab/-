import Joi from 'joi';

/**
 * Admin Login Validation Schema
 */
export const adminLoginSchema = Joi.object({
  username: Joi.string()
    .min(3)
    .max(50)
    .required()
    .messages({
      'string.base': 'Username must be a string',
      'string.min': 'Username must be at least 3 characters',
      'string.max': 'Username cannot exceed 50 characters',
      'any.required': 'Username is required',
    }),
  password: Joi.string()
    .min(6)
    .max(20)
    .required()
    .messages({
      'string.base': 'Password must be a string',
      'string.min': 'Password must be at least 6 characters',
      'string.max': 'Password cannot exceed 20 characters',
      'any.required': 'Password is required',
    }),
});

/**
 * Update Profile Validation Schema
 */
export const updateProfileSchema = Joi.object({
  nickname: Joi.string()
    .min(2)
    .max(50)
    .optional()
    .messages({
      'string.base': 'Nickname must be a string',
      'string.min': 'Nickname must be at least 2 characters',
      'string.max': 'Nickname cannot exceed 50 characters',
    }),
});

/**
 * Change Password Validation Schema
 */
export const changePasswordSchema = Joi.object({
  oldPassword: Joi.string()
    .required()
    .messages({
      'any.required': 'Old password is required',
    }),
  newPassword: Joi.string()
    .min(6)
    .max(20)
    .required()
    .messages({
      'string.base': 'New password must be a string',
      'string.min': 'New password must be at least 6 characters',
      'string.max': 'New password cannot exceed 20 characters',
      'any.required': 'New password is required',
    }),
});
