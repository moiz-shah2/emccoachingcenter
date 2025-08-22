"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const events = [
  {
    id: 1,
    title: "Science Workshop",
    date: "2025-09-10",
    description:
      "Hands-on experiments in Physics and Chemistry to boost your scientific skills.",
  },
  {
    id: 2,
    title: "Mathematics Olympiad Prep",
    date: "2025-09-20",
    description:
      "Focused sessions for competitive math problem solving and strategies.",
  },
  {
    id: 3,
    title: "Career Counseling",
    date: "2025-09-30",
    description:
      "Personalized guidance to help you choose the best career path.",
  },
];

// Animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
};

export default function UpcomingEvents() {
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
  const closeModal = () => setSelectedEvent(null);

  return (
    <section className="py-24 bg-gradient-to-r from-blue-50 to-cyan-50 min-h-[600px]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-5xl font-extrabold text-center text-gray-900 mb-16 tracking-tight">
          Upcoming{" "}
          <span className="text-blue-600 underline decoration-cyan-400 decoration-4">
            Events & Workshops
          </span>
        </h2>

        <motion.ul
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
          initial="hidden"
          animate="visible"
        >
          {events.map(({ id, title, date, description }) => (
            <motion.li
              key={id}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-500 cursor-pointer group transform hover:-translate-y-2"
              variants={cardVariants}
              whileHover={{ scale: 1.03 }}
              onClick={() => setSelectedEvent(events.find(e => e.id === id) || null)}
              tabIndex={0}
              role="button"
              onKeyDown={(e) => { if(e.key === 'Enter') setSelectedEvent(events.find(e => e.id === id) || null) }}
            >
              <div className="mb-3">
                <span className="inline-block bg-blue-100 text-blue-700 font-semibold px-4 py-1 rounded-full tracking-wide text-sm">
                  {new Date(date).toLocaleDateString(undefined, {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                {title}
              </h3>

              <p className="mt-4 text-gray-700 leading-relaxed line-clamp-3">
                {description}
              </p>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedEvent(events.find(e => e.id === id) || null);
                }}
                className="mt-6 inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold px-6 py-2 rounded-full shadow-md hover:from-cyan-500 hover:to-blue-600 focus:outline-none focus:ring-4 focus:ring-cyan-300 transition-colors duration-300"
              >
                Learn More
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            onClick={closeModal}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 },
            }}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl p-8 max-w-lg mx-4 shadow-2xl relative"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 text-2xl font-bold focus:outline-none"
                aria-label="Close modal"
              >
                &times;
              </button>

              <h3 className="text-3xl font-bold text-blue-700 mb-4">
                {selectedEvent.title}
              </h3>

              <p className="text-gray-700 mb-2 font-semibold">
                Date:{" "}
                <time dateTime={selectedEvent.date}>
                  {new Date(selectedEvent.date).toLocaleDateString(undefined, {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
              </p>

              <p className="text-gray-600 leading-relaxed">{selectedEvent.description}</p>

              <button
                onClick={closeModal}
                className="mt-8 inline-block bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
