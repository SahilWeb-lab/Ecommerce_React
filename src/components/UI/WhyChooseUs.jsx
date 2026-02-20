import React from "react";
import { Truck, ShieldCheck, Headphones, RefreshCcw } from "lucide-react";

const features = [
  {
    id: 1,
    icon: <Truck size={40} />,
    title: "Free Shipping",
    desc: "Enjoy free shipping on all orders above ₹999.",
  },
  {
    id: 2,
    icon: <ShieldCheck size={40} />,
    title: "Secure Payment",
    desc: "100% secure payment with trusted payment gateways.",
  },
  {
    id: 3,
    icon: <RefreshCcw size={40} />,
    title: "Easy Returns",
    desc: "7-day easy return and refund policy.",
  },
  {
    id: 4,
    icon: <Headphones size={40} />,
    title: "24/7 Support",
    desc: "Our support team is available anytime for you.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Why Choose Us</h2>

        <div className="grid md:grid-cols-4 gap-8">
          {features.map((item) => (
            <div
              key={item.id}
              className="p-6 bg-gray-50 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <div className="text-indigo-600 mb-4 flex justify-center">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
