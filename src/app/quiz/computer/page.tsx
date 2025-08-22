"use client";
import { useState } from "react";

const questions = [
  {
    question: "What does CPU stand for?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Performance Unit",
      "Control Processing Unit",
    ],
    answer: "Central Processing Unit",
  },
  {
    question: "Which of these is an input device?",
    options: ["Keyboard", "Monitor", "Printer", "Speaker"],
    answer: "Keyboard",
  },
  {
    question: "What does RAM stand for?",
    options: [
      "Random Access Memory",
      "Read Access Memory",
      "Run Accept Memory",
      "Random Active Memory",
    ],
    answer: "Random Access Memory",
  },
];

export default function ComputerQuizPage() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (selected: string) => {
    if (selected === questions[current].answer) {
      setScore(score + 1);
    }
    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div className="min-h-screen bg-white py-16 px-4 flex flex-col items-center">
      <h1 className="text-3xl font-extrabold mb-12 text-blue-900 drop-shadow-md">
        Computer Quiz
      </h1>

      {showScore ? (
        <div className="text-3xl font-semibold text-green-700 animate-pulse">
          You scored {score} out of {questions.length}!
        </div>
      ) : (
        <div className="w-full max-w-xl bg-gray-50 p-10 rounded-3xl shadow-2xl">
          <h2 className="text-2xl font-semibold mb-10 text-gray-900 drop-shadow-sm">
            {questions[current].question}
          </h2>
          <div className="grid grid-cols-2 gap-8">
            {questions[current].options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className="bg-blue-700 text-white py-3 px-8 rounded-xl font-semibold
                           shadow-lg hover:bg-blue-900 hover:shadow-2xl
                           transition duration-400 ease-in-out
                           transform hover:-translate-y-1 hover:scale-105"
                aria-label={`Answer option: ${option}`}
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
