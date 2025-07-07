import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Minus, Plus, ArrowLeft, Trash2 } from 'lucide-react';
import { Checkout } from './Checkout';
import { UI_TEXT, ICON_SIZES, APP_CONSTANTS } from '../config/appConfig';

type AreaKey = keyof typeof APP_CONSTANTS.DELIVERY_FEES_BY_AREA;

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Cart: React.FC<CartProps> = ({ isOpen, onClose }) => {
  const { cart, updateQuantity, removeItem, setArea } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const handleAreaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setArea(e.target.value as AreaKey);
  };

  return (
    <>
      <div 
        className={`fixed inset-0 z-50 bg-black bg-opacity-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      ></div>
      
      <div 
        className={`fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-gray-200 flex items-center">
            <button 
              className="w-10 h-10 flex items-center justify-center"
              onClick={onClose}
            >
              <ArrowLeft size={ICON_SIZES.LARGE} className="text-gray-800" />
            </button>
            <h2 className="text-xl font-bold text-gray-800 ml-4">{UI_TEXT.CART_TITLE}</h2>
          </div>
          
          <div className="flex-grow overflow-auto p-4">
            {cart.items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <p className="text-gray-600 text-lg mb-2">{UI_TEXT.CART_EMPTY}</p>
                <p className="text-gray-500 text-center mb-6">{UI_TEXT.CART_EMPTY_MESSAGE}</p>
                <button 
                  className="bg-primary text-white px-6 py-2 rounded-button font-medium"
                  onClick={onClose}
                >
                  {UI_TEXT.BROWSE_MENU}
                </button>
              </div>
            ) : (
              <>
                {cart.items.map((item) => (
                  <div key={item.id} className="flex items-center py-4 border-b border-gray-100 animate-fadeIn">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-20 h-20 object-cover rounded-lg object-top"
                    />
                    <div className="ml-4 flex-grow">
                      <h3 className="font-medium text-gray-800">{item.name}</h3>
                      <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                      <button 
                        className="mt-1 flex items-center text-sm text-red-500 hover:text-red-700"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 size={ICON_SIZES.SMALL} className="mr-1" />
                        {UI_TEXT.REMOVE}
                      </button>
                    </div>
                    <div className="flex items-center border border-gray-200 rounded-lg">
                      <button 
                        className="w-8 h-8 flex items-center justify-center text-gray-500"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus size={ICON_SIZES.SMALL} />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button 
                        className="w-8 h-8 flex items-center justify-center text-gray-500"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus size={ICON_SIZES.SMALL} />
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
          
          {cart.items.length > 0 && (
            <div className="p-4 border-t border-gray-200">
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Delivery Area
                </label>
                <select
                  className="w-full p-2 border border-gray-200 rounded-lg bg-white mb-3"
                  value={cart.selectedArea}
                  onChange={handleAreaChange}
                >
                  {Object.entries(APP_CONSTANTS.DELIVERY_FEES_BY_AREA).map(([area, fee]) => (
                    <option key={area} value={area}>
                      {area} - Delivery Fee: ${fee}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">{UI_TEXT.SUBTOTAL}</span>
                <span className="font-medium">${cart.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">{UI_TEXT.DELIVERY_FEE}</span>
                <span className="font-medium">${cart.deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-4">
                <span className="text-gray-800 font-bold">{UI_TEXT.TOTAL}</span>
                <span className="text-gray-800 font-bold">${cart.total.toFixed(2)}</span>
              </div>
              <button 
                className="w-full bg-primary text-white py-3 rounded-button font-medium hover:bg-gray-800 transition duration-300 whitespace-nowrap"
                onClick={() => setCheckoutOpen(true)}
              >
                {UI_TEXT.PROCEED_TO_CHECKOUT}
              </button>
            </div>
          )}
        </div>
      </div>
      
      <Checkout 
        isOpen={checkoutOpen} 
        onBack={() => setCheckoutOpen(false)} 
        onComplete={() => {
          setCheckoutOpen(false);
          onClose();
        }} 
      />
    </>
  );
};