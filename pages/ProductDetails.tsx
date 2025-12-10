import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Star, Heart, Minus, Plus, ShoppingBag, Truck, ShieldCheck, 
  RefreshCw, User, Share2, AlertCircle, X, Check, Info,
  Twitter, Facebook, Mail, Link as LinkIcon, Linkedin, MessageCircle
} from 'lucide-react';
import { PRODUCTS, formatINR } from '../constants';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { ProductCard } from '../components/ProductCard';
import { Review } from '../types';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const productData = PRODUCTS.find(p => p.id === Number(id));
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();

  // Initialize state with product-specific defaults to prevent stale data flashing
  const [selectedColor, setSelectedColor] = useState<string>(() => {
    return productData ? productData.colors[0] : '';
  });
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState<Review[]>([]);

  // Force reset state when the Product ID changes (navigation)
  useEffect(() => {
    if (productData) {
      setSelectedColor(productData.colors[0]);
      setReviews(productData.reviews);
      setQuantity(1);
      setSelectedSize('M');
    }
  }, [id, productData]); 

  // Additional State
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ 
    transform: 'scale(1)',
    transformOrigin: 'center center'
  });
  const [isZooming, setIsZooming] = useState(false);
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  
  // Review Form State
  const [newReview, setNewReview] = useState({ rating: 5, name: '', comment: '' });
  const [hoverRating, setHoverRating] = useState(0);

  if (!productData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/shop" className="text-blue-600 hover:underline">Return to Shop</Link>
      </div>
    );
  }

  // Safe color logic: ensure we are always using a valid color for the CURRENT product
  const safeSelectedColor = productData.colors.includes(selectedColor) ? selectedColor : productData.colors[0];
  
  const currentImage = (productData.variantImages && productData.variantImages[safeSelectedColor]) 
    ? productData.variantImages[safeSelectedColor] 
    : productData.image;

  // Calculate dynamic average rating based on current reviews state
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : productData.rating.toString();

  const isWishlisted = isInWishlist(productData.id);
  const relatedProducts = PRODUCTS.filter(p => p.category === productData.category && p.id !== productData.id).slice(0, 4);
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(2)'
    });
    setIsZooming(true);
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transformOrigin: 'center center',
      transform: 'scale(1)'
    });
    setIsZooming(false);
  };

  const handleAddToCart = () => {
    if (productData.stock > 0) {
      const productToAdd = {
        ...productData,
        image: currentImage
      };
      addToCart(productToAdd, selectedSize, safeSelectedColor, quantity);
      addToast(`Added ${quantity} ${productData.name} to cart`, 'success');
    }
  };

  const handleToggleWishlist = () => {
    toggleWishlist(productData);
    addToast(
      isWishlisted ? 'Removed from wishlist' : 'Added to wishlist',
      isWishlisted ? 'info' : 'success'
    );
  };

  const updateQuantity = (delta: number) => {
    setQuantity(prev => {
      const newValue = prev + delta;
      if (newValue < 1) return 1;
      if (newValue > productData.stock) return productData.stock;
      return newValue;
    });
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.comment.trim()) return;

    const review: Review = {
      id: Date.now().toString(),
      userName: newReview.name,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    };

    setReviews(prev => [review, ...prev]);
    setNewReview({ rating: 5, name: '', comment: '' });
    addToast('Review submitted successfully!', 'success');
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-gray-500 hover:text-black mb-8 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" /> Back to Shop
        </button>

        <div className="bg-white rounded-2xl shadow-sm p-6 lg:p-10 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery / Main Image */}
            <div className="space-y-4">
              <div 
                className="relative overflow-hidden rounded-2xl bg-gray-100 cursor-crosshair aspect-[4/5] w-full group"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <img
                  key={currentImage} 
                  src={currentImage}
                  alt={`${productData.name} - ${safeSelectedColor}`}
                  className="w-full h-full object-cover transition-transform duration-200 ease-out"
                  style={zoomStyle}
                />
                {!isZooming && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                      Hover to Zoom
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wider rounded-full">
                  {productData.category}
                </span>
                <button onClick={handleShare} className="text-gray-400 hover:text-black transition-colors p-2 rounded-full hover:bg-gray-100" title="Share">
                  <Share2 size={20} />
                </button>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{productData.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <p className="text-2xl font-bold text-gray-900">{formatINR(productData.price)}</p>
                <div className="h-6 w-px bg-gray-200"></div>
                <div className="flex items-center text-amber-400">
                  <Star size={18} fill="currentColor" />
                  <span className="ml-1 text-gray-700 font-medium">{averageRating}</span>
                  <span className="ml-1 text-gray-400 text-sm">({reviews.length} reviews)</span>
                </div>
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                 {productData.stock > 10 ? (
                   <span className="inline-flex items-center gap-1.5 text-green-600 text-sm font-medium">
                     <Check size={16} /> In Stock
                   </span>
                 ) : productData.stock > 0 ? (
                   <span className="inline-flex items-center gap-1.5 text-amber-600 text-sm font-medium">
                     <AlertCircle size={16} /> Low Stock - Only {productData.stock} left
                   </span>
                 ) : (
                   <span className="inline-flex items-center gap-1.5 text-red-600 text-sm font-medium">
                     <X size={16} /> Out of Stock
                   </span>
                 )}
              </div>

              <div className="prose prose-sm text-gray-500 mb-8">
                <p>{productData.description}</p>
              </div>

              {/* Color Swatches */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-900 mb-3">Color: <span className="font-normal text-gray-500 ml-1">{safeSelectedColor}</span></h3>
                <div className="flex gap-3">
                  {productData.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                        safeSelectedColor === color ? 'border-black scale-110' : 'border-transparent hover:scale-105'
                      }`}
                      title={color}
                    >
                      <div 
                        className="w-8 h-8 rounded-full border border-gray-200 shadow-sm"
                        style={{ backgroundColor: color }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                   <h3 className="text-sm font-medium text-gray-900">Size</h3>
                   <button 
                     onClick={() => setShowSizeChart(true)}
                     className="text-sm text-gray-500 underline hover:text-black flex items-center gap-1"
                   >
                     <Info size={14} /> Size Guide
                   </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                        selectedSize === size
                          ? 'border-black bg-black text-white'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {/* Quantity Selector */}
                <div className="flex items-center border border-gray-200 rounded-xl">
                    <button 
                      onClick={() => updateQuantity(-1)} 
                      disabled={quantity <= 1 || productData.stock === 0}
                      className="px-4 py-3.5 hover:bg-gray-50 text-gray-600 transition-colors rounded-l-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Minus size={18} />
                    </button>
                    <span className="w-12 text-center font-semibold text-gray-900">{quantity}</span>
                    <button 
                      onClick={() => updateQuantity(1)} 
                      disabled={quantity >= productData.stock}
                      className="px-4 py-3.5 hover:bg-gray-50 text-gray-600 transition-colors rounded-r-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Plus size={18} />
                    </button>
                </div>

                <button 
                  onClick={handleAddToCart}
                  disabled={productData.stock === 0}
                  className="flex-1 bg-black text-white px-8 py-3.5 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all shadow-lg shadow-black/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingBag size={20} />
                  {productData.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
                
                <button 
                  onClick={handleToggleWishlist}
                  className={`p-3.5 rounded-xl border-2 transition-colors ${
                    isWishlisted 
                      ? 'border-red-100 bg-red-50 text-red-500' 
                      : 'border-gray-200 text-gray-400 hover:border-gray-300 hover:text-gray-600'
                  }`}
                  aria-label="Toggle Wishlist"
                >
                  <Heart size={24} fill={isWishlisted ? "currentColor" : "none"} />
                </button>
              </div>

              {/* Features List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-gray-100">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Truck size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Free Shipping</h4>
                    <p className="text-xs text-gray-500">On orders over $100</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">2 Year Warranty</h4>
                    <p className="text-xs text-gray-500">Full coverage included</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                    <RefreshCw size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Free Returns</h4>
                    <p className="text-xs text-gray-500">Within 30 days</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white rounded-2xl shadow-sm p-6 lg:p-10 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Customer Reviews</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Reviews List */}
            <div className="space-y-8">
               {reviews.length === 0 ? (
                 <p className="text-gray-500 italic">No reviews yet. Be the first to review!</p>
               ) : (
                 reviews.map((review) => (
                   <div key={review.id} className="border-b border-gray-100 last:border-0 pb-8 last:pb-0">
                     <div className="flex justify-between items-start mb-2">
                       <div className="flex items-center gap-2">
                         <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
                            <User size={16} />
                         </div>
                         <span className="font-semibold text-gray-900">{review.userName}</span>
                       </div>
                       <span className="text-xs text-gray-400">{review.date}</span>
                     </div>
                     <div className="flex items-center gap-1 mb-2 text-amber-400">
                       {[...Array(5)].map((_, i) => (
                         <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i >= review.rating ? "text-gray-300" : ""} />
                       ))}
                     </div>
                     <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                   </div>
                 ))
               )}
            </div>

            {/* Write a Review Form */}
            <div className="bg-gray-50 p-6 rounded-xl h-fit">
              <h3 className="font-bold text-lg mb-4">Write a Review</h3>
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                  <div className="flex items-center gap-1 text-gray-300">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="focus:outline-none transition-colors"
                      >
                        <Star 
                          size={24} 
                          fill={(hoverRating || newReview.rating) >= star ? "#fbbf24" : "none"}
                          className={(hoverRating || newReview.rating) >= star ? "text-amber-400" : "text-gray-300"}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input 
                    type="text" 
                    required
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none text-sm"
                    placeholder="Your Name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Review</label>
                  <textarea 
                    required
                    rows={4}
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none text-sm resize-none"
                    placeholder="Share your thoughts..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-black text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">You might also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Size Chart Modal */}
      {showSizeChart && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto relative p-6">
            <button 
              onClick={() => setShowSizeChart(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-black transition-colors"
            >
              <X size={24} />
            </button>
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Size Guide</h3>
            <p className="text-sm text-gray-500 mb-6">All measurements are in inches. Fits true to size.</p>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-700 font-bold">
                  <tr>
                    <th className="px-4 py-3 rounded-tl-lg">Size</th>
                    <th className="px-4 py-3">Chest</th>
                    <th className="px-4 py-3">Length</th>
                    <th className="px-4 py-3 rounded-tr-lg">Sleeve</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="px-4 py-3 font-medium">S</td>
                    <td className="px-4 py-3">38 - 40"</td>
                    <td className="px-4 py-3">27"</td>
                    <td className="px-4 py-3">33.5"</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">M</td>
                    <td className="px-4 py-3">40 - 42"</td>
                    <td className="px-4 py-3">28"</td>
                    <td className="px-4 py-3">34.5"</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">L</td>
                    <td className="px-4 py-3">42 - 44"</td>
                    <td className="px-4 py-3">29"</td>
                    <td className="px-4 py-3">35.5"</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">XL</td>
                    <td className="px-4 py-3">44 - 46"</td>
                    <td className="px-4 py-3">30"</td>
                    <td className="px-4 py-3">36.5"</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">XXL</td>
                    <td className="px-4 py-3">46 - 48"</td>
                    <td className="px-4 py-3">31"</td>
                    <td className="px-4 py-3">37.5"</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div className="mt-6 bg-gray-50 p-4 rounded-xl">
               <h4 className="font-bold text-sm mb-2">How to Measure</h4>
               <ul className="text-xs text-gray-600 space-y-2 list-disc pl-4">
                 <li><strong>Chest:</strong> Measure under arms around the fullest part of the chest.</li>
                 <li><strong>Length:</strong> Measure from the highest point of the shoulder down.</li>
                 <li><strong>Sleeve:</strong> Measure from center back neck, across shoulder, down to wrist.</li>
               </ul>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 relative shadow-2xl">
            <button 
              onClick={() => setShowShareModal(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-black transition-colors rounded-full hover:bg-gray-100"
            >
              <X size={20} />
            </button>
            
            <h3 className="text-xl font-bold mb-1 text-gray-900">Share this product</h3>
            <p className="text-sm text-gray-500 mb-6">Spread the word about this awesome hoodie.</p>
            
            <div className="grid grid-cols-2 gap-4">
               <a 
                 href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Check out ${productData.name} on HoodieHaven!`)}&url=${encodeURIComponent(window.location.href)}`}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="flex flex-col items-center justify-center p-4 rounded-xl border border-gray-100 hover:bg-blue-50 hover:border-blue-100 transition-all gap-3 group"
               >
                 <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#1DA1F2] group-hover:scale-110 transition-transform">
                   <Twitter size={20} fill="currentColor" />
                 </div>
                 <span className="text-sm font-semibold text-gray-700">Twitter</span>
               </a>
               
               <a 
                 href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="flex flex-col items-center justify-center p-4 rounded-xl border border-gray-100 hover:bg-blue-50 hover:border-blue-100 transition-all gap-3 group"
               >
                 <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#4267B2] group-hover:scale-110 transition-transform">
                   <Facebook size={20} fill="currentColor" />
                 </div>
                 <span className="text-sm font-semibold text-gray-700">Facebook</span>
               </a>

               <a 
                 href={`https://wa.me/?text=${encodeURIComponent(`Check out ${productData.name} on HoodieHaven! ${window.location.href}`)}`}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="flex flex-col items-center justify-center p-4 rounded-xl border border-gray-100 hover:bg-green-50 hover:border-green-100 transition-all gap-3 group"
               >
                 <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                   <MessageCircle size={20} />
                 </div>
                 <span className="text-sm font-semibold text-gray-700">WhatsApp</span>
               </a>

               <a 
                 href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="flex flex-col items-center justify-center p-4 rounded-xl border border-gray-100 hover:bg-blue-50 hover:border-blue-100 transition-all gap-3 group"
               >
                 <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#0A66C2] group-hover:scale-110 transition-transform">
                   <Linkedin size={20} fill="currentColor" />
                 </div>
                 <span className="text-sm font-semibold text-gray-700">LinkedIn</span>
               </a>

               <a 
                 href={`mailto:?subject=${encodeURIComponent(`Check out ${productData.name}`)}&body=${encodeURIComponent(`I found this awesome hoodie on HoodieHaven: ${productData.name}\n\n${window.location.href}`)}`}
                 className="flex flex-col items-center justify-center p-4 rounded-xl border border-gray-100 hover:bg-gray-50 hover:border-gray-200 transition-all gap-3 group"
               >
                 <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 group-hover:scale-110 transition-transform">
                   <Mail size={20} />
                 </div>
                 <span className="text-sm font-semibold text-gray-700">Email</span>
               </a>

               <button 
                 onClick={() => {
                   navigator.clipboard.writeText(window.location.href);
                   setShowShareModal(false);
                   addToast('Link copied to clipboard!', 'success');
                 }}
                 className="flex flex-col items-center justify-center p-4 rounded-xl border border-gray-100 hover:bg-gray-50 hover:border-gray-200 transition-all gap-3 group"
               >
                 <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 group-hover:scale-110 transition-transform">
                   <LinkIcon size={20} />
                 </div>
                 <span className="text-sm font-semibold text-gray-700">Copy Link</span>
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};