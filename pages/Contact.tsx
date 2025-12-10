import React, { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useForm, ValidationError } from '@formspree/react';

export const Contact: React.FC = () => {
  const { addToast } = useToast();
  
  // STEP 1: Replace 'YOUR_FORM_ID' with your Formspree form ID
  // Get it from https://formspree.io/ (it's free!)
  const [state, handleSubmit] = useForm("xgvgnyyr");

  // Show success message when form is submitted
  if (state.succeeded) {
    return (
      <div className="bg-gray-50 min-h-screen py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Mail size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent Successfully! ✅</h3>
            <p className="text-gray-500 mb-6">Thanks for reaching out. We'll get back to you within 24 hours.</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h1>
          <p className="text-lg text-gray-500">We'd love to hear from you. Please fill out this form or shoot us an email.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col md:flex-row">
          {/* Contact Info */}
          <div className="bg-gray-900 text-white p-8 md:w-1/3 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold mb-6">Contact Information</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <Mail className="shrink-0 text-gray-400" />
                  <span className="text-sm text-gray-300">support@hoodiehaven.com</span>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="shrink-0 text-gray-400" />
                  <span className="text-sm text-gray-300">+1 (555) 123-4567</span>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin className="shrink-0 text-gray-400" />
                  <span className="text-sm text-gray-300">123 Fashion St,<br/>San Francisco, CA 94103</span>
                </li>
              </ul>
            </div>
            <div className="mt-12">
               <div className="h-32 w-full bg-gray-800 rounded-lg opacity-50"></div>
            </div>
          </div>

          {/* Form */}
          <div className="p-8 md:w-2/3">
            <form onSubmit={handleSubmit} className="space-y-6">
                {state.errors && Object.keys(state.errors).length > 0 && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600 text-sm">Please fix the errors and try again.</p>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input 
                      type="text" 
                      id="firstName" 
                      name="firstName" 
                      required 
                      disabled={state.submitting}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all disabled:bg-gray-100" 
                    />
                    <ValidationError prefix="First Name" field="firstName" errors={state.errors} />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input 
                      type="text" 
                      id="lastName" 
                      name="lastName" 
                      required 
                      disabled={state.submitting}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all disabled:bg-gray-100" 
                    />
                    <ValidationError prefix="Last Name" field="lastName" errors={state.errors} />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    disabled={state.submitting}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all disabled:bg-gray-100" 
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={4} 
                    required 
                    disabled={state.submitting}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all resize-none disabled:bg-gray-100"
                  ></textarea>
                  <ValidationError prefix="Message" field="message" errors={state.errors} />
                </div>
                <button 
                  type="submit" 
                  disabled={state.submitting}
                  className="w-full py-3 bg-black text-white font-bold rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {state.submitting ? 'Sending...' : 'Send Message'}
                </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};