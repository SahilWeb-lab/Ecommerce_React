import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ProductCard from "./ProductCard";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css";

const ProductSlider = ({ products }) => {
  return (
      <Swiper className="py-20"
        modules={[Navigation, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        spaceBetween={20}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
      >
        {products.map((product) => {
          const discount = Math.round(
            ((product.price - product.offerPrice) / product.price) * 100,
          );

          return (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} discount={discount} />
            </SwiperSlide>
          );
        })}
      </Swiper>
  );
};

export default ProductSlider;
