import React from "react";

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16 px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-12 text-gray-900">
        Why Choose <span className="text-blue-600">EMC Coaching?</span>
      </h2>
      <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
        
        <div className="bg-blue-50 rounded-lg p-8 w-60 shadow-md text-left hover:shadow-xl transition-shadow duration-300">
          <div className="text-5xl mb-5">👩‍🏫</div>
          <h3 className="font-semibold text-gray-900 mb-3">Experienced Teachers</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Our teachers have 10+ years of teaching experience and personalized attention for every student.
          </p>
        </div>

        <div className="bg-blue-50 rounded-lg p-8 w-60 shadow-md text-left hover:shadow-xl transition-shadow duration-300">
          <div className="text-5xl mb-5">🧠</div>
          <h3 className="font-semibold text-gray-900 mb-3">Interactive Learning</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Engaging classes with real-life examples and hands-on problem solving.
          </p>
        </div>

        <div className="bg-blue-50 rounded-lg p-8 w-60 shadow-md text-left hover:shadow-xl transition-shadow duration-300">
          <div className="text-5xl mb-5">⏰</div>
          <h3 className="font-semibold text-gray-900 mb-3">Flexible Timings</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Choose class timings that fit your schedule for better convenience.
          </p>
        </div>

        <div className="bg-blue-50 rounded-lg p-8 w-60 shadow-md text-left hover:shadow-xl transition-shadow duration-300">
          <div className="text-5xl mb-5">💰</div>
          <h3 className="font-semibold text-gray-900 mb-3">Affordable Fees</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Quality education at prices that don’t break your budget.
          </p>
        </div>

      </div>
    </section>
  );
}
