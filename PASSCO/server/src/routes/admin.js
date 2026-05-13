import express from 'express';
import Question from '../models/Question.js';
import authMiddleware, { adminMiddleware } from '../middleware/auth.js';
import upload from '../middleware/upload.js';
import { uploadToS3 } from '../utils/s3.js';

const router = express.Router();

router.use(authMiddleware, adminMiddleware);

router.post('/upload', upload.single('file'), async (req, res) => {
  const { title, description, faculty, department, course, year, format } = req.body;
  if (!req.file || !title || !faculty || !department || !course || !year) {
    return res.status(400).json({ message: 'All required fields and a file are needed' });
  }

  const extension = req.file.originalname.split('.').pop().toUpperCase();
  const fileKey = `past-questions/${Date.now()}-${req.file.originalname}`;
  const fileUrl = await uploadToS3(req.file.buffer, fileKey, req.file.mimetype);

  const question = await Question.create({
    title,
    description,
    faculty,
    department,
    course,
    year,
    format: format || extension,
    fileUrl,
    originalName: req.file.originalname,
    createdBy: req.user._id,
  });

  res.status(201).json(question);
});

router.get('/questions', async (req, res) => {
  const questions = await Question.find().sort({ createdAt: -1 }).limit(100);
  res.json({ questions });
});

router.put('/questions/:id', async (req, res) => {
  const updates = req.body;
  const question = await Question.findByIdAndUpdate(req.params.id, updates, { new: true });
  if (!question) {
    return res.status(404).json({ message: 'Question not found' });
  }
  res.json(question);
});

router.delete('/questions/:id', async (req, res) => {
  const question = await Question.findByIdAndDelete(req.params.id);
  if (!question) {
    return res.status(404).json({ message: 'Question not found' });
  }
  res.json({ message: 'Question deleted' });
});

router.get('/analytics', async (req, res) => {
  const topViewed = await Question.find().sort({ views: -1 }).limit(5);
  const topDownloaded = await Question.find().sort({ downloads: -1 }).limit(5);
  const totalQuestions = await Question.countDocuments();
  res.json({ topViewed, topDownloaded, totalQuestions });
});

export default router;
