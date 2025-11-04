"use client";
import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";
import { toast } from "react-toastify";
import { BASE_URL, UPLOADS_URL } from "@/utils/const";

// Enhanced color palette matching restaurant detail page:
// Primary: #f43f5e (Rose 500)
// Secondary: #ec4899 (Pink 500)
// Accent: #fb7185 (Rose 400)
// Background: #f9fafb (Gray 50)
// Dark: #1f2937 (Gray 800)

// API URL

// Interface for Quick Menu Category
interface QuickMenuCategory {
  Id: string;
  title: string;
  picUrl: string;
}

// Interface for Restaurant from API
interface Restaurant {
  membershipCode: string;
  distKm: string;
  deliveryCharge: string;
  Id: string;
  name: string;
  cityManagerUserId: string;
  address: string;
  costForTwo: string;
  rating: string;
  avgMin: string;
  picUrl: string;
  bannerUrl: string;
  status: string;
  isNonVeg: string;
  tag: string | null;
  cuisine: string;
  offers: string | null;
  isAvailable: string;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAppDownload, setShowAppDownload] = useState(true);
  const [isAppDownloadExpanded, setIsAppDownloadExpanded] = useState(true);
  const [selectedFoodType, setSelectedFoodType] = useState("All");
  const [quickMenuCategories, setQuickMenuCategories] = useState<
    QuickMenuCategory[]
  >([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);

  // Restaurant API state
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [isLoadingRestaurants, setIsLoadingRestaurants] = useState(true);

  // Featured Restaurants state
  const [featuredRestaurants, setFeaturedRestaurants] = useState<Restaurant[]>(
    []
  );
  const [isLoadingFeatured, setIsLoadingFeatured] = useState(true);

  // Carousel state for featured restaurants
  const [currentSlide, setCurrentSlide] = useState(0);

  // Filter states
  const [vegFilter, setVegFilter] = useState<string | null>(null); // null=all, "0"=veg, "1"=non-veg
  const [minRating, setMinRating] = useState("1");
  const [maxRating, setMaxRating] = useState("5");

  // Fetch Quick Menu Categories
  const fetchQuickMenuCategories = async () => {
    try {
      setIsLoadingCategories(true);
      const response = await axios.post(BASE_URL, {
        f: "getQuickMenuCategoryList",
        currLat: "20.4175633",
        currLng: "72.8384685",
      });

      if (response.data.status && response.data.data) {
        setQuickMenuCategories(response.data.data);
      }
    } catch {
      toast.error("Error fetching quick menu categories");
    } finally {
      setIsLoadingCategories(false);
    }
  };

  // Fetch Featured Restaurants
  const fetchFeaturedRestaurants = async () => {
    try {
      setIsLoadingFeatured(true);
      const response = await axios.post(BASE_URL, {
        f: "getWebFeaturedRestaurants",
      });

      if (response.data.status && response.data.data) {
        setFeaturedRestaurants(response.data.data);
      }
    } catch {
      toast.error("Error fetching featured restaurants");
    } finally {
      setIsLoadingFeatured(false);
    }
  };

  // Fetch Restaurants with Filters
  const fetchRestaurants = useCallback(async () => {
    try {
      setIsLoadingRestaurants(true);
      const response = await axios.post(BASE_URL, {
        f: "getWebRestaurentWithFilters",
        vegFilter: vegFilter,
        searchName: searchQuery,
        minRating: minRating,
        maxRating: maxRating,
      });

      if (response.data.status && response.data.data) {
        setRestaurants(response.data.data);
      }
    } catch {
      toast.error("Error fetching restaurants");
    } finally {
      setIsLoadingRestaurants(false);
    }
  }, [vegFilter, searchQuery, minRating, maxRating]);

  // Load categories and restaurants on component mount
  useEffect(() => {
    fetchQuickMenuCategories();
    fetchFeaturedRestaurants();
    fetchRestaurants();
  }, [fetchRestaurants]);

  // Refetch restaurants when filters change
  useEffect(() => {
    fetchRestaurants();
  }, [fetchRestaurants]);

  // Filter restaurants by selected food type (cuisine filtering from the cuisine categories)
  const filteredRestaurants = restaurants.filter((restaurant) => {
    if (selectedFoodType === "All") return true;
    return restaurant.cuisine
      .toLowerCase()
      .includes(selectedFoodType.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="shadow-sm border-b border-gray-100 sticky top-0 z-50 backdrop-blur-md bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Link href="/" className="flex items-center gap-2">
                  <Image
                    src="/logo.png"
                    alt="Dabbawala Logo"
                    width={40}
                    height={40}
                    className="h-10 w-auto"
                  />
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Dabbawala
                  </h1>
                </Link>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a
                  href="#"
                  className="text-gray-700 hover:text-rose-500 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-rose-50"
                >
                  Home
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-rose-500 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-rose-50"
                >
                  Restaurants
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-rose-500 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-rose-50"
                >
                  About
                </a>
                <Link
                  href="/contact"
                  className="text-gray-700 hover:text-rose-500 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-rose-50"
                >
                  Contact
                </Link>
              </div>
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button className="text-gray-700 hover:text-rose-500 focus:outline-none p-2 rounded-lg hover:bg-rose-50 transition-colors">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-10 bg-gradient-to-br from-rose-50 via-white to-pink-50 overflow-hidden">
        {/* Enhanced Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-rose-200 to-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div
            className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-pink-200 to-rose-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>

          {/* Floating food icons */}
          <div
            className="absolute top-20 right-1/4 text-4xl opacity-10 animate-bounce"
            style={{ animationDelay: "1s" }}
          >
            🍕
          </div>
          <div
            className="absolute top-40 left-1/4 text-3xl opacity-10 animate-bounce"
            style={{ animationDelay: "2s" }}
          >
            🍔
          </div>
          <div
            className="absolute bottom-40 right-1/3 text-3xl opacity-10 animate-bounce"
            style={{ animationDelay: "3s" }}
          >
            🍜
          </div>
          <div
            className="absolute bottom-20 left-1/5 text-4xl opacity-10 animate-bounce"
            style={{ animationDelay: "4s" }}
          >
            🥗
          </div>
          <div
            className="absolute top-32 right-1/5 text-2xl opacity-10 animate-bounce"
            style={{ animationDelay: "0.5s" }}
          >
            🍰
          </div>

          {/* Geometric shapes */}
          <div
            className="absolute top-1/4 left-1/6 w-4 h-4 bg-rose-300 rotate-45 opacity-20 animate-spin"
            style={{ animationDuration: "8s" }}
          ></div>
          <div
            className="absolute bottom-1/3 right-1/6 w-6 h-6 bg-pink-300 rounded-full opacity-20 animate-ping"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-1/2 right-1/4 w-3 h-3 bg-rose-400 opacity-20 animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 bg-clip-text text-transparent leading-tight">
              Delicious Food
              <span className="block">Delivered Fast</span>
            </h1>
            <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-gray-600 leading-relaxed">
              Order from your favorite restaurants and get fresh, hot meals
              delivered right to your doorstep
            </p>
          </div>
        </div>
      </section>

      {/* Featured Restaurants Carousel Section */}
      <section className="py-20 bg-gradient-to-br from-rose-50 via-white to-pink-50 relative">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-rose-200/20 to-pink-200/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div
            className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-pink-200/20 to-rose-300/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 bg-clip-text text-transparent">
              🌟 Featured Restaurants
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {isLoadingFeatured
                ? "Loading our premium restaurant partners..."
                : "Swipe through our handpicked restaurants with exceptional quality and service"}
            </p>
          </div>

          {/* Carousel Container */}
          <div className="relative">
            {isLoadingFeatured ? (
              // Loading skeleton
              <div className="flex gap-6 overflow-hidden">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-80 bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden animate-pulse"
                  >
                    <div className="h-48 bg-gray-200"></div>
                    <div className="p-6">
                      <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                      <div className="flex justify-between items-center">
                        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : featuredRestaurants.length === 0 ? (
              // No featured restaurants
              <div className="text-center py-16">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mb-6">
                  <svg
                    className="w-12 h-12 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-600 mb-3">
                  No featured restaurants available
                </h3>
                <p className="text-gray-500 text-lg">
                  Check back soon for our featured restaurant partners
                </p>
              </div>
            ) : (
              <>
                {/* Navigation Buttons */}
                <button
                  onClick={() =>
                    setCurrentSlide(
                      currentSlide === 0
                        ? Math.max(0, featuredRestaurants.length - 3)
                        : Math.max(0, currentSlide - 1)
                    )
                  }
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:text-rose-500 hover:bg-white transition-all duration-200 transform hover:scale-110"
                  disabled={currentSlide === 0}
                >
                  <svg
                    className="w-6 h-6"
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
                </button>

                <button
                  onClick={() =>
                    setCurrentSlide(
                      currentSlide >= featuredRestaurants.length - 3
                        ? 0
                        : currentSlide + 1
                    )
                  }
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:text-rose-500 hover:bg-white transition-all duration-200 transform hover:scale-110"
                  disabled={currentSlide >= featuredRestaurants.length - 3}
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>

                {/* Carousel Track */}
                <div className="overflow-hidden px-12 py-8">
                  <div
                    className="flex gap-6 transition-transform duration-500 ease-in-out py-4"
                    style={{
                      transform: `translateX(-${currentSlide * 336}px)`,
                    }}
                  >
                    {featuredRestaurants.map((restaurant) => (
                      <div
                        key={restaurant.Id}
                        className="flex-shrink-0 w-80 group"
                      >
                        <Link href={`/${restaurant.Id}`}>
                          <div className="relative bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/20 transform hover:scale-105 hover:-translate-y-3 cursor-pointer">
                            {/* Premium Featured Badge */}
                            <div className="absolute top-4 left-4 z-10">
                              <div className="bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2 animate-pulse">
                                <span className="text-lg">👑</span>
                                <span>FEATURED</span>
                              </div>
                            </div>

                            {/* Floating sparkles effect */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                              <div
                                className="absolute top-8 right-8 text-yellow-400 animate-bounce"
                                style={{ animationDelay: "0s" }}
                              >
                                ✨
                              </div>
                              {/* <div
                                className="absolute bottom-20 left-8 text-pink-400 animate-bounce"
                                style={{ animationDelay: "0.3s" }}
                              >
                                💫
                              </div> */}
                              <div
                                className="absolute top-16 left-1/2 text-rose-400 animate-bounce"
                                style={{ animationDelay: "0.6s" }}
                              >
                                ⭐
                              </div>
                            </div>

                            {/* Restaurant Image */}
                            <div className="relative h-48 bg-gradient-to-br from-amber-50 via-rose-50 to-pink-50 overflow-hidden">
                              {/* Premium background gradient */}
                              <div className="absolute inset-0 bg-gradient-to-br from-amber-200/20 via-rose-200/20 to-pink-200/20"></div>

                              {restaurant.bannerUrl ? (
                                <Image
                                  src={`${UPLOADS_URL}${restaurant.bannerUrl}`}
                                  alt={restaurant.name}
                                  width={320}
                                  height={192}
                                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                  onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = "none";
                                    const parent = target.parentElement;
                                    if (parent) {
                                      parent.innerHTML =
                                        '<div class="w-full h-full flex items-center justify-center text-6xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-700">🍽️</div>';
                                    }
                                  }}
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-6xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-700">
                                  🍽️
                                </div>
                              )}
                            </div>

                            {/* Premium Restaurant Info */}
                            <div className="p-6">
                              <div className="mb-4">
                                <div className="flex items-start justify-between mb-2">
                                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors line-clamp-1 flex-1">
                                    {restaurant.name}
                                  </h3>
                                  {/* Veg/Non-Veg Icons */}
                                  <div className="flex gap-1 ml-3">
                                    {restaurant.isNonVeg === "0" && (
                                      <div className="w-5 h-5 border-2 border-green-600 flex items-center justify-center rounded">
                                        <div className="w-2.5 h-2.5 bg-green-600 rounded-full"></div>
                                      </div>
                                    )}
                                    {restaurant.isNonVeg === "1" && (
                                      <div className="w-5 h-5 border-2 border-red-600 flex items-center justify-center rounded">
                                        <div className="w-2.5 h-2.5 bg-red-600 rounded-full"></div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                                <p className="text-sm text-gray-500 line-clamp-1 mb-3">
                                  {restaurant.cuisine}
                                </p>

                                {/* Cost for 2 */}
                                <div className="flex items-center text-sm text-gray-700 mb-3">
                                  <span className="font-semibold">
                                    ₹
                                    {
                                      restaurant.costForTwo
                                        .toString()
                                        .split(".")[0]
                                    }{" "}
                                    for 2
                                  </span>
                                </div>
                              </div>

                              <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2 bg-gradient-to-r from-green-50 to-emerald-50 px-3 py-2 rounded-lg border border-green-100">
                                  <span className="text-green-600 text-sm">
                                    ⭐
                                  </span>
                                  <span className="font-bold text-green-700 text-sm">
                                    {parseFloat(restaurant.rating).toFixed(1)}
                                  </span>
                                </div>
                                {/* Distance & Time */}
                                <div className="flex items-center gap-3">
                                  <div className="flex items-center gap-1 text-gray-500 bg-gray-50 px-2 py-1 rounded-lg">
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
                                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                      />
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                      />
                                    </svg>
                                    <span className="text-sm font-medium">
                                      {restaurant.distKm} km
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1 text-gray-500 bg-gray-50 px-2 py-1 rounded-lg">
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
                                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                      />
                                    </svg>
                                    <span className="text-sm font-medium">
                                      {restaurant.avgMin}min
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Premium hover gradient border */}
                            <div
                              className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-400 via-rose-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                              style={{ padding: "3px" }}
                            >
                              <div className="w-full h-full bg-white rounded-3xl"></div>
                            </div>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dots Indicator */}
                <div className="flex justify-center mt-4 gap-2">
                  {Array.from({
                    length: Math.max(1, featuredRestaurants.length - 2),
                  }).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-200 ${
                        currentSlide === index
                          ? "bg-gradient-to-r from-amber-400 to-rose-500 scale-125"
                          : "bg-gray-300 hover:bg-gray-400"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Food Type Menu */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">
              Browse by Cuisine
            </h2>
            <p className="text-lg text-gray-600">
              {isLoadingCategories
                ? "Loading delicious categories..."
                : "Find your favorite food type"}
            </p>
          </div>

          {/* Food Type Icons/Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6">
            {isLoadingCategories ? (
              // Loading skeleton
              Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="text-center animate-pulse">
                  <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded w-16 mx-auto"></div>
                </div>
              ))
            ) : (
              <>
                {/* All Categories Option */}
                <div
                  onClick={() => setSelectedFoodType("All")}
                  className={`cursor-pointer text-center transition-all duration-300 hover:scale-105 ${
                    selectedFoodType === "All"
                      ? "opacity-100"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <div
                    className={`w-20 h-20 mx-auto mb-3 rounded-full flex items-center justify-center text-4xl transition-all duration-300 ${
                      selectedFoodType === "All"
                        ? "bg-gradient-to-br from-rose-400 to-pink-500 shadow-lg scale-110"
                        : "bg-gray-100 hover:shadow-md"
                    }`}
                  >
                    🍽️
                  </div>
                  <div
                    className={`text-sm font-medium transition-colors ${
                      selectedFoodType === "All"
                        ? "text-rose-600"
                        : "text-gray-700"
                    }`}
                  >
                    All
                  </div>
                </div>

                {/* Dynamic Categories from API */}
                {quickMenuCategories.map((category) => (
                  <Link
                    key={category.Id}
                    href={`/quickorder/${category.Id}`}
                    className="cursor-pointer text-center transition-all duration-300 hover:scale-105 opacity-70 hover:opacity-100 block"
                  >
                    <div className="w-20 h-20 mx-auto mb-3 rounded-full overflow-hidden flex items-center justify-center transition-all duration-300 hover:shadow-md hover:ring-2 hover:ring-rose-400">
                      <Image
                        src={`${UPLOADS_URL}${category.picUrl}`}
                        alt={category.title}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback to emoji if image fails to load
                          const target = e.target as HTMLImageElement;
                          target.style.display = "none";
                          const parent = target.parentElement;
                          if (parent) {
                            parent.innerHTML = "🍽️";
                            parent.className += " text-4xl bg-gray-100";
                          }
                        }}
                      />
                    </div>
                    <div className="text-sm font-medium transition-colors text-gray-700 hover:text-rose-600">
                      {category.title}
                    </div>
                  </Link>
                ))}
              </>
            )}
          </div>
        </div>
      </section>

      {/* All Restaurants */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
              {selectedFoodType === "All"
                ? "All Restaurants"
                : `${selectedFoodType} Restaurants`}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {selectedFoodType === "All"
                ? "Discover amazing restaurants in your area with fast delivery and great food"
                : `Discover the best ${selectedFoodType} restaurants with fast delivery`}
            </p>
          </div>

          {/* Filter Controls */}
          <div className="mb-6 bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-end">
              {/* Search Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Restaurants
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg
                      className="h-4 w-4 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search restaurants..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="block w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm"
                  />
                </div>
              </div>

              {/* Food Type Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Food Type
                </label>
                <div className="flex gap-1">
                  <button
                    onClick={() => setVegFilter(null)}
                    className={`px-3 py-2 rounded text-xs font-medium transition-all duration-200 ${
                      vegFilter === null
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setVegFilter("0")}
                    className={`px-3 py-2 rounded text-xs font-medium transition-all duration-200 flex items-center gap-1 ${
                      vegFilter === "0"
                        ? "bg-green-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <div className="w-2 h-2 border border-green-600 flex items-center justify-center">
                      <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                    </div>
                    Veg
                  </button>
                  <button
                    onClick={() => setVegFilter("1")}
                    className={`px-3 py-2 rounded text-xs font-medium transition-all duration-200 flex items-center gap-1 ${
                      vegFilter === "1"
                        ? "bg-red-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <div className="w-2 h-2 border border-red-600 flex items-center justify-center">
                      <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                    </div>
                    Non-Veg
                  </button>
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min Rating
                </label>
                <div className="flex gap-1">
                  <button
                    onClick={() => setMinRating("1")}
                    className={`px-2 py-2 rounded text-xs font-medium transition-all duration-200 ${
                      minRating === "1"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    All
                  </button>
                  {[2, 3, 4].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setMinRating(rating.toString())}
                      className={`px-2 py-2 rounded text-xs font-medium transition-all duration-200 flex items-center gap-1 ${
                        parseInt(minRating) === rating
                          ? "bg-amber-500 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      <span>{rating}</span>
                      <span className="text-amber-400">⭐</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters Button */}
              <div>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setVegFilter(null);
                    setMinRating("1");
                    setMaxRating("5");
                  }}
                  className="w-full px-4 py-2 text-sm bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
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
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  Clear
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {isLoadingRestaurants ? (
              // Loading skeleton for restaurants
              Array.from({ length: 12 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-pulse"
                >
                  <div className="h-40 bg-gray-200"></div>
                  <div className="p-4">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2 mb-3"></div>
                    <div className="flex justify-between items-center">
                      <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                    </div>
                  </div>
                </div>
              ))
            ) : filteredRestaurants.length === 0 ? (
              // No restaurants found
              <div className="col-span-full text-center py-12">
                <div className="text-gray-400 mb-4">
                  <svg
                    className="w-16 h-16 mx-auto"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  No restaurants found
                </h3>
                <p className="text-gray-500">
                  Try adjusting your filters or search criteria
                </p>
              </div>
            ) : (
              filteredRestaurants.map((restaurant, index) => (
                <div
                  key={restaurant.Id}
                  className="group animate-fade-in-up"
                  style={{
                    animationDelay: `${index * 50}ms`,
                    animation: `fadeInUp 0.6s ease-out ${index * 0.05}s both`,
                  }}
                >
                  <Link href={`/${restaurant.Id}`}>
                    <div className="relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-rose-500/10 transform hover:scale-[1.02] hover:-translate-y-2 cursor-pointer group">
                      {/* Floating particles effect */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div
                          className="absolute top-2 left-4 w-1 h-1 bg-rose-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0s" }}
                        ></div>
                        <div
                          className="absolute top-6 right-8 w-1 h-1 bg-pink-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                        <div
                          className="absolute bottom-8 left-6 w-1 h-1 bg-pink-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.4s" }}
                        ></div>
                      </div>

                      {/* Restaurant Image */}
                      <div className="relative h-40 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50 overflow-hidden">
                        {/* Animated background shapes - only visible on hover */}
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-rose-300/30 to-pink-300/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-700"></div>
                        <div
                          className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-br from-pink-300/30 to-orange-300/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-700"
                          style={{ transitionDelay: "0.1s" }}
                        ></div>

                        {restaurant.bannerUrl ? (
                          <Image
                            src={`${UPLOADS_URL}${restaurant.bannerUrl}`}
                            alt={restaurant.name}
                            width={300}
                            height={200}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = "none";
                              const parent = target.parentElement;
                              if (parent) {
                                parent.innerHTML =
                                  '<div class="w-full h-full flex items-center justify-center text-5xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">🍽️</div>';
                              }
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-5xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                            🍽️
                          </div>
                        )}
                      </div>

                      {/* Restaurant Info */}
                      <div className="p-4">
                        <div className="mb-3">
                          <div className="flex items-start justify-between mb-1">
                            <h3 className="text-base font-bold text-gray-900 group-hover:text-rose-500 transition-colors line-clamp-1 flex-1">
                              {restaurant.name}
                            </h3>
                            {/* Veg/Non-Veg Icons */}
                            <div className="flex gap-1 ml-2">
                              {restaurant.isNonVeg === "0" && (
                                <div className="w-4 h-4 border-2 border-green-600 flex items-center justify-center">
                                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                                </div>
                              )}
                              {restaurant.isNonVeg === "1" && (
                                <div className="w-4 h-4 border-2 border-red-600 flex items-center justify-center">
                                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                                </div>
                              )}
                            </div>
                          </div>
                          <p className="text-xs text-gray-500 line-clamp-1 mb-2">
                            {restaurant.cuisine}
                          </p>

                          {/* Cost for 2 */}
                          <div className="flex items-center text-xs text-gray-600 mb-2">
                            <span className="font-medium">
                              ₹{restaurant.costForTwo.toString().split(".")[0]}{" "}
                              for 2
                            </span>
                          </div>
                        </div>

                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-1 bg-gradient-to-r from-green-50 to-emerald-50 px-2 py-1 rounded-lg border border-green-100">
                            <span className="text-green-600 text-xs">⭐</span>
                            <span className="font-semibold text-green-700 text-xs">
                              {parseFloat(restaurant.rating).toFixed(1)}
                            </span>
                          </div>
                          {/* Distance */}
                          <div className="flex items-center gap-1 text-gray-500 bg-gray-50 px-2 py-1 rounded-lg">
                            <svg
                              className="w-3 h-3"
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
                            <span className="text-xs font-medium">
                              {restaurant.distKm} km
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-gray-500 bg-gray-50 px-2 py-1 rounded-lg">
                            <svg
                              className="w-3 h-3"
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
                            <span className="text-xs font-medium">
                              {restaurant.avgMin} min
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Hover gradient border */}
                      <div
                        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                        style={{ padding: "2px" }}
                      >
                        <div className="w-full h-full bg-white rounded-2xl"></div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* Features Section */}
      <section className="relative py-20 bg-gradient-to-br from-rose-50 to-pink-50 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-br from-rose-200/30 to-pink-200/30 rounded-full blur-xl animate-pulse"></div>
          <div
            className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-to-br from-pink-200/30 to-rose-200/30 rounded-full blur-xl animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-br from-rose-200/20 to-pink-200/20 rounded-full blur-2xl animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
              Why Choose Dabbawala?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the best food delivery service in the city with
              unmatched quality and speed
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-rose-500 transition-colors">
                Fast Delivery
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Get your food delivered in 30 minutes or less from your favorite
                restaurants with our lightning-fast delivery network
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">🍽️</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-pink-500 transition-colors">
                Quality Food
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Fresh ingredients and carefully prepared meals from trusted
                restaurant partners who maintain the highest standards
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">📱</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-rose-500 transition-colors">
                Easy Ordering
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Simple and intuitive ordering process with real-time tracking,
                live updates, and seamless payment options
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
              <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
                Your favorite food delivery service bringing delicious meals
                right to your doorstep. Experience the fastest and most reliable
                food delivery in the city.
              </p>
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
                    <path d="M21.976 24H2.026C.9 24 0 23.1 0 21.976V2.026C0 .9.9 0 2.025 0H21.976C23.1 0 24 .9 24 2.025v19.95C24 23.1 23.1 24 21.976 24zM8.425 4.271c-2.65 0-4.596 1.728-4.596 4.075 0 1.646.923 2.979 2.734 3.902-.231.5-.808 1.577-.808 2.168 0 .462.154.808.385 1.115-1.623 0-3.077.808-3.077 2.454 0 1.992 2.168 3.654 5.4 3.654 3.077 0 5.169-1.577 5.169-3.731 0-1.192-.539-1.885-2.322-3.269-.808-.615-.962-.885-.962-1.346 0-.539.231-.885.885-1.423.885-.693 1.577-1.77 1.577-2.962 0-1.346-.462-2.707-1.885-3.323h1.654l1.192-1.314H8.425zm.154 13.708c1.962 0 3.077-.654 3.077-1.77 0-.846-.539-1.192-1.77-1.731-.385-.154-.616-.154-1.077-.154-1.885 0-2.979.808-2.979 1.962 0 1.115 1.115 1.693 2.749 1.693zm.231-6.969c1.269 0 1.808-1.654 1.808-2.979 0-1.115-.308-3.038-1.577-3.038-1.346 0-1.846 1.692-1.846 3.038 0 1.654.539 2.979 1.615 2.979zM19.846 5.585h-2.4v2.4h-1.2v-2.4h-2.4v-1.2h2.4v-2.4h1.2v2.4h2.4v1.2z" />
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

      {/* App Download Popup */}
      {showAppDownload && (
        <div className="fixed bottom-6 right-6 z-50 animate-slide-in-right">
          <div
            className={`relative bg-white rounded-2xl shadow-2xl border border-gray-100 transform transition-all duration-300 hover:scale-105 ${
              isAppDownloadExpanded ? "p-6 max-w-sm" : "p-4 max-w-[180px]"
            }`}
          >
            {/* Header with toggle */}
            <div className="flex items-center justify-between mb-2">
              <button
                onClick={() => setIsAppDownloadExpanded(!isAppDownloadExpanded)}
                className="flex items-center gap-2 text-left flex-1"
              >
                <div className="inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg">
                  <span className="text-sm">📱</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                    Get Our App!
                  </h3>
                  {!isAppDownloadExpanded && (
                    <p className="text-xs text-gray-500">Download now</p>
                  )}
                </div>
                <svg
                  className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                    isAppDownloadExpanded ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Close button */}
              <button
                onClick={() => setShowAppDownload(false)}
                className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all duration-200 ml-2"
              >
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Collapsible Content */}
            <div
              className={`overflow-hidden transition-all duration-300 ${
                isAppDownloadExpanded
                  ? "max-h-96 opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              {/* Description */}
              <div className="text-center mb-4">
                {/* <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl mb-3 animate-bounce">
                  <span className="text-2xl">📱</span>
                </div> */}
                <p className="text-sm text-gray-600">
                  Order faster with our mobile app. Get exclusive deals & faster
                  delivery!
                </p>
              </div>

              {/* Download buttons */}
              <div className="space-y-3">
                <a
                  href="https://apps.apple.com/in/app/dabbawala/id1542051792"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-3 bg-black text-white px-4 py-3 rounded-xl hover:bg-gray-800 transition-all duration-200 transform hover:scale-105"
                >
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs opacity-75">Download on the</div>
                    <div className="text-sm font-semibold -mt-1">App Store</div>
                  </div>
                </a>

                <a
                  href="https://play.google.com/store/apps/details?id=com.smarttechnologies.dabbawala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-3 bg-black text-white px-4 py-3 rounded-xl hover:bg-gray-800 transition-all duration-200 transform hover:scale-105"
                >
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.633 12l2.065-2.491zM3.334 2.973L14.27 9.306 11.97 11.607 3.334 2.973z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs opacity-75">Get it on</div>
                    <div className="text-sm font-semibold -mt-1">
                      Google Play
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-to-br from-rose-200/20 to-pink-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-gradient-to-br from-pink-200/20 to-rose-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-gradient-to-br from-pink-200/20 to-orange-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Enhanced Styles */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.5s ease-out;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .line-clamp-1 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 1;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #f1f5f9;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #6366f1, #8b5cf6);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #4f46e5, #7c3aed);
        }
      `}</style>
    </div>
  );
}
