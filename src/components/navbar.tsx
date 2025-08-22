"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  // Close mobile menu if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Close mobile menu on window resize (optional)
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Dark mode persistence (optional)
  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved === "true") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const newMode = !prev;
      if (newMode) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("darkMode", "true");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("darkMode", "false");
      }
      return newMode;
    });
  };

  const links = [
    { name: "Home", href: "/" },
    { name: "Courses", href: "/coursecard" },
    { name: "About", href: "/about" },
    { name: "Pricing", href: "/price" },   // <- yahan pricing ka link added
    { name: "Contact", href: "/contact" },
    { name: "Book Trial", href: "/book-trial" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full backdrop-blur-md bg-gradient-to-r ${
        darkMode
          ? "from-gray-900 via-gray-800 to-gray-700 border-gray-700 shadow-black/60"
          : "from-blue-300 via-blue-400 to-cyan-400 border-blue-300 shadow-blue-400"
      } shadow-lg z-50 border-b`}
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-blue-600 rounded"
        >
          <img
            src="/logo.png"
            alt="EMC Logo"
            className="h-10 w-auto drop-shadow-md"
            loading="lazy"
          />
          <span
            className={`font-extrabold text-xl tracking-tight select-none ${
              darkMode ? "text-gray-100" : "text-blue-900"
            }`}
          >
            EMC Coaching
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-6 font-medium">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative px-6 py-2 rounded-full shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-lg focus:outline-none focus-visible:ring-4 ${
                  darkMode
                    ? `bg-gradient-to-r from-purple-700 to-indigo-800 text-gray-100 ${
                        isActive ? "ring-4 ring-blue-400" : ""
                      }`
                    : `bg-gradient-to-r from-cyan-500 to-blue-600 text-white ${
                        isActive ? "ring-4 ring-blue-400" : ""
                      }`
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.name}
              </Link>
            );
          })}

          {/* Dark mode toggle button */}
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className="ml-4 p-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            {darkMode ? (
              // Sun icon for light mode
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-yellow-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v1m0 16v1m8.66-10.66l-.707-.707M4.05 19.95l-.707-.707M21 12h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 100 10 5 5 0 000-10z"
                />
              </svg>
            ) : (
              // Moon icon for dark mode
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-900"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-700 ${
            darkMode ? "text-gray-100" : "text-blue-900"
          }`}
          aria-controls="mobile-menu"
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          type="button"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        ref={mobileMenuRef}
        id="mobile-menu"
        className={`md:hidden border-t overflow-hidden transition-max-height duration-300 ease-in-out ${
          darkMode
            ? "bg-gray-800 border-gray-700 text-gray-100"
            : "bg-gradient-to-b from-blue-200 via-blue-300 to-blue-400 border-blue-300 text-white"
        } ${isOpen ? "max-h-screen py-4" : "max-h-0"}`}
      >
        <div className="flex flex-col space-y-4 px-6 font-medium">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`px-5 py-3 rounded-full shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-4 ${
                darkMode
                  ? "bg-purple-700 text-gray-100 focus:ring-blue-400"
                  : "bg-gradient-to-r from-cyan-500 to-blue-600 text-white focus:ring-blue-400"
              }`}
            >
              {link.name}
            </Link>
          ))}
          {/* Mobile dark mode toggle button */}
          <button
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className="self-start mt-2 px-4 py-2 rounded-full bg-blue-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>
    </nav>
  );
}
