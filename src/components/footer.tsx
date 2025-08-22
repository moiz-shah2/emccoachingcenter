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
    <footer className="bg-gradient-to-r from-blue-950 via-indigo-900 to-blue-800 text-gray-200 border-t border-blue-700/40">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 py-8 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <img src="/logo.png" alt="EMC Logo" className="h-10 w-auto drop-shadow-md" />
          <span className="font-extrabold text-xl text-cyan-300 tracking-tight">
            EMC Coaching
          </span>
        </Link>

        {/* Footer Links */}
        <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 font-medium">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-cyan-300 transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} EMC Coaching. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
