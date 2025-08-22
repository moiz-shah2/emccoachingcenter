"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Phone, Star, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.3 },
  },
};

const card = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const iconVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

const teachers = [
  {
    name: "Sir Tariq",
    role: "Mathematics Expert",
    desc:
      "10+ years of experience in teaching Mathematics. Passionate about problem solving and student growth.",
    email: "tariq@example.com",
    linkedin: "https://linkedin.com",
    phone: "+123456789",
  },
  {
    name: "Miss Fatima Ali",
    role: "Science Instructor",
    desc:
      "Specialist in Physics, Chemistry & Biology. Focused on making concepts crystal clear for students.",
    email: "fatima@example.com",
    linkedin: "https://linkedin.com",
    phone: "+123456789",
  },
  {
    name: "Sir Umer",
    role: "English Teacher",
    desc:
      "Experienced in English literature & grammar. Helps students master writing and communication skills.",
    email: "umer@example.com",
    linkedin: "https://linkedin.com",
    phone: "+123456789",
  },
];

// Sample testimonials
const testimonials = [
  {
    name: "Ayesha Khan",
    feedback:
      "EMC Coaching Centre transformed my approach to learning. The teachers are supportive and knowledgeable!",
    rating: 5,
  },
  {
    name: "Ali Raza",
    feedback:
      "The interactive classes and personalized attention helped me improve my grades significantly.",
    rating: 4,
  },
  {
    name: "Sara Ahmed",
    feedback:
      "A great environment for students. The faculty really cares about your progress.",
    rating: 5,
  },
];

// FAQ Data
const faqs = [
  {
    question: "What courses does EMC Coaching Centre offer?",
    answer: "We offer courses in Mathematics, Science, English, and various other subjects across multiple levels.",
  },
  {
    question: "What is the fee structure?",
    answer: "Our fees vary depending on the course and level. Please contact us for detailed information.",
  },
  {
    question: "Do you provide online classes?",
    answer: "Yes, we offer both online and in-person classes to accommodate different student needs.",
  },
  {
    question: "How can I contact the teachers?",
    answer: "You can reach out via the contact details provided in the teachers' section or use our contact page.",
  },
];

export default function About() {
  // For simple testimonial slider
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // FAQ toggle state
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null); // Explicitly typing as number or null

  function nextTestimonial() {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  }
  function prevTestimonial() {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }

  function toggleFAQ(index: number) {
    setOpenFAQIndex(openFAQIndex === index ? null : index);
  }

  return (
    <>
      {/* About Section */}
      <section className="relative bg-gradient-to-b from-blue-100 via-indigo-300 to-cyan-400 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-24 pb-20 px-6 overflow-hidden">
        {/* Decorative shapes */}
        <div className="absolute top-10 left-10 w-48 h-48 bg-blue-200 rounded-full opacity-20 -z-10"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-300 rounded-full opacity-15 -z-10"></div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          {/* Left - Logo */}
          <motion.div
            className="relative w-full h-80 md:h-[28rem] rounded-3xl overflow-hidden shadow-2xl bg-white flex items-center justify-center p-8 cursor-pointer"
            whileHover={{ scale: 1.07, boxShadow: "0 25px 40px rgba(59, 130, 246, 0.5)" }}
            transition={{ type: "spring", stiffness: 280 }}
          >
            <img
              src="/logo.png"
              alt="EMC Coaching Centre Logo"
              className="object-contain"
              loading="lazy"
              decoding="async"
            />
          </motion.div>

          {/* Right - Text */}
          <motion.div
            className="space-y-6 text-gray-800"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-extrabold tracking-wide relative inline-block">
              About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                EMC Coaching Centre
              </span>
              <motion.span
                layoutId="underline"
                className="block h-1 w-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 absolute -bottom-1 left-0"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.7, delay: 0.3 }}
              />
            </h2>

            <p className="text-lg leading-relaxed text-gray-700">
              EMC Coaching Centre is dedicated to providing high-quality education with experienced teachers,
              a supportive learning environment, and a focus on each student’s success.
            </p>

            <p className="text-lg leading-relaxed text-gray-700">
              Our tailored programs cover multiple levels and subjects, ensuring personalized attention,
              interactive learning, and real-world application to empower students for their future.
            </p>

            <a
              href="/contact"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-2xl transition-all focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Section with cards and hover animation */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          {[
            {
              title: "Our Mission",
              text: `To empower every student with the knowledge, skills, and confidence to excel academically and beyond.
                We are committed to fostering a nurturing and innovative learning environment.`,
            },
            {
              title: "Our Vision",
              text: `To become the most trusted coaching center, inspiring students to reach their full potential and
                contribute positively to society through education.`,
            },
          ].map(({ title, text }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 30px rgba(59, 130, 246, 0.3)" }}
            >
              <h3 className="text-3xl font-bold text-blue-700 dark:text-cyan-400 mb-4">{title}</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto text-center px-6">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-16 tracking-tight relative inline-block">
            Meet Our{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Expert Teachers
            </span>
            <motion.span
              layoutId="underline"
              className="block h-1 w-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 absolute -bottom-1 left-0"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.7, delay: 0.3 }}
            />
          </h2>

          {/* staggered container */}
          <motion.div
            className="grid gap-12 md:grid-cols-3"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {teachers.map(({ name, role, desc, email, linkedin, phone }) => (
              <motion.div
                key={name}
                variants={card}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-3 group cursor-pointer relative overflow-hidden"
                whileHover={{ backgroundImage: "linear-gradient(135deg, #3b82f6, #06b6d4)" }}
                style={{ backgroundSize: "400% 400%" }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-xl font-bold text-blue-800 group-hover:text-white transition-colors">
                  {name}
                </h3>
                <p className="text-gray-700 text-sm group-hover:text-cyan-100 transition-colors mb-3">{role}</p>
                <p className="text-gray-600 text-sm group-hover:text-cyan-100 transition-colors">{desc}</p>

                <motion.div
                  className="flex justify-center gap-8 mt-6 opacity-0 group-hover:opacity-100 transition-opacity"
                  variants={{
                    hidden: { opacity: 0 },
                    show: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
                  }}
                >
                  {[email, linkedin, phone].map((link, i) => {
                    const Icon = i === 0 ? Mail : i === 1 ? Linkedin : Phone;
                    const href =
                      i === 0
                        ? `mailto:${email}`
                        : i === 1
                        ? linkedin
                        : `tel:${phone}`;
                    const colorClass =
                      i === 0
                        ? "text-red-400 group-hover:text-white"
                        : i === 1
                        ? "text-blue-400 group-hover:text-white"
                        : "text-green-400 group-hover:text-white";

                    return (
                      <motion.a
                        key={i}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        variants={iconVariants}
                        className={`${colorClass} hover:scale-125 transition-transform`}
                        aria-label={`${name} ${i === 0 ? "Email" : i === 1 ? "LinkedIn" : "Phone"}`}
                        title={i === 0 ? "Email" : i === 1 ? "LinkedIn" : "Phone"}
                      >
                        <Icon size={24} />
                      </motion.a>
                    );
                  })}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-cyan-100 to-blue-100 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-12 tracking-tight relative inline-block">
            What Our Students Say
            <motion.span
              layoutId="underline"
              className="block h-1 w-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 absolute -bottom-1 left-0"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.7, delay: 0.3 }}
            />
          </h2>

          <motion.div
            key={currentTestimonial}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
            className="bg-white dark:bg-gray-800 p-10 rounded-2xl shadow-lg max-w-xl mx-auto"
          >
            <p className="text-gray-700 dark:text-gray-300 italic text-lg mb-6">
              “{testimonials[currentTestimonial].feedback}”
            </p>
            <div className="flex justify-center items-center space-x-3 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={
                    i < testimonials[currentTestimonial].rating ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"
                  }
                />
              ))}
            </div>
            <h4 className="text-blue-700 dark:text-cyan-400 font-semibold">{testimonials[currentTestimonial].name}</h4>

            {/* Navigation buttons */}
            <div className="flex justify-center gap-6 mt-8">
              <button
                onClick={prevTestimonial}
                aria-label="Previous Testimonial"
                className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full focus:outline-none focus:ring-4 focus:ring-blue-300"
              >
                &#8592;
              </button>
              <button
                onClick={nextTestimonial}
                aria-label="Next Testimonial"
                className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full focus:outline-none focus:ring-4 focus:ring-blue-300"
              >
                &#8594;
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-12 text-center tracking-tight relative inline-block">
            Frequently Asked Questions
            <motion.span
              layoutId="underline"
              className="block h-1 w-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 absolute -bottom-1 left-0"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.7, delay: 0.3 }}
            />
          </h2>

          <div className="space-y-6">
            {faqs.map(({ question, answer }, index) => (
              <div
                key={index}
                className="border border-gray-300 dark:border-gray-700 rounded-lg p-5 cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">{question}</h3>
                  {openFAQIndex === index ? (
                    <ChevronUp className="text-blue-600 dark:text-cyan-400" />
                  ) : (
                    <ChevronDown className="text-blue-600 dark:text-cyan-400" />
                  )}
                </div>
                {openFAQIndex === index && (
                  <p className="mt-4 text-gray-700 dark:text-gray-300">{answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Stay Updated!</h3>
          <p className="mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest courses, tips, and offers from EMC Coaching Centre.
          </p>
          <form
            className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Subscribed! Thank you.");
            }}
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="bg-cyan-400 hover:bg-cyan-500 text-blue-900 font-semibold px-6 py-3 rounded-lg transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
