"use client";

import Link from "next/link";

export default function Footer() {
  const links = [
    { name: "Home", href: "/" },
    { name: "Courses", href: "/coursecard" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Book Trial", href: "/book-trial" },
  ];

  return (
    <footer className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-800 text-gray-100 border-t border-blue-700/50 shadow-lg">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 py-12 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0">
        
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center space-x-4 focus:outline-none focus:ring-4 focus:ring-cyan-400 rounded-lg"
          aria-label="Go to home page"
        >
          <img
            src="/logo.png"
            alt="EMC Logo"
            className="h-14 w-auto drop-shadow-xl transition-transform duration-500 ease-in-out hover:scale-125 hover:rotate-3"
            loading="lazy"
          />
          <span className="font-extrabold text-3xl text-cyan-400 tracking-wide select-none drop-shadow-md">
            EMC Coaching
          </span>
        </Link>

        {/* Navigation */}
        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center md:justify-start gap-8 font-semibold text-gray-300">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative group px-4 py-2 rounded-md text-lg hover:text-cyan-400 transition-colors duration-300"
            >
              {link.name}
              {/* Animated underline */}
              <span className="absolute left-0 bottom-0 w-0 group-hover:w-full h-1 bg-cyan-400 rounded transition-all duration-300"></span>
            </Link>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-sm text-gray-400 select-none text-center md:text-right max-w-xs">
          &copy; {new Date().getFullYear()} EMC Coaching. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
