import express from 'express';
import Question from '../models/Question.js';
import authMiddleware from '../middleware/auth.js';
import User from '../models/User.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const { faculty, department, course, year, search, page = 1, limit = 12 } = req.query;
  const filters = {};

  if (faculty) filters.faculty = faculty;
  if (department) filters.department = department;
  if (course) filters.course = course;
  if (year) filters.year = year;
  if (search) {
    filters.$or = [
      { title: new RegExp(search, 'i') },
      { description: new RegExp(search, 'i') },
      { faculty: new RegExp(search, 'i') },
      { department: new RegExp(search, 'i') },
      { course: new RegExp(search, 'i') },
    ];
  }

  const total = await Question.countDocuments(filters);
  const questions = await Question.find(filters)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  res.json({ questions, total, page: Number(page), limit: Number(limit) });
});

router.get('/:id', async (req, res) => {
  const question = await Question.findById(req.params.id).populate('comments.author', 'name');
  if (!question) {
    return res.status(404).json({ message: 'Question not found' });
  }
  question.views += 1;
  await question.save();
  res.json(question);
});

router.post('/:id/comment', authMiddleware, async (req, res) => {
  const question = await Question.findById(req.params.id);
  if (!question) {
    return res.status(404).json({ message: 'Question not found' });
  }
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ message: 'Comment message is required' });
  }
  question.comments.push({ author: req.user._id, message });
  await question.save();
  res.status(201).json(question);
});

router.post('/:id/bookmark', authMiddleware, async (req, res) => {
  const question = await Question.findById(req.params.id);
  if (!question) {
    return res.status(404).json({ message: 'Question not found' });
  }

  const user = await User.findById(req.user._id);
  if (!user.bookmarks.includes(question._id)) {
    user.bookmarks.push(question._id);
    await user.save();
  }

  res.json({ message: 'Bookmarked successfully' });
});

router.get('/bookmarks/list', authMiddleware, async (req, res) => {
  const user = await User.findById(req.user._id).populate('bookmarks');
  res.json({ bookmarks: user.bookmarks });
});

router.post('/:id/download', authMiddleware, async (req, res) => {
  const question = await Question.findById(req.params.id);
  if (!question) {
    return res.status(404).json({ message: 'Question not found' });
  }
  question.downloads += 1;
  await question.save();
  res.json({ fileUrl: question.fileUrl });
});

export default router;
