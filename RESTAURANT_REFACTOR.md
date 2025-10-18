# Restaurant Cart & User Info Separation

## Changes Made

This refactor separates both the cart drawer and user information management functionality from the main restaurant page to create a cleaner, more focused user experience.

### New Files Created

- `src/app/user-info/page.tsx` - A comprehensive checkout page with user management, cart review, and order placement

### Modified Files

- `src/app/[id]/page.tsx` - Significantly simplified restaurant page focused only on menu browsing

## How It Works

### User Flow

1. **Restaurant Page**: User browses menu and adds items to cart
2. **Checkout Navigation**: When user clicks "View Cart" button, they are redirected to `/user-info` with cart data
3. **User Info & Checkout Page**: 
   - User enters mobile number and creates account if needed
   - User selects/adds delivery addresses
   - User reviews cart items and can modify quantities
   - User places order directly from this page
4. **Order Completion**: After successful order, user is redirected to home page
5. **Optional Return**: User can return to restaurant page to continue browsing (cart data persists)

### Technical Implementation

#### Navigation to User Info Page
```typescript
const navigateToUserInfo = () => {
  if (cart.length === 0) {
    toast.error("Please add items to cart first");
    return;
  }

  const cartData = encodeURIComponent(JSON.stringify(cart));
  const returnUrl = encodeURIComponent(window.location.pathname);
  window.location.href = `/user-info?restaurantId=${resId}&cartData=${cartData}&returnUrl=${returnUrl}`;
};
```

#### Return from User Info Page
```typescript
// On user-info page
const handleContinueToCart = () => {
  const userData = { user, selectedAddress, deliveryCharge };
  const encodedUserData = encodeURIComponent(JSON.stringify(userData));
  const backUrl = returnUrl || `/restaurant/${restaurantId}`;
  router.push(`${backUrl}?userData=${encodedUserData}`);
};

// On restaurant page
useEffect(() => {
  const userData = searchParams.get('userData');
  if (userData) {
    const parsedUserData = JSON.parse(decodeURIComponent(userData));
    setUser(parsedUserData.user);
    setSelectedAddress(parsedUserData.selectedAddress);
    setDeliveryCharge(parsedUserData.deliveryCharge || 0);
  }
}, [searchParams]);
```

### Benefits

1. **Dramatically Simplified Restaurant Page**: Reduced code complexity by ~1000+ lines
2. **Complete Checkout Experience**: Single page handles user management, cart review, and order placement
3. **Better Mobile Experience**: Optimized checkout flow for mobile devices
4. **Cleaner Separation of Concerns**: Restaurant page focuses on menu, checkout page handles transactions
5. **Improved Performance**: Restaurant page loads faster without heavy cart/user management code
6. **Enhanced UX**: Dedicated checkout environment reduces distractions during order placement

### URL Parameters

#### To User Info Page
- `restaurantId` - ID of the restaurant
- `cartData` - Encoded JSON of cart items
- `returnUrl` - URL to return to after user selection

#### Back to Restaurant Page
- `userData` - Encoded JSON containing user, selectedAddress, and deliveryCharge

### Components Included

- User contact input and validation
- User creation for new mobile numbers
- Address listing and selection
- Add new address form with zone/locality selection
- Delivery charge calculation
- Cart summary display

### Future Enhancements

1. Add user profile management
2. Support for multiple delivery addresses
3. Address validation with maps integration
4. Save user preferences
5. Order history access from user info page