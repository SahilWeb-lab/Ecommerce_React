import React, { useState } from "react";

const faqData = [
  {
    question: "How long does delivery take?",
    answer:
      "Delivery usually takes 3-5 business days depending on your location.",
  },
  {
    question: "Do you offer refunds?",
    answer: "Yes, we have a 7-day return and refund policy.",
  },
  {
    question: "Is cash on delivery available?",
    answer: "Yes, cash on delivery is available for selected locations.",
  },
  {
    question: "How can I track my order?",
    answer:
      "You will receive a tracking link via email after your order is shipped.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-5 cursor-pointer transition hover:shadow-lg"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-lg">{item.question}</h3>
                <span className="text-xl">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </div>

              {activeIndex === index && (
                <p className="mt-3 text-gray-600">{item.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
