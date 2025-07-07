import React, { useState, useEffect } from 'react';
import { MenuItem, Category } from '../types';
import { MenuItemCard } from '../components/MenuItemCard';
import { fetchCategories, fetchMenuItems } from '../services/api';
import { Loader } from '../components/Loader';
import { Search, Filter } from 'lucide-react';
import { FilterModal, FilterOptions } from '../components/FilterModal';
import { UI_TEXT, APP_CONSTANTS } from '../config/appConfig';

export const Menu: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    priceRange: [0, APP_CONSTANTS.MAX_PRICE_FILTER],
    minRating: 0
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [categoriesData, menuItemsData] = await Promise.all([
          fetchCategories(),
          fetchMenuItems()
        ]);
        setCategories(categoriesData);
        setMenuItems(menuItemsData);
        setFilteredItems(menuItemsData);
        setLoading(false);
      } catch (error) {
        console.error('Error loading menu data:', error);
        setLoading(false);
      }
    };
    
    loadData();
  }, []);

  useEffect(() => {
    // Filter items based on active category, search term, price and rating
    let filtered = [...menuItems];
    
    if (activeCategory !== 'all') {
      filtered = filtered.filter(item => 
        item.categories.includes(activeCategory)
      );
    }
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(term) || 
        item.description.toLowerCase().includes(term)
      );
    }

    // Apply price range filter
    filtered = filtered.filter(item => 
      item.price >= filterOptions.priceRange[0] && 
      item.price <= filterOptions.priceRange[1]
    );

    // Apply rating filter
    filtered = filtered.filter(item => 
      item.rating >= filterOptions.minRating
    );
    
    setFilteredItems(filtered);
  }, [activeCategory, searchTerm, menuItems, filterOptions]);

  const handleApplyFilters = (filters: FilterOptions) => {
    setFilterOptions(filters);
  };

  // Group items by category for display
  const groupedItems = filteredItems.reduce((acc, item) => {
    const primaryCategory = item.categories[0];
    if (!acc[primaryCategory]) {
      acc[primaryCategory] = [];
    }
    acc[primaryCategory].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  const categoryMap = categories.reduce((acc, cat) => {
    acc[cat.id] = cat.name;
    return acc;
  }, {} as Record<string, string>);

  const resetFilters = () => {
    setActiveCategory('all');
    setSearchTerm('');
    setFilterOptions({
      priceRange: [0, APP_CONSTANTS.MAX_PRICE_FILTER],
      minRating: 0
    });
  };

  return (
    <div className="container mx-auto px-4">
      {/* Search Bar */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder={UI_TEXT.SEARCH_PLACEHOLDER}
              className="w-full py-3 pl-10 pr-4 bg-white border-none rounded-lg shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center text-gray-400">
              <Search size={18} />
            </div>
          </div>
          <button 
            className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center !rounded-button"
            onClick={() => setFilterModalOpen(true)}
          >
            <Filter size={18} className="text-gray-700" />
          </button>
        </div>
      </div>

      {/* Active filters display */}
      {(filterOptions.priceRange[0] > 0 || 
        filterOptions.priceRange[1] < APP_CONSTANTS.MAX_PRICE_FILTER || 
        filterOptions.minRating > 0) && (
        <div className="mb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-gray-600">{UI_TEXT.ACTIVE_FILTERS}</span>
            {filterOptions.priceRange[0] > 0 || filterOptions.priceRange[1] < APP_CONSTANTS.MAX_PRICE_FILTER && (
              <span className="bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded-full">
                {UI_TEXT.PRICE_FILTER_LABEL} ${filterOptions.priceRange[0]} - ${filterOptions.priceRange[1]}
              </span>
            )}
            {filterOptions.minRating > 0 && (
              <span className="bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded-full">
                {UI_TEXT.MIN_RATING_FILTER_LABEL} {filterOptions.minRating}
              </span>
            )}
            <button 
              className="text-xs text-primary underline"
              onClick={resetFilters}
            >
              {UI_TEXT.CLEAR_ALL}
            </button>
          </div>
        </div>
      )}

      {/* Filter Chips */}
      <div className="mb-6">
        <div className="flex overflow-x-auto gap-3 pb-2 no-scrollbar">
          {categories.map((category) => (
            <button 
              key={category.id}
              className={`${category.id === activeCategory ? 'bg-primary text-white' : 'bg-white text-gray-700 border border-gray-200'} 
              px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Sections */}
      {loading ? (
        <Loader />
      ) : (
        <>
          {Object.keys(groupedItems).length > 0 ? (
            Object.entries(groupedItems).map(([categoryId, items]) => (
              <div key={categoryId} className="mb-8">
                <div className="flex justify-between items-center mb-4 cursor-pointer">
                  <h2 className="text-xl font-bold text-gray-800">
                    {categoryMap[categoryId] || categoryId} ({items.length})
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((item) => (
                    <MenuItemCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">{UI_TEXT.NO_ITEMS_FOUND}</p>
              <button 
                className="mt-4 bg-primary text-white px-6 py-2 rounded-button font-medium"
                onClick={resetFilters}
              >
                {UI_TEXT.CLEAR_FILTERS}
              </button>
            </div>
          )}
        </>
      )}

      <FilterModal 
        isOpen={filterModalOpen} 
        onClose={() => setFilterModalOpen(false)} 
        onApplyFilters={handleApplyFilters}
        currentFilters={filterOptions}
      />
    </div>
  );
};