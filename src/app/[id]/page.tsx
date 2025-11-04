/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import {
  FluentBuildingShop20Regular,
  FluentCall32Regular,
  FluentFood24Regular,
  FluentLocation28Regular,
} from "@/componenet/icons";
import { useQuery } from "@tanstack/react-query";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";
import { useEffect, useState, useRef } from "react";
import type { CheckboxGroupProps } from "antd/es/checkbox";
import { Drawer, Radio, Modal } from "antd";
import { toast } from "react-toastify";
import { useOrderStore } from "@/store/orderStore";
import { BASE_URL } from "@/utils/const";

interface ResDishInfo {
  Id: string;
  catName: string;
  title: string;
  price: string;
  vegNonVeg: string;
  isCustomizable: string;
  price1: string | null;
  price2: string | null;
  price3: string | null;
  price4: string | null;
  purPrice: string | null;
  purPrice1: string | null;
  purPrice2: string | null;
  purPrice3: string | null;
  purPrice4: string | null;
  sub1: string | null;
  sub2: string | null;
  sub3: string | null;
  sub4: string | null;
}

interface CartItem {
  id: number;
  dish: ResDishInfo;
  sub: string | null;
  quantity: number;
  price: string;
}

interface TimeTableEntry {
  Id: string;
  restaurantId: string;
  weekday: string;
  fromTime: string;
  toTime: string;
  name: string;
}

const RestaurentDish = () => {
  const [currentDish, setCurrentDish] = useState<string | null>(null);
  const { id } = useParams<{ id: string | string[] }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const idString = Array.isArray(id) ? id[0] : id;
  const resId = parseInt(idString, 10);
  const [isSelfRes, setIsSelfRes] = useState(false);

  // Zustand store
  const {
    cart,
    restaurantInfo: currentRestaurantInfo,
    addToCart,
    updateQuantity,
    getCartItemCount,
    getDishQuantityInCart,
    getSimpleDishInCart,
    getAnyDishInCart,
    removeDishFromCart,
    addDishToCartSmart,
    setRestaurantInfo,
    checkAndSetRestaurantInfo,
    replaceRestaurantAndClearCart,
    setReturnUrl,
  } = useOrderStore();

  enum FoodType {
    ALL = "ALL",
    VEG = "VEG",
    NON_VEG = "NON_VEG",
  }

  const options: CheckboxGroupProps<string>["options"] = [
    { label: "All", value: FoodType.ALL },
    { label: "Veg", value: FoodType.VEG },
    { label: "NonVeg", value: FoodType.NON_VEG },
  ];
  const [foodType, setFoodType] = useState<FoodType>(FoodType.ALL);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [justSearchedFromQuickOrder, setJustSearchedFromQuickOrder] =
    useState<boolean>(false);
  const hasProcessedQuickOrder = useRef<boolean>(false);

  const [variantModalOpen, setVariantModalOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<ResDishInfo | null>(null);

  // Restaurant change confirmation modal
  const [showRestaurantChangeModal, setShowRestaurantChangeModal] =
    useState(false);
  const [pendingRestaurantInfo, setPendingRestaurantInfo] = useState<{
    id: number;
    name: string;
    tax: string;
    address?: string;
    phone?: string;
    cuisineServed?: string;
  } | null>(null);

  // Navigate to user info page with cart
  const navigateToUserInfo = () => {
    if (cart.length === 0) {
      toast.error("Please add items to cart first");
      return;
    }

    // Ensure restaurant info is set correctly before navigation
    // At this point, restaurant info should already be set from adding items to cart
    // But we'll set it again to be safe
    if (resinfo.data && currentRestaurantInfo?.id === resId) {
      const restaurantInfo = {
        id: resId,
        name: resinfo.data.name,
        tax: resinfo.data.tax,
        address: resinfo.data.address,
        phone: resinfo.data.phone1,
        cuisineServed: resinfo.data.cuisineServed,
      };

      setRestaurantInfo(restaurantInfo);
    }

    setReturnUrl(window.location.pathname);

    // Navigate to user-info page
    router.push("/user-info");
  };

  // Helper function to get current day as weekday number (0 = Monday, 1 = Tuesday, etc.)
  const getCurrentWeekday = () => {
    const day = new Date().getDay();
    return day === 0 ? 6 : day - 1; // Convert Sunday (0) to 6, others shift by -1
  };

  // Get today's timetable
  const getTodayTimetable = () => {
    if (!timeTableQuery.data) return [];
    const todayWeekday = getCurrentWeekday().toString();
    return timeTableQuery.data.filter(
      (entry) => entry.weekday === todayWeekday
    );
  };

  // Check if restaurant is currently open
  const isRestaurantOpen = () => {
    const todayTimetable = getTodayTimetable();
    if (todayTimetable.length === 0) return false;

    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes(); // Convert to minutes

    return todayTimetable.some((entry) => {
      const [fromHours, fromMinutes] = entry.fromTime.split(":").map(Number);
      const [toHours, toMinutes] = entry.toTime.split(":").map(Number);

      const fromTime = fromHours * 60 + fromMinutes;
      const toTime = toHours * 60 + toMinutes;

      return currentTime >= fromTime && currentTime <= toTime;
    });
  };

  // Check if restaurant is closing within 30 minutes
  const isRestaurantClosingSoon = () => {
    const todayTimetable = getTodayTimetable();
    if (todayTimetable.length === 0) return false;

    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes(); // Convert to minutes

    return todayTimetable.some((entry) => {
      const [fromHours, fromMinutes] = entry.fromTime.split(":").map(Number);
      const [toHours, toMinutes] = entry.toTime.split(":").map(Number);

      const fromTime = fromHours * 60 + fromMinutes;
      const toTime = toHours * 60 + toMinutes;

      // Check if currently open and closing within 30 minutes
      if (currentTime >= fromTime && currentTime <= toTime) {
        const timeUntilClose = toTime - currentTime;
        return timeUntilClose <= 30 && timeUntilClose > 0;
      }
      return false;
    });
  };

  // Get minutes until restaurant closes
  const getMinutesUntilClose = () => {
    const todayTimetable = getTodayTimetable();
    if (todayTimetable.length === 0) return 0;

    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    for (const entry of todayTimetable) {
      const [fromHours, fromMinutes] = entry.fromTime.split(":").map(Number);
      const [toHours, toMinutes] = entry.toTime.split(":").map(Number);

      const fromTime = fromHours * 60 + fromMinutes;
      const toTime = toHours * 60 + toMinutes;

      if (currentTime >= fromTime && currentTime <= toTime) {
        return toTime - currentTime;
      }
    }
    return 0;
  };

  const resinfo = useQuery({
    queryKey: ["resinfo"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const response = await axios.post(BASE_URL, {
        f: "findOneRestaurant1",
        Id: resId,
      });

      if (!response.data) {
        throw new Error("No data found");
      }

      if (response.data.data.length < 0) {
        throw new Error("No data found");
      }
      if (response.data.data[0].is_self_order === "1") {
        setIsSelfRes(true);
      }
      return response.data.data[0];
    },
  });

  const resdishinfo = useQuery({
    queryKey: ["getdishbyid", isSelfRes],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const response = await axios.post(BASE_URL, {
        f: isSelfRes
          ? "getDishesByRestaurantIdCategoryWise3"
          : "getDishesByRestaurantIdCategoryWise2",
        resId: resId,
      });

      if (!response.data) {
        throw new Error("No data found");
      }

      return response.data.data;
    },
  });

  const timeTableQuery = useQuery({
    queryKey: ["timetable", resId],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const response = await axios.post(BASE_URL, {
        f: "findTimeTable",
        resId: resId.toString(),
      });

      if (!response.data || !response.data.status) {
        throw new Error("No timetable data found");
      }

      return response.data.data as TimeTableEntry[];
    },
  });

  // Handle search focus from quick order page
  useEffect(() => {
    const shouldShowItem = searchParams.get("showItem");
    const dishDataParam = searchParams.get("dishData");

    if (
      shouldShowItem === "true" &&
      dishDataParam &&
      resdishinfo.data &&
      !hasProcessedQuickOrder.current
    ) {
      try {
        const quickOrderDish = JSON.parse(dishDataParam);

        // Mark as processed immediately to prevent duplicate processing
        hasProcessedQuickOrder.current = true;

        // Find the real dish data from the restaurant's menu using the dish ID
        const resdishinfoData = resdishinfo.data as ResDishInfo[][];
        let realDishData: ResDishInfo | null = null;

        // Search through all categories to find the dish by ID
        for (const categoryDishes of resdishinfoData) {
          const foundDish = categoryDishes.find(
            (dish) => dish.Id === quickOrderDish.Id
          );
          if (foundDish) {
            realDishData = foundDish;
            break;
          }
        }

        if (realDishData) {
          // Just search and focus on the item, don't add to cart
          setTimeout(() => {
            // Set search query to focus on the item
            setSearchQuery(realDishData.title);
            setJustSearchedFromQuickOrder(true);

            // Show notification that item is found
            toast.info(
              `Found "${realDishData.title}" - you can add it to cart now!`
            );

            // Scroll to the dishes section after a short delay to allow search to update
            setTimeout(() => {
              const dishesSection = document.querySelector(
                "[data-dishes-section]"
              );
              if (dishesSection) {
                dishesSection.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }
            }, 200);

            // Clear the highlight after a few seconds
            setTimeout(() => {
              setJustSearchedFromQuickOrder(false);
            }, 3000);

            // Clean up URL parameters
            const url = new URL(window.location.href);
            url.searchParams.delete("showItem");
            url.searchParams.delete("dishData");
            window.history.replaceState({}, "", url.toString());
          }, 100);
        } else {
          // Fallback: if dish not found, use the passed data for search
          const fallbackDish = quickOrderDish;
          setTimeout(() => {
            // Set search query to focus on the item
            setSearchQuery(fallbackDish.title);
            setJustSearchedFromQuickOrder(true);

            // Show notification that item is found
            toast.info(
              `Found "${fallbackDish.title}" - you can add it to cart now!`
            );

            // Scroll to the dishes section after a short delay to allow search to update
            setTimeout(() => {
              const dishesSection = document.querySelector(
                "[data-dishes-section]"
              );
              if (dishesSection) {
                dishesSection.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }
            }, 200);

            // Clear the highlight after a few seconds
            setTimeout(() => {
              setJustSearchedFromQuickOrder(false);
            }, 3000);

            // Clean up URL parameters
            const url = new URL(window.location.href);
            url.searchParams.delete("showItem");
            url.searchParams.delete("dishData");
            window.history.replaceState({}, "", url.toString());
          }, 100);
        }
      } catch {
        toast.error("Error finding item");
      }
    }
  }, [searchParams, resdishinfo.data]);

  // Reset processing flag when search params change (new navigation)
  useEffect(() => {
    hasProcessedQuickOrder.current = false;
  }, [searchParams]);

  // Clear URL parameters immediately after processing to prevent re-processing on back navigation
  useEffect(() => {
    const shouldShowItem = searchParams.get("showItem");
    const dishDataParam = searchParams.get("dishData");

    // If we have quick order parameters but have already processed them, clean up immediately
    if ((shouldShowItem || dishDataParam) && hasProcessedQuickOrder.current) {
      const url = new URL(window.location.href);
      url.searchParams.delete("showItem");
      url.searchParams.delete("dishData");
      window.history.replaceState({}, "", url.toString());
    }
  }, [searchParams]);

  // Cleanup URL parameters when component unmounts or user navigates away
  useEffect(() => {
    const handleBeforeUnload = () => {
      // Clear URL parameters when leaving the page
      const shouldShowItem = searchParams.get("showItem");
      const dishDataParam = searchParams.get("dishData");

      if (shouldShowItem || dishDataParam) {
        const url = new URL(window.location.href);
        url.searchParams.delete("showItem");
        url.searchParams.delete("dishData");
        window.history.replaceState({}, "", url.toString());
      }
    };

    // Add event listener for page unload
    window.addEventListener("beforeunload", handleBeforeUnload);

    // Cleanup function to remove event listener and clear params
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      handleBeforeUnload(); // Also clear when component unmounts
    };
  }, [searchParams]);

  interface DishTypeInfo {
    name: string;
    count: number;
  }

  const gettype = (): DishTypeInfo[] => {
    if (!resdishinfo.data) return [];
    const resdishinfoData = resdishinfo.data as ResDishInfo[][];
    if (resdishinfoData.length < 0) {
      return [];
    }

    const dishTypeInfo: DishTypeInfo[] = [];

    if (foodType == FoodType.ALL) {
      resdishinfoData.map((dish: ResDishInfo[]) => {
        const category = dish[0].catName;
        const count = dish.length;
        dishTypeInfo.push({ name: category, count });
      });
    } else if (foodType == FoodType.VEG) {
      resdishinfoData.map((dish: ResDishInfo[]) => {
        const category = dish[0].catName;
        const count = dish.filter((val) => val.vegNonVeg === "0").length;
        dishTypeInfo.push({ name: category, count });
      });
    } else if (foodType == FoodType.NON_VEG) {
      resdishinfoData.map((dish: ResDishInfo[]) => {
        const category = dish[0].catName;
        const count = dish.filter((val) => val.vegNonVeg === "1").length;
        dishTypeInfo.push({ name: category, count });
      });
    }

    return dishTypeInfo;
  };

  useEffect(() => {
    if (gettype().length > 0) {
      setCurrentDish(gettype()[0].name);
    }
  }, [resdishinfo.data]);

  // Don't automatically set restaurant info on page load
  // Let the restaurant change detection happen when user tries to add items

  if (resinfo.isLoading || resdishinfo.isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">
            Loading restaurant menu...
          </p>
        </div>
      </div>
    );
  }

  if (resinfo.isError || resdishinfo.isError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
          <div className="text-red-500 mb-4">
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
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Oops! Something went wrong
          </h2>
          <p className="text-gray-600 mb-6">
            We couldn&apos;t load the restaurant information. Please try again
            later.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-rose-500 hover:bg-rose-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const getDishList = (): ResDishInfo[] => {
    if (!resdishinfo.data) return [];

    let dishes: ResDishInfo[] = [];

    // If there's a search query, search across all categories
    if (searchQuery.trim()) {
      const resdishinfoData = resdishinfo.data as ResDishInfo[][];
      // Flatten all dishes from all categories
      const allDishes = resdishinfoData.flat();

      // Filter by search query first
      dishes = allDishes.filter((dish) =>
        dish.title.toLowerCase().includes(searchQuery.toLowerCase().trim())
      );
    } else {
      // If no search query, get dishes from current category
      const resdishinfoData = resdishinfo.data as ResDishInfo[][];
      const currentDishData = resdishinfoData.find(
        (dish) => dish[0].catName === currentDish
      );
      dishes = currentDishData || [];
    }

    // Apply food type filter
    if (foodType === FoodType.VEG) {
      return dishes.filter((val) => val.vegNonVeg === "0");
    } else if (foodType === FoodType.NON_VEG) {
      return dishes.filter((val) => val.vegNonVeg === "1");
    }

    return dishes;
  };

  const getSearchResultsCount = (): number => {
    if (!searchQuery.trim()) return 0;
    return getDishList().length;
  };

  // Helper functions using store
  const addDishToCartSmartLocal = (dish: ResDishInfo) => {
    if (showRestaurantChangeModal) {
      toast.error("Please confirm restaurant change first");
      return;
    }

    if (!isRestaurantOpen()) {
      toast.error(
        "Restaurant is currently closed. Please check opening hours."
      );
      return;
    }

    // Check for restaurant change before adding to cart
    if (resinfo.data) {
      const newRestaurantInfo = {
        id: resId,
        name: resinfo.data.name,
        tax: resinfo.data.tax,
        address: resinfo.data.address,
        phone: resinfo.data.phone1,
        cuisineServed: resinfo.data.cuisineServed,
      };

      const result = checkAndSetRestaurantInfo(newRestaurantInfo);

      if (result === "confirm-replace") {
        setPendingRestaurantInfo(newRestaurantInfo);
        setShowRestaurantChangeModal(true);
        return; // Stop execution until user confirms
      }
    }

    // Show urgency message when closing soon
    if (isRestaurantClosingSoon()) {
      toast.warning(
        `⚡ Hurry up! Only ${getMinutesUntilClose()} minutes left to complete your order!`
      );
    }

    const result = addDishToCartSmart(dish);
    if (result === "show-variants") {
      setSelectedDish(dish);
      setVariantModalOpen(true);
    }
  };

  // Handle restaurant change confirmation
  const handleReplaceRestaurant = () => {
    if (pendingRestaurantInfo) {
      replaceRestaurantAndClearCart(pendingRestaurantInfo);
      toast.success(
        `Switched to ${pendingRestaurantInfo.name}. Your previous cart has been cleared.`
      );
    }
    setShowRestaurantChangeModal(false);
    setPendingRestaurantInfo(null);
  };

  const handleKeepCurrentRestaurant = () => {
    setShowRestaurantChangeModal(false);
    setPendingRestaurantInfo(null);
    // Navigate back to the current restaurant
    if (currentRestaurantInfo) {
      router.push(`/${currentRestaurantInfo.id}`);
    } else {
      router.push("/");
    }
  };

  const addSimpleDishToCart = (dish: ResDishInfo) => {
    const existingItem = getSimpleDishInCart(dish.Id);
    if (existingItem) {
      updateQuantity(existingItem.id, existingItem.quantity + 1);
    } else {
      addToCart(dish);
    }
  };

  const removeDishFromCartLocal = (dishId: string) => {
    if (showRestaurantChangeModal) {
      toast.error("Please confirm restaurant change first");
      return;
    }

    if (!isRestaurantOpen()) {
      toast.error(
        "Restaurant is currently closed. Please check opening hours."
      );
      return;
    }

    removeDishFromCart(dishId);
  };

  const handleAddToCart = (dish: ResDishInfo) => {
    if (showRestaurantChangeModal) {
      toast.error("Please confirm restaurant change first");
      return;
    }

    if (!isRestaurantOpen()) {
      toast.error(
        "Restaurant is currently closed. Please check opening hours."
      );
      return;
    }

    // Check for restaurant change before adding to cart
    if (resinfo.data) {
      const newRestaurantInfo = {
        id: resId,
        name: resinfo.data.name,
        tax: resinfo.data.tax,
        address: resinfo.data.address,
        phone: resinfo.data.phone1,
        cuisineServed: resinfo.data.cuisineServed,
      };

      const result = checkAndSetRestaurantInfo(newRestaurantInfo);

      if (result === "confirm-replace") {
        setPendingRestaurantInfo(newRestaurantInfo);
        setShowRestaurantChangeModal(true);
        return; // Stop execution until user confirms
      }
    }

    // Show urgency message when closing soon
    if (isRestaurantClosingSoon()) {
      toast.warning(
        `⚡ Added to cart! Hurry - only ${getMinutesUntilClose()} minutes left to order!`
      );
    }

    const hasVariants = dish.sub1 || dish.sub2 || dish.sub3 || dish.sub4;

    if (hasVariants) {
      setSelectedDish(dish);
      setVariantModalOpen(true);
    } else {
      addSimpleDishToCart(dish);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Variant Selection Modal */}
      <Drawer
        title={`Choose ${selectedDish?.title} Variant`}
        placement="bottom"
        onClose={() => {
          setVariantModalOpen(false);
          setSelectedDish(null);
        }}
        open={variantModalOpen}
        height={400}
      >
        {selectedDish && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <VegNonVeg vegNonVeg={selectedDish.vegNonVeg === "0"} />
              <h3 className="text-lg font-semibold">{selectedDish.title}</h3>
            </div>

            <div className="space-y-3">
              {/* Only show variants, not the base option */}
              {selectedDish.sub1 && (
                <button
                  onClick={() => {
                    if (showRestaurantChangeModal) {
                      toast.error("Please confirm restaurant change first");
                      return;
                    }
                    if (!isRestaurantOpen()) {
                      toast.error(
                        "Restaurant is currently closed. Please check opening hours."
                      );
                      return;
                    }

                    // Check for restaurant change before adding to cart
                    if (resinfo.data) {
                      const newRestaurantInfo = {
                        id: resId,
                        name: resinfo.data.name,
                        tax: resinfo.data.tax,
                        address: resinfo.data.address,
                        phone: resinfo.data.phone1,
                        cuisineServed: resinfo.data.cuisineServed,
                      };

                      const result =
                        checkAndSetRestaurantInfo(newRestaurantInfo);

                      if (result === "confirm-replace") {
                        setPendingRestaurantInfo(newRestaurantInfo);
                        setShowRestaurantChangeModal(true);
                        setVariantModalOpen(false);
                        setSelectedDish(null);
                        return;
                      }
                    }

                    addToCart(selectedDish, selectedDish.sub1);
                    setVariantModalOpen(false);
                    setSelectedDish(null);
                  }}
                  disabled={!isRestaurantOpen() || showRestaurantChangeModal}
                  className={`w-full p-4 border rounded-lg transition-all text-left ${
                    isRestaurantOpen() && !showRestaurantChangeModal
                      ? "border-gray-200 hover:border-rose-500 hover:bg-rose-50"
                      : "border-gray-300 bg-gray-100 cursor-not-allowed opacity-60"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{selectedDish.sub1}</span>
                    <span className="font-bold text-rose-600">
                      ₹{selectedDish.price1}
                    </span>
                  </div>
                </button>
              )}

              {selectedDish.sub2 && (
                <button
                  onClick={() => {
                    if (showRestaurantChangeModal) {
                      toast.error("Please confirm restaurant change first");
                      return;
                    }
                    if (!isRestaurantOpen()) {
                      toast.error(
                        "Restaurant is currently closed. Please check opening hours."
                      );
                      return;
                    }

                    // Check for restaurant change before adding to cart
                    if (resinfo.data) {
                      const newRestaurantInfo = {
                        id: resId,
                        name: resinfo.data.name,
                        tax: resinfo.data.tax,
                        address: resinfo.data.address,
                        phone: resinfo.data.phone1,
                        cuisineServed: resinfo.data.cuisineServed,
                      };

                      const result =
                        checkAndSetRestaurantInfo(newRestaurantInfo);

                      if (result === "confirm-replace") {
                        setPendingRestaurantInfo(newRestaurantInfo);
                        setShowRestaurantChangeModal(true);
                        setVariantModalOpen(false);
                        setSelectedDish(null);
                        return;
                      }
                    }

                    addToCart(selectedDish, selectedDish.sub2);
                    setVariantModalOpen(false);
                    setSelectedDish(null);
                  }}
                  disabled={!isRestaurantOpen() || showRestaurantChangeModal}
                  className={`w-full p-4 border rounded-lg transition-all text-left ${
                    isRestaurantOpen() && !showRestaurantChangeModal
                      ? "border-gray-200 hover:border-rose-500 hover:bg-rose-50"
                      : "border-gray-300 bg-gray-100 cursor-not-allowed opacity-60"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{selectedDish.sub2}</span>
                    <span className="font-bold text-rose-600">
                      ₹{selectedDish.price2}
                    </span>
                  </div>
                </button>
              )}

              {selectedDish.sub3 && (
                <button
                  onClick={() => {
                    if (showRestaurantChangeModal) {
                      toast.error("Please confirm restaurant change first");
                      return;
                    }
                    if (!isRestaurantOpen()) {
                      toast.error(
                        "Restaurant is currently closed. Please check opening hours."
                      );
                      return;
                    }

                    // Check for restaurant change before adding to cart
                    if (resinfo.data) {
                      const newRestaurantInfo = {
                        id: resId,
                        name: resinfo.data.name,
                        tax: resinfo.data.tax,
                        address: resinfo.data.address,
                        phone: resinfo.data.phone1,
                        cuisineServed: resinfo.data.cuisineServed,
                      };

                      const result =
                        checkAndSetRestaurantInfo(newRestaurantInfo);

                      if (result === "confirm-replace") {
                        setPendingRestaurantInfo(newRestaurantInfo);
                        setShowRestaurantChangeModal(true);
                        setVariantModalOpen(false);
                        setSelectedDish(null);
                        return;
                      }
                    }

                    addToCart(selectedDish, selectedDish.sub3);
                    setVariantModalOpen(false);
                    setSelectedDish(null);
                  }}
                  disabled={!isRestaurantOpen() || showRestaurantChangeModal}
                  className={`w-full p-4 border rounded-lg transition-all text-left ${
                    isRestaurantOpen() && !showRestaurantChangeModal
                      ? "border-gray-200 hover:border-rose-500 hover:bg-rose-50"
                      : "border-gray-300 bg-gray-100 cursor-not-allowed opacity-60"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{selectedDish.sub3}</span>
                    <span className="font-bold text-rose-600">
                      ₹{selectedDish.price3}
                    </span>
                  </div>
                </button>
              )}

              {selectedDish.sub4 && (
                <button
                  onClick={() => {
                    if (showRestaurantChangeModal) {
                      toast.error("Please confirm restaurant change first");
                      return;
                    }
                    if (!isRestaurantOpen()) {
                      toast.error(
                        "Restaurant is currently closed. Please check opening hours."
                      );
                      return;
                    }

                    // Check for restaurant change before adding to cart
                    if (resinfo.data) {
                      const newRestaurantInfo = {
                        id: resId,
                        name: resinfo.data.name,
                        tax: resinfo.data.tax,
                        address: resinfo.data.address,
                        phone: resinfo.data.phone1,
                        cuisineServed: resinfo.data.cuisineServed,
                      };

                      const result =
                        checkAndSetRestaurantInfo(newRestaurantInfo);

                      if (result === "confirm-replace") {
                        setPendingRestaurantInfo(newRestaurantInfo);
                        setShowRestaurantChangeModal(true);
                        setVariantModalOpen(false);
                        setSelectedDish(null);
                        return;
                      }
                    }

                    addToCart(selectedDish, selectedDish.sub4);
                    setVariantModalOpen(false);
                    setSelectedDish(null);
                  }}
                  disabled={!isRestaurantOpen() || showRestaurantChangeModal}
                  className={`w-full p-4 border rounded-lg transition-all text-left ${
                    isRestaurantOpen() && !showRestaurantChangeModal
                      ? "border-gray-200 hover:border-rose-500 hover:bg-rose-50"
                      : "border-gray-300 bg-gray-100 cursor-not-allowed opacity-60"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{selectedDish.sub4}</span>
                    <span className="font-bold text-rose-600">
                      ₹{selectedDish.price4}
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>
        )}
      </Drawer>

      {/* Restaurant Change Confirmation Modal */}
      <Modal
        title={
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center">
              <svg
                className="w-6 h-6 text-orange-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>
            <span className="text-lg font-semibold text-gray-900">
              Different Restaurant Detected
            </span>
          </div>
        }
        open={showRestaurantChangeModal}
        onCancel={() => setShowRestaurantChangeModal(false)}
        footer={null}
        closable={false}
        centered
        width={500}
        className="restaurant-change-modal"
      >
        <div className="space-y-6 pt-4">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Replace Cart Items?
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              You have items from{" "}
              <span className="font-semibold text-gray-800">
                {currentRestaurantInfo?.name}
              </span>{" "}
              in your cart.
            </p>
            <p className="text-gray-600 text-sm">
              You can only order from one restaurant at a time. Would you like
              to replace your current cart with items from{" "}
              <span className="font-semibold text-gray-800">
                {pendingRestaurantInfo?.name}
              </span>
              ?
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <svg
                className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <p className="text-amber-800 text-sm font-medium">
                  Your current cart will be cleared
                </p>
                <p className="text-amber-700 text-xs mt-1">
                  You have {cart.length} item{cart.length !== 1 ? "s" : ""} in
                  your cart that will be removed.
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={handleKeepCurrentRestaurant}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Keep Current Cart
            </button>
            <button
              onClick={handleReplaceRestaurant}
              className="flex-1 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Switch Restaurant
            </button>
          </div>
        </div>
      </Modal>

      {/* Top Navigation */}
      <div className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-40">
        <div className="px-4 mx-auto">
          <div className="flex items-center justify-between py-3">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Dabbawala Logo"
                width={32}
                height={32}
                className="h-8 w-auto"
              />
              <span className="text-lg font-bold bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                Dabbawala
              </span>
            </Link>
            <Link
              href="/"
              className="text-gray-600 hover:text-rose-500 text-sm font-medium transition-colors"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>

      <div className="px-4 mx-auto pt-4">
        {/* Restaurant Header */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            {/* Left Side - Restaurant Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-rose-50 rounded-full">
                  <FluentBuildingShop20Regular className="scale-125 text-rose-500" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {resinfo.data.name}
                </h1>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-600">
                  <span className="text-sm font-medium">Cuisines:</span>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                    {resinfo.data.cuisineServed}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                  <FluentLocation28Regular className="text-gray-500 scale-75" />
                  <p className="text-sm">{resinfo.data.address}</p>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                  <FluentCall32Regular className="text-gray-500 scale-75" />
                  <p className="text-sm font-medium">{resinfo.data.phone1}</p>
                </div>
              </div>
            </div>

            {/* Right Side - Timetable */}
            <div className="flex-shrink-0 lg:w-48">
              <TimeTable timetableEntries={getTodayTimetable()} />
            </div>
          </div>
        </div>
        {/* Menu Section */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
          {/* Desktop Layout */}
          <div className="hidden lg:flex lg:items-center justify-between gap-4 mb-4">
            {/* Menu Title (Left) */}
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-50 rounded-full">
                <FluentFood24Regular className="scale-125 text-orange-500" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Menu</h2>
            </div>

            {/* VEG/NON-VEG Filter (Center) */}
            <div className="flex justify-center">
              <Radio.Group
                options={options}
                value={foodType}
                optionType="button"
                buttonStyle="solid"
                onChange={(value) => {
                  setFoodType(value.target.value as FoodType);
                }}
                className="mx-auto rounded-lg p-1 "
              />
            </div>

            {/* Search Bar (Right) */}
            <div className="flex justify-end">
              <div className="relative w-full max-w-xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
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
                  placeholder="Search dishes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 text-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    <svg
                      className="h-4 w-4 text-gray-400 hover:text-gray-600"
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
                )}
              </div>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="lg:hidden mb-4">
            {/* Menu Title with VEG/NON-VEG Filter */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-50 rounded-full">
                  <FluentFood24Regular className="scale-125 text-orange-500" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Menu</h2>
              </div>

              {/* VEG/NON-VEG Filter - Right side on Mobile */}
              <div className="flex-shrink-0">
                <Radio.Group
                  options={options}
                  value={foodType}
                  optionType="button"
                  buttonStyle="solid"
                  onChange={(value) => {
                    setFoodType(value.target.value as FoodType);
                  }}
                  className="bg-gray-100 rounded-lg p-1"
                />
              </div>
            </div>

            {/* Search Bar - Full Width on Mobile */}
            <div className="mb-4">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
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
                  placeholder="Search dishes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 text-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    <svg
                      className="h-5 w-5 text-gray-400 hover:text-gray-600"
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
                )}
              </div>
            </div>
          </div>

          {/* Categories and Dishes Grid */}
          <div className="lg:grid lg:grid-cols-10 gap-4">
            {/* Categories Sidebar */}
            <div className="lg:col-span-2 mb-4 lg:mb-0">
              <div className="bg-gray-50 rounded-lg p-3">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">
                  Categories
                </h3>
                <div className="lg:space-y-1 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible">
                  {gettype().map((catName: DishTypeInfo, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentDish(catName.name)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-200 whitespace-nowrap lg:whitespace-normal text-sm ${
                        currentDish === catName.name
                          ? "bg-rose-500 text-white shadow-md"
                          : "bg-white text-gray-700 hover:bg-rose-50 hover:text-rose-600 shadow-sm"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{catName.name}</span>
                        <span
                          className={`text-xs px-1.5 py-0.5 rounded-full ${
                            currentDish === catName.name
                              ? "bg-white/20 text-white"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {catName.count}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Dishes List */}
            <div className="lg:col-span-8">
              {/* Search Results Header */}
              {searchQuery.trim() && (
                <div
                  className={`mb-4 p-4 rounded-lg border shadow-sm transition-all duration-500 ${
                    justSearchedFromQuickOrder
                      ? "bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 animate-pulse"
                      : "bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {justSearchedFromQuickOrder ? (
                          <svg
                            className="w-4 h-4 text-green-600"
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
                        ) : (
                          <svg
                            className="w-4 h-4 text-blue-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                          </svg>
                        )}
                        <p
                          className={`text-sm font-medium ${
                            justSearchedFromQuickOrder
                              ? "text-green-800"
                              : "text-blue-800"
                          }`}
                        >
                          {justSearchedFromQuickOrder
                            ? "Item found! Showing"
                            : "Showing results for"}{" "}
                          &ldquo;{searchQuery}&rdquo;
                        </p>
                      </div>
                      <p
                        className={`text-xs ${
                          justSearchedFromQuickOrder
                            ? "text-green-600"
                            : "text-blue-600"
                        }`}
                      >
                        {getSearchResultsCount()} dish
                        {getSearchResultsCount() !== 1 ? "es" : ""} found
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setJustSearchedFromQuickOrder(false);
                      }}
                      className="text-sm text-rose-600 hover:text-rose-800 font-medium bg-white px-3 py-1 rounded-md shadow-sm border hover:shadow-md transition-all"
                    >
                      Clear search
                    </button>
                  </div>
                </div>
              )}

              {getDishList().length === 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
                  <div className="text-blue-600 mb-2">
                    <FluentFood24Regular className="scale-150 mx-auto" />
                  </div>
                  {searchQuery.trim() ? (
                    <>
                      <p className="text-blue-800 font-medium">
                        No dishes found for &ldquo;{searchQuery}&rdquo;
                      </p>
                      <p className="text-blue-600 text-sm mt-1">
                        Try a different search term or clear the search to
                        browse categories
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-blue-800 font-medium">
                        No dishes available in this category
                      </p>
                      <p className="text-blue-600 text-sm mt-1">
                        Try selecting a different category or filter
                      </p>
                    </>
                  )}
                </div>
              )}

              {/* Restaurant Closed Warning */}
              {!isRestaurantOpen() && (
                <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-400 rounded-lg p-4 mb-5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="text-red-500 flex-shrink-0 mt-0.5">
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
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-red-800 font-semibold text-base">
                          Restaurant is Currently Closed
                        </h3>
                        <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-medium">
                          CLOSED
                        </span>
                      </div>
                      <p className="text-red-700 text-sm mb-2">
                        You can browse our menu, but ordering is temporarily
                        unavailable.
                      </p>
                      {getTodayTimetable().length > 0 && (
                        <div className="bg-white/50 rounded-md p-2 border border-red-200">
                          <p className="text-red-800 text-xs font-medium mb-1">
                            Today&apos;s Hours:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {getTodayTimetable().map((entry, index) => (
                              <span
                                key={entry.Id || index}
                                className="text-red-700 text-xs bg-red-100 px-2 py-1 rounded"
                              >
                                {(() => {
                                  const formatTime = (time: string) => {
                                    const [hours, minutes] = time.split(":");
                                    const hour = parseInt(hours);
                                    const ampm = hour >= 12 ? "PM" : "AM";
                                    const displayHour =
                                      hour === 0
                                        ? 12
                                        : hour > 12
                                        ? hour - 12
                                        : hour;
                                    return `${displayHour}:${minutes} ${ampm}`;
                                  };
                                  return `${formatTime(
                                    entry.fromTime
                                  )} - ${formatTime(entry.toTime)}`;
                                })()}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Restaurant Closing Soon Warning */}
              {isRestaurantOpen() && isRestaurantClosingSoon() && (
                <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-400 rounded-lg p-4 mb-5 shadow-sm animate-pulse">
                  <div className="flex items-start gap-3">
                    <div className="text-yellow-600 flex-shrink-0 mt-0.5">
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
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-yellow-800 font-semibold text-base">
                          ⚡ Hurry Up! Restaurant Closing Soon
                        </h3>
                        <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full font-medium animate-bounce">
                          {getMinutesUntilClose()} min left
                        </span>
                      </div>
                      <p className="text-yellow-700 text-sm mb-2">
                        Place your order quickly! We&apos;re closing in{" "}
                        {getMinutesUntilClose()} minutes.
                      </p>
                      <div className="flex items-center gap-2 text-xs text-yellow-700">
                        <svg
                          className="w-4 h-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="font-medium">
                          Limited time remaining - Order now to avoid
                          disappointment!
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                data-dishes-section
              >
                {getDishList().map((dish) => (
                  <DishItem
                    key={dish.Id}
                    id={parseInt(dish.Id)}
                    name={dish.title}
                    price={dish.price}
                    vegNonVeg={dish.vegNonVeg}
                    isCustomizable={dish.isCustomizable}
                    price1={dish.price1}
                    price2={dish.price2}
                    price3={dish.price3}
                    price4={dish.price4}
                    purPrice={dish.purPrice}
                    purPrice1={dish.purPrice1}
                    purPrice2={dish.purPrice2}
                    purPrice3={dish.purPrice3}
                    purPrice4={dish.purPrice4}
                    sub1={dish.sub1}
                    sub2={dish.sub2}
                    sub3={dish.sub3}
                    sub4={dish.sub4}
                    searchQuery={searchQuery}
                    category={dish.catName}
                    onAddToCart={handleAddToCart}
                    cart={cart}
                    onAddSmart={addDishToCartSmartLocal}
                    onRemoveSmart={removeDishFromCartLocal}
                    getAnyDishInCart={getAnyDishInCart}
                    getDishQuantityInCart={getDishQuantityInCart}
                    isRestaurantOpen={isRestaurantOpen()}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cart Button */}
      <button
        onClick={() => {
          if (showRestaurantChangeModal) {
            toast.error("Please confirm restaurant change first");
            return;
          }
          if (isRestaurantOpen()) {
            navigateToUserInfo();
          }
        }}
        disabled={
          !isRestaurantOpen() || cart.length === 0 || showRestaurantChangeModal
        }
        className={`fixed bottom-6 right-6 font-semibold py-3 px-6 rounded-full shadow-lg transition-all duration-300 transform focus:outline-none ${
          isRestaurantOpen() && cart.length > 0 && !showRestaurantChangeModal
            ? isRestaurantClosingSoon()
              ? "bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white hover:shadow-xl hover:scale-105 focus:ring-4 focus:ring-yellow-300 animate-pulse"
              : "bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white hover:shadow-xl hover:scale-105 focus:ring-4 focus:ring-rose-300"
            : "bg-gray-400 text-gray-600 cursor-not-allowed"
        }`}
      >
        <div className="flex items-center gap-2">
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
              d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 1.5M7 13l1.5 1.5M17 19a2 2 0 100-4 2 2 0 000 4zM9 19a2 2 0 100-4 2 2 0 000 4z"
            />
          </svg>
          <span>
            {showRestaurantChangeModal
              ? "Confirm Restaurant Change"
              : !isRestaurantOpen()
              ? "Closed"
              : cart.length === 0
              ? "Cart Empty"
              : isRestaurantClosingSoon()
              ? `View Cart (${getMinutesUntilClose()}m left!)`
              : "View Cart"}
          </span>
        </div>
        {getCartItemCount() > 0 && (
          <div className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
            {getCartItemCount()}
          </div>
        )}
      </button>

      {/* Bottom spacing for fixed button */}
      <div className="h-20"></div>
    </div>
  );
};

export default RestaurentDish;

interface DishItemProps {
  id: number;
  name: string;
  price: string;
  vegNonVeg: string;
  isCustomizable: string;
  price1: string | null;
  price2: string | null;
  price3: string | null;
  price4: string | null;
  purPrice: string | null;
  purPrice1: string | null;
  purPrice2: string | null;
  purPrice3: string | null;
  purPrice4: string | null;
  sub1: string | null;
  sub2: string | null;
  sub3: string | null;
  sub4: string | null;
  searchQuery?: string;
  category?: string;
  onAddToCart?: (dish: ResDishInfo) => void;
  cart: CartItem[];
  onAddSmart: (dish: ResDishInfo) => void;
  onRemoveSmart: (dishId: string) => void;
  getAnyDishInCart: (dishId: string) => CartItem | undefined;
  getDishQuantityInCart: (dishId: string) => number;
  isRestaurantOpen: boolean;
}

const DishItem = (props: DishItemProps) => {
  const hasVariants = props.sub1 || props.sub2 || props.sub3 || props.sub4;

  // Function to highlight search terms
  const highlightSearchTerm = (text: string, searchTerm: string) => {
    if (!searchTerm) return text;
    const parts = text.split(new RegExp(`(${searchTerm})`, "gi"));
    return parts.map((part, index) =>
      part.toLowerCase() === searchTerm.toLowerCase() ? (
        <mark key={index} className="bg-yellow-200 px-1 rounded">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  const dishData: ResDishInfo = {
    Id: props.id.toString(),
    catName: props.category || "",
    title: props.name,
    price: props.price,
    vegNonVeg: props.vegNonVeg,
    isCustomizable: props.isCustomizable,
    price1: props.price1,
    price2: props.price2,
    price3: props.price3,
    price4: props.price4,
    purPrice: props.purPrice,
    purPrice1: props.purPrice1,
    purPrice2: props.purPrice2,
    purPrice3: props.purPrice3,
    purPrice4: props.purPrice4,
    sub1: props.sub1,
    sub2: props.sub2,
    sub3: props.sub3,
    sub4: props.sub4,
  };

  const cartItem = props.getAnyDishInCart(props.id.toString());
  const totalQuantity = props.getDishQuantityInCart(props.id.toString());

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 p-3">
      {/* Main dish info */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <VegNonVeg vegNonVeg={props.vegNonVeg === "0"} />
            <h3 className="text-base font-semibold text-gray-900 leading-tight">
              {props.searchQuery
                ? highlightSearchTerm(props.name, props.searchQuery)
                : props.name}
            </h3>
            {props.isCustomizable === "1" && (
              <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full font-medium">
                Custom
              </span>
            )}
          </div>
          {/* Show category when searching */}
          {props.searchQuery && props.category && (
            <div className="mb-1">
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                {props.category}
              </span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-rose-600">
              ₹{props.price}
            </span>
            {/* Show +/- buttons if any variant of this item is in cart, otherwise show Add button */}
            {cartItem ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    props.isRestaurantOpen &&
                    props.onRemoveSmart(props.id.toString())
                  }
                  disabled={!props.isRestaurantOpen}
                  className={`w-8 h-8 flex items-center justify-center border rounded-full transition-colors ${
                    props.isRestaurantOpen
                      ? "border-rose-500 text-rose-500 hover:bg-rose-50"
                      : "border-gray-300 text-gray-300 cursor-not-allowed"
                  }`}
                >
                  -
                </button>
                <span className="font-semibold px-2 min-w-[2rem] text-center">
                  {totalQuantity}
                </span>
                <button
                  onClick={() =>
                    props.isRestaurantOpen && props.onAddSmart(dishData)
                  }
                  disabled={!props.isRestaurantOpen}
                  className={`w-8 h-8 flex items-center justify-center border rounded-full transition-colors ${
                    props.isRestaurantOpen
                      ? "border-rose-500 text-rose-500 hover:bg-rose-50"
                      : "border-gray-300 text-gray-300 cursor-not-allowed"
                  }`}
                >
                  +
                </button>
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() =>
                    props.isRestaurantOpen && props.onAddToCart?.(dishData)
                  }
                  disabled={!props.isRestaurantOpen}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 ${
                    props.isRestaurantOpen
                      ? "bg-rose-500 hover:bg-rose-600 text-white"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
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
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  {props.isRestaurantOpen ? "Add" : "Closed"}
                </button>
                {!props.isRestaurantOpen && (
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    Restaurant is closed
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Variants */}
      {hasVariants && (
        <div className="border-t border-gray-100 pt-2 mt-2">
          <h4 className="text-xs font-medium text-gray-700 mb-2">Options:</h4>
          <div className="space-y-1">
            {props.sub1 && (
              <div className="flex justify-between items-center py-1 px-2 bg-gray-50 rounded text-xs">
                <span className="text-gray-700">{props.sub1}</span>
                <span className="font-semibold text-gray-900">
                  ₹{props.price1}
                </span>
              </div>
            )}
            {props.sub2 && (
              <div className="flex justify-between items-center py-1 px-2 bg-gray-50 rounded text-xs">
                <span className="text-gray-700">{props.sub2}</span>
                <span className="font-semibold text-gray-900">
                  ₹{props.price2}
                </span>
              </div>
            )}
            {props.sub3 && (
              <div className="flex justify-between items-center py-1 px-2 bg-gray-50 rounded text-xs">
                <span className="text-gray-700">{props.sub3}</span>
                <span className="font-semibold text-gray-900">
                  ₹{props.price3}
                </span>
              </div>
            )}
            {props.sub4 && (
              <div className="flex justify-between items-center py-1 px-2 bg-gray-50 rounded text-xs">
                <span className="text-gray-700">{props.sub4}</span>
                <span className="font-semibold text-gray-900">
                  ₹{props.price4}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const TimeTable = ({
  timetableEntries,
}: {
  timetableEntries: TimeTableEntry[];
}) => {
  const getDayName = () => {
    const days = [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ];
    const today = new Date().getDay();
    return days[today === 0 ? 6 : today - 1];
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  if (timetableEntries.length === 0) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          <span className="text-sm font-medium text-red-700">Closed Today</span>
        </div>
        <p className="text-xs text-red-600 mt-1">{getDayName()}</p>
      </div>
    );
  }

  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        <span className="text-sm font-medium text-green-700">Open Today</span>
      </div>
      <p className="text-xs text-green-600 mb-2">{getDayName()}</p>
      <div className="space-y-1">
        {timetableEntries.map((entry, index) => (
          <div
            key={entry.Id || index}
            className="flex items-center justify-between text-xs"
          >
            <span className="text-green-700 font-medium">
              {formatTime(entry.fromTime)} - {formatTime(entry.toTime)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const VegNonVeg = ({ vegNonVeg }: { vegNonVeg: boolean }) => {
  return (
    <div className="flex items-center justify-center">
      <div
        className={`h-5 w-5 rounded border-2 flex items-center justify-center ${
          vegNonVeg
            ? "border-green-600 bg-green-50"
            : "border-red-600 bg-red-50"
        }`}
      >
        <div
          className={`h-2.5 w-2.5 rounded-full ${
            vegNonVeg ? "bg-green-600" : "bg-red-600"
          }`}
        />
      </div>
    </div>
  );
};
