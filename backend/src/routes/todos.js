const express = require('express');
const Todo = require('../models/Todo');
const { authenticate } = require('../middleware/auth');
const {
  createTodoSchema,
  updateTodoSchema,
  querySchema,
} = require('../validators/todo');

const router = express.Router();

router.use(authenticate);

function validateQuery(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.query, { abortEarly: false });
    if (error) {
      const messages = error.details.map((d) => d.message);
      return res.status(400).json({ error: 'Invalid query parameters', details: messages });
    }
    req.validatedQuery = value;
    next();
  };
}

function validateBody(schema) {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      const messages = error.details.map((d) => d.message);
      return res.status(400).json({ error: 'Validation failed', details: messages });
    }
    next();
  };
}

router.get('/', validateQuery(querySchema), async (req, res, next) => {
  try {
    const { status, sort, order, page, limit } = req.validatedQuery;
    const filter = { user: req.user._id };

    if (status === 'active') filter.completed = false;
    if (status === 'completed') filter.completed = true;

    const sortOrder = order === 'asc' ? 1 : -1;
    const skip = (page - 1) * limit;

    const [todos, total] = await Promise.all([
      Todo.find(filter)
        .sort({ [sort]: sortOrder })
        .skip(skip)
        .limit(limit)
        .lean(),
      Todo.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: todos,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });
    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.json({ success: true, data: todo });
  } catch (err) {
    next(err);
  }
});

router.post('/', validateBody(createTodoSchema), async (req, res, next) => {
  try {
    const todo = await Todo.create({
      ...req.body,
      user: req.user._id,
    });
    res.status(201).json({ success: true, data: todo });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', validateBody(updateTodoSchema), async (req, res, next) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.json({ success: true, data: todo });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.json({ success: true, data: { id: req.params.id } });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
