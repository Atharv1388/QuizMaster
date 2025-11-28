// routes/quizRoutes.js
import { Router } from "express";
import { createQuiz, getQuizzesByLanguage } from "../controllers/quizzes.js";

const router = Router();

router.get("/quiz", getQuizzesByLanguage);
router.post("/quiz", createQuiz);

export default router;
