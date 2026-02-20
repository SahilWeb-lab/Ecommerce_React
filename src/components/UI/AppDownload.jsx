import React from "react";

const AppDownload = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Download Our Mobile App 📱
          </h2>
          <p className="text-gray-600 mb-6">
            Shop faster, track orders easily, and get exclusive app-only offers.
            Available for Android and iOS.
          </p>

          <div className="flex gap-4">
            <button className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition">
              Google Play
            </button>
            <button className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition">
              App Store
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1598327105666-5b89351aff97"
            alt="Mobile App"
            className="rounded-2xl shadow-lg w-72"
          />
        </div>
      </div>
    </section>
  );
};

export default AppDownload;
