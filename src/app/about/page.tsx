"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Mail, Linkedin, Phone, Star, ChevronDown, ChevronUp } from "lucide-react";
import { useState, useCallback } from "react";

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
    desc: "10+ years of experience in teaching Mathematics. Passionate about problem solving and student growth.",
    email: "tariq@example.com",
    linkedin: "https://linkedin.com",
    phone: "+123456789",
  },
  {
    name: "Miss Fatima Ali",
    role: "Science Instructor",
    desc: "Specialist in Physics, Chemistry & Biology. Focused on making concepts crystal clear for students.",
    email: "fatima@example.com",
    linkedin: "https://linkedin.com",
    phone: "+123456789",
  },
  {
    name: "Sir Umer",
    role: "English Teacher",
    desc: "Experienced in English literature & grammar. Helps students master writing and communication skills.",
    email: "umer@example.com",
    linkedin: "https://linkedin.com",
    phone: "+123456789",
  },
];

const testimonials = [
  {
    name: "Ayesha Khan",
    feedback: "EMC Coaching Centre transformed my approach to learning. The teachers are supportive and knowledgeable!",
    rating: 5,
  },
  {
    name: "Ali Raza",
    feedback: "The interactive classes and personalized attention helped me improve my grades significantly.",
    rating: 4,
  },
  {
    name: "Sara Ahmed",
    feedback: "A great environment for students. The faculty really cares about your progress.",
    rating: 5,
  },
];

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

// Added Core Values / Teaching Philosophy section content
const coreValues = [
  {
    title: "Integrity",
    desc: "We believe in honesty and transparency in all interactions.",
  },
  {
    title: "Innovation",
    desc: "Encouraging creative problem-solving and modern teaching methods.",
  },
  {
    title: "Student-Centered",
    desc: "Focusing on individual student needs to foster growth and confidence.",
  },
  {
    title: "Excellence",
    desc: "Committed to delivering the highest quality education and support.",
  },
];

// Added Student Success Stories (Case Studies)
const successStories = [
  {
    name: "Hassan Ali",
    course: "Mathematics Advanced",
    result: "Achieved A+ grade after 6 months of personalized coaching.",
    story: "Struggled with calculus initially, but with targeted sessions and practice, Hassan improved his understanding and exam confidence drastically.",
  },
  {
    name: "Zainab Noor",
    course: "Science Integrated",
    result: "Won 1st place in regional science quiz competition.",
    story: "Zainab’s passion for science was nurtured through interactive experiments and detailed concept discussions.",
  },
  {
    name: "Raza Ahmed",
    course: "English Language Mastery",
    result: "Increased TOEFL score by 25 points.",
    story: "Focused writing workshops and speaking practice helped Raza overcome his hesitation and excel.",
  },
];

// Newsletter Signup Component
function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      // Simulate newsletter signup API call
      await new Promise((res) => setTimeout(res, 1500));
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again later.");
    }
  };

  return (
    <motion.section
      className="py-16 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-3xl max-w-3xl mx-auto px-6 shadow-xl"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      aria-label="Newsletter Signup"
    >
      <h2 className="text-3xl font-extrabold mb-6 text-center">Subscribe to Our Newsletter</h2>
      <p className="mb-8 text-center max-w-xl mx-auto text-cyan-100">
        Stay updated with latest courses, success stories, and coaching tips delivered straight to your inbox.
      </p>
      <form onSubmit={handleSubmit} className="flex max-w-md mx-auto gap-4" noValidate>
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="flex-grow px-4 py-3 rounded-xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-cyan-300"
          aria-invalid={!!errorMessage}
          aria-describedby={errorMessage ? "email-error" : undefined}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-xl hover:bg-cyan-100 transition disabled:opacity-60 disabled:cursor-not-allowed"
          aria-label="Subscribe to newsletter"
        >
          {status === "loading" ? "Submitting..." : "Subscribe"}
        </button>
      </form>
      {errorMessage && (
        <p id="email-error" className="mt-3 text-red-400 text-center" role="alert">
          {errorMessage}
        </p>
      )}
      {status === "success" && (
        <p className="mt-3 text-green-400 text-center" role="alert">
          Thank you for subscribing!
        </p>
      )}
    </motion.section>
  );
}

export default function About() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);

  const nextTestimonial = useCallback(() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length), []);
  const prevTestimonial = useCallback(() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length), []);
  const toggleFAQ = useCallback((index: number) => setOpenFAQIndex((prev) => (prev === index ? null : index)), []);

  return (
    <>
      {/* About Section */}
      <section
        className="relative bg-gradient-to-b from-blue-100 via-indigo-300 to-cyan-400 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-24 pb-20 px-6 overflow-hidden"
        aria-label="About EMC Coaching Centre"
      >
        <div className="absolute top-10 left-10 w-48 h-48 bg-blue-200 rounded-full opacity-20 -z-10"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-300 rounded-full opacity-15 -z-10"></div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <motion.div
            className="relative w-full h-80 md:h-[28rem] rounded-3xl overflow-hidden shadow-2xl bg-white flex items-center justify-center p-8 cursor-pointer"
            whileHover={{ scale: 1.07, boxShadow: "0 25px 40px rgba(59, 130, 246, 0.5)" }}
            transition={{ type: "spring", stiffness: 280 }}
            tabIndex={0}
            role="img"
            aria-label="EMC Coaching Centre Logo"
          >
            <img
              src="/logo.png"
              alt="EMC Coaching Centre Logo"
              className="object-contain"
              loading="lazy"
              decoding="async"
            />
          </motion.div>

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

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white dark:bg-gray-900" aria-label="Our Mission and Vision">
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
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 30px rgba(59, 130, 246, 0.3)" }}
              tabIndex={0}
              aria-labelledby={`${title.replace(/\s+/g, "-").toLowerCase()}-title`}
            >
              <h3
                id={`${title.replace(/\s+/g, "-").toLowerCase()}-title`}
                className="text-3xl font-bold text-blue-700 dark:text-cyan-400 mb-4"
              >
                {title}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Core Values / Teaching Philosophy Section */}
      <section
        className="py-20 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-gray-900 dark:to-gray-800"
        aria-label="Core Values and Teaching Philosophy"
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-12 tracking-tight relative inline-block">
            Our Core Values & Teaching Philosophy
            <motion.span
              layoutId="underline"
              className="block h-1 w-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 absolute -bottom-1 left-0"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.7, delay: 0.3 }}
            />
          </h2>
          <motion.div
            className="grid gap-12 md:grid-cols-4 text-left max-w-5xl mx-auto"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {coreValues.map(({ title, desc }) => (
              <motion.article
                key={title}
                variants={card}
                className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-lg cursor-default hover:shadow-2xl transition-shadow"
                tabIndex={0}
                role="region"
                aria-labelledby={`${title.toLowerCase()}-title`}
              >
                <h3
                  id={`${title.toLowerCase()}-title`}
                  className="text-2xl font-semibold text-blue-700 dark:text-cyan-400 mb-3"
                >
                  {title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{desc}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Student Success Stories (Case Studies) */}
      <section
        className="py-20 bg-white dark:bg-gray-900"
        aria-label="Student Success Stories"
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-12 tracking-tight relative inline-block">
            Student Success Stories
            <motion.span
              layoutId="underline"
              className="block h-1 w-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 absolute -bottom-1 left-0"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.7, delay: 0.3 }}
            />
          </h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10 text-left">
            {successStories.map(({ name, course, result, story }) => (
              <motion.article
                key={name}
                className="bg-cyan-50 dark:bg-gray-800 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow cursor-default"
                tabIndex={0}
                role="region"
                aria-labelledby={`${name.toLowerCase().replace(/\s+/g, "-")}-name`}
              >
                <h3
                  id={`${name.toLowerCase().replace(/\s+/g, "-")}-name`}
                  className="text-2xl font-semibold text-blue-700 dark:text-cyan-400 mb-2"
                >
                  {name}
                </h3>
                <p className="italic text-blue-600 dark:text-cyan-500 mb-2 font-semibold">{course}</p>
                <p className="font-semibold text-green-600 dark:text-green-400 mb-4">{result}</p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{story}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup Section */}
      <NewsletterSignup />

      {/* Teachers Section */}
      <section
        className="py-20 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-800"
        aria-label="Meet Our Teachers"
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-12 tracking-tight relative inline-block">
            Meet Our Teachers
            <motion.span
              layoutId="underline"
              className="block h-1 w-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 absolute -bottom-1 left-0"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.7, delay: 0.3 }}
            />
          </h2>
          <motion.div
            className="grid gap-10 md:grid-cols-3 max-w-5xl mx-auto"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {teachers.map(({ name, role, desc, email, linkedin, phone }) => (
              <motion.article
                key={name}
                className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow cursor-default"
                variants={card}
                tabIndex={0}
                aria-labelledby={`${name.toLowerCase().replace(/\s+/g, "-")}-name`}
                role="region"
              >
                <h3
                  id={`${name.toLowerCase().replace(/\s+/g, "-")}-name`}
                  className="text-2xl font-semibold text-blue-700 dark:text-cyan-400 mb-2"
                >
                  {name}
                </h3>
                <p className="italic text-gray-600 dark:text-gray-400 mb-4">{role}</p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">{desc}</p>

                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <a href={`mailto:${email}`} aria-label={`Email ${name}`} className="hover:text-blue-600 dark:hover:text-cyan-400">
                    <Mail size={22} />
                  </a>
                  <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn profile of ${name}`} className="hover:text-blue-600 dark:hover:text-cyan-400">
                    <Linkedin size={22} />
                  </a>
                  <a href={`tel:${phone}`} aria-label={`Call ${name}`} className="hover:text-blue-600 dark:hover:text-cyan-400">
                    <Phone size={22} />
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        className="py-20 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-800"
        aria-label="Student Testimonials"
      >
        <div className="max-w-4xl mx-auto px-6 relative">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-12 text-center tracking-tight relative inline-block">
            What Our Students Say
            <motion.span
              layoutId="underline"
              className="block h-1 w-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 absolute -bottom-1 left-0"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.7, delay: 0.3 }}
            />
          </h2>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={currentTestimonial}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.6 }}
                className="bg-white dark:bg-gray-900 rounded-3xl p-10 shadow-lg max-w-3xl mx-auto text-center"
                tabIndex={0}
                aria-live="polite"
              >
                <p className="text-xl italic text-gray-700 dark:text-gray-300 mb-6">
                  "{testimonials[currentTestimonial].feedback}"
                </p>
                <p className="font-semibold text-blue-700 dark:text-cyan-400 mb-1">
                  - {testimonials[currentTestimonial].name}
                </p>
                <div className="flex justify-center gap-1 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={i < testimonials[currentTestimonial].rating ? "fill-current" : "stroke-current"}
                      size={20}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </motion.blockquote>
            </AnimatePresence>

            <div className="flex justify-center gap-6 mt-8">
              <button
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
                className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
              >
                <ChevronDown size={24} />
              </button>
              <button
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
              >
                <ChevronUp size={24} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        className="py-20 bg-white dark:bg-gray-900"
        aria-label="Frequently Asked Questions"
      >
        <div className="max-w-5xl mx-auto px-6">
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

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openFAQIndex === index;
              return (
                <div
                  key={question}
                  className="bg-cyan-50 dark:bg-gray-800 rounded-3xl shadow-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                    className="w-full flex justify-between items-center px-8 py-6 text-left text-xl font-semibold text-blue-700 dark:text-cyan-400 hover:bg-cyan-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-cyan-300 rounded-3xl"
                  >
                    {question}
                    {isOpen ? (
                      <ChevronUp aria-hidden="true" />
                    ) : (
                      <ChevronDown aria-hidden="true" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        id={`faq-answer-${index}`}
                        role="region"
                        aria-labelledby={`faq-question-${index}`}
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        variants={{
                          open: { height: "auto", opacity: 1, marginTop: 8 },
                          collapsed: { height: 0, opacity: 0, marginTop: 0 },
                        }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="px-8 pb-6 text-gray-700 dark:text-gray-300 overflow-hidden"
                      >
                        <p>{answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
