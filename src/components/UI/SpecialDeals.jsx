import React from "react";

const SpecialDeals = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-4xl font-bold mb-4">Mega Sale is Live 🔥</h2>
          <p className="text-lg mb-6 text-gray-200">
            Get up to 50% OFF on selected products. Limited time offer!
          </p>

          {/* Fake Countdown UI */}
          <div className="flex gap-4 mb-6">
            <div className="bg-white text-black px-4 py-3 rounded-xl text-center">
              <p className="text-2xl font-bold">12</p>
              <p className="text-sm">Days</p>
            </div>
            <div className="bg-white text-black px-4 py-3 rounded-xl text-center">
              <p className="text-2xl font-bold">08</p>
              <p className="text-sm">Hours</p>
            </div>
            <div className="bg-white text-black px-4 py-3 rounded-xl text-center">
              <p className="text-2xl font-bold">45</p>
              <p className="text-sm">Minutes</p>
            </div>
            <div className="bg-white text-black px-4 py-3 rounded-xl text-center">
              <p className="text-2xl font-bold">20</p>
              <p className="text-sm">Seconds</p>
            </div>
          </div>

          <button className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl hover:bg-gray-100 transition">
            Shop Now
          </button>
        </div>

        {/* Right Image */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da"
            alt="Sale Banner"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default SpecialDeals;
