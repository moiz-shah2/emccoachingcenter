"use client";

import { Phone, MapPin, Facebook } from "lucide-react";
import { useState, useEffect } from "react";
import { useWindowSize } from "react-use";
import Link from "next/link";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [flash, setFlash] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    cc: "", // optional, keep it if you want
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [modal, setModal] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [showMap, setShowMap] = useState(false); // state for map toggle

  const { width, height } = useWindowSize();

  // Validation function
  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Formspree submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {
      const res = await fetch("https://formspree.io/f/mgvzbgoq", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setFormData({ name: "", email: "", message: "", cc: "" });
        setErrors({});
        setFlash(true);
        setShowConfetti(true);
        setModal({ type: "success", message: "✅ Message sent! We'll get back to you soon." });
        setTimeout(() => {
          setFlash(false);
          setShowConfetti(false);
        }, 2000);
      } else {
        setModal({ type: "error", message: "❌ Error sending message. Please try again later." });
      }
    } catch (err) {
      setModal({ type: "error", message: "❌ Network error. Please try again later." });
    }

    setLoading(false);
  };

  // Auto close modal after 3 seconds
  useEffect(() => {
    if (modal) {
      const timer = setTimeout(() => setModal(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [modal]);

  return (
    <section className="bg-gradient-to-b from-blue-100 via-indigo-300 to-cyan-400 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-28 pb-20 px-6 transition-colors duration-300 relative min-h-screen">
      {/* Confetti effect */}
      {showConfetti && (
        <div
          className="fixed inset-0 pointer-events-none"
          style={{ width, height }}
          aria-hidden="true"
        >
          {/* You can integrate react-confetti here if you want */}
        </div>
      )}

      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          Contact{" "}
          <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Us
          </span>
        </h2>
        <div className="w-28 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto mt-3 rounded-full"></div>
        <p className="mt-4 text-gray-700 dark:text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
          Have questions about our courses, schedule, or trial classes? Our team is ready to help!
        </p>
      </div>

      {/* Contact Cards */}
      <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2">
        {/* Contact Info */}
        <div className="bg-white/95 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 hover:shadow-2xl transition-transform transform hover:-translate-y-1">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Get in Touch</h3>
          <ul className="space-y-5 text-gray-800 dark:text-gray-300">
            <li className="flex items-center gap-3 hover:text-blue-600 transition-colors">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span>
                <strong>Address:</strong> F-112, Phase II, Defence View, Karachi
              </span>
            </li>
            <li className="flex items-center gap-3 hover:text-blue-600 transition-colors">
              <Phone className="w-5 h-5 text-blue-600" />
              <span>
                <strong>Phone:</strong> 0345-3148552
              </span>
            </li>
            <li className="flex items-center gap-3 hover:text-blue-600 transition-colors">
              <Facebook className="w-5 h-5 text-blue-600" />
              <span>
                <strong>Facebook:</strong>{" "}
                <Link
                  href="https://www.facebook.com/emccoachingcentre"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:underline"
                >
                  Visit our page
                </Link>
              </span>
            </li>
          </ul>

          <div className="flex gap-4 mt-8">
            <a
              href="tel:03453148552"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3 px-6 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-105 transition transform"
            >
              <Phone className="w-4 h-4" />
              Call
            </a>
            <Link
              href="https://www.facebook.com/emccoachingcentre"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-100 dark:bg-gray-700 dark:text-blue-400 text-blue-700 py-3 px-6 rounded-xl font-semibold shadow hover:bg-blue-200 dark:hover:bg-gray-600 hover:scale-105 transition transform"
            >
              <Facebook className="w-4 h-4" />
              Facebook
            </Link>
          </div>
        </div>

        {/* Contact Form */}
        <div
          className={`bg-white/95 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 hover:shadow-2xl transition-transform transform hover:-translate-y-1 ${
            flash ? "animate-pulse border-green-500" : ""
          }`}
        >
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Send a Message</h3>
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-gray-300 mb-1" htmlFor="name">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5 text-black dark:text-white dark:bg-gray-900 ${
                  errors.name ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                }`}
                disabled={loading}
              />
              {errors.name && <p className="text-red-500 mt-1 text-sm">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-gray-300 mb-1" htmlFor="email">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5 text-black dark:text-white dark:bg-gray-900 ${
                  errors.email ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                }`}
                disabled={loading}
              />
              {errors.email && <p className="text-red-500 mt-1 text-sm">{errors.email}</p>}
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-gray-300 mb-1" htmlFor="message">
                Your Message
              </label>
              <textarea
                id="message"
                rows={4}
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={`w-full border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 px-4 py-2.5 text-black dark:text-white dark:bg-gray-900 ${
                  errors.message ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                }`}
                disabled={loading}
              ></textarea>
              {errors.message && <p className="text-red-500 mt-1 text-sm">{errors.message}</p>}
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-105 transition transform disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>

      {/* Map Toggle Button */}
      <div className="max-w-6xl mx-auto mt-14 text-center">
        <button
          onClick={() => setShowMap(!showMap)}
          className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3 px-6 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-105 transition transform"
        >
          {showMap ? "Hide Map" : "Show Map"}
        </button>
      </div>

      {/* Google Map */}
      {showMap && (
        <div className="max-w-6xl mx-auto mt-14 rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.899238117465!2d67.05668687427227!3d24.80108494762062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33da15a5dfcbf%3A0xfad2852c3a9d0!2sDefence%20View%20Phase%20II%2C%20Karachi!5e0!3m2!1sen!2s!4v1692345047296!5m2!1sen!2s"
            className="w-full h-[400px]"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Location Map"
          ></iframe>
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div
            className={`max-w-md w-full rounded-lg p-6 text-center shadow-lg transform transition-all duration-300 ${
              modal.type === "success"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            <p className="text-lg font-semibold">{modal.message}</p>
          </div>
        </div>
      )}
    </section>
  );
}
