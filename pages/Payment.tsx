import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { ShieldCheck, Lock, CreditCard, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { formatINR } from '../constants';

export const Payment: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const [searchParams] = useSearchParams();
  const amountParam = searchParams.get('amount');
  const amount = amountParam ? parseFloat(amountParam).toFixed(2) : "0.00";
  const formattedAmount = formatINR(parseFloat(amount));
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Simple formatting logic
    let formattedValue = value;
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})/g, '$1 ').trim();
    } else if (name === 'expiry') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d)/, '$1/$2');
    } else if (name === 'cvc') {
      formattedValue = value.replace(/\D/g, '').slice(0, 3);
    }

    setFormData(prev => ({ ...prev, [name]: formattedValue }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.cardNumber || !formData.cvc || !formData.expiry || !formData.cardName) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate payment processing
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      // Clear cart from local storage if needed, but since this might be a new tab/window,
      // we rely on the main tab to clear it or the user to clear it. 
      // In a real app, the backend would handle the order status.
      localStorage.removeItem('hoodiehaven_cart');
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center animate-fade-in">
          <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
          <p className="text-gray-500 mb-6">
            Thank you for your purchase. Your order <span className="font-mono text-black font-semibold">#{orderId}</span> has been confirmed.
          </p>
          <div className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100">
             <div className="flex justify-between text-sm mb-2">
               <span className="text-gray-500">Amount Paid</span>
               <span className="font-bold text-gray-900">{formattedAmount}</span>
             </div>
             <div className="flex justify-between text-sm">
               <span className="text-gray-500">Transaction ID</span>
               <span className="font-mono text-gray-900">tx_{Math.random().toString(36).substr(2, 9)}</span>
             </div>
          </div>
          <Link 
            to="/" 
            className="block w-full py-3 bg-black text-white font-bold rounded-xl hover:bg-gray-800 transition-colors"
          >
            Return to Store
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="text-gray-500 hover:text-black transition-colors flex items-center gap-2">
            <ArrowLeft size={20} /> <span className="text-sm font-medium">Cancel</span>
          </Link>
          <div className="flex items-center gap-2 text-green-600">
            <Lock size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">Secure Checkout</span>
          </div>
        </div>

        {/* Payment Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Order Summary Header */}
          <div className="bg-gray-900 p-6 text-white">
            <p className="text-gray-400 text-sm mb-1">Total to pay</p>
            <div className="flex justify-between items-baseline">
              <h1 className="text-3xl font-bold">{formattedAmount}</h1>
              <span className="text-gray-400 text-sm font-mono">Order #{orderId}</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {error && (
              <div className="p-3 bg-red-50 text-red-500 text-sm rounded-lg flex items-center gap-2">
                <AlertCircle size={16} /> {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Cardholder Name</label>
              <input 
                type="text"
                name="cardName"
                placeholder="John Doe"
                value={formData.cardName}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Card Number</label>
              <div className="relative">
                <input 
                  type="text"
                  name="cardNumber"
                  placeholder="0000 0000 0000 0000"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  maxLength={19}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all font-mono"
                />
                <CreditCard className="absolute left-4 top-3.5 text-gray-400" size={20} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Expiry Date</label>
                <input 
                  type="text"
                  name="expiry"
                  placeholder="MM/YY"
                  value={formData.expiry}
                  onChange={handleInputChange}
                  maxLength={5}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">CVC</label>
                <input 
                  type="text"
                  name="cvc"
                  placeholder="123"
                  value={formData.cvc}
                  onChange={handleInputChange}
                  maxLength={3}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all font-mono"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-4 bg-black text-white font-bold rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-black/20 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
            >
              {isLoading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : (
                <>
                  <ShieldCheck size={20} /> Pay {formattedAmount}
                </>
              )}
            </button>
            
            <div className="flex justify-center gap-4 mt-4">
               <div className="h-6 w-10 bg-gray-200 rounded opacity-50"></div>
               <div className="h-6 w-10 bg-gray-200 rounded opacity-50"></div>
               <div className="h-6 w-10 bg-gray-200 rounded opacity-50"></div>
            </div>
          </form>
        </div>
        
        <p className="text-center text-xs text-gray-400 mt-8">
          This is a secure 256-bit SSL encrypted payment.
        </p>
      </div>
    </div>
  );
};