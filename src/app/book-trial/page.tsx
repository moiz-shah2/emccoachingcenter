"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import Link from "next/link";

export default function BookTrialPage() {
  // State for form fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    birthday: "",
    preferredDate: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(""); // Success/Error message

  // Handle form data changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  // Validation function
  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.preferredDate) {
      setStatus("❌ All fields are required.");
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus("❌ Invalid email address.");
      return false;
    }
    return true;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setStatus(""); // Clear previous status message

    try {
      // Submit the form data to Formspree
      const res = await fetch("https://formspree.io/f/mgvzbgoq", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setFormData({ name: "", email: "", phone: "", birthday: "", preferredDate: "", message: "" }); // Reset form
        setStatus("✅ Trial booked successfully! We'll contact you soon.");
      } else {
        setStatus("❌ Error submitting your request. Please try again later.");
      }
    } catch (err) {
      setStatus("❌ Network error. Please try again later.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-300 via-indigo-300 to-cyan-400 text-white flex flex-col">
      {/* 🌐 Navbar */}
      <nav className="w-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
          MyBrand
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/book-trial"
            className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-500"
          >
            Book a Free Trial
          </Link>
          <a
            href="tel:+923001234567"
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl transition"
          >
            <Phone size={16} /> Call Now
          </a>
        </div>
      </nav>

      {/* 📌 Main Section */}
      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="max-w-lg w-full bg-gray-800 rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold mb-2 text-center text-white">🚀 Book a Free Trial</h1>
          <p className="text-center text-gray-300 mb-6">
            Schedule your free trial session with us today.
          </p>

          {/* Displaying the status */}
          {status && (
            <div className={`text-center text-lg font-semibold ${status.startsWith("✅") ? "text-green-500" : "text-red-500"}`}>
              {status}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-1 text-white" htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-xl border ${formData.name ? 'bg-white' : 'bg-gray-800'} focus:ring-2 focus:ring-indigo-500 outline-none text-black placeholder-gray-400`}
                placeholder="Enter your full name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-1 text-white" htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-xl border ${formData.email ? 'bg-white' : 'bg-gray-800'} focus:ring-2 focus:ring-indigo-500 outline-none text-black placeholder-gray-400`}
                placeholder="Enter your email"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium mb-1 text-white" htmlFor="phone">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-xl border ${formData.phone ? 'bg-white' : 'bg-gray-800'} focus:ring-2 focus:ring-indigo-500 outline-none text-black placeholder-gray-400`}
                placeholder="Enter your phone number"
              />
            </div>

            {/* Birthday */}
            <div>
              <label className="block text-sm font-medium mb-1 text-white" htmlFor="birthday">Birthday</label>
              <input
                type="date"
                id="birthday"
                name="birthday"
                value={formData.birthday}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-xl border ${formData.birthday ? 'bg-white' : 'bg-gray-800'} focus:ring-2 focus:ring-indigo-500 outline-none text-black placeholder-gray-400`}
              />
            </div>

            {/* Preferred Trial Date */}
            <div>
              <label className="block text-sm font-medium mb-1 text-white" htmlFor="preferredDate">Preferred Trial Date</label>
              <input
                type="date"
                id="preferredDate"
                name="preferredDate"
                value={formData.preferredDate}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-xl border ${formData.preferredDate ? 'bg-white' : 'bg-gray-800'} focus:ring-2 focus:ring-indigo-500 outline-none text-black placeholder-gray-400`}
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium mb-1 text-white" htmlFor="message">Message (Optional)</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Any special request..."
                rows={3}
                className={`w-full px-4 py-2 rounded-xl border ${formData.message ? 'bg-white' : 'bg-gray-800'} focus:ring-2 focus:ring-indigo-500 outline-none text-black placeholder-gray-400`}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
              disabled={loading}
            >
              {loading ? "Sending..." : "Book Free Trial"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
