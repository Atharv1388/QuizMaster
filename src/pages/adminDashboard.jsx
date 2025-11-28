import React, { useState, useEffect, useRef } from "react";
import { LogOut } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "../Layout/button";
import { Card } from "../Layout/card";
import { questionBank } from "../data/questionBank";
import { publishQuizRequest } from "../redux/Quiz/action";
import { useToast } from "../hooks/use-toast";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedType, setSelectedType] = useState("");

  const questionTypes = ["mcq", "truefalse", "mixed"];

  const { quiz, loading, error } = useSelector((state) => state.quiz);
  const prevLoadingRef = useRef(loading);
  const hasPublishedRef = useRef(false);

  useEffect(() => {
    if (prevLoadingRef.current && !loading && quiz) {
      toast({
        title: "Success",
        description: "Quiz published successfully!",
        variant: "default",
      });
      hasPublishedRef.current = true;
    }
    prevLoadingRef.current = loading;
  }, [quiz, loading, toast]);

  useEffect(() => {
    if (error && !loading && prevLoadingRef.current) {
      const errorMessage = typeof error === 'string' 
        ? error 
        : error?.message || 'Failed to publish quiz';
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    }
  }, [error, loading, toast]);

  const handleLanguageSelect = (lang) => {
    setSelectedLanguage(lang);
    setSelectedType("");
  };

  const handlePublish = () => {
    if (selectedLanguage && selectedType) {
      const transformedQuestions = questionBank[selectedLanguage][selectedType].map((question) => {
        let correctAnswer;
        if (question.type === "truefalse") {
          correctAnswer = question.correctAnswer === 1 ? "true" : "false";
        } else {
          correctAnswer = String(question.correctAnswer);
        }

        // Map "mixed" type to "mcq" since server only accepts "mcq", "truefalse", or "text"
        let questionType = question.type;
        if (questionType === "mixed") {
          questionType = "mcq";
        }

        return {
          questionText: question.text,
          options: question.options || [],
          correctAnswer: correctAnswer,
          type: questionType,
        };
      });

      const quizData = {
        title: `${selectedLanguage.toUpperCase()} ${selectedType.toUpperCase()} Quiz`,
        language: selectedLanguage,
        type: selectedType,
        questions: transformedQuestions,
      };
      dispatch(publishQuizRequest(quizData));
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 dark:from-slate-900 dark:to-slate-800">
      <header className="sticky top-0 z-40 border-b bg-card/80 backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-primary">QuizHub Dashboard</h1>
          <a href="/auth">
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <LogOut size={18} />
              Logout
            </Button>
          </a>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Create Quiz</h2>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <div className="text-sm mb-2">Select language</div>
              <div className="flex flex-wrap gap-2">
                {Object.keys(questionBank).map((lang) => (
                  <Button
                    key={lang}
                    variant={selectedLanguage === lang ? "default" : "outline"}
                    onClick={() => handleLanguageSelect(lang)}
                  >
                    {lang.toUpperCase()}
                  </Button>
                ))}
              </div>
            </div>

            {selectedLanguage && (
              <div>
                <div className="text-sm mb-2">Select question type</div>
                <div className="flex flex-wrap gap-2">
                  {questionTypes.map((type) => (
                    <Button
                      key={type}
                      variant={selectedType === type ? "default" : "outline"}
                      onClick={() => setSelectedType(type)}
                    >
                      {type.toUpperCase()}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {selectedLanguage && selectedType && (
              <div className="mt-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold">
                    Questions – {selectedLanguage.toUpperCase()} ({selectedType})
                  </h3>
                  <Button 
                    onClick={handlePublish}
                    disabled={loading}
                    className="bg-green-600 hover:bg-green-700 text-white disabled:opacity-50"
                  >
                    {loading ? "Publishing..." : "Publish"}
                  </Button>
                </div>

                <div className="space-y-3">
                  {questionBank[selectedLanguage][selectedType].map(
                    (question, index) => (
                      <Card key={index} className="p-4">
                        <p className="font-medium">
                          {index + 1}. {question.text}
                        </p>

                        {(question.type === "mcq" || question.type === "mixed") ? (
                          <ul className="ml-5 mt-2 list-disc text-sm">
                            {question.options.map((opt, i) => (
                              <li key={i}>{opt}</li>
                            ))}
                          </ul>
                        ) : null}

                        {question.type === "truefalse" ? (
                          <p className="mt-2 text-sm">
                            ✔ Correct Answer: {question.correctAnswer === 1 ? "True" : "False"}
                          </p>
                        ) : null}
                      </Card>
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </main>
  );
}

