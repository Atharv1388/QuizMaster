import React, { useState } from "react"
import { BookOpen, LogIn, UserPlus, ArrowRight, Zap, BarChart3, Users } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "../Layout/button"
import { Alert } from "../Layout/alert"

export function HomePage() {



  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              QuizMaster
            </h1>
          </div>
          <nav className="hidden md:flex gap-6">
            <button className="text-foreground/70 hover:text-foreground transition-colors text-sm font-medium">
              Features
            </button>
            <button className="text-foreground/70 hover:text-foreground transition-colors text-sm font-medium">
              About
            </button>
            <button className="text-foreground/70 hover:text-foreground transition-colors text-sm font-medium">
              Contact
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="space-y-6 mb-12">
          <h2 className="text-5xl sm:text-6xl font-bold text-balance leading-tight">
            Test Your Knowledge
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              with Confidence
            </span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance">
            A modern, intuitive quiz platform designed for learners and educators. Take quizzes, manage assessments, and
            track progress all in one place.
          </p>
        </div>

        {/* Main CTA Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {/* Take Quiz Card */}
          <div
              className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl blur-xl transition-all duration-300 group-hover:blur-2xl opacity-0 group-hover:opacity-100" />
            <div className="relative bg-card border border-border/50 rounded-2xl p-8 h-full flex flex-col justify-between transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-lg hover:shadow-primary/10">
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-card-foreground text-left">Take a Quiz</h3>
                <p className="text-foreground/60 text-left">
                  Challenge yourself with our curated collection of engaging quizzes across various topics and
                  difficulty levels.
                </p>
              </div>
              <Link to="/quizPage">
                <Button className="w-full mt-6 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground group/btn">
                  Start Quiz
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Admin Login Card */}
          <div
            className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl blur-xl transition-all duration-300 group-hover:blur-2xl opacity-0 group-hover:opacity-100" />
            <div className="relative bg-card border border-border/50 rounded-2xl p-8 h-full flex flex-col justify-between transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-lg hover:shadow-primary/10">
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300">
                  <LogIn className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-card-foreground text-left">Admin Login</h3>
                <p className="text-foreground/60 text-left">
                  Access the admin dashboard to create, edit, and manage quizzes and monitor student progress.
                </p>
              </div>
              <Link to="/auth">
                <Button className="w-full mt-6 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground group/btn">
                  Admin Portal
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Register Card */}
          <div
            className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl blur-xl transition-all duration-300 group-hover:blur-2xl opacity-0 group-hover:opacity-100" />
            <div className="relative bg-card border border-border/50 rounded-2xl p-8 h-full flex flex-col justify-between transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-lg hover:shadow-primary/10">
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300">
                  <UserPlus className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-card-foreground text-left">Create Account</h3>
                <p className="text-foreground/60 text-left">
                  New here? Join our community and start your learning journey with a personalized quiz experience.
                </p>
              </div>
              <Link to="/auth">
                <Button className="w-full mt-6 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground group/btn">
                  Register Now
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-border/40">
        <h2 className="text-4xl font-bold text-center mb-12 text-balance">
          Why Choose{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">QuizMaster</span>?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">Lightning Fast</h3>
            <p className="text-foreground/70">
              Instant feedback and real-time results to help you understand your performance immediately.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">Detailed Analytics</h3>
            <p className="text-foreground/70">
              Track your progress with comprehensive statistics and insights into your learning patterns.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">Community Driven</h3>
            <p className="text-foreground/70">
              Join thousands of learners and educators in our growing platform for collaborative learning.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center text-foreground/70 text-sm">
          <p>&copy; 2025 QuizMaster. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
