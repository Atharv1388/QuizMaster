import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchQuizzesRequest } from "../redux/Quiz/action";
import { Button } from "../Layout/button";
import { Card, CardContent, CardHeader, CardTitle } from "../Layout/card";
import { CheckCircle2, XCircle, Trophy, RotateCcw, Play, Sparkles } from "lucide-react";

export default function PublicPage() {
  const dispatch = useDispatch();
  const [language, setLanguage] = useState("javascript");
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState([]);
  const [score, setScore] = useState(null);
  const [showResults, setShowResults] = useState(false);
  
  const languages = ["javascript", "python", "java", "c", "cpp"];

  const { list, loading, error } = useSelector((state) => state.quiz);
  
  const questionsList = Array.isArray(list) ? list : [];

  const startQuiz = () => {
    dispatch(fetchQuizzesRequest(language));
    setAnswers({});
    setSubmitted(false);
    setResults([]);
    setScore(null);
    setShowResults(false);
  };

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    if (submitted) return;
    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: answerIndex,
    }));
  };

  const handleTrueFalseSelect = (questionIndex, answer) => {
    if (submitted) return;
    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: answer,
    }));
  };

  const handleSubmit = () => {
    if (!questionsList || questionsList.length === 0) return;

    const newResults = [];
    let correctCount = 0;

    questionsList.forEach((q, idx) => {
      const userAnswer = answers[idx];
      let correctAnswer;

      if (q.type === "truefalse") {
        const correct = q.correctAnswer;
        if (typeof correct === "string") {
          correctAnswer = correct === "true" ? 1 : 0;
        } else {
          correctAnswer = correct;
        }
      } else {
        correctAnswer = typeof q.correctAnswer === "string" 
          ? parseInt(q.correctAnswer, 10) 
          : q.correctAnswer;
      }

      const isCorrect = userAnswer === correctAnswer;
      if (isCorrect) correctCount++;

      newResults.push({
        questionIndex: idx,
        isCorrect,
        userAnswer: userAnswer ?? "Not answered",
        correctAnswer,
      });
    });

    setResults(newResults);
    setScore(correctCount);
    setSubmitted(true);
    setShowResults(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setResults([]);
    setScore(null);
    setShowResults(false);
  };

  const progress = questionsList.length > 0 
    ? (Object.keys(answers).length / questionsList.length) * 100 
    : 0;

  const allAnswered = questionsList.length > 0 
    ? Object.keys(answers).length === questionsList.length 
    : false;

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-purple-600 dark:text-purple-400" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Quiz Challenge
            </h1>
            <Sparkles className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <p className="text-muted-foreground text-lg">
            Test your knowledge and improve your skills
          </p>
        </div>

        <Card className="mb-6 shadow-lg border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Play className="w-5 h-5" />
              Select Quiz Language
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="flex h-10 w-full sm:w-auto rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                disabled={loading || submitted}
                aria-label="Select quiz language"
                title="Select quiz language"
              >
                {languages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang.charAt(0).toUpperCase() + lang.slice(1)}
                  </option>
                ))}
              </select>
              <Button
                onClick={startQuiz}
                disabled={loading || submitted}
                className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                {loading ? (
                  <>
                    <RotateCcw className="w-4 h-4 animate-spin" />
                    Loading Questions...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Start Quiz
                  </>
                )}
              </Button>
              {submitted && (
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset Quiz
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {error && (
          <Card className="mb-6 border-red-500 bg-red-50 dark:bg-red-950">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
                <XCircle className="w-5 h-5" />
                <p className="font-medium">
                  {typeof error === 'string' ? error : error?.message || 'An error occurred'}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {questionsList.length > 0 && !submitted && (
          <Card className="mb-6 shadow-md">
            <CardContent className="pt-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Progress</span>
                  <span className="text-muted-foreground">
                    {Object.keys(answers).length} / {questionsList.length} answered
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-500 ease-out rounded-full"
                    style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {questionsList.length > 0 && (
          <div className="space-y-6 mb-6">
            {questionsList.map((q, idx) => {
              const userAnswer = answers[idx];
              const result = results.find((r) => r.questionIndex === idx);
              const showFeedback = submitted && result;

              return (
                <Card
                  key={q.id ?? idx}
                  className={`shadow-lg transition-all duration-300 ${
                    showFeedback
                      ? result.isCorrect
                        ? "border-green-500 bg-green-50 dark:bg-green-950/20"
                        : "border-red-500 bg-red-50 dark:bg-red-950/20"
                      : "border-2 hover:shadow-xl"
                  }`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-xl flex items-center gap-2">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-bold">
                          {idx + 1}
                        </span>
                        <span>{q.text}</span>
                      </CardTitle>
                      {showFeedback && (
                        <div className="ml-4">
                          {result.isCorrect ? (
                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                          ) : (
                            <XCircle className="w-6 h-6 text-red-600" />
                          )}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs px-2 py-1 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 font-medium">
                        {q.type.toUpperCase()}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {(q.type === "mcq" || q.type === "mixed") && Array.isArray(q.options) && q.options.length > 0 && (
                      <div className="space-y-2">
                        {q.options.map((option, optIdx) => {
                          const isSelected = userAnswer === optIdx;
                          const isCorrect = optIdx === result?.correctAnswer;
                          const isWrong = isSelected && !result?.isCorrect;

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleAnswerSelect(idx, optIdx)}
                              disabled={submitted}
                              className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                                submitted
                                  ? isCorrect
                                    ? "bg-green-500 border-green-600 text-white font-semibold"
                                    : isWrong
                                    ? "bg-red-500 border-red-600 text-white font-semibold"
                                    : "bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                                  : isSelected
                                  ? "bg-blue-500 border-blue-600 text-white font-semibold hover:bg-blue-600"
                                  : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/20"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/20 text-sm font-bold">
                                  {String.fromCharCode(65 + optIdx)}
                                </span>
                                <span>{option}</span>
                                {submitted && isCorrect && (
                                  <CheckCircle2 className="w-5 h-5 ml-auto" />
                                )}
                                {submitted && isWrong && (
                                  <XCircle className="w-5 h-5 ml-auto" />
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {q.type === "truefalse" && (
                      <div className="grid grid-cols-2 gap-4">
                        {[0, 1].map((value) => {
                          const label = value === 1 ? "True" : "False";
                          const isSelected = userAnswer === value;
                          const isCorrect = value === result?.correctAnswer;
                          const isWrong = isSelected && !result?.isCorrect;

                          return (
                            <button
                              key={value}
                              onClick={() => handleTrueFalseSelect(idx, value)}
                              disabled={submitted}
                              className={`p-6 rounded-lg border-2 transition-all duration-200 font-semibold text-lg ${
                                submitted
                                  ? isCorrect
                                    ? "bg-green-500 border-green-600 text-white"
                                    : isWrong
                                    ? "bg-red-500 border-red-600 text-white"
                                    : "bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-600"
                                  : isSelected
                                  ? "bg-blue-500 border-blue-600 text-white hover:bg-blue-600"
                                  : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/20"
                              }`}
                            >
                              <div className="flex items-center justify-center gap-2">
                                <span>{label}</span>
                                {submitted && isCorrect && (
                                  <CheckCircle2 className="w-5 h-5" />
                                )}
                                {submitted && isWrong && (
                                  <XCircle className="w-5 h-5" />
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {showFeedback && !result.isCorrect && (
                      <div className="mt-4 p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-700">
                        <p className="text-sm font-medium text-blue-900 dark:text-blue-200">
                          <span className="font-bold">Correct Answer: </span>
                          {q.type === "truefalse"
                            ? result.correctAnswer === 1
                              ? "True"
                              : "False"
                            : q.options[result.correctAnswer]}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {questionsList.length > 0 && !submitted && (
          <Card className="sticky bottom-4 shadow-2xl border-2 border-purple-500">
            <CardContent className="pt-6">
              <Button
                onClick={handleSubmit}
                disabled={!allAnswered || loading}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-lg py-6 font-bold shadow-lg"
              >
                <Trophy className="w-5 h-5 mr-2" />
                {allAnswered ? "Submit Quiz" : `Answer ${questionsList.length - Object.keys(answers).length} more question(s)`}
              </Button>
            </CardContent>
          </Card>
        )}

        {showResults && score !== null && questionsList.length > 0 && (
          <Card className="mt-6 shadow-2xl border-2 border-purple-500 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20">
            <CardHeader>
              <div className="flex items-center justify-center gap-3 mb-2">
                <Trophy className="w-8 h-8 text-yellow-500" />
                <CardTitle className="text-3xl">Quiz Results</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <div className="text-6xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {score} / {questionsList.length}
                </div>
                <div className="text-2xl font-semibold text-muted-foreground">
                  {((score / questionsList.length) * 100).toFixed(1)}% Correct
                </div>
                <div className="pt-4">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-1000 ease-out rounded-full"
                      style={{ width: `${Math.max(0, Math.min(100, (score / questionsList.length) * 100))}%` }}
                    />
                  </div>
                </div>
                <div className="pt-4 space-y-2">
                  <p className="text-lg">
                    {score === questionsList.length
                      ? "🎉 Perfect Score! Outstanding!"
                      : score >= questionsList.length * 0.8
                      ? "🌟 Great Job! You're doing well!"
                      : score >= questionsList.length * 0.6
                      ? "👍 Good effort! Keep practicing!"
                      : "💪 Keep learning! You'll improve!"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  );
}

