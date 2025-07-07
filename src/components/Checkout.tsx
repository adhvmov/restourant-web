import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { ArrowLeft, CreditCard, DollarSign, MapPin } from 'lucide-react';
import { BRANCHES, APP_CONSTANTS, UI_TEXT, ICON_SIZES, APP_SETTINGS, FORM_CONFIG } from '../config/appConfig';

interface CheckoutProps {
  isOpen: boolean;
  onBack: () => void;
  onComplete: () => void;
}

type DeliveryMethod = 'delivery' | 'pickup';
type PaymentMethod = 'card' | 'paypal' | 'cash';
type AreaKey = keyof typeof APP_CONSTANTS.DELIVERY_FEES_BY_AREA;

interface CustomerInfo {
  name: string;
  phone: string;
  address?: string;
  location?: { lat: number; lng: number };
  branchId?: number;
  area?: AreaKey;
}

export const Checkout: React.FC<CheckoutProps> = ({ isOpen, onBack, onComplete }) => {
  const { cart, clearCart, setArea } = useCart();
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    name: '',
    phone: '',
    address: '',
    area: cart.selectedArea
  });
  const [selectedBranch, setSelectedBranch] = useState<number | null>(null);

  // Update area from cart when it changes
  useEffect(() => {
    setCustomerInfo(prev => ({ ...prev, area: cart.selectedArea }));
  }, [cart.selectedArea]);

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCustomerInfo(prev => ({
            ...prev,
            location: {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            }
          }));
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  const handleAreaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedArea = e.target.value as AreaKey;
    setCustomerInfo(prev => ({ ...prev, area: selectedArea }));
    setArea(selectedArea); // Update area in cart context
  };

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true);
    
    try {
      const orderData = {
        deliveryMethod,
        paymentMethod,
        customerInfo,
        items: cart.items,
        subtotal: cart.subtotal,
        deliveryFee: deliveryMethod === 'delivery' ? cart.deliveryFee : 0,
        total: deliveryMethod === 'delivery' ? cart.total : cart.subtotal,
        branchId: selectedBranch,
      };

      // Send data to your FastAPI server
      const response = await fetch('http://127.0.0.1:8000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.detail || 'Failed to place order');
      }

      const responseData = await response.json();
      console.log('Order submitted successfully:', responseData);

      setOrderSuccess(true);
      clearCart();
      
      setTimeout(() => {
        onComplete();
        setOrderSuccess(false);
        setIsPlacingOrder(false);
      }, 3000);
    } catch (error) {
      console.error('Error placing order:', error);
      setIsPlacingOrder(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className={`fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full p-6 text-center">
          <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-6">
            <svg className="w-12 h-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Successful!</h2>
          <p className="text-gray-600 mb-6">Your order has been placed successfully. You will receive a confirmation shortly.</p>
          <div className="animate-pulse text-sm text-gray-500">Redirecting...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="flex flex-col h-full">
        <div className="p-4 border-b border-gray-200 flex items-center">
          <button 
            className="w-10 h-10 flex items-center justify-center"
            onClick={onBack}
          >
            <ArrowLeft size={ICON_SIZES.LARGE} className="text-gray-800" />
          </button>
          <h2 className="text-xl font-bold text-gray-800 ml-4">Checkout</h2>
        </div>
        
        <div className="flex-grow overflow-auto p-4">
          {/* Delivery Method */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-3">Delivery Method</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center gap-4">
                <button
                  className={`flex-1 py-3 px-4 rounded-lg flex flex-col items-center justify-center gap-2 transition-all duration-300 ${
                    deliveryMethod === 'delivery' 
                      ? 'bg-primary text-white' 
                      : 'bg-white text-gray-700 border border-gray-200'
                  }`}
                  onClick={() => setDeliveryMethod('delivery')}
                >
                  <MapPin className="w-6 h-6" />
                  <span>{APP_SETTINGS.deliveryOptions.standard.name}</span>
                </button>
                <button
                  className={`flex-1 py-3 px-4 rounded-lg flex flex-col items-center justify-center gap-2 transition-all duration-300 ${
                    deliveryMethod === 'pickup' 
                      ? 'bg-primary text-white' 
                      : 'bg-white text-gray-700 border border-gray-200'
                  }`}
                  onClick={() => setDeliveryMethod('pickup')}
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span>{APP_SETTINGS.deliveryOptions.pickup.name}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-3">Customer Information</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder={FORM_CONFIG.PLACEHOLDERS.NAME}
                className="w-full p-3 border border-gray-200 rounded-lg"
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo(prev => ({ ...prev, name: e.target.value }))}
              />
              <input
                type="tel"
                placeholder={FORM_CONFIG.PLACEHOLDERS.PHONE}
                className="w-full p-3 border border-gray-200 rounded-lg"
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo(prev => ({ ...prev, phone: e.target.value }))}
              />
            </div>
          </div>
          
          {/* Delivery Address or Pickup Location */}
          {deliveryMethod === 'delivery' ? (
            <div className="mb-6 animate-fadeIn">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Delivery Address</h3>
              <div className="space-y-4">
                <textarea
                  placeholder={FORM_CONFIG.PLACEHOLDERS.ADDRESS}
                  className="w-full p-3 border border-gray-200 rounded-lg"
                  rows={3}
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, address: e.target.value }))}
                />
                
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Select Delivery Area
                  </label>
                  <select
                    className="w-full p-3 border border-gray-200 rounded-lg bg-white"
                    value={customerInfo.area}
                    onChange={handleAreaChange}
                  >
                    {Object.entries(APP_CONSTANTS.DELIVERY_FEES_BY_AREA).map(([area, fee]) => (
                      <option key={area} value={area}>
                        {area} - Delivery Fee: ${fee}
                      </option>
                    ))}
                  </select>
                </div>
                
                <button
                  className="w-full bg-gray-100 text-gray-700 p-3 rounded-lg flex items-center justify-center gap-2"
                  onClick={handleGetLocation}
                >
                  <MapPin className="w-5 h-5" />
                  Get Current Location
                </button>
              </div>
            </div>
          ) : (
            <div className="mb-6 animate-fadeIn">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Pickup Location</h3>
              <div className="space-y-4">
                {BRANCHES.map(branch => (
                  <div
                    key={branch.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all duration-300 ${
                      selectedBranch === branch.id
                        ? 'border-primary bg-primary bg-opacity-5'
                        : 'border-gray-200 bg-white'
                    }`}
                    onClick={() => setSelectedBranch(branch.id)}
                  >
                    <h4 className="font-medium text-gray-800">{branch.name}</h4>
                    <p className="text-sm text-gray-600">{branch.address}</p>
                    <p className="text-sm text-gray-600">{branch.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Payment Method */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-3">Payment Method</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              {APP_SETTINGS.paymentMethods.includes('Credit Card') && (
                <div className="flex items-center mb-4">
                  <input 
                    type="radio" 
                    name="payment" 
                    id="card" 
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="custom-checkbox" 
                  />
                  <label htmlFor="card" className="ml-3 flex items-center">
                    <CreditCard className="text-blue-500 w-6 h-6 mr-2" />
                    <span className="font-medium text-gray-800">Credit/Debit Card</span>
                  </label>
                </div>
              )}

              {APP_SETTINGS.paymentMethods.includes('PayPal') && (
                <div className="flex items-center mb-4">
                  <input 
                    type="radio" 
                    name="payment" 
                    id="paypal" 
                    checked={paymentMethod === 'paypal'}
                    onChange={() => setPaymentMethod('paypal')}
                    className="custom-checkbox" 
                  />
                  <label htmlFor="paypal" className="ml-3 flex items-center">
                    <svg className="text-blue-600 w-6 h-6 mr-2" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M9.7,6C10.4,6,13,6,13,6c3,0,5.2,0.7,5.2,3.3c0,2.2-1.8,3.4-3.9,3.4h-2c-0.3,0-0.6,0.2-0.6,0.6v3.3
                      c0,0.3-0.3,0.6-0.6,0.6H9.7c-0.3,0-0.6-0.2-0.6-0.5V6.6C9.1,6.2,9.4,6,9.7,6L9.7,6z M11.9,8c-0.2,0-0.4,0.2-0.4,0.4v1.4
                      c0,0.3,0.2,0.4,0.4,0.4h0.9c0.5,0,1-0.4,1-1C13.8,8.4,13,8,11.9,8L11.9,8z M19.9,9.8c-0.8,5.5-2,7.5-5,9.4
                      c-0.9,0.5-2,0.9-3.2,0.9h-0.5c-0.4,0-0.6-0.3-0.6-0.6v-0.9c0-0.3,0.3-0.6,0.6-0.6h0.6c0.6,0,1-0.1,1.5-0.3c0.4-0.2,0.6-0.4,0.8-0.8
                      c0.1-0.5,0.1-0.9,0-1.4c-0.9,0-1.7-0.2-2.2-0.5c-1.3-0.9-1.9-2.4-1.9-4.2c0-1.4,0.5-2.6,1.4-3.5C12.7,6.4,13.9,6,15.3,6h4
                      c0.3,0,0.6,0.3,0.6,0.6V9.8z"/>
                    </svg>
                    <span className="font-medium text-gray-800">PayPal</span>
                  </label>
                </div>
              )}
              
              {APP_SETTINGS.paymentMethods.includes('Cash on Delivery') && (
                <div className="flex items-center">
                  <input 
                    type="radio" 
                    name="payment" 
                    id="cash" 
                    checked={paymentMethod === 'cash'}
                    onChange={() => setPaymentMethod('cash')}
                    className="custom-checkbox" 
                  />
                  <label htmlFor="cash" className="ml-3 flex items-center">
                    <DollarSign className="text-green-500 w-6 h-6 mr-2" />
                    <span className="font-medium text-gray-800">Cash on Delivery</span>
                  </label>
                </div>
              )}
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-3">Order Summary</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between py-2">
                <span className="text-gray-600">{UI_TEXT.SUBTOTAL}</span>
                <span className="font-medium">${cart.subtotal.toFixed(2)}</span>
              </div>
              {deliveryMethod === 'delivery' && (
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">{UI_TEXT.DELIVERY_FEE}</span>
                  <span className="font-medium">${cart.deliveryFee.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between py-2 font-bold">
                <span>{UI_TEXT.TOTAL}</span>
                <span>${(deliveryMethod === 'delivery' ? cart.total : cart.subtotal).toFixed(2)}</span>
              </div>
            </div>
          </div>
          
          {/* Place Order Button */}
          <button
            className="w-full bg-primary text-white py-3 rounded-lg font-medium disabled:bg-gray-300 disabled:cursor-not-allowed"
            onClick={handlePlaceOrder}
            disabled={
              isPlacingOrder || 
              !customerInfo.name || 
              !customerInfo.phone || 
              (deliveryMethod === 'delivery' && !customerInfo.address) ||
              (deliveryMethod === 'pickup' && selectedBranch === null)
            }
          >
            {isPlacingOrder ? 'Processing...' : UI_TEXT.ORDER_NOW}
          </button>
        </div>
      </div>
    </div>
  );
};