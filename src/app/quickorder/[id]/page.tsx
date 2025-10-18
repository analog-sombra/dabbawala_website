"use client";
import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { BASE_URL, UPLOADS_URL } from "@/utils/const";

// Interface for Quick Menu Category (from homepage)
interface QuickMenuCategory {
  Id: string;
  title: string;
  picUrl: string;
}

// Interface for Quick Menu Dish
interface QuickMenuDish {
  Id: string;
  categoryId: string;
  quickMenuMasterId: string;
  quickMenuMasterTitle: string;
  quickMenuMasterPicUrl: string;
  restaurantId: string;
  avgTimeMin: string;
  rating: string;
  costfortwo: string;
  cityId: string;
  areaId: string;
  tax: string;
  cityManagerUserId: string;
  restaurantName: string;
  vegNonVeg: string;
  handlingPacking: string;
  dishTitle: string;
  price: string;
  purPrice: string;
  description: string;
  dishPicUrl: string;
}

// Interface for categorized dishes
interface CategorizedDishes {
  [key: string]: {
    title: string;
    picUrl: string;
    dishes: QuickMenuDish[];
  };
}

export default function QuickOrderPage() {
  const params = useParams();
  const router = useRouter();
  const cuisineId = params.id as string;

  const [categorizedDishes, setCategorizedDishes] = useState<CategorizedDishes>(
    {}
  );
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [categoryTitle, setCategoryTitle] = useState<string>("");

  // Handle category selection with smooth scroll
  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    // Smooth scroll to dishes section
    const dishesSection = document.getElementById("dishes-section");
    if (dishesSection) {
      dishesSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Fetch Quick Menu Dishes
  const fetchQuickMenuDishes = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await axios.post(BASE_URL, {
        f: "getQuickMenuDishList",
        currLat: "20.4175633",
        currLng: "72.8384685",
        cuisineId: cuisineId,
      });

      if (response.data.status && response.data.data) {
        const flattenedData = response.data.data.flat();

        // Group dishes by quickMenuMasterTitle
        const grouped: CategorizedDishes = {};

        flattenedData.forEach((dish: QuickMenuDish) => {
          const key = dish.quickMenuMasterTitle;

          if (!grouped[key]) {
            grouped[key] = {
              title: dish.quickMenuMasterTitle,
              picUrl: dish.quickMenuMasterPicUrl,
              dishes: [],
            };
          }

          grouped[key].dishes.push(dish);
        });

        setCategorizedDishes(grouped);
      }
    } catch {
      toast.error("Error fetching quick menu dishes");
    } finally {
      setIsLoading(false);
    }
  }, [cuisineId]);

  // Fetch category info to get the proper category title
  const fetchCategoryInfo = useCallback(async () => {
    try {
      const response = await axios.post(BASE_URL, {
        f: "getQuickMenuCategoryList",
        currLat: "20.4175633",
        currLng: "72.8384685",
      });

      if (response.data.status && response.data.data) {
        const category = response.data.data.find(
          (cat: QuickMenuCategory) => cat.Id === cuisineId
        );
        if (category) {
          setCategoryTitle(category.title);
        }
      }
    } catch {
      // If category fetch fails, we'll use a fallback title
    }
  }, [cuisineId]);

  useEffect(() => {
    if (cuisineId) {
      fetchCategoryInfo();
      fetchQuickMenuDishes();
    }
  }, [cuisineId, fetchCategoryInfo, fetchQuickMenuDishes]);

  // Handle Add to Cart - Navigate to restaurant page with dish ID for search/focus
  const handleAddToCart = (dish: QuickMenuDish) => {
    // Pass minimal data - just the dish ID and title for fallback
    const dishData = {
      Id: dish.Id,
      title: dish.dishTitle,
      price: dish.price,
    };

    // Navigate to restaurant page with dish data as URL parameters
    const searchParams = new URLSearchParams({
      showItem: "true",
      dishData: JSON.stringify(dishData),
    });

    router.push(`/${dish.restaurantId}?${searchParams.toString()}`);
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
                    alt="DabbaWala Logo"
                    width={40}
                    height={40}
                    className="h-10 w-auto"
                  />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                  DabbaWala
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

      {/* Hero Section */}
      <section className="relative py-12 bg-gradient-to-br from-rose-50 via-white to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
              {isLoading ? "Loading..." : categoryTitle || "Quick Order"}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {isLoading
                ? "Loading delicious options..."
                : categoryTitle
                ? `Browse delicious ${categoryTitle.toLowerCase()} options`
                : `Choose from our curated selection of quick bites`}
            </p>
          </div>
        </div>
      </section>

      {/* Category Selection Section */}
      {!isLoading && Object.keys(categorizedDishes).length > 0 && (
        <section className="py-8 bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Choose Category
              </h2>
              <p className="text-gray-600">Select a category to view dishes</p>
            </div>

            {/* Category Buttons */}
            <div className="flex flex-wrap justify-center gap-3 mb-4">
              {/* All Categories Button */}
              <button
                onClick={() => handleCategorySelect("All")}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === "All"
                    ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg transform scale-105"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-rose-300 hover:text-rose-600 hover:shadow-md"
                }`}
              >
                All Categories
              </button>

              {/* Individual Category Buttons */}
              {Object.entries(categorizedDishes).map(
                ([categoryKey, category]) => (
                  <button
                    key={categoryKey}
                    onClick={() => handleCategorySelect(categoryKey)}
                    className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                      selectedCategory === categoryKey
                        ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg transform scale-105"
                        : "bg-white text-gray-700 border border-gray-200 hover:border-rose-300 hover:text-rose-600 hover:shadow-md"
                    }`}
                  >
                    <div className="w-6 h-6 rounded-full overflow-hidden flex items-center justify-center bg-gradient-to-br from-rose-100 to-pink-100">
                      <Image
                        src={`${UPLOADS_URL}${category.picUrl}`}
                        alt={category.title}
                        width={24}
                        height={24}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = "none";
                          const parent = target.parentElement;
                          if (parent) {
                            parent.innerHTML = "🍽️";
                            parent.className += " text-xs";
                          }
                        }}
                      />
                    </div>
                    {category.title}
                    <span className="text-xs opacity-75">
                      ({category.dishes.length})
                    </span>
                  </button>
                )
              )}
            </div>

            {/* Selected Category Info */}
            {selectedCategory !== "All" && (
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Showing{" "}
                  <span className="font-semibold text-rose-600">
                    {categorizedDishes[selectedCategory]?.dishes.length || 0}
                  </span>{" "}
                  dishes from{" "}
                  <span className="font-semibold text-rose-600">
                    {categorizedDishes[selectedCategory]?.title}
                  </span>
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Dishes Section */}
      <section id="dishes-section" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            // Loading skeleton
            <div className="space-y-12">
              {Array.from({ length: 3 }).map((_, categoryIndex) => (
                <div key={categoryIndex} className="animate-pulse">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                    <div className="h-8 bg-gray-200 rounded w-48"></div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Array.from({ length: 6 }).map((_, dishIndex) => (
                      <div
                        key={dishIndex}
                        className="bg-gray-50 rounded-xl p-4 border"
                      >
                        <div className="h-32 bg-gray-200 rounded-lg mb-4"></div>
                        <div className="h-6 bg-gray-200 rounded mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : Object.keys(categorizedDishes).length === 0 ? (
            // No dishes found
            <div className="text-center py-12">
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
                No dishes found
              </h3>
              <p className="text-gray-500">
                No quick order items available for this category
              </p>
            </div>
          ) : (
            // Categorized dishes
            <div className="space-y-12">
              {selectedCategory === "All"
                ? // Show all categories
                  Object.entries(categorizedDishes).map(
                    ([categoryKey, category]) => (
                      <div key={categoryKey} className="animate-fade-in-up">
                        {/* Category Header */}
                        <div className="flex items-center gap-4 mb-8">
                          <div className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center bg-gradient-to-br from-rose-100 to-pink-100">
                            <Image
                              src={`${UPLOADS_URL}${category.picUrl}`}
                              alt={category.title}
                              width={64}
                              height={64}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = "none";
                                const parent = target.parentElement;
                                if (parent) {
                                  parent.innerHTML = "🍽️";
                                  parent.className +=
                                    " text-2xl bg-gradient-to-br from-rose-100 to-pink-100";
                                }
                              }}
                            />
                          </div>
                          <div>
                            <h2 className="text-3xl font-bold text-gray-900">
                              {category.title}
                            </h2>
                            <p className="text-gray-600">
                              {category.dishes.length} items available
                            </p>
                          </div>
                        </div>

                        {/* Dishes Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                          {category.dishes.map((dish, index) => (
                            <div
                              key={dish.Id}
                              className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-rose-500/10 transform hover:scale-[1.02] hover:-translate-y-1"
                              style={{
                                animationDelay: `${index * 100}ms`,
                              }}
                            >
                              {/* Dish Info */}
                              <div className="p-6 relative">
                                {/* Food Icon */}
                                <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full mb-4 mx-auto">
                                  <span className="text-2xl">🍽️</span>
                                </div>

                                {/* Veg/Non-Veg Badge */}
                                <div className="absolute top-4 right-4">
                                  {dish.vegNonVeg === "0" ? (
                                    <div className="w-6 h-6 border-2 border-green-600 flex items-center justify-center bg-white rounded">
                                      <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                                    </div>
                                  ) : (
                                    <div className="w-6 h-6 border-2 border-red-600 flex items-center justify-center bg-white rounded">
                                      <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                                    </div>
                                  )}
                                </div>
                                <div className="mb-3">
                                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-rose-500 transition-colors line-clamp-1 mb-1">
                                    {dish.dishTitle}
                                  </h3>
                                  <p className="text-sm text-gray-500 mb-2">
                                    {dish.description}
                                  </p>
                                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                                    <span className="font-medium text-rose-600">
                                      {dish.restaurantName}
                                    </span>
                                  </div>
                                </div>

                                <div className="flex justify-between items-center mb-3">
                                  <div className="flex items-center gap-1 bg-gradient-to-r from-green-50 to-emerald-50 px-2 py-1 rounded-lg border border-green-100">
                                    <span className="text-green-600 text-xs">
                                      ⭐
                                    </span>
                                    <span className="font-semibold text-green-700 text-xs">
                                      {parseFloat(dish.rating).toFixed(1)}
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
                                      {dish.avgTimeMin} min
                                    </span>
                                  </div>
                                </div>

                                {/* Price and Add Button */}
                                <div className="flex justify-between items-center">
                                  <div className="flex items-center gap-2">
                                    <span className="text-lg font-bold text-gray-900">
                                      ₹{dish.price.toString().split(".")[0]}
                                    </span>
                                  </div>
                                  <button
                                    onClick={() => handleAddToCart(dish)}
                                    className="px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-medium rounded-lg hover:shadow-lg hover:shadow-rose-500/25 transition-all duration-300 transform hover:scale-105"
                                  >
                                    Add to Cart
                                  </button>
                                </div>
                              </div>

                              {/* Hover gradient border */}
                              <div
                                className="absolute inset-0 rounded-xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                                style={{ padding: "2px" }}
                              >
                                <div className="w-full h-full bg-white rounded-xl"></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  )
                : // Show selected category only
                  categorizedDishes[selectedCategory] && (
                    <div className="animate-fade-in-up">
                      {/* Category Header */}
                      <div className="flex items-center gap-4 mb-8">
                        <div className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center bg-gradient-to-br from-rose-100 to-pink-100">
                          <Image
                            src={`${UPLOADS_URL}${categorizedDishes[selectedCategory].picUrl}`}
                            alt={categorizedDishes[selectedCategory].title}
                            width={64}
                            height={64}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = "none";
                              const parent = target.parentElement;
                              if (parent) {
                                parent.innerHTML = "🍽️";
                                parent.className +=
                                  " text-2xl bg-gradient-to-br from-rose-100 to-pink-100";
                              }
                            }}
                          />
                        </div>
                        <div>
                          <h2 className="text-3xl font-bold text-gray-900">
                            {categorizedDishes[selectedCategory].title}
                          </h2>
                          <p className="text-gray-600">
                            {categorizedDishes[selectedCategory].dishes.length}{" "}
                            items available
                          </p>
                        </div>
                      </div>

                      {/* Dishes Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {categorizedDishes[selectedCategory].dishes.map(
                          (dish, index) => (
                            <div
                              key={dish.Id}
                              className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-rose-500/10 transform hover:scale-[1.02] hover:-translate-y-1"
                              style={{
                                animationDelay: `${index * 100}ms`,
                              }}
                            >
                              {/* Dish Info */}
                              <div className="p-6 relative">
                                {/* Food Icon */}
                                <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full mb-4 mx-auto">
                                  <span className="text-2xl">🍽️</span>
                                </div>

                                {/* Veg/Non-Veg Badge */}
                                <div className="absolute top-4 right-4">
                                  {dish.vegNonVeg === "0" ? (
                                    <div className="w-6 h-6 border-2 border-green-600 flex items-center justify-center bg-white rounded">
                                      <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                                    </div>
                                  ) : (
                                    <div className="w-6 h-6 border-2 border-red-600 flex items-center justify-center bg-white rounded">
                                      <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                                    </div>
                                  )}
                                </div>
                                <div className="mb-4 text-center">
                                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-rose-500 transition-colors line-clamp-2 mb-2">
                                    {dish.dishTitle}
                                  </h3>
                                  <p className="text-sm text-gray-500 mb-2 line-clamp-2">
                                    {dish.description}
                                  </p>
                                  <div className="text-sm text-gray-600 mb-2">
                                    <span className="font-medium text-rose-600">
                                      {dish.restaurantName}
                                    </span>
                                  </div>
                                </div>

                                <div className="flex justify-between items-center mb-3">
                                  <div className="flex items-center gap-1 bg-gradient-to-r from-green-50 to-emerald-50 px-2 py-1 rounded-lg border border-green-100">
                                    <span className="text-green-600 text-xs">
                                      ⭐
                                    </span>
                                    <span className="font-semibold text-green-700 text-xs">
                                      {parseFloat(dish.rating).toFixed(1)}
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
                                      {dish.avgTimeMin} min
                                    </span>
                                  </div>
                                </div>

                                {/* Price and Add Button */}
                                <div className="flex justify-between items-center">
                                  <div className="flex items-center gap-2">
                                    <span className="text-lg font-bold text-gray-900">
                                      ₹{dish.price.toString().split(".")[0]}
                                    </span>
                                  </div>
                                  <button className="px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm font-medium rounded-lg hover:shadow-lg hover:shadow-rose-500/25 transition-all duration-300 transform hover:scale-105">
                                    Add to Cart
                                  </button>
                                </div>
                              </div>

                              {/* Hover gradient border */}
                              <div
                                className="absolute inset-0 rounded-xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                                style={{ padding: "2px" }}
                              >
                                <div className="w-full h-full bg-white rounded-xl"></div>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}
            </div>
          )}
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

        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out both;
        }

        .line-clamp-1 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 1;
        }

        .line-clamp-2 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }
      `}</style>
    </div>
  );
}
