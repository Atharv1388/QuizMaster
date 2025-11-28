// controllers/quizzes.js
import Quiz from "../models/quiz.js";

export const createQuiz = async (req, res) => {
  try {
    const quiz = new Quiz(req.body);
    await quiz.save();

    res.status(201).json({
      success: true,
      quiz,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


export const getQuizzesByLanguage = async (req, res) => {
  try {
    const { language } = req.query;
    const filter = {};
    if (language) filter.language = language;
    console.log("[getQuizzesByLanguage] query:", req.query);
    console.log("[getQuizzesByLanguage] filter:", filter);
    const quizzes = await Quiz.find(filter).lean();
    console.log(
      "[getQuizzesByLanguage] found:",
      Array.isArray(quizzes) ? quizzes.length : 0,
      "items"
    );
    if (Array.isArray(quizzes) && quizzes.length > 0) {
      console.log("[getQuizzesByLanguage] first item keys:", Object.keys(quizzes[0]));
      console.log(
        "[getQuizzesByLanguage] first item summary:",
        {
          id: quizzes[0]._id,
          title: quizzes[0].title,
          language: quizzes[0].language,
          questionsCount: Array.isArray(quizzes[0].questions) ? quizzes[0].questions.length : 0,
        }
      );
    }

    // Database overview logs
    try {
      const total = await Quiz.countDocuments({});
      const langs = await Quiz.distinct("language");
      console.log("[DB OVERVIEW] total quizzes:", total);
      console.log("[DB OVERVIEW] distinct languages:", langs);

      for (const lang of langs) {
        const count = await Quiz.countDocuments({ language: lang });
        const sample = await Quiz.findOne({ language: lang }, { title: 1 }).lean();
        console.log(
          `[DB OVERVIEW] language=${lang} count=${count} sampleTitle=${sample?.title ?? "-"}`
        );
      }
    } catch (dbErr) {
      console.log("[DB OVERVIEW] error while summarizing:", dbErr?.message || dbErr);
    }
    // If client expects a single quiz, return first; otherwise return array
    res.json({ success: true, quizzes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
