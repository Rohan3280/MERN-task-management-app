import { validationResult } from 'express-validator';
import Task from '../models/Task.js';

export const getTasks = async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10));
  const skip = (page - 1) * limit;

  const filter = { userId: req.user._id };

  if (req.query.status && ['pending', 'completed'].includes(req.query.status)) {
    filter.status = req.query.status;
  }

  if (req.query.search?.trim()) {
    const searchRegex = new RegExp(req.query.search.trim(), 'i');
    filter.$or = [{ title: searchRegex }, { description: searchRegex }];
  }

  const [tasks, total] = await Promise.all([
    Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Task.countDocuments(filter),
  ]);

  res.json({
    tasks,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit) || 1,
    },
  });
};

export const getTask = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.json(task);
};

export const createTask = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
  }

  const task = await Task.create({
    title: req.body.title,
    description: req.body.description || '',
    status: req.body.status || 'pending',
    userId: req.user._id,
  });

  res.status(201).json(task);
};

export const updateTask = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
  }

  const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  task.title = req.body.title ?? task.title;
  task.description = req.body.description ?? task.description;
  if (req.body.status && ['pending', 'completed'].includes(req.body.status)) {
    task.status = req.body.status;
  }

  const updatedTask = await task.save();
  res.json(updatedTask);
};

export const deleteTask = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  await task.deleteOne();
  res.json({ message: 'Task removed' });
};

export const toggleTaskStatus = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  task.status = task.status === 'pending' ? 'completed' : 'pending';
  const updatedTask = await task.save();
  res.json(updatedTask);
};
