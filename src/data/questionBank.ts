
// QUESTION BANK
export const questionBank: any = {
  javascript: {
    mcq: [
      {
        type: "mcq",
        text: "What is the correct way to declare a variable?",
        options: ["var x = 5", "variable x = 5", "x := 5", "declare x = 5"],
        correctAnswer: 0,
      },
      {
        type: "mcq",
        text: "Which method converts JSON string to object?",
        options: ["JSON.parse()", "JSON.stringify()", "Object.parse()", "parseJSON()"],
        correctAnswer: 0,
      },
    ],
    truefalse: [
      { type: "truefalse", text: "JavaScript is single-threaded.", correctAnswer: 1 },
      { type: "truefalse", text: "let has function scope.", correctAnswer: 0 },
    ],
    mixed: [
      {
        type: "mixed",
        text: "What is the output of len('hello')?",
        options: ["4", "5", "6", "Error"],
        correctAnswer: 1,
      },
    ],
  },

  python: {
    mcq: [
      {
        type: "mcq",
        text: "Which keyword is used to define a function in Python?",
        options: ["function", "def", "func", "define"],
        correctAnswer: 1,
      },
      {
        type: "mcq",
        text: "What is the output of len('hello')?",
        options: ["4", "5", "6", "Error"],
        correctAnswer: 1,
      },
    ],
    truefalse: [
      { type: "truefalse", text: "Python is case-sensitive.", correctAnswer: 1 },
      { type: "truefalse", text: "Lists in Python are immutable.", correctAnswer: 0 },
    ],
    mixed: [
      {
        type: "mixed",
        text: "What is the output of len('hello')?",
        options: ["4", "5", "6", "Error"],
        correctAnswer: 1,
      },
    ],
  },
};
