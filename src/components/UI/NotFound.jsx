import React from "react";
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-auto py-34 flex flex-col items-center justify-center bg-gray-50 px-6">
      {/* Icon */}
      <div className="bg-indigo-100 p-6 rounded-full mb-6">
        <ShoppingBag size={48} className="text-indigo-600" />
      </div>

      {/* 404 Text */}
      <h1 className="text-6xl font-extrabold text-gray-800">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mt-2">
        Oops! Page Not Found
      </h2>

      <p className="text-gray-500 mt-4 text-center max-w-md">
        The page you are looking for doesn’t exist or has been moved. Let’s get
        you back to shopping!
      </p>

      {/* Button */}
      <Link
        to="/"
        className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition duration-300"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
