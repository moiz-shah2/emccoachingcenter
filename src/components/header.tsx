import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-20 flex flex-col md:flex-row items-center gap-10">

        {/* Text */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Welcome to <span className="text-indigo-700">EMC Coaching Centre</span>
          </h1>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Empowering Students for a <span className="text-indigo-700">Bright Future</span> with expert guidance, small batches, and proven results.
          </p>
          <div className="mt-6 flex gap-4">
            <Link href="/about" className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-800 transition font-semibold">
              Learn More
            </Link>
            <Link href="/contact" className="px-6 py-3 border border-indigo-600 text-indigo-700 rounded-lg hover:bg-indigo-100 transition font-semibold">
              Contact Us
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="flex-1">
          <img src="/hero.jpg" alt="EMC Coaching Centre" className="rounded-lg shadow-lg" />
        </div>
      </div>
    </section>
  );
}
