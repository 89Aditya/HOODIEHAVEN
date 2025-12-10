import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowLeft, CreditCard, Loader, ExternalLink, CheckCircle, X, Copy, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { ShippingAddress } from '../types';
import { formatINR, USD_TO_INR_RATE } from '../constants';

export const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const { addToast } = useToast();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<{ id: string; link: string; amount: number } | null>(null);
  const [showShippingForm, setShowShippingForm] = useState(false);
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India'
  });

  // Indian states
  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Delhi', 'Puducherry', 'Jammu and Kashmir', 'Ladakh'
  ];

  // Major cities by state
  const indianCities: { [key: string]: string[] } = {
    'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Tirupati', 'Rajahmundry', 'Kakinada'],
    'Arunachal Pradesh': ['Itanagar', 'Naharlagun', 'Pasighat', 'Tawang'],
    'Assam': ['Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Nagaon', 'Tinsukia'],
    'Bihar': ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Purnia', 'Darbhanga'],
    'Chhattisgarh': ['Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Durg'],
    'Goa': ['Panaji', 'Margao', 'Vasco da Gama', 'Mapusa', 'Ponda'],
    'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar'],
    'Haryana': ['Gurgaon', 'Faridabad', 'Panipat', 'Ambala', 'Karnal', 'Rohtak'],
    'Himachal Pradesh': ['Shimla', 'Manali', 'Dharamshala', 'Solan', 'Mandi'],
    'Jharkhand': ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar'],
    'Karnataka': ['Bangalore', 'Mysore', 'Mangalore', 'Hubli', 'Belgaum', 'Gulbarga'],
    'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kannur', 'Kollam'],
    'Madhya Pradesh': ['Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain', 'Sagar'],
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Thane', 'Solapur'],
    'Manipur': ['Imphal', 'Thoubal', 'Bishnupur', 'Churachandpur'],
    'Meghalaya': ['Shillong', 'Tura', 'Jowai', 'Nongstoin'],
    'Mizoram': ['Aizawl', 'Lunglei', 'Champhai', 'Serchhip'],
    'Nagaland': ['Kohima', 'Dimapur', 'Mokokchung', 'Tuensang'],
    'Odisha': ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Puri', 'Berhampur'],
    'Punjab': ['Chandigarh', 'Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda'],
    'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner'],
    'Sikkim': ['Gangtok', 'Namchi', 'Gyalshing', 'Mangan'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli'],
    'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad', 'Khammam', 'Karimnagar'],
    'Tripura': ['Agartala', 'Udaipur', 'Dharmanagar', 'Kailashahar'],
    'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Noida', 'Ghaziabad', 'Meerut', 'Allahabad'],
    'Uttarakhand': ['Dehradun', 'Haridwar', 'Roorkee', 'Haldwani', 'Rishikesh'],
    'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri', 'Darjeeling'],
    'Delhi': ['New Delhi', 'Delhi', 'Dwarka', 'Rohini', 'Saket'],
    'Puducherry': ['Puducherry', 'Karaikal', 'Mahe', 'Yanam'],
    'Jammu and Kashmir': ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla'],
    'Ladakh': ['Leh', 'Kargil', 'Nubra', 'Zanskar']
  };

  const handleCheckout = () => {
    // Validate shipping address
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'zipCode'];
    const missingFields = requiredFields.filter(field => !shippingAddress[field as keyof ShippingAddress]);
    
    if (missingFields.length > 0) {
      addToast('Please fill in all shipping details before checkout', 'error');
      setShowShippingForm(true);
      return;
    }

    setIsCheckingOut(true);
    const currentTotal = total;
    
    setTimeout(() => {
      const orderId = `HH-${Math.floor(100000 + Math.random() * 900000)}`;
      const appBaseUrl = window.location.href.split('#')[0];
  // Convert total (stored as USD) to INR for payment amount param
  const inrAmount = (currentTotal * USD_TO_INR_RATE).toFixed(2);
  const fullLink = `${appBaseUrl}#/payment/${orderId}?amount=${inrAmount}`;
      
      setOrderSuccess({
        id: orderId,
        link: fullLink,
        amount: currentTotal
      });
      setIsCheckingOut(false);
      
      // Save shipping address to localStorage for the payment page
      localStorage.setItem(`shipping_${orderId}`, JSON.stringify(shippingAddress));
    }, 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value
    });
  };

  const handleCloseModal = () => {
    // When closing the modal, we clear the cart assuming the user has "processed" the order
    clearCart();
    setOrderSuccess(null);
  };

  const copyLink = () => {
    if (orderSuccess?.link) {
      navigator.clipboard.writeText(orderSuccess.link);
      addToast('Payment link copied to clipboard!', 'success');
    }
  };

  // If cart is empty and we are NOT showing the success modal, show empty state
  if (items.length === 0 && !orderSuccess) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-4 text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <Trash2 size={40} className="text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-sm">
          Looks like you haven't added anything to your cart yet. Browse our collection to find your new favorite hoodie.
        </p>
        <Link 
          to="/shop" 
          className="px-8 py-3 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-8">
           <Link to="/shop" className="text-gray-500 hover:text-black transition-colors">
             <ArrowLeft size={20} />
           </Link>
           <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
        </div>
        
        {items.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items & Shipping */}
            <div className="lg:col-span-2 space-y-6">
              {/* Cart Items */}
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <ul className="divide-y divide-gray-100">
                  {items.map((item) => (
                    <li key={item.cartId} className="p-6 flex flex-col sm:flex-row items-center gap-6">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-24 h-24 rounded-lg object-cover bg-gray-100"
                      />
                      <div className="flex-1 text-center sm:text-left">
                        <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                        <p className="text-gray-500 text-sm capitalize">{item.category}</p>
                        
                        {/* Variants Display */}
                        <div className="flex items-center justify-center sm:justify-start gap-3 mt-1 text-sm text-gray-500">
                          {item.selectedSize && (
                             <span className="bg-gray-100 px-2 py-0.5 rounded text-xs font-medium uppercase">
                               Size: {item.selectedSize}
                             </span>
                          )}
                          {item.selectedColor && (
                            <div className="flex items-center gap-1">
                              <span className="text-xs">Color:</span>
                              <div 
                                className="w-3 h-3 rounded-full border border-gray-200" 
                                style={{ backgroundColor: item.selectedColor }}
                              />
                            </div>
                          )}
                        </div>

                        <p className="font-medium text-gray-900 mt-2">{formatINR(item.price)}</p>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div className="flex items-center border border-gray-200 rounded-lg">
                          <button 
                            onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                            className="px-3 py-1 text-gray-600 hover:bg-gray-50 transition-colors"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                            className="px-3 py-1 text-gray-600 hover:bg-gray-50 transition-colors"
                          >
                            +
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.cartId)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 flex justify-end">
                <button 
                  onClick={clearCart} 
                  className="text-sm text-red-500 hover:text-red-700 font-medium"
                >
                  Clear Cart
                </button>
              </div>

              {/* Shipping Address Form */}
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <button
                  onClick={() => setShowShippingForm(!showShippingForm)}
                  className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MapPin size={24} className="text-gray-900" />
                    <div className="text-left">
                      <h2 className="text-lg font-bold text-gray-900">Shipping Address</h2>
                      {shippingAddress.address ? (
                        <p className="text-sm text-gray-500">
                          {shippingAddress.firstName} {shippingAddress.lastName}, {shippingAddress.city}, {shippingAddress.state}
                        </p>
                      ) : (
                        <p className="text-sm text-red-500">Required for checkout</p>
                      )}
                    </div>
                  </div>
                  <span className="text-gray-400">{showShippingForm ? '−' : '+'}</span>
                </button>

                {showShippingForm && (
                  <div className="p-6 pt-0 border-t border-gray-100">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                        <input
                          type="text"
                          name="firstName"
                          value={shippingAddress.firstName}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                        <input
                          type="text"
                          name="lastName"
                          value={shippingAddress.lastName}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={shippingAddress.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={shippingAddress.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Street Address *</label>
                        <input
                          type="text"
                          name="address"
                          value={shippingAddress.address}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                        {shippingAddress.country === 'India' && shippingAddress.state && indianCities[shippingAddress.state] ? (
                          <select
                            name="city"
                            value={shippingAddress.city}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                          >
                            <option value="">Select City</option>
                            {indianCities[shippingAddress.state].map(city => (
                              <option key={city} value={city}>{city}</option>
                            ))}
                            <option value="Other">Other</option>
                          </select>
                        ) : (
                          <input
                            type="text"
                            name="city"
                            value={shippingAddress.city}
                            onChange={handleInputChange}
                            required
                            placeholder={shippingAddress.country === 'India' ? 'Select state first' : 'Enter city'}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                          />
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                        {shippingAddress.country === 'India' ? (
                          <select
                            name="state"
                            value={shippingAddress.state}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                          >
                            <option value="">Select State</option>
                            {indianStates.map(state => (
                              <option key={state} value={state}>{state}</option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type="text"
                            name="state"
                            value={shippingAddress.state}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                          />
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code *</label>
                        <input
                          type="text"
                          name="zipCode"
                          value={shippingAddress.zipCode}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Country *</label>
                        <select
                          name="country"
                          value={shippingAddress.country}
                          onChange={(e) => {
                            handleInputChange(e);
                            // Reset state and city when country changes
                            setShippingAddress(prev => ({
                              ...prev,
                              country: e.target.value,
                              state: '',
                              city: ''
                            }));
                          }}
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                        >
                          <option value="India">India</option>
                          <option value="United States">United States</option>
                          <option value="Canada">Canada</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="Australia">Australia</option>
                        </select>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setShowShippingForm(false);
                        addToast('Shipping address saved!', 'success');
                      }}
                      className="mt-4 w-full py-2 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      Save Address
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
                <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatINR(total)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>{total > 100 ? 'Free' : '$5.99'}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (Estimated)</span>
                    <span>{formatINR(total * 0.08)}</span>
                  </div>
                  <div className="border-t border-gray-100 pt-4 flex justify-between font-bold text-lg text-gray-900">
                    <span>Total</span>
                    <span>{formatINR(total + (total > 100 ? 0 : 5.99) + (total * 0.08))}</span>
                  </div>
                </div>

                <button 
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-4 bg-black text-white font-bold rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-black/20 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isCheckingOut ? (
                    <>
                      <Loader className="animate-spin" size={20} /> Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard size={20} /> Checkout
                    </>
                  )}
                </button>
                
                <p className="text-xs text-center text-gray-400 mt-4">
                  Secure checkout powered by Stripe.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Order Success / Payment Modal */}
      {orderSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 relative shadow-2xl text-center">
            <button 
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-black"
            >
              <X size={24} />
            </button>

            <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Placed!</h2>
            <p className="text-gray-500 mb-6">
              Your order <span className="font-mono text-black font-semibold">#{orderSuccess.id}</span> has been created.
            </p>
            
            <div className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100 text-left">
              <p className="text-xs font-bold text-gray-500 uppercase mb-2">Payment Link</p>
              <div className="flex items-center justify-between gap-2 bg-white border border-gray-200 rounded-lg p-3">
                <span className="text-sm text-blue-600 hover:underline truncate flex-1 font-mono cursor-text select-all">
                  {orderSuccess.link}
                </span>
                <button onClick={copyLink} className="text-gray-400 hover:text-black transition-colors" title="Copy Link">
                  <Copy size={16} />
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Share this link or complete your payment below.
              </p>
            </div>

            <Link
              to={`/payment/${orderSuccess.id}?amount=${(orderSuccess.amount * USD_TO_INR_RATE).toFixed(2)}`}
              onClick={() => {
                // Clear cart immediately when they click "Pay Now" as they are entering the payment flow
                clearCart();
                setOrderSuccess(null);
              }}
              className="w-full py-3 bg-black text-white font-bold rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
            >
              Pay Now <ExternalLink size={18} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};