import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Menu, X, Search } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          ShopZone
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="hover:text-indigo-600 transition">
            Home
          </Link>

          <Link to="/products" className="hover:text-indigo-600 transition">
            Porducts
          </Link>

          <Link to="/categories" className="hover:text-indigo-600 transition">
            Categories
          </Link>

          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="border rounded-full px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <Search size={18} className="absolute left-3 top-3 text-gray-500" />
          </div>

          {/* Cart */}
          <Link to="/cart" className="relative">
            <ShoppingCart size={22} />
            <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">
              2
            </span>
          </Link>

          {/* Login Button */}
          <Link
            to="/login"
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition"
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-4 space-y-4 shadow-lg">
          <Link to="/" className="block">
            Home
          </Link>
          <Link to="/shop" className="block">
            Shop
          </Link>
          <Link to="/categories" className="block">
            Categories
          </Link>
          <Link to="/cart" className="block">
            Cart
          </Link>
          <Link
            to="/login"
            className="block bg-indigo-600 text-white text-center py-2 rounded-xl"
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
