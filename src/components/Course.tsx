import React from "react";

const CoursesSection = () => {
  return (
    <section className="bg-gray-50 py-16 px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-12 text-gray-900">
        Our <span className="text-blue-600">Courses</span>
      </h2>
      <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
        {/* Mathematics Card */}
        <div className="bg-gradient-to-r from-blue-100 via-blue-50 to-white rounded-xl p-8 w-60 shadow-lg hover:shadow-2xl transition-shadow duration-500 text-left cursor-pointer">
          <div className="text-4xl mb-5">📘</div>
          <h3 className="font-bold text-blue-700 text-lg mb-2">Mathematics</h3>
          <p className="text-gray-700 text-sm">
            Expert guidance for all levels
          </p>
        </div>

        {/* Science Card */}
        <div className="bg-gradient-to-r from-blue-100 via-blue-50 to-white rounded-xl p-8 w-60 shadow-lg hover:shadow-2xl transition-shadow duration-500 text-left cursor-pointer">
          <div className="text-4xl mb-5">🔬</div>
          <h3 className="font-bold text-blue-700 text-lg mb-2">Science</h3>
          <p className="text-gray-700 text-sm">
            Physics, Chemistry, and Biology
          </p>
        </div>

        {/* English Card */}
        <div className="bg-gradient-to-r from-blue-100 via-blue-50 to-white rounded-xl p-8 w-60 shadow-lg hover:shadow-2xl transition-shadow duration-500 text-left cursor-pointer">
          <div className="text-4xl mb-5">✍️</div>
          <h3 className="font-bold text-blue-700 text-lg mb-2">English</h3>
          <p className="text-gray-700 text-sm">
            Grammar, literature, and writing skills
          </p>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
