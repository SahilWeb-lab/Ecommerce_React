function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between">
        {/* Left Content */}
        <div className="md:w-1/2 space-y-6">
          <span className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold">
            New Collection 2026
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Discover the Best <br />
            Products for Your Lifestyle
          </h1>

          <p className="text-gray-600 text-lg">
            Shop the latest trends with amazing discounts. High quality
            products, fast delivery & secure payment.
          </p>

          {/* Buttons */}
          <div className="flex space-x-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition shadow-lg">
              Shop Now
            </button>

            <button className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-lg font-semibold transition">
              Explore Deals
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db"
            alt="Hero"
            className="rounded-xl shadow-2xl w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
