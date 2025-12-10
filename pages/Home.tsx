import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../constants';

export const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-40"></div>
        <div className="relative max-w-7xl mx-auto flex flex-col items-center text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium mb-6">
            New Collection 2024
          </span>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Redefine Your Comfort Zone.
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10">
            Premium hoodies designed for the modern creator. Unmatched quality, sustainable materials, and a fit that feels like home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/shop" 
              className="px-8 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-2"
            >
              Shop Now <ArrowRight size={18} />
            </Link>
            <Link 
              to="/support" 
              className="px-8 py-3 bg-transparent border border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50">
              <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Premium Quality</h3>
              <p className="text-gray-500 text-sm">Sourced from the finest cotton blends for durability and comfort.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50">
              <div className="h-12 w-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                <Truck size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Fast Shipping</h3>
              <p className="text-gray-500 text-sm">Free shipping on all orders over $100. Tracked delivery worldwide.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50">
              <div className="h-12 w-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-4">
                <RefreshCw size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Easy Returns</h3>
              <p className="text-gray-500 text-sm">30-day hassle-free return policy if you're not completely satisfied.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Trending Now</h2>
              <p className="text-gray-500 mt-2">Our most popular picks this week.</p>
            </div>
            <Link to="/shop" className="text-black font-medium hover:underline decoration-2 underline-offset-4 hidden md:block">
              View All
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
             <Link to="/shop" className="text-black font-medium hover:underline decoration-2 underline-offset-4">
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
