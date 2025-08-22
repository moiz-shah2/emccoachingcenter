"use client";

import CountUp from "react-countup";
import { useEffect, useState } from "react";

export default function SocialProof() {
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("social-proof");
      if (section) {
        const top = section.getBoundingClientRect().top;
        const isVisible = top < window.innerHeight;
        if (isVisible) {
          setStartCount(true);
          window.removeEventListener("scroll", handleScroll);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const stats = [
    {
      icon: "🎓",
      value: 1200,
      suffix: "+",
      label: "Students Enrolled",
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: "👨‍🏫",
      value: 25,
      suffix: "+",
      label: "Expert Teachers",
      color: "from-green-400 to-emerald-500",
    },
    {
      icon: "⭐",
      value: 980,
      suffix: "+",
      label: "5-Star Reviews",
      color: "from-yellow-400 to-orange-400",
    },
    {
      icon: "📚",
      value: 8,
      suffix: "+",
      label: "Subjects Covered",
      color: "from-pink-500 to-red-500",
    },
  ];

  return (
    <section
      id="social-proof"
      className="relative py-24 px-4 sm:px-8 md:px-16 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 overflow-hidden"
    >
      {/* Decorative BG Circles */}
      <div className="absolute -top-10 -left-10 w-72 h-72 bg-blue-200 opacity-30 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-cyan-300 opacity-20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto z-10 relative">
        <h2 className="text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-14">
          Trusted by{" "}
          <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
            Thousands of Students
          </span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-xl shadow-lg p-6 text-center bg-white/60 dark:bg-gray-800/60 backdrop-blur-lg transition duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div
                className={`w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-gradient-to-r ${item.color} text-white text-3xl shadow-lg`}
              >
                {item.icon}
              </div>
              <div className="text-3xl font-bold text-gray-800 dark:text-white">
                {startCount ? <CountUp end={item.value} duration={2} /> : "0"}
                {item.suffix}
              </div>
              <p className="mt-1 text-gray-600 dark:text-gray-300">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
