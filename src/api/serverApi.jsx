import axios from "axios";

const api = axios.create({
    // baseURL: "http://localhost:5000/api",
    baseURL: "https://quizmasterbackend.onrender.com/api",
    headers: {
        "Content-Type": "application/json",
    },
});

export const registerUser = async (email, password) => {
    const response = await api.post("/auth/register", { email, password });
    return response.data;
};

export const loginUser = async (email, password) => {
    const response = await api.post("/auth/login", { email, password });
    return response.data;
};

export const publishQuiz = async (payload) => {
  const token = localStorage.getItem("authToken");
  const res = await api.post("/quizzes/quiz", payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const getQuizzesByLanguage = async (language) => {
  const res = await api.get("/quizzes/quiz", { params: { language } });
  return res.data;
};

