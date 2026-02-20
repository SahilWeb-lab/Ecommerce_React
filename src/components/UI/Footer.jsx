import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">ShopEasy</h2>
          <p className="text-sm leading-6">
            Your one-stop destination for quality products at unbeatable prices.
            Fast delivery and 24/7 customer support.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Shop
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Categories
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Customer Service
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                My Account
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Orders
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Wishlist
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Returns
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Subscribe</h3>
          <p className="text-sm mb-4">
            Get updates about new products and special offers.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 text-sm rounded-l-md focus:outline-none text-black"
            />
            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 text-sm rounded-r-md text-white transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700"></div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm">
        <p>© {new Date().getFullYear()} ShopEasy. All rights reserved. | Create By - <Link to="https://www.linkedin.com/in/sahil-software-developer/" target="_blank" className="text-amber-300">Sahil Mandal</Link></p>

        {/* Social Icons */}
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12a10 10 0 10-11.5 9.9v-7H7v-3h3.5V9.5c0-3.5 2-5.5 5.2-5.5 1.5 0 3 .3 3 .3v3h-1.7c-1.7 0-2.3 1-2.3 2.1V12H21l-.5 3h-3v7A10 10 0 0022 12z" />
            </svg>
          </a>

          <a href="#" className="hover:text-white transition">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.28 4.28 0 001.88-2.37 8.56 8.56 0 01-2.7 1.03A4.27 4.27 0 0015.5 4c-2.37 0-4.3 1.93-4.3 4.3 0 .34.04.67.1.99C7.73 9.1 4.1 7.13 1.67 4.15a4.3 4.3 0 00-.58 2.16c0 1.49.76 2.8 1.9 3.57a4.26 4.26 0 01-1.95-.54v.05c0 2.08 1.48 3.82 3.45 4.22a4.27 4.27 0 01-1.94.07c.55 1.7 2.15 2.94 4.05 2.97A8.57 8.57 0 010 19.54 12.1 12.1 0 006.56 21c7.87 0 12.17-6.52 12.17-12.17 0-.19 0-.37-.01-.56A8.65 8.65 0 0022.46 6z" />
            </svg>
          </a>

          <a href="#" className="hover:text-white transition">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 4a2 2 0 110 4 2 2 0 010-4z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
