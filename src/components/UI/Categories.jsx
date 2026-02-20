function Categories() {
  const categories = [
    {
      id: 1,
      name: "Electronics",
      image:
        "https://img.freepik.com/premium-vector/electronic-waste-gadgets-daily-use-broken-white-background_1250153-7087.jpg",
    },
    {
      id: 2,
      name: "Fashion",
      image:
        "https://img.freepik.com/premium-photo/essentials-fashion-apparel-footwear-accessories_818261-13345.jpg?w=2000",
    },
    {
      id: 3,
      name: "Accessories",
      image: "https://images.unsplash.com/photo-1512499617640-c2f999098c01",
    },
    {
      id: 4,
      name: "Home & Living",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Shop by Categories
          </h2>
          <p className="text-gray-500 mt-3">
            Explore products by your favorite categories
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className="relative group rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 cursor-pointer"
            >
              {/* Image */}
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500 overflow-hidden"
              />

              {/* Overlay */}
              <div className=" bg-blue-500 bg-opacity-40 flex items-center justify-center">
                <h3 className="text-white text-lg py-2 font-light">
                  {category.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
