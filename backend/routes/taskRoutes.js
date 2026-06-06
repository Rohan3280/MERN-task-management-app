import express from 'express';
import {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  toggleTaskStatus,
} from '../controllers/taskController.js';
import { protect } from '../middleware/auth.js';
import { taskValidation } from '../middleware/validators.js';

const router = express.Router();

router.use(protect);

router.route('/').get(getTasks).post(taskValidation, createTask);
router.route('/:id').get(getTask).put(taskValidation, updateTask).delete(deleteTask);
router.patch('/:id/toggle', toggleTaskStatus);

export default router;
