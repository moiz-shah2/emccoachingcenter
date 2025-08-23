"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, Atom, FlaskConical, Dna, Search, SortAsc, User } from "lucide-react";
import dynamic from "next/dynamic";
import { useState, useEffect, useMemo } from "react";

// Fix SSR issue for Tilt
const Tilt = dynamic(() => import("react-parallax-tilt"), { ssr: false });

// Helper: Map level string to numeric value for sorting
const levelOrder: Record<string, number> = {
  "Beginner": 1,
  "Beginner to Advanced": 2,
  "Intermediate": 3,
  "Intermediate to Advanced": 4,
  "Advanced": 5,
  "All Levels": 6,
};

function debounce<T extends (...args: any[]) => void>(func: T, wait: number) {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export default function CourseCardPage() {
  const courses = [
    {
      title: "Mathematics",
      description:
        "Sharpen your logical thinking and master algebra, calculus, and geometry step by step.",
      image: "/maths.jpg",
      level: "Beginner to Advanced",
      icon: <BookOpen className="w-4 h-4" aria-hidden="true" />,
      category: "Mathematics",
      rating: 4,
    },
    {
      title: "Physics",
      description:
        "Unravel the mysteries of the universe—mechanics, waves, energy, and modern physics.",
      image: "/physics.jpg",
      level: "Intermediate to Advanced",
      icon: <Atom className="w-4 h-4" aria-hidden="true" />,
      category: "Physics",
      rating: 5,
    },
    {
      title: "Chemistry",
      description:
        "Dive into organic, inorganic, and physical chemistry with real-world applications.",
      image: "/chemistry.jpg",
      level: "Beginner to Advanced",
      icon: <FlaskConical className="w-4 h-4" aria-hidden="true" />,
      category: "Chemistry",
      rating: 4,
    },
    {
      title: "Biology",
      description:
        "Explore the science of life—genetics, ecosystems, and human anatomy, interactively.",
      image: "/biology.jpg",
      level: "All Levels",
      icon: <Dna className="w-4 h-4" aria-hidden="true" />,
      category: "Biology",
      rating: 4.5,
    },
    {
      title: "Computer Science",
      description:
        "Learn programming, algorithms, data structures, and dive into software engineering.",
      image: "/computer.jpg",
      level: "Intermediate to Advanced",
      icon: <User className="w-4 h-4" aria-hidden="true" />,
      category: "Computer Science",
      rating: 5,
    },
    {
      title: "English Literature",
      description:
        "Study classic English literature, poetry, and literary analysis for all levels.",
      image: "/english.jpg",
      level: "Beginner to Advanced",
      icon: <BookOpen className="w-4 h-4" aria-hidden="true" />,
      category: "English Literature",
      rating: 4.7,
    },
    {
      title: "History",
      description:
        "Explore the world’s history, from ancient civilizations to modern world events.",
      image: "/history.jpg",
      level: "All Levels",
      icon: <BookOpen className="w-4 h-4" aria-hidden="true" />,
      category: "History",
      rating: 4.2,
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortOption, setSortOption] = useState("A-Z");
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 4;

  // Debounce search term update
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(searchTerm), 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Sort function improved with level numeric sorting
  const sortCourses = (data: typeof courses) => {
    if (sortOption === "A-Z") {
      return [...data].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortOption === "Z-A") {
      return [...data].sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortOption === "Beginner → Advanced") {
      return [...data].sort(
        (a, b) => (levelOrder[a.level] || 999) - (levelOrder[b.level] || 999)
      );
    } else if (sortOption === "Advanced → Beginner") {
      return [...data].sort(
        (a, b) => (levelOrder[b.level] || 0) - (levelOrder[a.level] || 0)
      );
    }
    return data;
  };

  const filteredCourses = useMemo(() => {
    return sortCourses(
      courses.filter((c) => {
        const matchesCategory =
          selectedCategory === "All" || c.category === selectedCategory;
        const matchesSearch =
          c.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          c.description.toLowerCase().includes(debouncedSearch.toLowerCase());
        return matchesCategory && matchesSearch;
      })
    );
  }, [selectedCategory, debouncedSearch, sortOption]);

  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);
  const startIndex = (currentPage - 1) * coursesPerPage;
  const paginatedCourses = filteredCourses.slice(
    startIndex,
    startIndex + coursesPerPage
  );

  // Reset page if filter/search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, debouncedSearch, sortOption]);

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

      {/* Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto mb-12">
        {/* Search */}
        <div className="relative w-full md:w-1/3">
          <Search
            className="absolute left-3 top-3 text-gray-400 w-5 h-5 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            placeholder="Search courses..."
            aria-label="Search courses"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-200 
                       outline-none shadow-sm text-sm text-gray-900"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-3 flex-wrap justify-center" role="group" aria-label="Filter courses by category">
          {[
            "All",
            "Mathematics",
            "Physics",
            "Chemistry",
            "Biology",
            "Computer Science",
            "English Literature",
            "History",
          ].map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500
                ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-300 hover:bg-blue-50"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="relative">
          <SortAsc
            className="absolute left-3 top-3 text-gray-400 w-5 h-5 pointer-events-none"
            aria-hidden="true"
          />
          <select
            value={sortOption}
            aria-label="Sort courses"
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
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    priority
                  />
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="flex items-center gap-2 text-xl font-semibold text-gray-900 mb-1">
                    {course.icon}
                    {course.title}
                  </h3>

                  <p className="text-gray-600 flex-grow">{course.description}</p>

                  <div className="mt-4 flex items-center justify-between">
                    <span
                      className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full select-none"
                      aria-label={`Level: ${course.level}`}
                    >
                      {course.level}
                    </span>

                    {/* Rating Stars */}
                    <div
                      className="flex items-center gap-1"
                      aria-label={`Rating: ${course.rating} out of 5 stars`}
                      role="img"
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                          key={star}
                          xmlns="http://www.w3.org/2000/svg"
                          fill={
                            course.rating >= star
                              ? "currentColor"
                              : course.rating >= star - 0.5
                              ? "url(#half-star)"
                              : "none"
                          }
                          stroke="currentColor"
                          strokeWidth="1.5"
                          className="w-4 h-4 text-yellow-400"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <defs>
                            <linearGradient id="half-star">
                              <stop offset="50%" stopColor="currentColor" />
                              <stop offset="50%" stopColor="transparent" />
                            </linearGradient>
                          </defs>
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M11.48 3.499a.562.562 0 011.04 0l2.125 4.308a.563.563 0 00.421.31l4.78.695a.563.563 0 01.312.958l-3.46 3.376a.563.563 0 00-.162.498l.815 4.73a.563.563 0 01-.82.594L12 15.875l-4.292 2.256a.563.563 0 01-.82-.594l.815-4.73a.563.563 0 00-.162-.498L4.68 9.77a.563.563 0 01.312-.958l4.78-.695a.563.563 0 00.42-.31L11.48 3.5z"
                          />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </Tilt>
          ))
        ) : (
          <p className="text-center text-gray-600 col-span-full">
            No courses found matching your criteria.
          </p>
        )}
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          className="mt-12 flex justify-center items-center gap-3"
          aria-label="Pagination"
        >
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Previous page"
          >
            &larr;
          </button>

          {[...Array(totalPages)].map((_, i) => {
            const pageNum = i + 1;
            return (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                aria-current={currentPage === pageNum ? "page" : undefined}
                className={`px-3 py-1 rounded-md border border-gray-300 
                ${
                  currentPage === pageNum
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow"
                    : "bg-white text-gray-700 hover:bg-blue-50"
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Next page"
          >
            &rarr;
          </button>
        </nav>
      )}
    </section>
  );
}
