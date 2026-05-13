import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
  {
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

const questionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    faculty: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    course: { type: String, required: true, trim: true },
    year: { type: String, required: true, trim: true },
    format: { type: String, enum: ['PDF', 'DOC', 'TEXT'], default: 'PDF' },
    fileUrl: { type: String, required: true },
    originalName: { type: String },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    views: { type: Number, default: 0 },
    downloads: { type: Number, default: 0 },
    comments: [commentSchema],
  },
  { timestamps: true }
);

const Question = mongoose.model('Question', questionSchema);
export default Question;
