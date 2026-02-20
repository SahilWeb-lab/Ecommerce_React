import { products } from "../../productData/products";
import ProductCard from "./ProductCard";
import ProductSlider from "./ProductSlider";

function ProductSection({title}) {

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-left mb-12">
          <h2 className="text-xl md:text-3xl font-medium text-gray-800">
            {title}
          </h2>
          <p className="text-gray-500 mt-3">
            Discover our hand-picked best sellers
          </p>
        </div>
        <ProductSlider products={products}/>
      </div>
    </section>
  );
}

export default ProductSection;
