import express from 'express';
import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

const router = express.Router();

router.post('/enroll', requireAuth, requireRole('student'), async (req, res, next) => {
  try {
    const { courseId } = req.body;
    if (!courseId) return res.status(400).json({ message: 'courseId required' });
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    const count = await Enrollment.countDocuments({ course: courseId });
    if (course.seats > 0 && count >= course.seats) {
      return res.status(409).json({ message: 'Course is full' });
    }
    const enrollment = await Enrollment.create({ user: req.user.id, course: courseId });
    res.status(201).json({ enrollment });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'Already enrolled' });
    next(err);
  }
});

export default router;


