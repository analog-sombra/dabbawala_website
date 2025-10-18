'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function ConsumerTermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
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
              <span className="ml-3 text-2xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                Dabbawala
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent mb-4">
              Consumer Terms & Conditions
            </h1>
            <p className="text-gray-600 text-lg">
              Terms and conditions governing the use of Dabbawala platform
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            {/* About Us Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                  1
                </span>
                About Dabbawala
              </h2>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg">
                <p className="text-gray-700 leading-relaxed mb-4">
                  Dabbawala has proven to be a phenomenal foodie platform, providing a convenient way for people to order from their restaurants from the comfort of their house. The platform is even capable of giving insightful data for restaurants to help route their business to exponential growth.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The platform is ideal for both food lovers and restaurant owners. Users can also view pictures and menus for restaurants that do not have a website of their own.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium">
                  SEARCH BY CUISINE, RESTAURANT NAME OR MENU ITEM. WE&apos;LL FILTER YOUR RESULTS ACCORDINGLY. WHEN YOU FIND WHAT YOU&apos;RE LOOKING FOR, YOU CAN THEN PLACE YOUR ORDER ONLINE OR BY PHONE, FREE OF CHARGE. WE ALSO GIVE YOU ACCESS TO COUPONS, SPECIAL DEALS AND 24/7 CUSTOMER CARE TEAM THAT TRACKS EACH ORDER AND MAKES SURE YOU GET EXACTLY WHAT YOU WANTED.
                </p>
              </div>
            </div>

            {/* Personal Information Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                  2
                </span>
                Personal Information We Collect
              </h2>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg">
                <p className="text-gray-700 leading-relaxed mb-4">
                  We collect several types of information regarding our Guest Users and Registered Users. We collect personally identifiable information from our users. The personal information collected by us mainly consists of:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                  <li><strong>Contact Details:</strong> Email Address, Contact Number</li>
                  <li><strong>Personal Details:</strong> User Name</li>
                  <li><strong>Billing Details:</strong> Physical Billing Address, Payment Method, Transaction Details</li>
                  <li><strong>User Preferences:</strong> Preferences of order method, Time-zone, Language</li>
                  <li><strong>User Comments:</strong> Feedback, Complaints</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  We collect information so that you can place orders, request information and support, and make product suggestions. We receive and store information you enter on our website or mobile applications, or give us in any other way like email, telephone, or other communications with our customer service team.
                </p>
              </div>
            </div>

            {/* How We Use Information Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                  3
                </span>
                How We Use the Information We Collect
              </h2>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg">
                <p className="text-gray-700 leading-relaxed mb-4">
                  Information will be used to process your order and to manage your account. We will use your information to contact you in response to your suggestions or queries, regarding functionality changes to our products, any special offers which will be suitable to you, and changes in Privacy Policy.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We communicate with you through emails, messages, or calls. We use emails to confirm orders placed by you or to send information requested by you. The information you send to us may be reviewed, discarded, or used to improve our Website, Application, Products, and Services.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  To process your order, we may send your information to credit reference and fraud prevention agencies.
                </p>
              </div>
            </div>

            {/* Location Tracking Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                  4
                </span>
                Background Location in Rider Partner Application
              </h2>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg">
                <p className="text-gray-700 leading-relaxed">
                  Partner Rider Application collects location data to enable rider location tracking for clients to track their food parcel delivery. Even when the application is closed and/or not in use, we do not use location for marketing purposes and/or any third-party tracking.
                </p>
              </div>
            </div>

            {/* Security Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                  5
                </span>
                Security
              </h2>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg">
                <p className="text-gray-700 leading-relaxed mb-4">
                  We believe the security of your information is a serious issue and we are committed to protecting the information we receive from you. We take precautions to protect your information using security measures to protect against loss, misuse, or alteration of information under our control.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  When you submit sensitive information via website or application, your information is protected both online and offline. Whenever you enter sensitive information on our forms, the information is encrypted using MD5 and transmitted to us securely.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The computers/servers in which we store personally identifiable information are kept in a secure environment. We retain personal information only as long as our business needs require, then destroy or render unreadable any such information upon disposal.
                </p>
              </div>
            </div>

            {/* Returns & Cancellation Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                  6
                </span>
                Returns & Cancellation Policy
              </h2>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Returns:</h3>
                  <p className="text-gray-700 leading-relaxed">
                    All orders and services purchased through Dabbawala cannot be returned except for restaurant flaws.
                  </p>
                </div>
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Cancellation of Orders:</h3>
                  <p className="text-gray-700 leading-relaxed mb-2">
                    Dabbawala reserves the exclusive right to refuse or cancel any transaction/order for restaurants and services that are listed at an incorrect price or are not available. This is enforceable irrespective of order confirmation or payment confirmation.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    After placing an order, Dabbawala will not entertain any user request for order cancellations. However, in case you request cancellation prior to the order being placed on the restaurant, cancellation is up to Dabbawala&apos;s discretion.
                  </p>
                </div>
              </div>
            </div>

            {/* Delivery Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                  7
                </span>
                Delivery Terms
              </h2>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg">
                <p className="text-gray-700 leading-relaxed mb-4">
                  The title and risk of orders shall pass onto you upon Dabbawala Partner (via our delivery personnel) delivering the orders to you and you accepting the orders. Every care shall be taken to deliver orders to the intended recipient.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Dabbawala shall not be held responsible for any wrong delivery based on the address given by the user or if any person impersonates the actual recipient and takes delivery of orders.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Dabbawala will try to deliver the order as per the order submitted by the user, but fully reserves a right to deliver a similar or alternate order for reasons beyond its control. The user does not have the right to refuse the order at the time of receipt and shall duly make payment in case of &apos;Cash on Delivery&apos; or &apos;Card on Delivery&apos; payment options.
                </p>
              </div>
            </div>

            {/* Intellectual Property Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                  8
                </span>
                Intellectual Property
              </h2>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg">
                <p className="text-gray-700 leading-relaxed">
                  All content, including but not limited to logos, trademarks, and textual content, displayed on Dabbawala Platform is the property of Smart Technologies or its licensors and is protected by intellectual property laws. Unauthorized use or reproduction of content is strictly prohibited.
                </p>
              </div>
            </div>

            {/* Limitation of Liability Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                  9
                </span>
                Limitation of Liability
              </h2>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg">
                <p className="text-gray-700 leading-relaxed">
                  Dabbawala Platform strives to provide accurate and reliable information but does not guarantee the completeness, accuracy, or reliability of content on the platform. Users agree to use our services at their own risk and acknowledge that Dabbawala platform shall not be liable for any direct, indirect, or consequential damages arising from the use of our platform.
                </p>
              </div>
            </div>

            {/* Governing Law Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                  10
                </span>
                Legal Information & Governing Law
              </h2>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Legal Name:</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Dabbawala Platform is the product developed and maintained by Smart Technologies (Legal Name), a partnership firm based out of Union Territory of Daman.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Governing Law:</h3>
                  <p className="text-gray-700 leading-relaxed">
                    These Terms and Conditions are governed by the laws of the Union Territory of Daman. Any disputes arising from the use of Dabbawala Platform shall be subject to the exclusive jurisdiction of the courts in Daman.
                  </p>
                </div>
              </div>
            </div>

            {/* Updates Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                  11
                </span>
                Updates and Modifications
              </h2>
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 p-6 rounded-lg">
                <p className="text-gray-700 leading-relaxed mb-4">
                  Dabbawala Platform reserves the right to update or modify these Terms and Conditions at any time without prior notice. Users are responsible for regularly reviewing the Terms and Conditions to stay informed of any changes.
                </p>
                <p className="text-gray-700 leading-relaxed font-medium">
                  By accessing and using Dabbawala Platform, you agree to comply with these Terms and Conditions. If you do not agree with any part of these terms, please refrain from using our services.
                </p>
              </div>
            </div>

            {/* Contact Section */}
            <div className="bg-gradient-to-r from-rose-100 to-pink-100 p-8 rounded-xl">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                Contact Us
              </h2>
              <p className="text-gray-700 text-center mb-6">
                If you have any queries, feedback, or concerns about these Terms and Conditions, you can reach out to us using the following contact details:
              </p>
              <div className="text-center space-y-2">
                <p className="text-gray-700">
                  <strong>Phone:</strong>{' '}
                  <a 
                    href="tel:+918181811651" 
                    className="text-rose-600 hover:text-pink-600 transition-colors duration-200"
                  >
                    +91-8181811651
                  </a>
                </p>
                <p className="text-gray-700">
                  <strong>Email:</strong>{' '}
                  <a 
                    href="mailto:dabbawala.smart@gmail.com" 
                    className="text-rose-600 hover:text-pink-600 transition-colors duration-200"
                  >
                    dabbawala.smart@gmail.com
                  </a>
                </p>
                <p className="text-gray-700 mt-4">
                  For more details, please refer to our{' '}
                  <Link 
                    href="/contact" 
                    className="text-rose-600 hover:text-pink-600 transition-colors duration-200 font-medium"
                  >
                    Contact Page
                  </Link>{' '}
                  or{' '}
                  <Link 
                    href="/faq" 
                    className="text-rose-600 hover:text-pink-600 transition-colors duration-200 font-medium"
                  >
                    Help & FAQ
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Image
                  src="/logo.png"
                  alt="DabbaWala Logo"
                  width={32}
                  height={32}
                  className="h-8 w-auto"
                />
                <h3 className="text-2xl font-bold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
                  DabbaWala
                </h3>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Your favorite food delivery service bringing delicious meals
                right to your doorstep. Experience the fastest and most reliable
                food delivery in your area.
              </p>

              {/* Social Media Links */}
              <div className="flex space-x-4">
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/DabbawalaDeliveries/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-blue-600 transition-all duration-300"
                >
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                {/* Instagram */}
                <a
                  href="https://instagram.com/dabbawaladeliveries/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-pink-600 transition-all duration-300"
                >
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.40s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/company/dabbawala-deliveries"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-blue-700 transition-all duration-300"
                >
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                {/* YouTube */}
                <a
                  href="https://www.youtube.com/channel/UCG-PJOVNHxELWrOt3tBTzAg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-red-600 transition-all duration-300"
                >
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                {/* Blog */}
                <a
                  href="https://dabbawaladeliveries.blogspot.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-orange-600 transition-all duration-300"
                >
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M21.976 24H2.026C.9 24 0 23.1 0 21.976V2.026C0 .9.9 0 2.025 0H21.976C23.1 0 24 .9 24 2.025v19.95C24 23.1 23.1 24 21.976 24zM8.425 4.35c-.4 0-.725.325-.725.725v1.575c0 .4.325.725.725.725h7.15c.4 0 .725-.325.725-.725V5.075c0-.4-.325-.725-.725-.725h-7.15zm0 4.65c-.4 0-.725.325-.725.725v8.55c0 .4.325.725.725.725h7.15c.4 0 .725-.325.725-.725V9.725c0-.4-.325-.725-.725-.725h-7.15z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/contact"
                    className="text-gray-300 hover:text-rose-400 transition-colors duration-200 flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      Contact
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="text-gray-300 hover:text-rose-400 transition-colors duration-200 flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      FAQ
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="text-gray-300 hover:text-rose-400 transition-colors duration-200 flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      Privacy Policy
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/consumer-terms"
                    className="text-gray-300 hover:text-rose-400 transition-colors duration-200 flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      Terms of Service
                    </span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-rose-500 rounded-full flex items-center justify-center">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Call Us</p>
                    <a
                      href="tel:+917690090046"
                      className="font-semibold hover:text-rose-400 transition-colors"
                    >
                      +91 7690090046
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email Us</p>
                    <a
                      href="mailto:dabbawala.smart@gmail.com"
                      className="font-semibold hover:text-rose-400 transition-colors"
                    >
                      dabbawala.smart@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">
                © 2024 DabbaWala. All rights reserved. Made with ❤️ for food
                lovers.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}