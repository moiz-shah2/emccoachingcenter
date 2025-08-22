"use client";

import { useState, useEffect } from "react";

export default function PricePage() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved === "true") {
      setDarkMode(true);
    }
  }, []);

  const plans = [
    {
      name: "Basic",
      price: "$9.99/mo",
      features: [
        "Access to basic courses",
        "Community support",
        "Limited resources",
      ],
    },
    {
      name: "Pro",
      price: "$29.99/mo",
      features: [
        "All Basic features",
        "Premium courses access",
        "One-on-one mentorship",
        "Certificate of completion",
      ],
    },
    {
      name: "Enterprise",
      price: "$99.99/mo",
      features: [
        "All Pro features",
        "Team access",
        "Dedicated account manager",
        "Custom solutions",
      ],
    },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center py-12 px-6 ${
        darkMode
          ? "bg-gradient-to-tr from-gray-900 via-gray-800 to-gray-700 text-gray-100"
          : "bg-gradient-to-tr from-blue-100 via-cyan-100 to-blue-200 text-gray-900"
      }`}
    >
      <h1
        className={`text-5xl md:text-6xl font-extrabold mb-20 text-center bg-clip-text text-transparent ${
          darkMode
            ? "bg-gradient-to-r from-purple-400 via-pink-500 to-red-500"
            : "bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-700"
        } drop-shadow-md`}
      >
        Choose Your Plan
      </h1>

      <div className="grid gap-12 max-w-7xl w-full md:grid-cols-3">
        {plans.map((plan, idx) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl p-10 shadow-lg transform transition-transform duration-500 hover:-translate-y-3 hover:shadow-2xl cursor-pointer ${
              darkMode
                ? "bg-gray-800 hover:bg-gradient-to-r hover:from-indigo-600 hover:via-purple-700 hover:to-pink-600 hover:text-white"
                : "bg-white hover:bg-gradient-to-r hover:from-blue-500 hover:via-cyan-600 hover:to-blue-700 hover:text-white"
            }`}
          >
            {/* Highlight Pro Plan */}
            {idx === 1 && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full bg-pink-500 text-white font-semibold text-sm shadow-lg">
                Most Popular
              </div>
            )}

            <h2 className="text-3xl font-semibold mb-6">{plan.name}</h2>
            <p className="text-5xl font-extrabold mb-8">{plan.price}</p>

            <ul className="space-y-4 mb-10">
              {plan.features.map((feature, i) => (
                <li
                  key={i}
                  className="flex items-center text-lg before:content-['✔'] before:text-green-400 before:mr-3"
                >
                  {feature}
                </li>
              ))}
            </ul>

            <button
              className={`w-full py-3 rounded-full font-semibold shadow-lg transition duration-300 ${
                darkMode
                  ? "bg-gradient-to-r from-purple-600 to-pink-500 hover:from-pink-500 hover:to-purple-600 text-white"
                  : "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-cyan-600 hover:to-blue-600 text-white"
              }`}
            >
              Get Started
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
