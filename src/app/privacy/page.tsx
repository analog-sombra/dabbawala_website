"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function PrivacyPage() {
  const handleEmailClick = (email: string) => {
    window.open(`mailto:${email}`, "_blank");
  };

  const handleCallClick = (phoneNumber: string) => {
    window.open(`tel:${phoneNumber}`, "_self");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="shadow-sm border-b border-gray-100 sticky top-0 z-50 backdrop-blur-md bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex-shrink-0">
                  <Image
                    src="/logo.png"
                    alt="Dabbawala Logo"
                    width={40}
                    height={40}
                    className="h-10 w-auto"
                  />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                  Dabbawala
                </h1>
              </Link>
            </div>

            {/* Back Button */}
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-700 hover:text-rose-500 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-rose-50"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Page Title Section */}
      <section className="py-12 bg-gradient-to-br from-rose-50 via-white to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
              Privacy Policy
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              How we collect, use, and protect your personal information
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Introduction */}
          <div className="mb-12">
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-6 border border-rose-100 mb-8">
              <p className="text-gray-700 leading-relaxed">
                This Privacy Policy (&quot;Policy&quot;) describes the policies
                and procedures on the collection, use, disclosure and protection
                of your information when you use our website located at{" "}
                <span className="font-semibold text-rose-600">
                  www.Dabbawala.live
                </span>
                , or the Dabbawala mobile application (collectively,
                &quot;Dabbawala Platform&quot;) made available by{" "}
                <span className="font-semibold">Smart Technologies</span>{" "}
                (&quot;Dabbawala&quot;, &quot;Company&quot;, &quot;we&quot;,
                &quot;us&quot; and &quot;our&quot;), a partnership company
                established under the laws of India having its registered office
                at{" "}
                <span className="font-semibold">
                  Shop No.1, 2nd Floor, City centre, Nani Daman, Daman - 396210
                </span>
                .
              </p>
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              The terms &quot;you&quot; and &quot;your&quot; refer to the user
              of the Dabbawala Platform. The term &quot;Services&quot; refers to
              any services offered by Dabbawala whether on the Dabbawala
              Platform or otherwise.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Please read this Policy before using the Dabbawala Platform or
              submitting any personal information to Dabbawala. This Policy is a
              part of and incorporated within, and is to be read along with, the
              Terms of Use.
            </p>
          </div>

          {/* Policy Sections */}
          <div className="space-y-8">
            {/* Your Consent */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  1
                </span>
                Your Consent
              </h2>
              <p className="text-gray-600 leading-relaxed">
                By using the Dabbawala Platform and the Services, you agree and
                consent to the collection, transfer, use, storage, disclosure
                and sharing of your information as described and collected by us
                in accordance with this Policy. If you do not agree with the
                Policy, please do not use or access the Dabbawala Platform.
              </p>
            </div>

            {/* Policy Changes */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  2
                </span>
                Policy Changes
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We may occasionally update this Policy and such changes will be
                posted on this page. If we make any significant changes to this
                Policy we will endeavour to provide you with reasonable notice
                of such changes, such as via prominent notice on the Dabbawala
                Platform or to your email address on record and where required
                by applicable law, we will obtain your consent. To the extent
                permitted under the applicable law, your continued use of our
                Services after we publish or send a notice about our changes to
                this Policy shall constitute your consent to the updated Policy.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  3
                </span>
                Information We Collect From You
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Device Information:
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    In order to improve your app experience and lend stability
                    to our services to you, we may collect information or employ
                    third party plugins that collect information about the
                    devices you use to access our Services, including the
                    hardware models, contact_list, operating systems and
                    versions, software, file names and versions, preferred
                    languages, unique device identifiers, advertising
                    identifiers, serial numbers, device motion information,
                    mobile network information, installed applications on device
                    and phone state.
                  </p>
                </div>
              </div>
            </div>

            {/* Cookies */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  4
                </span>
                Cookies
              </h2>
              <div className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  Our Dabbawala Platform and third parties with whom we partner,
                  may use cookies, mobile device IDs, &quot;flash cookies&quot;
                  and similar files or technologies to collect and store
                  information with respect to your use of the Services.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Cookies are small files that are stored on your browser or
                  device by websites, apps, online media and advertisements. We
                  use cookies and similar technologies for purposes such as
                  authenticating users, remembering user preferences and
                  settings, and determining the popularity of content.
                </p>
              </div>
            </div>

            {/* Uses of Your Information */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  5
                </span>
                Uses of Your Information
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We use the information we collect for following purposes,
                including:
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-rose-500 rounded-full mt-2 flex-shrink-0"></span>
                  To provide, personalise, maintain and improve our products and
                  services, such as to enable deliveries and other services,
                  enable features to personalise your Dabbawala account
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-rose-500 rounded-full mt-2 flex-shrink-0"></span>
                  To carry out our obligations arising from any contracts
                  entered into between you and us and to provide you with the
                  relevant information and services
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-rose-500 rounded-full mt-2 flex-shrink-0"></span>
                  To administer and enhance the security of our Dabbawala
                  Platform and for internal operations, including
                  troubleshooting, data analysis, testing, research, statistical
                  and survey purposes
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-rose-500 rounded-full mt-2 flex-shrink-0"></span>
                  To understand our users, improve the content and features of
                  our Services, process and complete your transactions, make
                  special offers, provide customer support
                </li>
              </ul>
            </div>

            {/* Disclosure and Distribution */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  6
                </span>
                Disclosure and Distribution of Your Information
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    With Partner Restaurants/Merchant:
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    While you place a request to order food through the
                    Dabbawala Platform, your information is provided to us and
                    to the restaurants/merchants with whom you may choose to
                    order. In order to facilitate your online food order
                    processing, we provide your information to that
                    restaurant/merchant in a similar manner as if you had made a
                    food order directly with the restaurant.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    For Crime Prevention or Investigation:
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    We may share this information with governmental agencies or
                    other companies assisting us, when we are obligated under
                    the applicable laws or in good faith to respond to court
                    orders and processes, or detecting and preventing against
                    actual or potential occurrence of identity theft, fraud,
                    abuse of Services and other illegal acts.
                  </p>
                </div>
              </div>
            </div>

            {/* Data Security */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  7
                </span>
                Data Security Precautions
              </h2>
              <div className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  We have in place appropriate technical and security measures
                  to secure the information collected by us. Our payment gateway
                  and payment processing are compliant with the payment card
                  industry standard (generally referred to as PCI compliant
                  service providers).
                </p>
                <p className="text-gray-600 leading-relaxed">
                  You are advised not to send your full credit/debit card
                  details through unencrypted electronic platforms. Where we
                  have given you (or where you have chosen) a username and
                  password which enables you to access certain parts of the
                  Dabbawala Platform, you are responsible for keeping these
                  details confidential.
                </p>
              </div>
            </div>

            {/* Location Services */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  8
                </span>
                Background Location in Rider Partner Application
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Partner Rider Application collects location data to enable rider
                location tracking for client to track their food parcel
                delivery. Even when the application is closed and/or not in
                used, we do not use location for marketing purpose and/or any
                third party tracking.
              </p>
            </div>

            {/* Instagram Integration */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  9
                </span>
                Using Instagram
              </h2>
              <div className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  &quot;Dabbawala Partner&quot; app is available to all
                  restaurants owner. Restaurant owner can use this app to manage
                  restaurant details, manage orders, setting up all menus,
                  handling payment, delivery method and so many other features.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  We provide feature of Restaurant Photos where restaurant owner
                  can upload photo for their menu, food and ambience. We are
                  using Instagram API to allow restaurant owner to login into
                  his Instagram account and upload his Instagram photos for
                  menu, food and ambience photos.
                </p>
              </div>
            </div>

            {/* Opt-Out */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  10
                </span>
                Opt-Out
              </h2>
              <p className="text-gray-600 leading-relaxed">
                If you wish to withdraw your consent for the use and disclosure
                of your personal information in the manner provided in this
                Policy or you want your data to be deleted, please write to us
                at{" "}
                <button
                  onClick={() => handleEmailClick("care@dabbawala.live")}
                  className="text-rose-600 hover:text-rose-700 font-semibold hover:underline transition-colors"
                >
                  care@dabbawala.live
                </button>
                . Please note that we may take time to process such requests,
                and your request shall take effect no later than 5 (Five)
                business days from the receipt of such request.
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mt-12 bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-8 border border-rose-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Grievance Officer & Contact Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Grievance Officer */}
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Grievance Officer
                </h3>
                <div className="space-y-2 text-gray-600">
                  <p className="font-semibold">Dabbawala Grievance Officer</p>
                  <p>Shop No.1, Second Floor,</p>
                  <p>City Centre, Daman – 396210</p>
                </div>
              </div>

              {/* General Contact */}
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  General Contact
                </h3>
                <div className="space-y-2 text-gray-600 flex justify-center flex-col">
                  <button
                    onClick={() => handleCallClick("+918181811651")}
                    className="flex items-center gap-2 text-rose-600 hover:text-rose-700 font-semibold transition-colors justify-center"
                  >
                    <svg
                      className="w-4 h-4"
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
                    +91-8181811651
                  </button>
                  <button
                    onClick={() =>
                      handleEmailClick("dabbawala.smart@gmail.com")
                    }
                    className="flex items-center gap-2 text-rose-600 hover:text-rose-700 font-semibold hover:underline transition-colors justify-center mt-2"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    dabbawala.smart@gmail.com
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-gray-600 text-sm">
                If you have any Query, Feedback or Concern about this Privacy
                Policy, you can reach out to us using the contact details above.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Image
                  src="/logo.png"
                  alt="Dabbawala Logo"
                  width={32}
                  height={32}
                  className="h-8 w-auto"
                />
                <h3 className="text-2xl font-bold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
                  Dabbawala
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
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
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
                © 2024 Dabbawala. All rights reserved. Made with ❤️ for food
                lovers.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
