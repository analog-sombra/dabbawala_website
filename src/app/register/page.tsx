'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'react-toastify';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    resname: '',
    city: '',
    address: '',
    username: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.resname.trim()) {
      toast.error('Please enter restaurant name and try again!');
      return;
    }
    
    if (!formData.city.trim()) {
      toast.error('Please enter city locality and try again!');
      return;
    }
    
    if (!formData.address.trim()) {
      toast.error('Please enter restaurant full address and try again!');
      return;
    }
    
    if (!formData.username.trim()) {
      toast.error('Please enter contact person name and try again!');
      return;
    }
    
    if (!formData.phone.trim()) {
      toast.error('Please enter contact number and try again!');
      return;
    }

    if (formData.phone.length !== 10) {
      toast.error('Please enter a valid 10-digit contact number!');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        toast.success('Thank you for your registration. Our representative will contact you soon, or you may contact us on 8181811651');
        setFormData({
          resname: '',
          city: '',
          address: '',
          username: '',
          phone: ''
        });
      } else {
        toast.error(result.message || 'Failed to submit. Please try again, or you may contact us on 8181811651');
      }
    } catch {
      toast.error('Failed to submit. Please try again, or you may contact us on 8181811651');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReload = () => {
    setFormData({
      resname: '',
      city: '',
      address: '',
      username: '',
      phone: ''
    });
    toast.info('Form cleared');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-rose-500 to-pink-500 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Image
                src="/logo.png"
                alt="Dabbawala"
                width={48}
                height={48}
                className="h-12 w-auto"
              />
              <span className="ml-3 text-2xl font-bold">
                Dabbawala - Restaurant Registration
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
            Restaurant Registration
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Restaurant Name Field */}
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-rose-500 to-pink-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  name="resname"
                  value={formData.resname}
                  onChange={handleInputChange}
                  placeholder="Restaurant Name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>

            {/* City Field */}
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-rose-500 to-pink-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="City Locality"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>

            {/* Address Field */}
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-rose-500 to-pink-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Restaurant Full Address"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>

            {/* Contact Person Name Field */}
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-rose-500 to-pink-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="Contact Person Name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>

            {/* Phone Field */}
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-rose-500 to-pink-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div className="flex-1">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Contact Number"
                  pattern="[0-9]{10}"
                  minLength={10}
                  maxLength={10}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="text-center pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-rose-600 hover:to-pink-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mr-4"
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
              <button
                type="button"
                onClick={handleReload}
                className="bg-gray-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-all duration-200"
              >
                Reload
              </button>
            </div>
          </form>

          {/* Information Section */}
          <div className="mt-8 p-6 bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Why Partner with Dabbawala?</h3>
            <ul className="text-gray-700 space-y-2">
              <li className="flex items-center">
                <svg className="w-5 h-5 text-rose-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Reach thousands of food lovers in your area
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-rose-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Easy-to-use restaurant management app
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-rose-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Real-time order tracking and management
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-rose-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                24/7 customer support
              </li>
            </ul>
            <div className="mt-4 text-sm text-gray-600">
              <p>
                <strong>Contact us:</strong> For immediate assistance, call us at{' '}
                <a href="tel:+918181811651" className="text-rose-600 hover:text-pink-600 font-medium">
                  +91 8181811651
                </a>{' '}
                or email{' '}
                <a href="mailto:dabbawala.smart@gmail.com" className="text-rose-600 hover:text-pink-600 font-medium">
                  dabbawala.smart@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Image src="/logo.png" alt="Dabbawala" width={32} height={32} className="h-8 w-auto" />
              <span className="ml-2 text-xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                Dabbawala
              </span>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Bringing delicious food to your doorstep
            </p>
            <div className="flex justify-center space-x-6 text-sm">
              <Link href="/contact" className="text-gray-300 hover:text-rose-400 transition-colors duration-200">
                Contact
              </Link>
              <Link href="/faq" className="text-gray-300 hover:text-rose-400 transition-colors duration-200">
                FAQ
              </Link>
              <Link href="/privacy" className="text-gray-300 hover:text-rose-400 transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="/consumer-terms" className="text-gray-300 hover:text-rose-400 transition-colors duration-200">
                Terms & Conditions
              </Link>
            </div>
            <p className="text-gray-400 text-xs mt-4">
              © 2024 Smart Technologies. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}