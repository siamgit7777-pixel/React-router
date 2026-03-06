import React from "react";

export default function ForAbout() {
  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="About us"
              className="rounded-2xl shadow-lg"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">About Us</h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Welcome to our website. We are passionate about creating modern
              and user-friendly websites using the latest technologies like
              React and Tailwind CSS.
            </p>

            <p className="text-gray-600 mb-6 leading-relaxed">
              Our goal is to build fast, responsive and beautiful web
              applications that provide the best experience for users.
            </p>

            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
