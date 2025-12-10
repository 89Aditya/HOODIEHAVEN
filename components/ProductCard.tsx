import React from 'react';
import { Plus, Star, Tag, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { formatINR } from '../constants';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [isHovered, setIsHovered] = React.useState(false);

  const isWishlisted = isInWishlist(product.id);

  return (
    <div 
      className="group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="aspect-[4/5] overflow-hidden bg-gray-100 relative">
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover transition-transform duration-500 ${isHovered ? 'scale-105' : 'scale-100'}`}
          />
          
          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product);
            }}
            className={`absolute top-4 right-4 p-2.5 rounded-full shadow-sm transition-all duration-200 z-10 ${
              isWishlisted 
                ? 'bg-red-50 text-red-500' 
                : 'bg-white/80 text-gray-500 hover:bg-white hover:text-red-500'
            }`}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
          </button>

          {/* Quick Add Button - visible on hover or mobile */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product);
            }}
            className={`absolute bottom-4 right-4 bg-black text-white p-3 rounded-full shadow-lg transform transition-all duration-300 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black ${
              isHovered ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 md:translate-y-10'
            } md:opacity-0 md:group-hover:opacity-100 md:group-hover:translate-y-0 opacity-100 translate-y-0`} // Always visible on mobile
            aria-label="Add to cart"
          >
            <Plus size={20} />
          </button>
        </div>
      </Link>

      <div className="p-4">
        <Link to={`/product/${product.id}`} className="block">
          <div className="flex justify-between items-start mb-1">
            <p className="text-xs text-gray-500 uppercase tracking-wide">{product.category}</p>
            <div className="flex items-center gap-1 text-amber-400">
               <Star size={12} fill="currentColor" />
               <span className="text-xs text-gray-600 font-medium">{product.rating}</span>
            </div>
          </div>
          <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-gray-600 transition-colors">{product.name}</h3>
        </Link>
        
        {/* Price Tag Visual */}
        <div className="flex items-center gap-1.5 text-gray-900 bg-gray-50 px-2 py-1 rounded-md w-fit">
           <Tag size={14} className="text-gray-500" />
           <p className="font-bold">{formatINR(product.price)}</p>
        </div>
      </div>
    </div>
  );
};