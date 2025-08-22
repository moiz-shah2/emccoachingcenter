"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, Atom, FlaskConical, Dna, Search, SortAsc, User } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

// Fix SSR issue for Tilt
const Tilt = dynamic(() => import("react-parallax-tilt"), { ssr: false });

export default function CourseCardPage() {
  // Define courses data
  const courses = [
    {
      title: "Mathematics",
      description:
        "Sharpen your logical thinking and master algebra, calculus, and geometry step by step.",
      image: "/maths.jpg",
      level: "Beginner to Advanced",
      icon: <BookOpen className="w-4 h-4" />,
      category: "Mathematics",
      rating: 4,
    },
    {
      title: "Physics",
      description:
        "Unravel the mysteries of the universe—mechanics, waves, energy, and modern physics.",
      image: "/physics.jpg",
      level: "Intermediate to Advanced",
      icon: <Atom className="w-4 h-4" />,
      category: "Physics",
      rating: 5,
    },
    {
      title: "Chemistry",
      description:
        "Dive into organic, inorganic, and physical chemistry with real-world applications.",
      image: "/chemistry.jpg",
      level: "Beginner to Advanced",
      icon: <FlaskConical className="w-4 h-4" />,
      category: "Chemistry",
      rating: 4,
    },
    {
      title: "Biology",
      description:
        "Explore the science of life—genetics, ecosystems, and human anatomy, interactively.",
      image: "/biology.jpg",
      level: "All Levels",
      icon: <Dna className="w-4 h-4" />,
      category: "Biology",
      rating: 4.5,
    },
    // Additional Subjects
    {
      title: "Computer Science",
      description:
        "Learn programming, algorithms, data structures, and dive into software engineering.",
      image: "/computer.jpg",
      level: "Intermediate to Advanced",
      icon: <User className="w-4 h-4" />,
      category: "Computer Science",
      rating: 5,
    },
    {
      title: "English Literature",
      description:
        "Study classic English literature, poetry, and literary analysis for all levels.",
      image: "/english.jpg",
      level: "Beginner to Advanced",
      icon: <BookOpen className="w-4 h-4" />,
      category: "English Literature",
      rating: 4.7,
    },
    {
      title: "History",
      description:
        "Explore the world’s history, from ancient civilizations to modern world events.",
      image: "/history.jpg",
      level: "All Levels",
      icon: <BookOpen className="w-4 h-4" />,
      category: "History",
      rating: 4.2,
    },
  ];

  // States for category filter, search term, sorting, and pagination
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("A-Z");
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 4;

  // ✅ Sorting Logic
  const sortCourses = (data: typeof courses) => {
    if (sortOption === "A-Z") {
      return [...data].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortOption === "Z-A") {
      return [...data].sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortOption === "Beginner → Advanced") {
      return [...data].sort((a, b) => a.level.localeCompare(b.level));
    } else if (sortOption === "Advanced → Beginner") {
      return [...data].sort((a, b) => b.level.localeCompare(a.level));
    }
    return data;
  };

  // ✅ Filter + Search Logic
  const filteredCourses = sortCourses(
    courses.filter((c) => {
      const matchesCategory =
        selectedCategory === "All" || c.category === selectedCategory;
      const matchesSearch =
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    })
  );

  // ✅ Pagination Logic
  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);
  const startIndex = (currentPage - 1) * coursesPerPage;
  const paginatedCourses = filteredCourses.slice(
    startIndex,
    startIndex + coursesPerPage
  );

  return (
    <section className="bg-gradient-to-b from-white via-blue-50 to-white pt-28 pb-20 px-6">
      {/* Heading */}
      <div className="text-center mb-12">
        <motion.h2
          className="text-5xl font-extrabold tracking-tight text-gray-900"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Explore Our{" "}
          <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Courses
          </span>
        </motion.h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto mt-3 rounded-full"></div>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
          Learn from expert educators through structured pathways designed to
          help you succeed in every subject.
        </p>
      </div>

      {/* Search + Filter + Sort Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto mb-12">
        {/* Search Bar */}
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-200 
                       outline-none shadow-sm text-sm text-gray-900"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-3 flex-wrap justify-center">
          {["All", "Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "English Literature", "History"].map(
            (category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentPage(1); // reset page
                }}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition shadow-sm
                ${selectedCategory === category
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-blue-50"
                }`}
              >
                {category}
              </button>
            )
          )}
        </div>

        {/* Sort Dropdown */}
        <div className="relative">
          <SortAsc className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-200 
                       outline-none shadow-sm text-sm text-gray-900"
          >
            <option>A-Z</option>
            <option>Z-A</option>
            <option>Beginner → Advanced</option>
            <option>Advanced → Beginner</option>
          </select>
        </div>
      </div>

      {/* Cards */}
      <motion.div
        className="max-w-7xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {paginatedCourses.length > 0 ? (
          paginatedCourses.map((course, idx) => (
            <Tilt
              key={idx}
              glareEnable={true}
              glareMaxOpacity={0.15}
              glareBorderRadius="16px"
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              transitionSpeed={1000}
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="group flex flex-col bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg 
                         border border-gray-200 hover:border-blue-400
                         overflow-hidden hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 
                           (max-width: 1200px) 50vw, 
                           25vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-600/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <span className="inline-block text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full mb-3">
                      {course.level}
                    </span>

                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition">
                      {course.title}
                    </h3>
                    <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  {/* Rating */}
                  <div className="mt-3 flex items-center">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={`text-yellow-400 ${i < course.rating ? "text-yellow-500" : ""}`}
                      >
                        ★
                      </span>
                    ))}
                  </div>

                  <motion.a
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    href="/contact"
                    className="mt-5 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-2.5 px-5 rounded-lg font-semibold shadow-md hover:shadow-lg transition"
                  >
                    {course.icon}
                    Enroll Now
                  </motion.a>
                </div>
              </motion.div>
            </Tilt>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            No courses found.
          </p>
        )}
      </motion.div>

      {/* ✅ Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-12 gap-4">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-5 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-blue-50 disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-gray-700 font-semibold">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-5 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-blue-50 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}
