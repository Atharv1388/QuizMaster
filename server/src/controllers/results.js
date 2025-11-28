// controllers/results.js
import Result from "../models/result.js";

export const createResult = async (req, res) => {
  try {
    const { quiz, correctAnswer, givenAnswer, userEmail, score, totalScore, language } = req.body || {};
    const result = new Result({ quiz, correctAnswer, givenAnswer, userEmail, score, totalScore, language });
    await result.save();
    res.status(201).json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const getResultsByEmail = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ success: false, error: "email is required" });
    const results = await Result.find({ userEmail: email }).lean();
    res.json({ success: true, results });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
