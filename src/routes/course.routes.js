import express from 'express';
import Course from '../models/Course.js';
import { createCourseSchema, updateCourseSchema } from '../validators/course.schemas.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { q } = req.query;
    const filter = q ? { $text: { $search: q } } : {};
    const courses = await Course.find(filter).sort({ createdAt: -1 });
    res.json({ courses });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Not found' });
    res.json({ course });
  } catch (err) {
    next(err);
  }
});

router.post('/', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const data = createCourseSchema.parse(req.body);
    const course = await Course.create(data);
    res.status(201).json({ course });
  } catch (err) {
    next(err);
  }
});

router.patch('/:id', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const data = updateCourseSchema.parse(req.body);
    const course = await Course.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!course) return res.status(404).json({ message: 'Not found' });
    res.json({ course });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ message: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

export default router;


