import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
// import { useCart } from '../context/CartContext';
import ProductGrid from '../components/Products/ProductGrid';
import ProductCarousel from '../components/Products/ProductCarousel';
import Button from '../components/UI/Button';
import { ShoppingBag, ArrowRight, Zap, Shield, Truck } from 'lucide-react';
import Typed from 'typed.js';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const { products, loading, error } = useProducts();
  // const { addToCart } = useCart();

  useEffect(() => {
    if (products.length > 0) {
      // Get featured products (highest rated)
      const featured = [...products]
        .sort((a, b) => b.rating.rate - a.rating.rate)
        .slice(0, 8);
      setFeaturedProducts(featured);

      // Get new arrivals (by ID, assuming higher ID = newer)
      const newArrivals = [...products]
        .sort((a, b) => b.id - a.id)
        .slice(0, 8);
      setNewArrivals(newArrivals);
    }
  }, [products]);

  useEffect(() => {
    const typed = new Typed('#hero-text', {
      strings: [
        'Discover Amazing Products',
        'Shop with Confidence',
        'Quality You Can Trust',
        'Deals You\'ll Love'
      ],
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 2000,
      loop: true
    });

    return () => {
      typed.destroy();
    };
  }, []);

  const features = [
    {
      icon: <Zap className="w-8 h-8 text-accent" />,
      title: 'Fast Delivery',
      description: 'Get your orders delivered quickly to your doorstep'
    },
    {
      icon: <Shield className="w-8 h-8 text-accent" />,
      title: 'Secure Payment',
      description: 'Your payments are protected with advanced security'
    },
    {
      icon: <Truck className="w-8 h-8 text-accent" />,
      title: 'Free Shipping',
      description: 'Free shipping on orders over $50'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-bg min-h-screen flex items-center relative">
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                <span id="hero-text" className="gradient-text"></span>
              </h1>
              <p className="text-xl mb-8 text-gray-200 leading-relaxed">
                Discover thousands of high-quality products at unbeatable prices. 
                From electronics to fashion, find everything you need in one place.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/shop">
                  <Button size="large" variant="primary" className="w-full sm:w-auto">
                    Shop Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Button size="large" variant="outline" className="w-full sm:w-auto">
                  Learn More
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8">
                <ProductCarousel products={featuredProducts.slice(0, 4)} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-accent bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-xl text-gray-600">Handpicked items just for you</p>
          </div>
          
          <ProductGrid products={featuredProducts} loading={loading} error={error} />
          
          <div className="text-center mt-12">
            <Link to="/shop">
              <Button size="large" variant="outline">
                View All Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">New Arrivals</h2>
            <p className="text-xl text-gray-600">Check out the latest additions to our collection</p>
          </div>
          
          <ProductGrid products={newArrivals} loading={loading} error={error} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Join thousands of satisfied customers and discover your next favorite product
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop">
              <Button size="large" variant="primary">
                Browse Products
                <ShoppingBag className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/signup">
              <Button size="large" variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;