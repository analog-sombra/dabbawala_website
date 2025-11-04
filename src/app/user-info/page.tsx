"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import axios from "axios";
import Link from "next/link";
import Image from "next/image";
import { useOrderStore } from "@/store/orderStore";
import { createRazorpayOrder, verifyRazorpayPayment } from "@/action/razorpay";
import { BASE_URL } from "@/utils/const";

// Define Razorpay types
interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayError {
  code: string;
  description: string;
  source: string;
  step: string;
  reason: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  image: string;
  order_id: string;
  handler: (response: RazorpayResponse) => void;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  notes: Record<string, string>;
  theme: {
    color: string;
  };
  modal: {
    ondismiss: () => void;
  };
}

interface RazorpayInstance {
  open: () => void;
  on: (
    event: string,
    handler: (response: { error: RazorpayError }) => void
  ) => void;
}

// Declare Razorpay on window object
declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface User {
  Id: string;
  username: string;
  contact: string;
}

interface OTPResponse {
  status: boolean;
  data: {
    mobile: string;
    otp: string;
    userId: string;
    gateWayId: string;
    addressId: string;
    userName: string;
    timer: number;
  };
  message: string;
  command: string;
}

interface Address {
  Id: string;
  loctype: string;
  address: string;
  userId: string;
  latitude?: string;
  longitude?: string;
}

interface Zone {
  Id: string;
  zoneName: string;
}

interface Locality {
  Id: string;
  localityName: string;
  latitude: string;
  longitude: string;
  zoneId: string;
}

// Import types from store (if needed for local interfaces)
// import type { CartItem, ResDishInfo } from "@/store/orderStore";

const UserInfoPage = () => {
  const router = useRouter();

  // Get data from store
  const {
    cart,
    restaurantInfo,
    returnUrl,
    removeFromCart,
    updateQuantity,
    clearCart,
    setUserData,
  } = useOrderStore();

  // Add hydration state
  const [hasHydrated, setHasHydrated] = useState(false); // Handle store hydration and check for cart data
  useEffect(() => {
    // Mark as hydrated after component mounts
    setHasHydrated(true);
  }, []);

  // Check for cart data only after hydration
  useEffect(() => {
    if (!hasHydrated) return; // Don't check until hydrated

    // Small delay to ensure store is fully loaded
    const timer = setTimeout(() => {
      if (!cart || cart.length === 0) {
        toast.error("No cart data found. Please add items to cart first.");
        router.push("/");
      } else if (!restaurantInfo) {
        toast.error("Restaurant information not found. Please try again.");
        router.push("/");
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [hasHydrated, cart, restaurantInfo, router]);

  // User management states
  const [contact, setContact] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showAddAddress, setShowAddAddress] = useState(false);

  // Add address states
  const [zones, setZones] = useState<Zone[]>([]);
  const [localities, setLocalities] = useState<Locality[]>([]);
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [selectedLocality, setSelectedLocality] = useState<Locality | null>(
    null
  );
  const [addressText, setAddressText] = useState("");

  // Delivery charge state
  const [deliveryCharge, setDeliveryCharge] = useState<number>(0);

  // User order count and payment method states
  const [userOrderCount, setUserOrderCount] = useState<number>(0);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<
    "ONLINE" | "COD"
  >("ONLINE");

  // OTP verification states
  const [showOTPField, setShowOTPField] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpTimer, setOtpTimer] = useState(0);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [storedOtpData, setStoredOtpData] = useState<
    OTPResponse["data"] | null
  >(null);

  // User management functions
  const getUserByContact = useCallback(async (contactNumber: string) => {
    setIsLoading(true);
    try {
      const response = await axios.post(BASE_URL, {
        f: "getUserByContact",
        contact: contactNumber,
      });

      if (response.data.status && response.data.data.length > 0) {
        const userData = response.data.data[0];
        setUser(userData);
        await getAddressByUserId(userData.Id);
        await getUserOrderCount(userData.Id);
        setIsSearching(false);
        setIsOtpVerified(true); // User already exists, no need for OTP
      } else {
        setUser(null);
        setAddresses([]);
        setUserOrderCount(0);
        setIsSearching(true);
        setIsOtpVerified(false);
      }
    } catch (error) {
      toast.error("Error fetching user: " + error);
      setUser(null);
      setAddresses([]);
      setUserOrderCount(0);
      setIsSearching(true);
      setIsOtpVerified(false);
    }
    setIsLoading(false);
  }, []);

  // Check for saved OTP verification status
  useEffect(() => {
    if (!hasHydrated) return;

    const savedOtpVerified = localStorage.getItem("otpVerified");
    const savedContact = localStorage.getItem("verifiedContact");

    if (savedOtpVerified === "true" && savedContact) {
      setIsOtpVerified(true);
      setContact(savedContact);
      // Automatically fetch user data if verified
      getUserByContact(savedContact);
    }
  }, [hasHydrated, getUserByContact]);

  // OTP management functions
  const sendOTP = useCallback(async (contactNumber: string) => {
    setIsLoading(true);
    try {
      const response = await axios.post(BASE_URL, {
        f: "sendOTPNew",
        mobile: contactNumber,
        otp: Math.floor(1000 + Math.random() * 9000).toString(), // Generate 4-digit OTP
      });

      if (response.data.status) {
        setStoredOtpData(response.data.data);
        setShowOTPField(true);
        setOtpTimer(response.data.data.timer || 60);
        toast.success("OTP sent successfully!");

        // Start timer countdown
        const timer = setInterval(() => {
          setOtpTimer((prev) => {
            if (prev <= 1) {
              clearInterval(timer);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else {
        toast.error("Failed to send OTP. Please try again.");
      }
    } catch (error) {
      toast.error("Error sending OTP: " + error);
    }
    setIsLoading(false);
  }, []);

  const verifyOTP = async () => {
    if (!otp.trim() || !storedOtpData) {
      toast.error("Please enter the OTP");
      return;
    }

    if (otp !== storedOtpData.otp) {
      toast.error("Invalid OTP. Please try again.");
      return;
    }

    setIsLoading(true);
    try {
      // Check if user exists with this mobile number
      const response = await axios.post(BASE_URL, {
        f: "getUserByContact",
        contact: contact,
      });

      if (response.data.status && response.data.data.length > 0) {
        // User exists, load their data
        const userData = response.data.data[0];
        setUser(userData);
        await getAddressByUserId(userData.Id);
        await getUserOrderCount(userData.Id);
        setIsSearching(false);
      } else {
        // User doesn't exist, need to create
        setIsSearching(true);
      }

      setIsOtpVerified(true);
      setShowOTPField(false);
      toast.success("OTP verified successfully!");

      // Store verification status in localStorage for persistence
      localStorage.setItem("otpVerified", "true");
      localStorage.setItem("verifiedContact", contact);
    } catch (error) {
      toast.error("Error verifying OTP: " + error);
    }
    setIsLoading(false);
  };

  const resendOTP = async () => {
    if (otpTimer > 0) {
      toast.error(`Please wait ${otpTimer} seconds before resending OTP`);
      return;
    }
    await sendOTP(contact);
  };

  const getUserOrderCount = async (userId: string) => {
    try {
      const response = await axios.post(BASE_URL, {
        f: "getWebUserOrderCount",
        id: userId,
      });

      if (response.data.status && response.data.data.length > 0) {
        const count = parseInt(response.data.data[0]["count(userId)"] || "0");
        setUserOrderCount(count);

        // Set default payment method based on order count
        // If user has more than 3 orders, allow both COD and Online, otherwise only Online
        if (count > 3) {
          setSelectedPaymentMethod("COD"); // Default to COD for experienced users
        } else {
          setSelectedPaymentMethod("ONLINE"); // Only online for new users
        }
      } else {
        setUserOrderCount(0);
        setSelectedPaymentMethod("ONLINE");
      }
    } catch {
      setUserOrderCount(0);
      setSelectedPaymentMethod("ONLINE");
    }
  };

  const getAddressByUserId = async (userId: string) => {
    try {
      const response = await axios.post(BASE_URL, {
        f: "getAddressByUserId",
        id: userId,
      });

      if (response.data.status) {
        setAddresses(response.data.data);
      } else {
        setAddresses([]);
      }
    } catch (error) {
      toast.error("Error fetching addresses: " + error);
      setAddresses([]);
    }
  };

  const createUser = async (contactNumber: string) => {
    setIsLoading(true);
    try {
      const response = await axios.post(BASE_URL, {
        f: "addUserByContact",
        contact: contactNumber,
        name: contactNumber,
      });

      if (response.data.status) {
        await getUserByContact(contactNumber);
        setShowAddAddress(true);
      }
    } catch (error) {
      toast.error("Error creating user: " + error);
    }
    setIsLoading(false);
  };

  const getAllZones = async () => {
    try {
      const response = await axios.post(BASE_URL, { f: "getAllZones" });

      if (response.data.status) {
        setZones(response.data.data);
      }
    } catch (error) {
      toast.error("Error fetching zones: " + error);
    }
  };

  const getLocalitiesFromZone = async (zoneId: string) => {
    try {
      const response = await axios.post(BASE_URL, {
        f: "getLocalitiesFromZone",
        zoneId: zoneId,
      });

      if (response.data.status) {
        setLocalities(response.data.data);
      }
    } catch (error) {
      toast.error("Error fetching localities: " + error);
    }
  };

  const addUserAddress = async () => {
    if (!user || !selectedLocality || !addressText.trim()) return;

    setIsLoading(true);
    try {
      const response = await axios.post(BASE_URL, {
        f: "addUserAddress",
        userId: user.Id,
        address: addressText,
        howtoreach: `${selectedZone?.zoneName}, ${selectedLocality.localityName}`,
        latitude: selectedLocality.latitude,
        longitude: selectedLocality.longitude,
      });

      if (response.data.status) {
        await getAddressByUserId(user.Id);
        setShowAddAddress(false);
        // Reset form
        setSelectedZone(null);
        setSelectedLocality(null);
        setAddressText("");
      }
    } catch (error) {
      toast.error("Error adding address: " + error);
    }
    setIsLoading(false);
  };

  const resetUserForm = () => {
    setContact("");
    setUser(null);
    setAddresses([]);
    setSelectedAddress(null);
    setIsSearching(false);
    setShowAddAddress(false);
    setSelectedZone(null);
    setSelectedLocality(null);
    setAddressText("");
    setDeliveryCharge(0);
    setUserOrderCount(0);
    setSelectedPaymentMethod("ONLINE");
    // Reset OTP states
    setShowOTPField(false);
    setOtp("");
    setOtpTimer(0);
    setIsOtpVerified(false);
    setStoredOtpData(null);
    // Clear localStorage
    localStorage.removeItem("otpVerified");
    localStorage.removeItem("verifiedContact");
  };

  const resetFormStateOnly = () => {
    setContact("");
    setUser(null);
    setAddresses([]);
    setSelectedAddress(null);
    setIsSearching(false);
    setShowAddAddress(false);
    setSelectedZone(null);
    setSelectedLocality(null);
    setAddressText("");
    setDeliveryCharge(0);
    setUserOrderCount(0);
    setSelectedPaymentMethod("ONLINE");
    // Reset OTP states but keep localStorage for confirmation page
    setShowOTPField(false);
    setOtp("");
    setOtpTimer(0);
    setIsOtpVerified(false);
    setStoredOtpData(null);
  };

  const getDeliveryCharge = async (
    addressId: string,
    latitude: string,
    longitude: string
  ) => {
    if (!user || !addressId || !restaurantInfo) return;

    try {
      const response = await axios.post(BASE_URL, {
        f: "validatePreCartPage3",
        userId: user.Id,
        resId: restaurantInfo.id.toString(),
        addressId: addressId,
        latitude: latitude,
        longitude: longitude,
      });

      if (response.data.status && response.data.data.length > 0) {
        const charge = parseFloat(response.data.data[0].deliveryCharge || "0");
        setDeliveryCharge(charge);
      } else {
        setDeliveryCharge(0);
      }
    } catch (error) {
      toast.error("Error fetching delivery charge: " + error);
      setDeliveryCharge(0);
    }
  };

  // Function to handle navigation back with user data stored

  const getItemsTotal = () => {
    return cart.reduce((total, item) => {
      return total + parseFloat(item.price) * item.quantity;
    }, 0);
  };

  const getCartTotal = () => {
    return getItemsTotal() + deliveryCharge;
  };

  // Cart management functions are now provided by the store

  // Razorpay script loading function
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // Order creation functions
  const getOrderItems = () => {
    return cart.map((item) => {
      return {
        dishId: item.dish.Id,
        qty: item.quantity,
        price:
          item.sub === null
            ? parseFloat(item.dish.price)
            : item.sub === item.dish.sub1
            ? parseFloat(item.dish.price1 || item.dish.price)
            : item.sub === item.dish.sub2
            ? parseFloat(item.dish.price2 || item.dish.price)
            : item.sub === item.dish.sub3
            ? parseFloat(item.dish.price3 || item.dish.price)
            : parseFloat(item.dish.price4 || item.dish.price),
        description: item.dish.title,
        purPrice:
          item.sub === null
            ? item.dish.purPrice
            : item.sub === item.dish.sub1
            ? item.dish.purPrice1 || item.dish.purPrice
            : item.sub === item.dish.sub2
            ? item.dish.purPrice2 || item.dish.purPrice
            : item.sub === item.dish.sub3
            ? item.dish.purPrice3 || item.dish.purPrice
            : item.dish.purPrice4 || item.dish.purPrice,
        subDishId:
          item.sub === null
            ? "-1"
            : item.sub === item.dish.sub1
            ? "1"
            : item.sub === item.dish.sub2
            ? "2"
            : item.sub === item.dish.sub3
            ? "3"
            : "4",
      };
    });
  };

  // Create order with Razorpay integration
  const createOrderWithPayment = async (paymentData?: RazorpayResponse) => {
    if (!user || !selectedAddress || cart.length === 0 || !restaurantInfo) {
      toast.error("Missing required data for order creation");
      return false;
    }

    try {
      const itemsTotal = getItemsTotal();

      // Prepare order data based on payment method
      let checkOutOrderId, paymentRef, razorPaySignature, razorPayOrderId;

      if (selectedPaymentMethod === "ONLINE" && paymentData) {
        // Use Razorpay payment data
        checkOutOrderId = paymentData.razorpay_order_id;
        paymentRef = paymentData.razorpay_payment_id;
        razorPaySignature = paymentData.razorpay_signature;
        razorPayOrderId = paymentData.razorpay_order_id;
      } else {
        // COD payment
        checkOutOrderId = `order_${Date.now()}`;
        paymentRef = "CASH ON DELIVERY";
        razorPaySignature = "";
        razorPayOrderId = "";
      }

      // Step 1: Create Order
      const orderResponse = await axios.post(BASE_URL, {
        f: "createOrder3",
        userId: user.Id,
        restaurantId: restaurantInfo.id.toString(),
        addressId: selectedAddress.Id,
        offerId: "-1",
        membershipId: "0",
        referalId: "-1",
        paymentType: selectedPaymentMethod === "ONLINE" ? "UPI" : "COD",
        paymentRef: paymentRef,
        checkOutOrderId: checkOutOrderId,
        razorPaySignature: razorPaySignature,
        razorPayOrderId: razorPayOrderId,
        toCollect:
          itemsTotal +
          deliveryCharge +
          Math.round(itemsTotal * (parseInt(restaurantInfo.tax) / 100)),
        toPay:
          itemsTotal +
          deliveryCharge +
          Math.round(itemsTotal * (parseInt(restaurantInfo.tax) / 100)),
        isTakeAway: "0",
        walletUsed: "0.00",
        itemTotal: itemsTotal.toString(),
        taxes: Math.round(itemsTotal * (parseInt(restaurantInfo.tax) / 100)),
        handlingPacking: "0.00",
        delivery: deliveryCharge.toString(),
        rDelivery: deliveryCharge.toString(),
        discount: "0.00",
        feedPoorAmnt: "0.0",
        thnkRdrAmnt: "0.0",
        deliveryInstruction: "NA",
        otpPin: "1234",
        remark: "NA",
        status: "PENDING",
        orderitems: JSON.stringify(getOrderItems()),
      });

      if (orderResponse.data.status) {
        const orderId = orderResponse.data.data.orderId;

        // Step 2: Add Self Order Validate
        await axios.post(BASE_URL, {
          f: "addWebOrderValidate",
          orderId: orderId.toString(),
          riderId: "-1",
          userId: user.Id,
          addressId: selectedAddress.Id,
          restaurantId: restaurantInfo.id.toString(),
          checkOutOrderId: checkOutOrderId,
          itemTotal: itemsTotal.toString(),
          purItemTotal: itemsTotal.toString(),
          delivery: deliveryCharge.toString(),
        });

        // Success - clear cart and store user data for confirmation page
        clearCart();

        // Store user data for future use and order confirmation
        setUserData({
          user,
          selectedAddress,
          deliveryCharge,
        });

        // Reset form state but keep store data for confirmation
        resetFormStateOnly();

        // Calculate total amount for order confirmation
        const totalOrderAmount = 
          itemsTotal +
          deliveryCharge +
          Math.round(itemsTotal * (parseInt(restaurantInfo.tax) / 100));

        // Navigate immediately to order confirmation page with order details
        const confirmationUrl = `/order-confirmation?orderId=${orderId}&paymentMethod=${selectedPaymentMethod}&totalAmount=${totalOrderAmount}`;
        router.push(confirmationUrl);
        
        // Show success toast after navigation starts
        toast.success("Order placed successfully!");

        return true;
      } else {
        toast.error("Failed to create order. Please try again.");
        return false;
      }
    } catch (error) {
      toast.error("Error creating order: " + error);
      return false;
    }
  };

  // Handle payment process (Online or COD)
  const createOrder = async () => {
    if (!user || !selectedAddress || cart.length === 0 || !restaurantInfo) {
      toast.error("Missing required data for order creation");
      return;
    }

    setIsLoading(true);

    try {
      if (selectedPaymentMethod === "COD") {
        // For COD, directly create the order
        await createOrderWithPayment();
      } else {
        // For online payment, initiate Razorpay payment
        await handleOnlinePayment();
      }
    } catch (error) {
      toast.error("Error processing payment: " + error);
      setIsLoading(false);
    }
  };

  // Handle online payment with Razorpay
  const handleOnlinePayment = async () => {
    try {
      // Load Razorpay script
      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded) {
        toast.error("Failed to load payment gateway. Please try again.");
        setIsLoading(false);
        return;
      }

      const itemsTotal = getItemsTotal();
      const totalAmount =
        itemsTotal +
        deliveryCharge +
        Math.round(itemsTotal * (parseInt(restaurantInfo?.tax || "0") / 100));

      // Create Razorpay order
      const orderResponse = await createRazorpayOrder({
        amount: totalAmount,
        currency: "INR",
        receipt: `receipt_${Date.now()}`,
        notes: {
          userId: user?.Id || "",
          restaurantId: restaurantInfo?.id.toString() || "",
          addressId: selectedAddress?.Id || "",
          itemTotal: itemsTotal.toString(),
          deliveryCharge: deliveryCharge.toString(),
        },
      });

      if (!orderResponse.success || !orderResponse.order) {
        toast.error("Failed to create payment order. Please try again.");
        setIsLoading(false);
        return;
      }

      // Configure Razorpay options
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "",
        amount: Number(orderResponse.order.amount),
        currency: orderResponse.order.currency,
        name: "Dabbawala",
        description: `Order from ${restaurantInfo?.name || "Restaurant"}`,
        image: "/logo.png",
        order_id: orderResponse.order.id,
        handler: async function (response: RazorpayResponse) {
          // Payment success - verify and create order
          try {
            setIsLoading(true);

            const verificationResult = await verifyRazorpayPayment(
              response.razorpay_payment_id,
              response.razorpay_order_id,
              response.razorpay_signature
            );

            if (verificationResult.success) {
              // Payment verified successfully, create the order
              await createOrderWithPayment(response);
            } else {
              toast.error(
                "Payment verification failed. Please contact support."
              );
            }
          } catch {
            toast.error("Payment verification failed. Please contact support.");
          } finally {
            setIsLoading(false);
          }
        },
        prefill: {
          name: user?.username || "",
          email: "", // You might want to add email field to user interface
          contact: user?.contact || "",
        },
        notes: {
          userId: user?.Id || "",
          restaurantId: restaurantInfo?.id.toString() || "",
        },
        theme: {
          color: "#f43f5e", // Rose color to match your theme
        },
        modal: {
          ondismiss: function () {
            toast.info("Payment cancelled");
            setIsLoading(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on(
        "payment.failed",
        function (response: { error: RazorpayError }) {
          toast.error("Payment failed! Please try again.");
          setIsLoading(false);
        }
      );

      razorpay.open();
      setIsLoading(false);
    } catch {
      toast.error("Something went wrong with the payment. Please try again.");
      setIsLoading(false);
    }
  };

  // Show loading state while store is hydrating
  if (!hasHydrated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading your order...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-rose-500 to-pink-500 text-white sticky top-0 z-50 shadow-lg">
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
                Dabbawala - Complete Order
              </span>
            </Link>
            <div className="flex items-center gap-4">
              {restaurantInfo && (
                <div className="hidden sm:flex items-center gap-2 text-sm text-white/90 bg-white/10 backdrop-blur-sm px-4 py-2.5 rounded-full border border-white/20 shadow-sm">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Ordering from</span>
                  <span className="font-semibold text-white">
                    {restaurantInfo.name}
                  </span>
                </div>
              )}
              <button
                onClick={() => router.back()}
                className="flex items-center gap-2 text-white hover:text-rose-200 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10"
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
                Back to Restaurant
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Header Section */}
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
            Complete Your Order
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Just a few more details and your delicious meal will be on its way!
            Fill in your information and confirm your order.
          </p>
          {cart.length > 0 && (
            <div className="flex items-center justify-center gap-4 mt-4">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 px-4 py-2 rounded-full">
                <svg
                  className="w-4 h-4 text-rose-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                <span className="text-sm font-semibold text-rose-700">
                  Secure Checkout
                </span>
              </div>
              <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-md border border-gray-200">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-gray-700">
                  {cart.length} item{cart.length !== 1 ? "s" : ""} • ₹
                  {getItemsTotal().toFixed(2)}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Information Section */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
              Contact & Address Information
            </h2>

            {!showAddAddress ? (
              <div className="space-y-4">
                {/* Phone Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mobile Number *
                  </label>
                  <div className="flex items-center space-x-2">
                    <div className="flex-shrink-0 w-9 h-9 bg-gradient-to-r from-rose-500 to-pink-500 rounded-lg flex items-center justify-center">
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
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <input
                      type="tel"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="Enter 10-digit mobile number"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200"
                      maxLength={10}
                      disabled={isOtpVerified}
                    />
                    {user ? (
                      <button
                        onClick={resetUserForm}
                        className="px-3 py-2 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-lg transition-all duration-200"
                        title="Clear user info"
                      >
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
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    ) : !isOtpVerified ? (
                      <button
                        onClick={() => contact.trim() && sendOTP(contact)}
                        disabled={
                          isLoading || !contact.trim() || contact.length !== 10
                        }
                        className="px-3 py-2 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Send OTP"
                      >
                        {isLoading ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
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
                              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                            />
                          </svg>
                        )}
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 text-green-600">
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
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span className="text-sm font-medium">Verified</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* OTP Field */}
                {showOTPField && !isOtpVerified && (
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <svg
                          className="w-5 h-5 text-blue-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                          />
                        </svg>
                        <h3 className="font-semibold text-blue-900">
                          Enter Verification Code
                        </h3>
                      </div>
                      <p className="text-sm text-blue-700">
                        We&apos;ve sent a 4-digit code to {contact}
                      </p>
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={otp}
                          onChange={(e) =>
                            setOtp(
                              e.target.value.replace(/\D/g, "").slice(0, 4)
                            )
                          }
                          placeholder="Enter 4-digit OTP"
                          className="flex-1 px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          maxLength={4}
                        />
                        <button
                          onClick={verifyOTP}
                          disabled={isLoading || otp.length !== 4}
                          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                        >
                          {isLoading ? (
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            "Verify"
                          )}
                        </button>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-blue-700">
                          {otpTimer > 0 ? (
                            `Resend in ${otpTimer}s`
                          ) : (
                            <button
                              onClick={resendOTP}
                              className="text-blue-600 hover:text-blue-800 font-medium underline"
                            >
                              Resend OTP
                            </button>
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* User Found */}
                {user && isOtpVerified && (
                  <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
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
                        <h3 className="font-semibold text-gray-900">
                          {user.username}
                        </h3>
                        <p className="text-sm text-gray-600">{user.contact}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Addresses List */}
                {user && addresses.length > 0 && isOtpVerified && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold text-gray-900">
                        Saved Addresses
                      </h3>
                      <button
                        onClick={() => {
                          setShowAddAddress(true);
                          getAllZones();
                        }}
                        className="flex items-center gap-2 text-sm bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-3 py-1.5 rounded-lg font-medium transition-all duration-200"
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
                        Add New
                      </button>
                    </div>
                    <div className="space-y-2">
                      {addresses.map((addr) => (
                        <div
                          key={addr.Id}
                          onClick={() => {
                            setSelectedAddress(addr);
                            getDeliveryCharge(
                              addr.Id,
                              addr.latitude || "0",
                              addr.longitude || "0"
                            );
                          }}
                          className={`p-3 border rounded-lg cursor-pointer transition-all duration-200 ${
                            selectedAddress?.Id === addr.Id
                              ? "border-rose-500 bg-gradient-to-r from-rose-50 to-pink-50"
                              : "border-gray-200 hover:border-rose-300 hover:bg-rose-25"
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">
                                {addr.loctype}
                              </h4>
                              <p className="text-sm text-gray-600 mt-1">
                                {addr.address}
                              </p>
                            </div>
                            {selectedAddress?.Id === addr.Id && (
                              <div className="text-rose-500">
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
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* No Addresses */}
                {user && addresses.length === 0 && isOtpVerified && (
                  <div className="text-center py-8">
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
                    <h3 className="text-lg font-semibold text-gray-600 mb-2">
                      No addresses found
                    </h3>
                    <p className="text-gray-500 mb-4">
                      Add an address to proceed with your order
                    </p>
                    <button
                      onClick={() => {
                        setShowAddAddress(true);
                        getAllZones();
                      }}
                      className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-6 py-2 rounded-lg transition-all duration-200"
                    >
                      Add Address
                    </button>
                  </div>
                )}

                {/* Create User */}
                {isSearching && !user && isOtpVerified && (
                  <div className="text-center py-8">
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
                          d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-600 mb-2">
                      User not found
                    </h3>
                    <p className="text-gray-500 mb-4">
                      Create a new account with this mobile number
                    </p>
                    <button
                      onClick={() => createUser(contact)}
                      disabled={isLoading}
                      className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      {isLoading ? "Creating..." : "Create User"}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Add Address Form */
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Add New Address
                  </h3>
                  <button
                    onClick={() => setShowAddAddress(false)}
                    className="text-gray-500 hover:text-gray-700"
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
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                {/* Zone Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Zone
                  </label>
                  <select
                    value={selectedZone?.Id || ""}
                    onChange={(e) => {
                      const zone = zones.find((z) => z.Id === e.target.value);
                      setSelectedZone(zone || null);
                      if (zone) {
                        getLocalitiesFromZone(zone.Id);
                        setSelectedLocality(null);
                      }
                    }}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200"
                  >
                    <option value="">Select Zone</option>
                    {zones.map((zone) => (
                      <option key={zone.Id} value={zone.Id}>
                        {zone.zoneName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Locality Selection */}
                {selectedZone && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Locality
                    </label>
                    <select
                      value={selectedLocality?.Id || ""}
                      onChange={(e) => {
                        const locality = localities.find(
                          (l) => l.Id === e.target.value
                        );
                        setSelectedLocality(locality || null);
                      }}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200"
                    >
                      <option value="">Select Locality</option>
                      {localities.map((locality) => (
                        <option key={locality.Id} value={locality.Id}>
                          {locality.localityName}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Address Text */}
                {selectedLocality && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address
                    </label>
                    <textarea
                      value={addressText}
                      onChange={(e) => setAddressText(e.target.value)}
                      placeholder="Enter detailed address..."
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200 resize-none"
                    />
                    <button
                      onClick={addUserAddress}
                      disabled={isLoading || !addressText.trim()}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-3 px-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 mt-4"
                    >
                      {isLoading ? "Adding Address..." : "Add Address"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Cart Section */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
              Order Summary
            </h2>

            {cart.length > 0 && (
              <div className="mb-4 p-3 bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg border border-rose-200">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-medium text-gray-700">
                    {cart.length} {cart.length === 1 ? "item" : "items"} in cart
                  </span>
                  <span className="text-2xl font-bold text-rose-600">
                    ₹{getItemsTotal().toFixed(2)}
                  </span>
                </div>
              </div>
            )}

            {cart.length === 0 ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-gray-400"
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
                </div>
                <h3 className="text-base font-bold text-gray-800 mb-2">
                  Your cart is empty
                </h3>
                <p className="text-gray-600 mb-3 text-sm">
                  Add some delicious items from the menu to get started!
                </p>
                <button
                  onClick={() => router.push(returnUrl || "/")}
                  className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-4 py-2 rounded-lg transition-all duration-200 font-semibold"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Cart Items */}
                <div className="space-y-2">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="border border-gray-200 rounded-lg p-3 bg-gray-50"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <VegNonVeg
                              vegNonVeg={item.dish.vegNonVeg === "0"}
                            />
                            <h4 className="font-medium text-gray-900">
                              {item.dish.title}
                            </h4>
                          </div>
                          {item.sub && (
                            <p className="text-xs text-gray-500 mb-1">
                              {item.sub}
                            </p>
                          )}
                          <p className="text-sm font-bold text-rose-600">
                            ₹{item.price}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500 p-1"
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
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-full hover:bg-rose-50"
                          >
                            −
                          </button>
                          <span className="font-semibold px-3">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-full hover:bg-rose-50"
                          >
                            +
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-gray-900">
                            ₹
                            {(parseFloat(item.price) * item.quantity).toFixed(
                              2
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="border-t pt-3 space-y-2">
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-3 space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Items Price:
                      </span>
                      <span className="text-sm font-semibold">
                        ₹{getItemsTotal().toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Delivery Charge:
                      </span>
                      <span className="text-sm font-semibold">
                        {deliveryCharge > 0
                          ? `₹${deliveryCharge.toFixed(2)}`
                          : "₹0.00"}
                      </span>
                    </div>
                    {restaurantInfo && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">
                          Tax ({Math.round(parseInt(restaurantInfo.tax))}%):
                        </span>
                        <span className="text-sm font-semibold">
                          ₹
                          {Math.round(
                            getItemsTotal() *
                            (parseInt(restaurantInfo.tax) / 100)
                          ).toFixed(2)}
                        </span>
                      </div>
                    )}
                    <div className="border-t pt-1.5">
                      <div className="flex justify-between">
                        <span className="text-base font-bold">Total:</span>
                        <span className="text-lg font-bold text-rose-600">
                          ₹
                          {(
                            getCartTotal() +
                            (restaurantInfo
                              ? Math.round(getItemsTotal() *
                                (parseInt(restaurantInfo.tax) / 100))
                              : 0)
                          ).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Method Selection */}
                  {cart.length > 0 &&
                    user &&
                    selectedAddress &&
                    isOtpVerified && (
                      <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-gray-900">
                          Payment Method
                        </h3>

                        {userOrderCount > 3 ? (
                          // Show both payment methods for users with more than 3 orders
                          <div className="space-y-2">
                            <div
                              onClick={() => setSelectedPaymentMethod("ONLINE")}
                              className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                                selectedPaymentMethod === "ONLINE"
                                  ? "border-rose-500 bg-gradient-to-r from-rose-50 to-pink-50 ring-2 ring-rose-200"
                                  : "border-gray-200 hover:border-rose-300 hover:bg-rose-25"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div
                                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                      selectedPaymentMethod === "ONLINE"
                                        ? "border-rose-500 bg-rose-500"
                                        : "border-gray-300"
                                    }`}
                                  >
                                    {selectedPaymentMethod === "ONLINE" && (
                                      <div className="w-2 h-2 bg-white rounded-full"></div>
                                    )}
                                  </div>
                                  <div>
                                    <h4 className="font-semibold text-gray-900">
                                      Pay Online
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                      UPI, Card, Net Banking
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                                    Secure
                                  </span>
                                  <svg
                                    className="w-6 h-6 text-gray-400"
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
                                </div>
                              </div>
                            </div>

                            <div
                              onClick={() => setSelectedPaymentMethod("COD")}
                              className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                                selectedPaymentMethod === "COD"
                                  ? "border-rose-500 bg-gradient-to-r from-rose-50 to-pink-50 ring-2 ring-rose-200"
                                  : "border-gray-200 hover:border-rose-300 hover:bg-rose-25"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div
                                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                      selectedPaymentMethod === "COD"
                                        ? "border-rose-500 bg-rose-500"
                                        : "border-gray-300"
                                    }`}
                                  >
                                    {selectedPaymentMethod === "COD" && (
                                      <div className="w-2 h-2 bg-white rounded-full"></div>
                                    )}
                                  </div>
                                  <div>
                                    <h4 className="font-semibold text-gray-900">
                                      Cash on Delivery
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                      Pay when your order arrives
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                                    {userOrderCount} orders
                                  </span>
                                  <svg
                                    className="w-6 h-6 text-gray-400"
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
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          // Show only online payment for users with 3 or fewer orders
                          <div className="space-y-2">
                            <div className="p-4 border border-rose-500 bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg ring-2 ring-rose-200">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div className="w-5 h-5 rounded-full border-2 border-rose-500 bg-rose-500 flex items-center justify-center">
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                  </div>
                                  <div>
                                    <h4 className="font-semibold text-gray-900">
                                      Pay Online
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                      UPI, Card, Net Banking
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                                    Secure
                                  </span>
                                  <svg
                                    className="w-6 h-6 text-gray-400"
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
                                </div>
                              </div>
                            </div>

                            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                              <div className="flex items-start gap-2">
                                <svg
                                  className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0"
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
                                  <p className="text-sm font-medium text-yellow-800">
                                    Cash on Delivery unavailable
                                  </p>
                                  <p className="text-xs text-yellow-700 mt-1">
                                    Complete {4 - userOrderCount} more order
                                    {4 - userOrderCount !== 1 ? "s" : ""} to
                                    unlock Cash on Delivery option.
                                    {userOrderCount === 0 &&
                                      " This is your first order with us!"}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                  {/* Place Order Button */}
                  {cart.length > 0 &&
                    user &&
                    selectedAddress &&
                    isOtpVerified && (
                      <button
                        onClick={createOrder}
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold text-base hover:from-rose-600 hover:to-pink-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {isLoading ? (
                          <>
                            <svg
                              className="animate-spin h-5 w-5"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                                className="opacity-25"
                              ></circle>
                              <path
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                className="opacity-75"
                              ></path>
                            </svg>
                            Placing Order...
                          </>
                        ) : (
                          <>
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
                                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                              />
                            </svg>
                            Place Order Now
                          </>
                        )}
                      </button>
                    )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

// VegNonVeg Component
const VegNonVeg = ({ vegNonVeg }: { vegNonVeg: boolean }) => {
  return (
    <div className="flex items-center justify-center">
      <div
        className={`h-4 w-4 rounded border-2 flex items-center justify-center ${
          vegNonVeg
            ? "border-green-600 bg-green-50"
            : "border-red-600 bg-red-50"
        }`}
      >
        <div
          className={`h-2 w-2 rounded-full ${
            vegNonVeg ? "bg-green-600" : "bg-red-600"
          }`}
        />
      </div>
    </div>
  );
};

export default UserInfoPage;
