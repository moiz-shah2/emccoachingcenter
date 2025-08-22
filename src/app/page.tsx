"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import UpcomingEvents from "@/components/UpcomingEvents";
import Course from "@/components/Course";
import QuizCards from "@/components/QuizCards";
import StatsSection from "@/components/StatsSection";
import Testimonials from "@/components/Testimonials";
import Chatbot from "@/components/chatbot"; // <-- Import Chatbot

export default function HomePage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-purple-800 via-indigo-700 to-cyan-600 z-50 opacity-100 transition-opacity">
        <div className="bg-white px-10 py-8 rounded-3xl shadow-2xl flex flex-col items-center animate-fade-in">
          <img
            src="/logo.png"
            alt="EMC Logo"
            className="w-20 h-20 mt-4 animate-pulse"
          />
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 tracking-tight mt-4 transform transition-all duration-500 ease-in-out hover:scale-110">
            EMC Coaching
          </h1>
          <p className="text-lg text-gray-300 mt-2 font-light leading-relaxed opacity-80 transform transition-all duration-500 ease-in-out hover:text-white">
            Empowering Young Minds
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Hero />
      <WhyChooseUs />
      <UpcomingEvents />
      <Course />
      <QuizCards />
      <StatsSection />
      <Testimonials />

      {/* Chatbot Component */}
      <Chatbot />
    </>
  );
}
