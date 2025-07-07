// Application-wide configuration

import { Category } from '../types';

// API Config
export const API_CONFIG = {
  BASE_URL: 'https://sowsateilit/api/restaurant/',
  TIMEOUT: 8000,
  RETRY_ATTEMPTS: 3,
  MOCK_DELAY: 800
};

// App Constants
export const APP_CONSTANTS = {
  DELIVERY_FEE: 2.50,
  MAX_PRICE_FILTER: 50,
  DEFAULT_PAGE_SIZE: 10,
  MIN_ORDER_VALUE_FOR_FREE_DELIVERY: 25,
  DELIVERY_FEES_BY_AREA: {
    'Cairo': 10,
    'Alexandria': 10,
    'Monufia': 10,
    'Giza': 15,
    'Luxor': 40,
    'Aswan': 45,
    'Sharm El Sheikh': 50,
    'Hurghada': 45,
    'Port Said': 35,
    'Suez': 25
  }
};

// Branches
export const BRANCHES = [
  {
    id: 1,
    name: 'Downtown Branch',
    address: '123 Main Street, New York, NY 10001',
    phone: '(212) 555-0123',
    location: { lat: 40.7128, lng: -74.0060 }
  },
  {
    id: 2,
    name: 'Midtown Branch',
    address: '456 Park Avenue, New York, NY 10022',
    phone: '(212) 555-0124',
    location: { lat: 40.7549, lng: -73.9840 }
  },
 
];

// Status Codes
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  READY: 'ready',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
} as const;

// UI Text strings
export const UI_TEXT = {
  // Header
  SPECIAL_OFFERS_TITLE: 'Special Offers',
  LIMITED_TIME: 'Limited time',
  TODAY_ONLY: 'Today only',
  
  // Navigation
  BROWSE_MENU: 'Browse Menu',
  
  // Cart
  CART_TITLE: 'Your Cart',
  CART_EMPTY: 'Your cart is empty',
  CART_EMPTY_MESSAGE: 'Add items from the menu to get started',
  REMOVE: 'Remove',
  SUBTOTAL: 'Subtotal',
  DELIVERY_FEE: 'Delivery Fee',
  TOTAL: 'Total',
  PROCEED_TO_CHECKOUT: 'Proceed to Checkout',
  COPY_CODE: 'Copy Code',
  ORDER_NOW: 'Order Now',
  
  // Menu
  SEARCH_PLACEHOLDER: 'Search for food...',
  NO_ITEMS_FOUND: 'No items found matching your criteria',
  CLEAR_FILTERS: 'Clear filters',
  ACTIVE_FILTERS: 'Active filters:',
  PRICE_FILTER_LABEL: 'Price:',
  MIN_RATING_FILTER_LABEL: 'Min rating:',
  CLEAR_ALL: 'Clear all',
  
  // Filter Modal
  FILTERS_TITLE: 'Filters',
  PRICE_RANGE: 'Price Range',
  MIN_PRICE: 'Min Price',
  MAX_PRICE: 'Max Price',
  RATING: 'Rating',
  MINIMUM_RATING: 'Minimum rating:',
  STARS: 'stars',
  RESET: 'Reset',
  APPLY_FILTERS: 'Apply Filters'
};

// Categories
export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All' },
  { id: 'breakfast', name: 'Breakfast' },
  { id: 'lunch', name: 'Lunch' },
  { id: 'dinner', name: 'Dinner' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'drinks', name: 'Drinks' },
];

// Advertisements
export const ADVERTISEMENTS = [
  {
    id: 'ad1',
    title: 'Weekend Special: 20% OFF',
    description: 'Get 20% off on all main courses this weekend. Use code WEEKEND20 at checkout.',
    type: 'promotion',
    code: 'WEEKEND20',
    expires: '2023-12-31',
    badge: 'New',
    badgeColor: 'red',
    background: 'from-orange-50 to-red-50',
    borderColor: 'border-orange-100'
  },
  {
    id: 'ad2',
    title: 'Free Delivery',
    description: 'Enjoy free delivery on all orders above $25 today. No code required!',
    type: 'free-delivery',
    minAmount: 25,
    expires: '2023-12-31',
    badge: 'Featured',
    badgeColor: 'blue',
    background: 'from-blue-50 to-indigo-50',
    borderColor: 'border-blue-100'
  }
];

// Layout Constants
export const LAYOUT = {
  HEADER_HEIGHT: '64px',
  SIDEBAR_WIDTH: '96px',
  SIDEBAR_WIDTH_TABLET: '256px',
  MAX_CONTENT_WIDTH: '1200px',
  CONTAINER_PADDING: '16px',
  CARD_BORDER_RADIUS: '8px',
  BUTTON_BORDER_RADIUS: '8px',
  FILTER_ITEM_HEIGHT: '40px',
  MOBILE_BREAKPOINT: '640px',
  TABLET_BREAKPOINT: '768px',
  DESKTOP_BREAKPOINT: '1024px',
  GRID_GAP: '24px',
  ANIMATION_DURATION: '300ms',
  ITEM_IMAGE_HEIGHT: '160px',
  NOTIFICATION_DISMISS_TIME: 3000,
  CART_SIDEBAR_WIDTH: '384px',
  Z_INDEX: {
    HEADER: 50,
    MODAL: 50,
    DRAWER: 50,
    BACKDROP: 40,
    DROPDOWN: 30,
    STICKY: 20,
    DEFAULT: 1,
    BELOW: -1
  }
};

// Form Config
export const FORM_CONFIG = {
  INPUT_VALIDATION: {
    NAME_MIN_LENGTH: 2,
    NAME_MAX_LENGTH: 50,
    ADDRESS_MIN_LENGTH: 5,
    ADDRESS_MAX_LENGTH: 200,
    PHONE_PATTERN: '^[+]?[(]?[0-9]{3}[)]?[-\\s.]?[0-9]{3}[-\\s.]?[0-9]{4,6}$',
    EMAIL_PATTERN: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
    CREDIT_CARD_PATTERN: '^[0-9]{16}$',
    EXPIRY_DATE_PATTERN: '^(0[1-9]|1[0-2])\\/([0-9]{2})$',
    CVC_PATTERN: '^[0-9]{3,4}$'
  },
  PLACEHOLDERS: {
    NAME: 'Full Name',
    EMAIL: 'Email Address',
    PHONE: 'Phone Number',
    ADDRESS: 'Delivery Address',
    CREDIT_CARD: 'Card Number',
    EXPIRY_DATE: 'MM/YY',
    CVC: 'CVC'
  },
  ERROR_MESSAGES: {
    REQUIRED: 'This field is required',
    INVALID_EMAIL: 'Please enter a valid email address',
    INVALID_PHONE: 'Please enter a valid phone number',
    INVALID_CREDIT_CARD: 'Please enter a valid 16-digit card number',
    INVALID_EXPIRY: 'Please enter a valid expiry date (MM/YY)',
    INVALID_CVC: 'Please enter a valid CVC/CVV code'
  }
};

// Icon sizes
export const ICON_SIZES = {
  SMALL: 16,
  MEDIUM: 20,
  LARGE: 24,
  EXTRA_LARGE: 32
};

// Theme Configuration
export const THEME_CONFIG = {
  colors: {
    primary: '#ff4400',
    secondary: '#22cc88',
    accent: '#ff9900',
    background: '#ffffff',
    text: '#333333',
    gray: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
      600: '#4b5563',
      700: '#374151',
      800: '#1f2937',
      900: '#111827'
    },
    error: '#ef4444',
    success: '#22c55e',
    warning: '#f59e0b',
    info: '#3b82f6'
  },
  fonts: {
    heading: "'Pacifico', cursive",
    body: "'Inter', sans-serif"
  },
  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem'
  },
  fontWeights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
  }
};

// App Settings
export const APP_SETTINGS = {
  name: 'foodie',
  slogan: 'Delicious food delivered',
  currency: 'USD',
  defaultLanguage: 'en',
  supportedLanguages: ['en', 'es', 'fr'],
  contactEmail: 'support@foodie.com',
  contactPhone: '+1 (555) 123-4567',
  socialMedia: {
    facebook: 'https://facebook.com/foodie',
    instagram: 'https://instagram.com/foodie',
    twitter: 'https://twitter.com/foodie'
  },
  businessHours: {
    monday: '9:00 AM - 10:00 PM',
    tuesday: '9:00 AM - 10:00 PM',
    wednesday: '9:00 AM - 10:00 PM',
    thursday: '9:00 AM - 10:00 PM',
    friday: '9:00 AM - 11:00 PM',
    saturday: '10:00 AM - 11:00 PM',
    sunday: '10:00 AM - 9:00 PM',
  },
  deliveryOptions: {
    standard: {
      name: 'Delivery',
      time: '30-45 min',
      fee: 2.50
    },
    express: {
      name: 'Express Delivery',
      time: '15-25 min',
      fee: 4.99
    },
    pickup: {
      name: 'Pickup',
      time: '15 min',
      fee: 0
    }
  },
  paymentMethods: ['Credit Card', 'PayPal', 'Cash on Delivery']
};

// Restaurant Information
export const RESTAURANT_INFO = {
  name: 'Culinary Cloud Cafe',
  about: {
    heading: 'About Our Restaurant',
    description: [
      'At Culinary Cloud Cafe, we believe in serving delicious food made from the freshest ingredients. Our chefs are passionate about creating extraordinary culinary experiences that delight your taste buds.',
      'We source our ingredients from local farmers and suppliers to ensure the highest quality and to support our community. From farm to table, we take pride in every dish we serve.'
    ]
  },
  stats: {
    experience: {
      value: 15,
      label: 'Years of Experience'
    },
    menuItems: {
      value: 50,
      label: 'Menu Items'
    },
    customers: {
      value: 5000,
      label: 'Happy Customers'
    },
    chefs: {
      value: 2,
      label: 'Branches'
    }
  }
};

// Feature Flags
export const FEATURE_FLAGS = {
  ENABLE_REVIEWS: true,
  ENABLE_FAVORITES: true,
  ENABLE_PROMOTIONS: true,
  ENABLE_LOCATION_SERVICES: true,
  ENABLE_ORDER_TRACKING: true,
  ENABLE_SOCIAL_SHARING: true,
  ENABLE_GUEST_CHECKOUT: true,
  ENABLE_DARK_MODE: false
};

// Footer Configuration
export const FOOTER_CONFIG = {
  copyright: {
    text: "All rights reserved",
    showYear: true
  },
  maker: {
    name: "Webify",
    url: "https://webify.com",
    show: true
  },
  socialLinks: {
    facebook: "https://facebook.com/foodie",
    twitter: "https://twitter.com/foodie",
    instagram: "https://instagram.com/foodie",
    whatsapp: "https://wa.me/1234567890",
    phone: "+1234567890"
  },
  showAppName: true
};

// Export everything from one place
export default {
  API_CONFIG,
  APP_CONSTANTS,
  BRANCHES,
  ORDER_STATUS,
  UI_TEXT,
  CATEGORIES,
  ADVERTISEMENTS,
  LAYOUT,
  FORM_CONFIG,
  ICON_SIZES,
  THEME_CONFIG,
  APP_SETTINGS,
  RESTAURANT_INFO,
  FEATURE_FLAGS,
  FOOTER_CONFIG
}; 