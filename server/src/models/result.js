import mongoose from "mongoose";

const ResultSchema = new mongoose.Schema({
    quiz: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "questions",
        required: true,
    },
    correctAnswer: {
        type: Number,
        required: true,
    },
    givenAnswer: {
        type: String,
        required: true,
    },
    userEmail: {
        type: String,
        required: true,
    },
    score: {
        type: Number,
        required: true,
    },
    totalScore: {
        type: Number,
        required: true,
    },
    language: {
        type: String,
    },
},
    { timestamps: true }
);

export default mongoose.model("Result", ResultSchema);