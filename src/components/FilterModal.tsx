import React, { useState } from 'react';
import { X } from 'lucide-react';
import { UI_TEXT, APP_CONSTANTS, ICON_SIZES } from '../config/appConfig';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters: (filters: FilterOptions) => void;
  currentFilters: FilterOptions;
}

export interface FilterOptions {
  priceRange: [number, number];
  minRating: number;
}

export const FilterModal: React.FC<FilterModalProps> = ({ 
  isOpen, 
  onClose, 
  onApplyFilters,
  currentFilters 
}) => {
  const [priceRange, setPriceRange] = useState<[number, number]>(currentFilters.priceRange);
  const [minRating, setMinRating] = useState<number>(currentFilters.minRating);

  const handleApply = () => {
    onApplyFilters({
      priceRange,
      minRating
    });
    onClose();
  };

  const handleReset = () => {
    setPriceRange([0, APP_CONSTANTS.MAX_PRICE_FILTER]);
    setMinRating(0);
  };

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 z-50 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>
      
      <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-white shadow-xl overflow-auto">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">{UI_TEXT.FILTERS_TITLE}</h2>
          <button onClick={onClose} className="p-2">
            <X size={ICON_SIZES.LARGE} className="text-gray-600" />
          </button>
        </div>
        
        <div className="p-6">
          {/* Price Range Filter */}
          <div className="mb-8">
            <h3 className="text-lg font-medium text-gray-800 mb-4">{UI_TEXT.PRICE_RANGE}</h3>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">${priceRange[0]}</span>
              <span className="text-gray-600">${priceRange[1]}</span>
            </div>
            <input
              type="range"
              min="0"
              max={APP_CONSTANTS.MAX_PRICE_FILTER}
              step="5"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">{UI_TEXT.MIN_PRICE}</label>
                <input
                  type="number"
                  min="0"
                  max={priceRange[1]}
                  value={priceRange[0]}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    if (val >= 0 && val <= priceRange[1]) {
                      setPriceRange([val, priceRange[1]]);
                    }
                  }}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">{UI_TEXT.MAX_PRICE}</label>
                <input
                  type="number"
                  min={priceRange[0]}
                  max={APP_CONSTANTS.MAX_PRICE_FILTER}
                  value={priceRange[1]}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    if (val >= priceRange[0] && val <= APP_CONSTANTS.MAX_PRICE_FILTER) {
                      setPriceRange([priceRange[0], val]);
                    }
                  }}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>
          
          {/* Rating Filter */}
          <div className="mb-8">
            <h3 className="text-lg font-medium text-gray-800 mb-4">{UI_TEXT.RATING}</h3>
            <div className="mb-2">
              <span className="text-gray-600">{UI_TEXT.MINIMUM_RATING} {minRating} {UI_TEXT.STARS}</span>
            </div>
            <input
              type="range"
              min="0"
              max="5"
              step="0.5"
              value={minRating}
              onChange={(e) => setMinRating(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between mt-2">
              <span className="text-sm text-gray-500">0</span>
              <span className="text-sm text-gray-500">5</span>
            </div>
          </div>
          
          {/* Action buttons */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={handleReset}
              className="flex-1 py-3 border border-gray-300 rounded-button font-medium text-gray-700 hover:bg-gray-50"
            >
              {UI_TEXT.RESET}
            </button>
            <button
              onClick={handleApply}
              className="flex-1 py-3 bg-primary text-white rounded-button font-medium hover:bg-gray-800"
            >
              {UI_TEXT.APPLY_FILTERS}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}; 