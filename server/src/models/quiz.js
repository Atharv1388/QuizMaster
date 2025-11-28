// models/Quiz.js
import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  options: [String],  
  correctAnswer: { type: String },
  type: { type: String, enum: ["mcq", "truefalse", "text"], required: true }
});

const quizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  language: { type: String, required: true },
  level: { type: String },
  type: { type: String },
  questions: [questionSchema],
  published: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Quiz", quizSchema);
