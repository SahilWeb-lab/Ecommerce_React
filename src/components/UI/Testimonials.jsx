import React from "react";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    review:
      "Amazing quality products and super fast delivery. Highly recommended!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Priya Singh",
    review:
      "Customer support is excellent. The shopping experience was smooth.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Amit Verma",
    review: "Best online store I’ve used. Affordable prices and great variety.",
    image: "https://randomuser.me/api/portraits/men/68.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          What Our Customers Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <div className="flex items-center mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-full object-cover mr-4"
                />
                <h3 className="font-semibold text-lg">{item.name}</h3>
              </div>

              <p className="text-gray-600">{item.review}</p>

              <div className="mt-4 text-yellow-400">★★★★★</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
