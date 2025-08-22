"use client";
import { useState } from "react";

const questions = [
  {
    question: "What is 12 + 8?",
    options: ["18", "20", "22", "24"],
    answer: "20",
  },
  {
    question: "What is the square root of 64?",
    options: ["6", "7", "8", "9"],
    answer: "8",
  },
  {
    question: "Solve: 5 × (2 + 3)",
    options: ["25", "20", "30", "15"],
    answer: "25",
  },
];

export default function MathQuizPage() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (selected: string) => {
    const isCorrect = selected === questions[current].answer;
    if (isCorrect) setScore(score + 1);

    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div className="min-h-screen bg-white py-16 px-4 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-10 text-gray-900">Math Quiz</h1>

      {showScore ? (
        <div className="text-2xl font-semibold text-green-700">
          You scored {score} out of {questions.length}!
        </div>
      ) : (
        <div className="w-full max-w-xl bg-gray-50 p-8 rounded-2xl shadow-xl">
          <h2 className="text-xl font-semibold mb-8 text-gray-900">{questions[current].question}</h2>
          <div className="grid grid-cols-2 gap-6">
            {questions[current].options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className="bg-blue-600 text-white py-3 px-6 rounded-lg font-medium
                           shadow-md hover:bg-blue-700 hover:shadow-lg
                           transition duration-300 ease-in-out
                           transform hover:-translate-y-1"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
