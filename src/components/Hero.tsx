"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative text-white py-24 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center"
        style={{ backgroundImage: "url('/education.jpg')" }}
      ></div>

      {/* Overlay Color for readability */}
      <div className="absolute inset-0 bg-blue-600/60"></div>

      {/* Overlay Pattern */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

      <div className="container relative mx-auto px-6 md:px-12 text-center">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-extrabold mb-6 drop-shadow-lg"
        >
          Transform Your Learning Journey with{" "}
          <span className="text-yellow-300">EMC Coaching 🚀</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-lg md:text-xl mb-8 text-white/90 max-w-2xl mx-auto"
        >
          Personalized guidance, expert teachers, and proven strategies to help
          you excel in every subject and achieve your academic goals.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex justify-center gap-4"
        >
          <Link href="/about">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-full bg-white text-blue-600 font-semibold shadow-md hover:shadow-lg hover:bg-gray-100 transition"
            >
              Learn More
            </motion.button>
          </Link>

          <Link href="/book-trial">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-md hover:opacity-90 transition"
            >
              Book a Trial
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
