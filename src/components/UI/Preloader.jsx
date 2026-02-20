import React from "react";

const Preloader = () => {
  return (
    <div className="fixed inset-0 flex flex-col justify-center items-center bg-white z-50">
      <div className="text-3xl font-bold text-indigo-600 mb-4">ShopEase</div>

      <div className="w-14 h-14 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>

      <p className="mt-4 text-gray-500">Loading amazing deals...</p>
    </div>
  );
};

export default Preloader;
