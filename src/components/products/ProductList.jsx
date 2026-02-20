import React, { useState } from "react";
import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";

const productsData = [
  {
    id: 2,
    name: "Smart Watch",
    image: "https://m.media-amazon.com/images/I/61ZjlBOp+rL.jpg",
    price: 4999,
    offerPrice: 3499,
    rating: 4.2,
    description: "Track your fitness and notifications easily.",
  },
  {
    id: 4,
    name: "Running Shoes",
    image:
      "https://tse2.mm.bing.net/th/id/OIP.8tQmmY_ccVpcxBxu0Z0mzwHaE8?cb=defcachec2&rs=1&pid=ImgDetMain&o=7&rm=3",
    price: 2499,
    offerPrice: 1799,
    rating: 4.3,
    description: "Comfortable running shoes for daily workouts.",
  },
  {
    id: 5,
    name: "Leather Backpack",
    image:
      "https://th.bing.com/th/id/R.975956b5ea0959bb6e170bd10ad8a2ef?rik=uEgT0w69VIfkFQ&riu=http%3a%2f%2fcheckout.overstock.com%2fcdn%2fshop%2ffiles%2fLeDonne-LeatherDistressed-Leather-Original-15.4-inch-Laptop-Backpack-eb98f09b-bcbf-4a6b-bac7-c92eeb866ab5_1000.jpg%3fcrop%3dcenter%26height%3d1200%26v%3d1720650673%26width%3d1200&ehk=jXIf1w6Ab7DhYr73Jzh4SNN1t4Kl06frBzH65U9flsU%3d&risl=&pid=ImgRaw&r=0",
    price: 1599,
    offerPrice: 1199,
    rating: 4.6,
    description: "Stylish and durable backpack for everyday use.",
  },
  {
    id: 6,
    name: "DSLR Camera",
    image: "https://www.nikon.com/company/news/2018/img/pic_180409_01_03.jpg",
    price: 34999,
    offerPrice: 29999,
    rating: 4.8,
    description: "Capture high-quality photos and videos effortlessly.",
  },
  {
    id: 7,
    name: "Gaming Laptop",
    image:
      "https://images-cdn.ubuy.qa/6353a471498b9b264b11bca5-asus-rog-strix-g15-2022-gaming-laptop.jpg",
    price: 89999,
    offerPrice: 79999,
    rating: 4.7,
    description: "High performance laptop for gaming and productivity.",
  },
  {
    id: 8,
    name: "Smartphone",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.4CGW1EVU4g9Npe-dQPhFzAHaHa?cb=defcachec2&rs=1&pid=ImgDetMain&o=7&rm=3",
    price: 34999,
    offerPrice: 29999,
    rating: 4.5,
    description: "Latest smartphone with excellent camera and battery life.",
  },
  {
    id: 9,
    name: "Wireless Earbuds",
    image: "https://m.media-amazon.com/images/I/61yzSa7SHwL._AC_.jpg",
    price: 2499,
    offerPrice: 1799,
    rating: 4.4,
    description: "Compact and comfortable earbuds for daily use.",
  },
  {
    id: 10,
    name: "Coffee Maker",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.6yFglW2p0YfJPH3ZiZjzYQHaHa?cb=defcachec2&w=1500&h=1500&rs=1&pid=ImgDetMain&o=7&rm=3",
    price: 5999,
    offerPrice: 4499,
    rating: 4.3,
    description: "Brew delicious coffee at home effortlessly.",
  },
];

function ProductList() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  const filteredProducts = productsData
    .filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      if (sort === "low") return a.offerPrice - b.offerPrice;
      if (sort === "high") return b.offerPrice - a.offerPrice;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-800">Explore Products</h1>

        <div className="flex gap-4 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search products..."
            className="border px-4 py-2 rounded-lg w-full md:w-64 focus:ring-2 focus:ring-indigo-400 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => {
          const discount = Math.round(
            ((product.price - product.offerPrice) / product.price) * 100,
          );
         return (
             <ProductCard product={product} discount={discount} />
         );
        })}
      </div>
    </div>
  );
}

export default ProductList;
