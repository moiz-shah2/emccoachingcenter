"use client";
import Link from "next/link";

export default function QuizHomePage() {
  const subjects = [
    { name: "Mathematics", route: "/quiz/math" },
    { name: "Science", route: "/quiz/science" },
    { name: "English", route: "/quiz/english" },
    { name: "Computer", route: "/quiz/computer" },
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold mb-16 text-white">
          Choose Your <span className="text-blue-400">Quiz</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {subjects.map(({ name, route }) => (
            <Link key={name} href={route} passHref>
              <a
                className="relative block rounded-xl overflow-hidden cursor-pointer shadow-lg transform transition duration-500 hover:scale-105"
                aria-label={`Start ${name} Quiz`}
              >
                {/* Animated gradient background */}
                <span className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 animate-gradient-x blur-lg opacity-70 transition duration-500 group-hover:opacity-100"></span>

                {/* Content */}
                <div className="relative z-10 p-8 bg-gray-900 bg-opacity-80 rounded-xl">
                  <h3 className="text-white text-2xl font-semibold mb-3">
                    {name} Quiz
                  </h3>
                  <p className="text-gray-300 text-sm">
                    Click here to start {name} quiz
                  </p>
                </div>
              </a>
            </Link>
          ))}
        </div>
      </div>

      {/* Tailwind custom animation class for gradient */}
      <style jsx>{`
        @keyframes gradient-x {
          0% {
            background-position: 0% center;
          }
          50% {
            background-position: 100% center;
          }
          100% {
            background-position: 0% center;
          }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 5s ease infinite;
        }
      `}</style>
    </section>
  );
}
