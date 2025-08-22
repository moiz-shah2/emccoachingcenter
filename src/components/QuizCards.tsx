"use client";
import { useRouter } from "next/navigation";
import { FaKeyboard, FaFlask, FaLaptopCode, FaCalculator } from "react-icons/fa";

const quizzes = [
  { name: "English", route: "/quiz/english", icon: <FaKeyboard className="text-4xl text-blue-600" /> },
  { name: "Computer", route: "/quiz/computer", icon: <FaLaptopCode className="text-4xl text-blue-600" /> },
  { name: "Science", route: "/quiz/science", icon: <FaFlask className="text-4xl text-blue-600" /> },
  { name: "Math", route: "/quiz/math", icon: <FaCalculator className="text-4xl text-blue-600" /> },
];

export default function QuizCards() {
  const router = useRouter();

  return (
    <section className="bg-gradient-to-b from-white via-blue-100 to-white py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-14">
          Choose Your <span className="text-blue-600">Quiz</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {quizzes.map(({ name, route, icon }) => (
            <div
              key={name}
              onClick={() => router.push(route)}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl cursor-pointer transition-all transform hover:-translate-y-2 border border-gray-200"
            >
              <div className="flex justify-center mb-4">{icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{name} Quiz</h3>
              <p className="text-sm text-gray-600">Click to start {name} quiz</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
