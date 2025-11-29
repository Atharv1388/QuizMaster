import React, { useState } from "react"
import { BookOpen, LogIn, UserPlus, ArrowRight, Zap, BarChart3, Users, Sparkles, Trophy, Target, Brain } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "../Layout/button"
import { Alert } from "../Layout/alert"
import { Card, CardContent } from "../Layout/card"

export function HomePage() {



  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-200/20 dark:bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-40 right-20 w-40 h-40 bg-blue-200/20 dark:bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute bottom-20 left-1/3 w-36 h-36 bg-teal-200/20 dark:bg-teal-600/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Header */}
      <header className="relative border-b border-purple-200/50 dark:border-purple-800/30 backdrop-blur-sm sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                QuizMaster
              </h1>
              <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-4">
            <Link to="/quizPage">
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium">
                Take Quiz
              </Button>
            </Link>
            <Link to="/auth">
              <Button variant="outline" className="border-purple-300 dark:border-purple-600 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/20">
                Login
              </Button>
            </Link>
            <Link to="/auth">
              <Button variant="outline" className="border-blue-300 dark:border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/20">
                Register
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="space-y-8 mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-purple-600 dark:text-purple-400 animate-pulse" />
            <h2 className="text-5xl sm:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent">
                Test Your Knowledge
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                with Confidence
              </span>
            </h2>
            <Sparkles className="w-8 h-8 text-blue-600 dark:text-blue-400 animate-pulse delay-300" />
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A modern, intuitive quiz platform designed for learners and educators. 
            Take quizzes, manage assessments, and track progress all in one beautiful place.
          </p>
          
          {/* Hero Stats */}
          <div className="flex justify-center gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">10K+</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">500+</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Quizzes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">95%</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Success Rate</div>
            </div>
          </div>
        </div>

        {/* Main CTA Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {/* Take Quiz Card */}
          <Card className="group relative overflow-hidden border-2 border-purple-200 dark:border-purple-800 hover:border-purple-500 dark:hover:border-purple-400 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardContent className="relative p-8">
              <div className="space-y-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/25 group-hover:scale-110 transition-transform duration-300">
                  <BookOpen className="w-10 h-10 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-3">Take a Quiz</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Challenge yourself with our curated collection of engaging quizzes across various topics and difficulty levels.
                  </p>
                </div>
              </div>
              <Link to="/quizPage">
                <Button className="w-full mt-8 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 group/btn">
                  Start Quiz
                  <ArrowRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Admin Login Card */}
          <Card className="group relative overflow-hidden border-2 border-blue-200 dark:border-blue-800 hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardContent className="relative p-8">
              <div className="space-y-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform duration-300">
                  <LogIn className="w-10 h-10 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-3">Admin Portal</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Access the admin dashboard to create, edit, and manage quizzes and monitor student progress.
                  </p>
                </div>
              </div>
              <Link to="/auth">
                <Button className="w-full mt-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 group/btn">
                  Admin Login
                  <ArrowRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Register Card */}
          <Card className="group relative overflow-hidden border-2 border-teal-200 dark:border-teal-800 hover:border-teal-500 dark:hover:border-teal-400 transition-all duration-300 hover:shadow-2xl hover:shadow-teal-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <CardContent className="relative p-8">
              <div className="space-y-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-600 to-blue-600 flex items-center justify-center shadow-lg shadow-teal-500/25 group-hover:scale-110 transition-transform duration-300">
                  <UserPlus className="w-10 h-10 text-white" />
                </div>
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-3">Create Account</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    New here? Join our community and start your learning journey with a personalized quiz experience.
                  </p>
                </div>
              </div>
              <Link to="/auth">
                <Button className="w-full mt-8 bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-semibold py-3 group/btn">
                  Register Now
                  <ArrowRight className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>


      {/* Footer */}
      <footer className="relative border-t border-purple-200/50 dark:border-purple-800/30 bg-gradient-to-br from-purple-50/50 to-blue-50/50 dark:from-slate-900/50 dark:to-slate-800/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                QuizMaster
              </h3>
              <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Empowering learners and educators with innovative quiz solutions. 
              Join our community and transform the way you learn and teach.
            </p>
            <div className="flex justify-center gap-6 mb-8">
              <Link to="/quizPage">
                <button className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  Take Quiz
                </button>
              </Link>
              <Link to="/auth">
                <button className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  Login
                </button>
              </Link>
              <Link to="/auth">
                <button className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  Register
                </button>
              </Link>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              &copy; 2025 QuizMaster. All rights reserved. Made with ❤️ and lots of quizzes.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
