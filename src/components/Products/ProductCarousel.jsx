import React from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/helpers';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import '@splidejs/splide/dist/css/splide.min.css';

const ProductCarousel = ({ products }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const options = {
    type: 'loop',
    perPage: 1,
    perMove: 1,
    gap: '1rem',
    autoplay: true,
    interval: 3000,
    pauseOnHover: true,
    arrows: false,
    pagination: true,
    breakpoints: {
      768: {
        perPage: 1
      }
    }
  };

  if (!products || products.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400">No products to display</div>
      </div>
    );
  }

  return (
    <Splide options={options}>
      {products.map((product) => (
        <SplideSlide key={product.id}>
          <Link to={`/product/${product.id}`} className="block">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden group">
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3">
                  <button
                    onClick={(e) => handleAddToCart(e, product)}
                    className="p-2 bg-white bg-opacity-80 rounded-full hover:bg-opacity-100 transition-all duration-200 shadow-lg"
                  >
                    <ShoppingCart className="w-5 h-5 text-accent" />
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                <div className="mb-2">
                  <span className="text-xs text-gray-500 uppercase tracking-wide">
                    {product.category}
                  </span>
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {product.title}
                </h3>

                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.round(product.rating.rate)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-500">
                    ({product.rating.count})
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-accent">
                    {formatPrice(product.price)}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </SplideSlide>
      ))}
    </Splide>
  );
};

export default ProductCarousel;