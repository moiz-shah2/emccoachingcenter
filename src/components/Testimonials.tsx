"use client";

import { motion, Variants } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface Testimonial {
  name: string;
  course: string;
  feedback: string;
  rating: number;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.25,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const sparkle: Variants = {
  hidden: { scale: 1, opacity: 1 },
  visible: {
    scale: [1, 1.3, 1],
    opacity: [1, 0.7, 1],
    transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" },
  },
};

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: "Ali Khan",
      course: "Mathematics",
      feedback:
        "EMC Coaching completely changed the way I understand Math. The teachers are very supportive!",
      rating: 5,
    },
    {
      name: "Sara Ahmed",
      course: "Science",
      feedback:
        "The best coaching center! Concepts are explained so clearly that learning becomes fun.",
      rating: 5,
    },
    {
      name: "Hamza Iqbal",
      course: "English",
      feedback:
        "My writing and grammar improved a lot after joining EMC Coaching. Highly recommended!",
      rating: 4,
    },
    {
      name: "Ayesha Malik",
      course: "Computer Science",
      feedback:
        "Thanks to EMC Coaching, programming concepts are now crystal clear. The projects helped me a lot!",
      rating: 5,
    },
    {
      name: "Omar Farooq",
      course: "History",
      feedback:
        "The history classes are engaging and detailed. I feel more confident with my knowledge now.",
      rating: 4,
    },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 text-center max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-16 tracking-wide"
        >
          What Our{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
            Students Say
          </span>
        </motion.h2>

        <div className="grid gap-12 md:grid-cols-3 justify-items-center">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative w-full max-w-md bg-white/90 dark:bg-gray-800/70 backdrop-blur-md rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700
                cursor-pointer transform hover:-translate-y-3 hover:scale-105 transition-all duration-500 p-8 flex flex-col"
            >
              <Quote className="absolute top-6 left-6 text-cyan-300 opacity-25 w-14 h-14" />

              <h3 className="font-semibold text-xl text-blue-700 dark:text-cyan-400 mb-1 tracking-wide">
                {t.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 uppercase tracking-wider font-medium">
                {t.course} Student
              </p>

              <p className="relative text-gray-800 dark:text-gray-100 italic text-lg leading-relaxed z-10 flex-grow">
                “{t.feedback}”
              </p>

              <div className="flex space-x-1 mt-8 justify-center">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <motion.div
                    key={idx}
                    variants={sparkle}
                    animate={idx < t.rating ? "visible" : "hidden"}
                  >
                    <Star
                      className={`w-6 h-6 ${
                        idx < t.rating
                          ? "fill-yellow-400 stroke-yellow-500 stroke-[0.5]"
                          : "fill-gray-300"
                      }`}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
