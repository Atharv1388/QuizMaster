import React from "react"
import { Routes, Route } from "react-router-dom";
import { HomePage } from "../pages/Home"
import { Auth } from "../pages/adminAuth"
import Dashboard from "../pages/adminDashboard"
import QuizPage from "../pages/quizePage"

export default function AppRoutes() {
    return (
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/quizPage" element={<QuizPage />} />
            </Routes>
    )
}