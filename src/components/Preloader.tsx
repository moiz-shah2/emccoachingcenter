"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // 2 seconds

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center transition-opacity duration-500">
      <img src="/logo.png" alt="Logo" className="w-24 h-24 animate-bounce" />
      <h1 className="text-3xl font-bold text-blue-700 mt-4">EMC Coaching</h1>
    </div>
  );
}
