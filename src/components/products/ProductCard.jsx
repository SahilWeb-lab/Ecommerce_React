import { Link } from "react-router-dom";

const ProductCard = ({ product, discount }) => {
  const discountPercent = Math.round(
    ((product.actualPrice - product.offerPrice) / product.actualPrice) * 100,
  );

  return (
    <Link to={`/products/${product.id}`}>
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
        {/* Image */}
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-60 object-contain"
          />

          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            {discount}% OFF
          </span>

          <button className="absolute cursor-pointer top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-100 transition">
            ❤️
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            {product.name}
          </h2>

          <p className="text-gray-500 text-sm mb-3">{product.description}</p>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl font-bold text-indigo-600">
              ₹{product.offerPrice}
            </span>
            <span className="text-sm line-through text-gray-400">
              ₹{product.price}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-yellow-500">⭐ {product.rating}</span>

            <button className="bg-indigo-600 text-white px-4 py-2 cursor-pointer rounded-lg hover:bg-indigo-700 transition">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
