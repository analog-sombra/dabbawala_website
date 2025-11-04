"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useOrderStore } from "@/store/orderStore";

// // VegNonVeg Component
// const VegNonVeg = ({ vegNonVeg }: { vegNonVeg: boolean }) => {
//   return (
//     <div className="flex items-center justify-center">
//       <div
//         className={`h-4 w-4 rounded border-2 flex items-center justify-center ${
//           vegNonVeg
//             ? "border-green-600 bg-green-50"
//             : "border-red-600 bg-red-50"
//         }`}
//       >
//         <div
//           className={`h-2 w-2 rounded-full ${
//             vegNonVeg ? "bg-green-600" : "bg-red-600"
//           }`}
//         />
//       </div>
//     </div>
//   );
// };

const OrderConfirmationContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Get order data from URL params
  const orderId = searchParams.get("orderId");
  const paymentMethod = searchParams.get("paymentMethod");
  const totalAmount = searchParams.get("totalAmount");
  
  // Get data from store
  const { userData, restaurantInfo, clearUserData } = useOrderStore();

  // State for animation
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Animate content in after component mounts
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  // Redirect if essential data is missing
  useEffect(() => {
    if (!orderId || !paymentMethod || !totalAmount || !userData || !restaurantInfo) {
      console.log("Missing data:", { orderId, paymentMethod, totalAmount, userData: !!userData, restaurantInfo: !!restaurantInfo });
      const timer = setTimeout(() => {
        router.push("/");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [orderId, paymentMethod, totalAmount, userData, restaurantInfo, router]);

  const getTotalAmount = () => {
    return parseFloat(totalAmount || "0");
  };

  const getDeliveryCharge = () => {
    return userData?.deliveryCharge || 0;
  };

  const getTaxAmount = () => {
    if (!restaurantInfo) return 0;
    const total = getTotalAmount();
    const delivery = getDeliveryCharge();
    const taxRate = parseInt(restaurantInfo.tax || "0") / 100;
    
    // Calculate items total by working backwards from total
    const itemsAndTax = total - delivery;
    const itemsTotal = itemsAndTax / (1 + taxRate);
    return Math.round(itemsTotal * taxRate);
  };

  const getItemsTotal = () => {
    const total = getTotalAmount();
    const delivery = getDeliveryCharge();
    const tax = getTaxAmount();
    return total - delivery - tax;
  };

  const formatOrderId = (id: string) => {
    return `#${id.slice(-8).toUpperCase()}`;
  };

  if (!orderId || !paymentMethod || !totalAmount || !userData || !restaurantInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading order details...</p>
          <p className="text-sm text-gray-500 mt-2">
            If this continues, you&lsquo;ll be redirected to home page.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-500 to-emerald-500 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Dabbawala Logo"
                width={48}
                height={48}
                className="h-12 w-auto"
              />
              <span className="text-2xl font-bold">
                Dabbawala - Order Confirmed
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-sm text-white/90 bg-white/10 backdrop-blur-sm px-4 py-2.5 rounded-full border border-white/20 shadow-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>Order from</span>
                <span className="font-semibold text-white">
                  {restaurantInfo.name}
                </span>
              </div>
              <Link
                href="/"
                className="flex items-center gap-2 text-white hover:text-green-200 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10"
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
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
                Go to Home
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success Animation */}
        <div 
          className={`text-center mb-8 transition-all duration-700 ${
            showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <svg
              className="w-12 h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
            Order Confirmed!
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-4">
            Thank you for your order! Your delicious meal is being prepared and will be delivered soon.
          </p>
          <div className="flex items-center justify-center gap-6 mt-6">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 px-6 py-3 rounded-full">
              <svg
                className="w-5 h-5 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-lg font-semibold text-green-700">
                Order {formatOrderId(orderId)}
              </span>
            </div>
            <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-md border border-gray-200">
              <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
              <span className="text-lg font-semibold text-gray-700">
                Preparing
              </span>
            </div>
          </div>
        </div>

        {/* Order Details */}
        <div 
          className={`grid grid-cols-1 lg:grid-cols-2 gap-8 transition-all duration-700 delay-300 ${
            showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {/* Order Summary */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
              Order Summary
            </h2>

            {/* Restaurant Info */}
            <div className="mb-6 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {restaurantInfo.name}
              </h3>
              {restaurantInfo.address && (
                <p className="text-sm text-gray-600 mb-1">{restaurantInfo.address}</p>
              )}
              {restaurantInfo.phone && (
                <p className="text-sm text-gray-600">{restaurantInfo.phone}</p>
              )}
            </div>

            {/* Payment Method */}
            <div className="mb-6">
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                    {paymentMethod === "COD" ? (
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-3a2 2 0 00-2-2H9a2 2 0 00-2 2v3a2 2 0 002 2z"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                        />
                      </svg>
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {paymentMethod === "COD" ? "Cash on Delivery" : "Online Payment"}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {paymentMethod === "COD" 
                        ? "Pay when your order arrives" 
                        : "Payment completed successfully"
                      }
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-gray-900">
                    ₹{getTotalAmount().toFixed(2)}
                  </span>
                  <p className="text-xs text-gray-500">Total Amount</p>
                </div>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Price Breakdown</h3>
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Items Total:</span>
                  <span className="font-semibold">
                    ₹{getItemsTotal().toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery Charge:</span>
                  <span className="font-semibold">
                    ₹{getDeliveryCharge().toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Tax ({Math.round(parseInt(restaurantInfo.tax || "0"))}%):
                  </span>
                  <span className="font-semibold">
                    ₹{getTaxAmount().toFixed(2)}
                  </span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold text-gray-900">Total:</span>
                    <span className="text-xl font-bold text-green-600">
                      ₹{getTotalAmount().toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Information */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
              Delivery Information
            </h2>

            {/* Customer Info */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Customer Details</h3>
              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{userData.user.username}</h4>
                    <p className="text-sm text-gray-600">{userData.user.contact}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Delivery Address</h3>
              <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {userData.selectedAddress.loctype}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {userData.selectedAddress.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Estimated Delivery Time */}
            <div className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Estimated Delivery</h4>
                  <p className="text-sm text-gray-600">30-45 minutes</p>
                </div>
              </div>
              <p className="text-sm text-orange-700 font-medium">
                You&lsquo;ll receive updates via SMS on your registered number.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div 
          className={`mt-8 flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-600 ${
            showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Link
            href="/"
            onClick={() => {
              // Clear user data after order is complete
              setTimeout(() => clearUserData(), 100);
            }}
            className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-200 text-center"
          >
            Order Again
          </Link>
          <Link
            href="/"
            onClick={() => {
              // Clear user data after order is complete
              setTimeout(() => clearUserData(), 100);
            }}
            className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-200 text-center"
          >
            Browse Menu
          </Link>
        </div>

        {/* Order Tracking Note */}
        <div 
          className={`mt-8 text-center transition-all duration-700 delay-900 ${
            showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200 max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              What happens next?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mb-2">
                  <span className="text-white font-bold">1</span>
                </div>
                <p className="text-center">Restaurant confirms your order</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mb-2">
                  <span className="text-white font-bold">2</span>
                </div>
                <p className="text-center">Your food is being prepared</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mb-2">
                  <span className="text-white font-bold">3</span>
                </div>
                <p className="text-center">Out for delivery & arrives at your door</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const OrderConfirmationPage = () => {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading order details...</p>
        </div>
      </div>
    }>
      <OrderConfirmationContent />
    </Suspense>
  );
};

export default OrderConfirmationPage;