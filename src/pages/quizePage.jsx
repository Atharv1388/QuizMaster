import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchQuizzesRequest } from "../redux/Quiz/action";
import { Button } from "../Layout/button";
import { Card, CardContent, CardHeader, CardTitle } from "../Layout/card";
import { CheckCircle2, XCircle, Trophy, RotateCcw, Play, Sparkles } from "lucide-react";

const languages = ["javascript", "python", "java", "c", "cpp"];
const langIcons = { javascript: "🟨", python: "🐍", java: "☕", c: "⚙️", cpp: "🔷" };
const typeIcons = { mcq: "📝", truefalse: "✅", mixed: "🔄" };

// Reusable components
const OptionButton = ({ option, index, isSelected, isCorrect, isWrong, submitted, onClick, children }) => (
  <button
    onClick={onClick}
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
        {String.fromCharCode(65 + index)}
      </span>
      <span>{option}</span>
      {submitted && isCorrect && <CheckCircle2 className="w-5 h-5 ml-auto" />}
      {submitted && isWrong && <XCircle className="w-5 h-5 ml-auto" />}
    </div>
  </button>
);

const TrueFalseButton = ({ label, value, isSelected, isCorrect, isWrong, submitted, onClick }) => (
  <button
    onClick={() => onClick(value)}
    disabled={submitted}
    className={`p-4 rounded-lg border-2 transition-all duration-200 ${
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
      <span>{label}</span>
      {submitted && isCorrect && <CheckCircle2 className="w-5 h-5 ml-auto" />}
      {submitted && isWrong && <XCircle className="w-5 h-5 ml-auto" />}
    </div>
  </button>
);

export default function PublicPage() {
  const dispatch = useDispatch();
  const [language, setLanguage] = useState("javascript");
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState([]);
  const [score, setScore] = useState(null);
  const [showResults, setShowResults] = useState(false);
  
  const { list, loading, error } = useSelector((state) => state.quiz);
  
  // Handle the raw API response structure
  const quizzesData = Array.isArray(list?.quizzes) ? list.quizzes : [];
  const availableTypes = [...new Set(quizzesData.map(q => q.type))];
  const [selectedType, setSelectedType] = useState("");
  const questionsList = selectedType 
    ? quizzesData.find(q => q.type === selectedType)?.questions || []
    : [];
  
  const progress = questionsList.length ? (Object.keys(answers).length / questionsList.length) * 100 : 0;
  const allAnswered = questionsList.length && Object.keys(answers).length === questionsList.length;

  const startQuiz = () => {
    dispatch(fetchQuizzesRequest(language));
    setAnswers({}); setSubmitted(false); setResults([]); setScore(null); setShowResults(false); setSelectedType("");
  };

  const handleAnswer = (questionIndex, answerIndex) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [questionIndex]: answerIndex }));
  };

  const handleSubmit = () => {
    if (!questionsList.length) return;
    
    const newResults = questionsList.map((q, idx) => {
      const userAnswer = answers[idx];
      const correctAnswer = q.type === "truefalse" 
        ? (typeof q.correctAnswer === "string" ? q.correctAnswer === "true" ? 1 : 0 : q.correctAnswer)
        : (typeof q.correctAnswer === "string" ? parseInt(q.correctAnswer, 10) : q.correctAnswer);
      const isCorrect = userAnswer === correctAnswer;
      
      return { questionIndex: idx, isCorrect, userAnswer: userAnswer ?? "Not answered", correctAnswer };
    });
    
    setResults(newResults);
    setScore(newResults.filter(r => r.isCorrect).length);
    setSubmitted(true);
    setShowResults(true);
  };

  const handleReset = () => {
    setAnswers({}); setSubmitted(false); setResults([]); setScore(null); setShowResults(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="max-w-4xl mx-auto py-8 md:py-12">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            {selectedType && (
              <Button 
                variant="outline" 
                onClick={() => setSelectedType("")}
                className="border-purple-300 dark:border-purple-600 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/20"
              >
                ← Back to Types
              </Button>
            )}
            <Link to="/">
              <Button variant="outline" className="border-purple-300 dark:border-purple-600 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/20">
                ← Home
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Quiz Challenge
              </h1>
            </div>
          </div>

          {/* Select Language - Right */}
          <div className="flex items-center gap-3">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              {loading ? (
                <>
                  <RotateCcw className="w-4 h-4 animate-spin" />
                  Loading...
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
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
            )}
          </div>
        </header>

        {/* Error Message */}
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

        {/* Question Type Selection - When Quizzes Loaded */}
        {!loading && quizzesData.length > 0 && !selectedType && (
          <div className="text-center py-12">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                Select Quiz Type
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                Choose the type of questions you want to attempt for {language.charAt(0).toUpperCase() + language.slice(1)}
              </p>
            </div>

            {/* Question Type Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8 max-w-2xl mx-auto">
              {availableTypes.map((type) => {
                const quiz = quizzesData.find(q => q.type === type);
                const questionCount = quiz?.questions?.length || 0;
                
                return (
                  <Card
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className="cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg border-2 border-purple-200 dark:border-purple-800 hover:border-purple-500 dark:hover:border-purple-400"
                  >
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl mb-3">
                        {typeIcons[type]}
                      </div>
                      <h3 className="font-semibold text-gray-800 dark:text-gray-200 text-lg mb-2">
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {questionCount} questions
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            
            <div className="text-center">
              <Button
                onClick={() => setSelectedType(availableTypes[0])}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-8 py-3 text-lg"
              >
                Start with {availableTypes[0]?.charAt(0).toUpperCase() + availableTypes[0]?.slice(1)}
              </Button>
            </div>
          </div>
        )}
        {questionsList.length === 0 && !loading && quizzesData.length === 0 && (
          <div className="text-center py-12">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                Ready to Test Your Knowledge?
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                Select a programming language to start your quiz challenge
              </p>
            </div>
            
            {/* Language Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
              {languages.map((lang) => (
                <Card
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg ${
                    language === lang ? "border-purple-500 bg-purple-50 dark:bg-purple-950/20 ring-2 ring-purple-500" : "border-gray-200 dark:border-gray-700 hover:border-purple-300"
                  }`}
                >
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl mb-2">{langIcons[lang]}</div>
                    <h3 className="font-semibold text-gray-800 dark:text-gray-200">{lang.charAt(0).toUpperCase() + lang.slice(1)}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <RotateCcw className="w-8 h-8 animate-spin text-purple-600" />
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                Loading Questions...
              </h2>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Getting your quiz ready
            </p>
          </div>
        )}


        {questionsList.length > 0 && (
          <div className="flex gap-6 mb-6 h-[calc(100vh-100px)]">
            {/* Questions Section - Left Side - Scrollable */}
            <div className="flex-1 overflow-y-auto space-y-6 pr-2">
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
                        {q.options.map((option, optIdx) => (
                          <OptionButton
                            key={optIdx}
                            option={option}
                            index={optIdx}
                            isSelected={userAnswer === optIdx}
                            isCorrect={optIdx === result?.correctAnswer}
                            isWrong={userAnswer === optIdx && !result?.isCorrect}
                            submitted={submitted}
                            onClick={() => handleAnswer(idx, optIdx)}
                          />
                        ))}
                      </div>
                    )}

                    {q.type === "truefalse" && (
                      <div className="grid grid-cols-2 gap-4">
                        {[0, 1].map((value) => (
                          <TrueFalseButton
                            key={value}
                            label={value === 1 ? "True" : "False"}
                            value={value}
                            isSelected={userAnswer === value}
                            isCorrect={value === result?.correctAnswer}
                            isWrong={userAnswer === value && !result?.isCorrect}
                            submitted={submitted}
                            onClick={handleAnswer}
                          />
                        ))}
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

            {/* Progress and Submit Section - Right Side - Fixed */}
            {!submitted && (
              <div className="w-80 space-y-4 flex-shrink-0">
                <Card className="shadow-md">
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
                
                <Button
                  onClick={handleSubmit}
                  disabled={!allAnswered || loading}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-lg py-6 font-bold shadow-lg"
                >
                  <Trophy className="w-5 h-5 mr-2" />
                  {allAnswered ? "Submit Quiz" : `Answer ${questionsList.length - Object.keys(answers).length} more question(s)`}
                </Button>
              </div>
            )}
          </div>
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

