const Joi = require('joi');

const createTodoSchema = Joi.object({
  title: Joi.string().min(1).max(200).required().messages({
    'string.min': 'Title must not be empty',
    'string.max': 'Title must not exceed 200 characters',
    'any.required': 'Title is required',
  }),
  description: Joi.string().max(2000).allow('').optional(),
  dueDate: Joi.date().iso().allow(null).optional(),
});

const updateTodoSchema = Joi.object({
  title: Joi.string().min(1).max(200).optional(),
  description: Joi.string().max(2000).allow('').optional(),
  completed: Joi.boolean().optional(),
  dueDate: Joi.date().iso().allow(null).optional(),
}).min(1).messages({
  'object.min': 'At least one field must be provided for update',
});

const querySchema = Joi.object({
  status: Joi.string().valid('all', 'active', 'completed').default('all'),
  sort: Joi.string().valid('createdAt', 'dueDate', 'title').default('createdAt'),
  order: Joi.string().valid('asc', 'desc').default('desc'),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
});

module.exports = { createTodoSchema, updateTodoSchema, querySchema };
