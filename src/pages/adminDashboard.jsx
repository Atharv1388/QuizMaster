import React, { useState, useEffect, useRef } from "react";
import { LogOut } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "../Layout/button";
import { Card } from "../Layout/card";
import { questionBank } from "../data/questionBank";
import { publishQuizRequest } from "../redux/Quiz/action";
import { logout } from "../redux/Auth/action";
import { useToast } from "../hooks/use-toast";
import { useNavigate } from "react-router-dom";

const questionTypes = ["mcq", "truefalse", "mixed"];

export default function Dashboard() {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedType, setSelectedType] = useState("");

  const { quiz, loading, error } = useSelector((state) => state.quiz);
  const prevLoadingRef = useRef(loading);

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem("authToken");
    localStorage.removeItem("authRole");
    
    // Dispatch logout action
    dispatch(logout());
    
    // Navigate to auth page
    navigate("/auth");
  };

  useEffect(() => {
    if (prevLoadingRef.current && !loading && quiz) {
      toast({ title: "Success", description: "Quiz published successfully!" });
    }
    if (error && !loading && prevLoadingRef.current) {
      toast({ 
        title: "Error", 
        description: typeof error === 'string' ? error : error?.message || 'Failed to publish quiz',
        variant: "destructive" 
      });
    }
    prevLoadingRef.current = loading;
  }, [quiz, loading, error, toast]);

  const handlePublish = () => {
    if (!selectedLanguage || !selectedType) return;
    
    const transformedQuestions = questionBank[selectedLanguage][selectedType].map((question) => ({
      questionText: question.text,
      options: question.options || [],
      correctAnswer: question.type === "truefalse" 
        ? (question.correctAnswer === 1 ? "true" : "false")
        : String(question.correctAnswer),
      type: question.type === "mixed" ? "mcq" : question.type,
    }));

    dispatch(publishQuizRequest({
      title: `${selectedLanguage.toUpperCase()} ${selectedType.toUpperCase()} Quiz`,
      language: selectedLanguage,
      type: selectedType,
      questions: transformedQuestions,
    }));
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <header className="sticky top-0 z-40 border-b border-purple-200/50 dark:border-purple-800/30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">QuizHub Dashboard</h1>
          <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2 border-purple-300 dark:border-purple-600 text-purple-600 dark:text-purple-400">
            <LogOut size={18} />
            Logout
          </Button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <Card className="p-6 mb-8 border-2 border-purple-200 dark:border-purple-800">
          <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-gray-100">Create Quiz</h2>

          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Select Language</label>
              <div className="flex flex-wrap gap-2">
                {Object.keys(questionBank).map((lang) => (
                  <Button
                    key={lang}
                    variant={selectedLanguage === lang ? "default" : "outline"}
                    onClick={() => { setSelectedLanguage(lang); setSelectedType(""); }}
                    className={selectedLanguage === lang ? "bg-purple-600 hover:bg-purple-700" : "border-purple-300 dark:border-purple-600 text-purple-600 dark:text-purple-400"}
                  >
                    {lang.toUpperCase()}
                  </Button>
                ))}
              </div>
            </div>

            {selectedLanguage && (
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Select Question Type</label>
                <div className="flex flex-wrap gap-2">
                  {questionTypes.map((type) => (
                    <Button
                      key={type}
                      variant={selectedType === type ? "default" : "outline"}
                      onClick={() => setSelectedType(type)}
                      className={selectedType === type ? "bg-blue-600 hover:bg-blue-700" : "border-blue-300 dark:border-blue-600 text-blue-600 dark:text-blue-400"}
                    >
                      {type.toUpperCase()}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {selectedLanguage && selectedType && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                    Questions – {selectedLanguage.toUpperCase()} ({selectedType})
                  </h3>
                  <Button 
                    onClick={handlePublish}
                    disabled={loading}
                    className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white"
                  >
                    {loading ? "Publishing..." : "Publish"}
                  </Button>
                </div>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {questionBank[selectedLanguage][selectedType].map((question, index) => (
                    <Card key={index} className="p-4 border border-gray-200 dark:border-gray-700">
                      <p className="font-medium text-gray-800 dark:text-gray-100">
                        {index + 1}. {question.text}
                      </p>
                      {(question.type === "mcq" || question.type === "mixed") && (
                        <ul className="ml-5 mt-2 list-disc text-sm text-gray-600 dark:text-gray-400">
                          {question.options.map((opt, i) => <li key={i}>{opt}</li>)}
                        </ul>
                      )}
                      {question.type === "truefalse" && (
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                          ✔ Correct Answer: {question.correctAnswer === 1 ? "True" : "False"}
                        </p>
                      )}
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </main>
  );
}

