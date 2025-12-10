import React, { useState, useEffect, useRef } from 'react';
import { Send, MessageSquare, Bot, User } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

export const Support: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Hi there! I'm the HoodieHaven virtual assistant. How can I help you today? You can ask about our products, sizing, or returns.",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  // UI state for help panel
  const [activeView, setActiveView] = useState<'size' | 'faqs'>('size');
  const sizeRows = [
    { size: 'S', chest: '36"', length: '27"' },
    { size: 'M', chest: '40"', length: '28"' },
    { size: 'L', chest: '44"', length: '29"' },
    { size: 'XL', chest: '48"', length: '30"' }
  ];

  // FAQ pool extracted from site content / constants — will pick 6 randomly
  const faqPool = [
    { q: 'What is your return policy?', a: 'We accept returns within 30 days of delivery. Items must be unworn and in original condition.' },
    { q: 'How do I find my size?', a: 'Use the size guide and measure a similar garment across the chest and length. Size up for an oversized fit.' },
    { q: 'Do you ship internationally?', a: 'Yes — we ship worldwide. Shipping costs and delivery times vary by country and are calculated at checkout.' },
    { q: 'How can I track my order?', a: 'After your order ships you’ll receive a tracking link by email. You can also enter your order number on the Track Order page.' },
    { q: 'What are your shipping costs?', a: 'Free shipping on orders over $100. Standard shipping is $5.99.' },
    { q: 'How long until I receive my order?', a: 'Delivery typically takes 3-7 business days for domestic orders; international times vary.' },
    { q: 'Can I change my order after checkout?', a: 'Contact support as soon as possible; we may be able to update your order before it ships.' },
    { q: 'Do you offer exchanges?', a: 'Yes — process an exchange using our Returns portal within 30 days.' },
    { q: 'Are hoodies true to size?', a: 'Our hoodies are generally true to size; choose your normal size or size up for an oversized look.' },
    { q: 'How do I care for my hoodie?', a: 'Machine wash cold with similar colors, tumble dry low or hang dry to preserve fabric.' }
  ];

  const [displayedFAQs, setDisplayedFAQs] = useState(() => {
    // default pick 6 (or fewer if pool smaller)
    const shuffled = [...faqPool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(6, shuffled.length));
  });

  const refreshFAQs = () => {
    const shuffled = [...faqPool].sort(() => Math.random() - 0.5);
    setDisplayedFAQs(shuffled.slice(0, Math.min(6, shuffled.length)));
  };

  const showFAQs = () => {
    setActiveView('faqs');
    refreshFAQs();
  };
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      role: 'user',
      text: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Try local quick-match first for common queries
      const localMatch = (text: string) => {
        const t = text.toLowerCase();
        if (t.includes('return') || t.includes('refund')) return 'We accept returns within 30 days of delivery. Items must be unworn and in original condition.';
        if (t.includes('size') || t.includes('fit') || t.includes('measure')) return 'Use the size guide on the left — measure chest (pit-to-pit x2) and body length. Size up for an oversized fit.';
        if (t.includes('track') || t.includes('tracking')) return 'After your order ships you’ll receive a tracking link by email. Check your inbox or the Track Order page.';
        if (t.includes('shipping') || t.includes('ship')) return 'We ship worldwide. Shipping costs and delivery times vary by country and are calculated at checkout.';
        if (t.includes('exchange')) return 'Yes — process an exchange using our Returns portal within 30 days.';
        if (t.includes('change') && t.includes('order')) return 'If you need to change your order, contact support immediately. We can sometimes update orders before they ship — provide your order number and the requested changes.';
        if (t.includes('care') || t.includes('wash') || t.includes('laundry') || t.includes('care for my hoodie')) return 'Care instructions: Machine wash cold with similar colors, tumble dry low or hang dry. Avoid bleach and high heat to preserve fabric and print.';
        return null;
      };

      const quick = localMatch(userMessage.text);
      let responseText: string;
      if (quick) {
        responseText = quick;
      } else {
        responseText = await sendMessageToGemini(userMessage.text);
      }

      const botMessage: ChatMessage = {
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Support Center</h1>
          <p className="text-gray-500">Need immediate help? Chat with our AI assistant or check the FAQs below.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* FAQ & Size Guide Section */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
              <MessageSquare size={20} /> Help & Size Guide
            </h3>

            {/* Toggle controls for Size Guide / FAQs */}
            <div className="flex gap-2">
              <button
                onClick={() => setActiveView('size')}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${activeView === 'size' ? 'bg-black text-white' : 'bg-white border border-gray-200 text-gray-700'}`}
              >
                Size Guide
              </button>
              <button
                onClick={() => showFAQs()}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${activeView === 'faqs' ? 'bg-black text-white' : 'bg-white border border-gray-200 text-gray-700'}`}
              >
                FAQs
              </button>
              <button
                onClick={() => setInput(prev => prev ? prev : 'I need help from support')}
                className="ml-auto text-sm text-blue-600 font-semibold hover:underline"
              >
                Contact Support
              </button>
            </div>

            {/* Size Guide view */}
            {activeView === 'size' && (
              <div id="size-guide" className="mt-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">Size Guide</h4>
                    <p className="text-sm text-gray-500">Find the right fit — measurements are in inches.</p>
                  </div>
                  <button
                    onClick={() => setInput(prev => prev ? prev : 'Can you show me the size guide for hoodies?')}
                    className="text-sm text-blue-600 font-semibold hover:underline"
                  >
                    Copy to chat
                  </button>
                </div>

                <div className="mt-4 text-sm text-gray-700">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-gray-500">
                        <th className="pb-2">Size</th>
                        <th className="pb-2">Chest</th>
                        <th className="pb-2">Length</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sizeRows.map((r) => (
                        <tr key={r.size}>
                          <td className="pt-1">{r.size}</td>
                          <td className="pt-1">{r.chest}</td>
                          <td className="pt-1">{r.length}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <p className="mt-3 text-xs text-gray-500">Tip: measure a comfortable-fitting hoodie you own and compare chest (pit-to-pit x2) and body length.</p>
                </div>
              </div>
            )}

            {/* FAQs view */}
            {activeView === 'faqs' && (
              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-gray-900">Frequently Asked Questions</h4>
                  <button onClick={refreshFAQs} className="ml-auto text-sm text-blue-600 font-medium hover:underline">Refresh</button>
                </div>

                {displayedFAQs.map((item, i) => (
                  <details key={i} className="bg-white p-3 rounded-xl border border-gray-100">
                    <summary className="cursor-pointer list-none text-sm font-medium text-gray-800">{item.q}</summary>
                    <div className="mt-2 text-sm text-gray-600">
                      <p>{item.a}</p>
                      <div className="mt-3 flex gap-2">
                        <button
                          onClick={(e) => { e.preventDefault(); setInput(item.q); }}
                          className="text-xs px-3 py-1 bg-gray-100 rounded-full hover:bg-gray-200"
                        >
                          Ask in chat
                        </button>
                        <a href={item.q.includes('size') ? '#size-guide' : 'mailto:support@hoodiehaven.com'} className="text-xs px-3 py-1 bg-blue-50 text-blue-700 rounded-full hover:underline">
                          {item.q.includes('size') ? 'Open Size Guide' : 'Contact Support'}
                        </a>
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            )}

            <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
               <h4 className="font-semibold text-blue-900 mb-2">Still need human help?</h4>
               <p className="text-sm text-blue-700 mb-4">Our team is available Mon-Fri, 9am-5pm PST.</p>
               <a href="mailto:support@hoodiehaven.com" className="text-sm font-bold text-blue-800 hover:underline">Email Support →</a>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[600px]">
              {/* Chat Header */}
              <div className="bg-gray-900 text-white p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                   <Bot size={20} />
                </div>
                <div>
                  <h2 className="font-semibold">Support Assistant</h2>
                  <p className="text-xs text-gray-400 flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span> Online
                  </p>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
                {messages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-black text-white' : 'bg-blue-100 text-blue-600'}`}>
                      {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                    </div>
                    <div 
                      className={`p-4 rounded-2xl text-sm max-w-[80%] leading-relaxed ${
                        msg.role === 'user' 
                          ? 'bg-black text-white rounded-tr-none' 
                          : 'bg-white text-gray-800 shadow-sm rounded-tl-none border border-gray-100'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                       <Bot size={14} />
                    </div>
                    <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce delay-75"></div>
                        <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce delay-150"></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-100">
                <div className="relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your question..."
                    className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:bg-white transition-all"
                    disabled={isLoading}
                  />
                  <button 
                    type="submit" 
                    disabled={!input.trim() || isLoading}
                    className="absolute right-2 top-2 p-2 text-white bg-black rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition-colors"
                  >
                    <Send size={16} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
