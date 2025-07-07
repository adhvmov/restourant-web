import React, { useState, useEffect } from 'react';
import { MenuItem } from '../types';
import { MenuItemCard } from '../components/MenuItemCard';
import { fetchFeaturedItems, fetchPopularItems } from '../services/api';
import { Loader } from '../components/Loader';
import { RESTAURANT_INFO } from '../config/appConfig';
import { Footer } from '../components/Footer';

interface HomeProps {
  onNavigate?: (page: 'home' | 'menu' | 'favorites') => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [featuredItems, setFeaturedItems] = useState<MenuItem[]>([]);
  const [popularItems, setPopularItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState({
    featured: true,
    popular: true
  });
  const [activeSlide, setActiveSlide] = useState(0);

  // Carousel slides data
  const carouselSlides = [
    {
      id: 1,
      title: "Delicious Food Delivered to Your Door",
      description: "Order your favorite meals from our restaurant and enjoy them in the comfort of your home.",
      image: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Featured Dish",
      primaryButton: "Order Now",
      primaryAction: () => onNavigate && onNavigate('menu'),
      gradient: "from-amber-50 to-orange-100"
    },
    {
      id: 2,
      title: "Fresh & Healthy Options",
      description: "Discover our selection of nutritious meals made with fresh, locally-sourced ingredients.",
      image: "https://images.pexels.com/photos/1211887/pexels-photo-1211887.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Healthy Food",
      primaryButton: "Explore Menu",
      primaryAction: () => onNavigate && onNavigate('menu'),
      gradient: "from-blue-50 to-blue-100"
    },
    {
      id: 3,
      title: "Special Offers & Deals",
      description: "Take advantage of our weekly specials and exclusive deals on your favorite meals.",
      image: "https://images.pexels.com/photos/2664216/pexels-photo-2664216.jpeg?auto=compress&cs=tinysrgb&w=800",
      alt: "Special Offers",
      primaryButton: "See Deals",
      primaryAction: () => onNavigate && onNavigate('menu'),
      gradient: "from-green-50 to-emerald-100"
    }
  ];

  // Handle carousel navigation
  const goToNextSlide = () => {
    setActiveSlide((current) => (current + 1) % carouselSlides.length);
  };

  const goToPrevSlide = () => {
    setActiveSlide((current) => (current === 0 ? carouselSlides.length - 1 : current - 1));
  };

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      goToNextSlide();
    }, 7000);
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Fetch featured items
        setLoading(prev => ({ ...prev, featured: true }));
        const featuredData = await fetchFeaturedItems();
        setFeaturedItems(featuredData);
        setLoading(prev => ({ ...prev, featured: false }));
        
        // Fetch popular items
        setLoading(prev => ({ ...prev, popular: true }));
        const popularData = await fetchPopularItems();
        setPopularItems(popularData);
        setLoading(prev => ({ ...prev, popular: false }));
      } catch (error) {
        console.error('Error loading home data:', error);
        setLoading({ featured: false, popular: false });
      }
    };
    
    loadData();
  }, []);

  return (
    <>
      <div>
        {/* Hero Carousel */}
        <div className="relative overflow-hidden mb-8">
          <div className="container mx-auto px-4">
            <div className="relative rounded-2xl overflow-hidden">
              {/* Carousel slides */}
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${activeSlide * 100}%)` }}
              >
                {carouselSlides.map((slide) => (
                  <div key={slide.id} className="min-w-full w-full flex-shrink-0">
                    <div className={`relative bg-gradient-to-r ${slide.gradient} rounded-2xl overflow-hidden`}>
                      <div className="flex flex-col md:flex-row items-center p-6 md:p-10">
                        <div className="md:w-1/2 mb-6 md:mb-0">
                          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{slide.title}</h1>
                          <p className="text-gray-600 mb-6">{slide.description}</p>
                          <div className="flex space-x-4">
                            <button 
                              className="bg-primary text-white px-6 py-3 rounded-button font-medium hover:bg-gray-800 transition-colors duration-300 whitespace-nowrap"
                              onClick={slide.primaryAction}
                            >
                              {slide.primaryButton}
                            </button>
                            <button 
                              className="bg-white border border-primary text-primary px-6 py-3 rounded-button font-medium hover:bg-gray-100 transition-colors duration-300 whitespace-nowrap"
                              onClick={() => onNavigate && onNavigate('favorites')}
                            >
                              Favorites
                            </button>
                          </div>
                        </div>
                        <div className="md:w-1/2 flex justify-center">
                          <img 
                            src={slide.image}
                            alt={slide.alt}
                            className="rounded-xl object-cover h-64 md:h-80 w-full object-center transform transition-transform duration-700 hover:scale-105"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Navigation buttons */}
              <button 
                onClick={goToPrevSlide}
                className="absolute -left-8 top-1/2 -translate-y-1/2 text-black opacity-60 hover:opacity-100 p-4 z-10 transition-all duration-300"
                aria-label="Previous slide"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button 
                onClick={goToNextSlide}
                className="absolute -right-8 top-1/2 -translate-y-1/2 text-black opacity-60 hover:opacity-100 p-4 z-10 transition-all duration-300"
                aria-label="Next slide"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
              
              {/* Indicators */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                {carouselSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveSlide(index)}
                    className={`h-2 w-2 rounded-full transition-all duration-300 ${index === activeSlide ? 'bg-primary w-4' : 'bg-gray-300'}`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Best Sellers */}
        <div className="container mx-auto px-4 mb-8 mt-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Best Sellers</h2>
          {loading.featured ? (
            <Loader />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredItems.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Popular Dishes */}
        <div className="container mx-auto px-4 mb-8 mt-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Popular Dishes</h2>
          {loading.popular ? (
            <Loader />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularItems.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Our Story Section - Redesigned */}
        <div className="container mx-auto px-4 py-16 my-16 bg-[#faf7f2] rounded-xl">
          <div className="flex flex-col md:flex-row items-center max-w-6xl mx-auto">
            {/* Left Side - Images */}
            <div className="md:w-1/2 mb-12 md:mb-0 md:pr-12 relative">
              <div className="relative">
                {/* Established badge */}
                <div className="absolute -left-6 -top-6 z-10 bg-[#e17055] text-white py-3 px-6 rounded-tl-lg rounded-br-lg shadow-md">
                  <div className="text-sm font-medium">Established</div>
                  <div className="text-3xl font-bold">2018</div>
                </div>

                {/* Main image */}
                <div className="rounded-lg overflow-hidden shadow-xl mb-8">
                  <img 
                    src="https://images.pexels.com/photos/2544829/pexels-photo-2544829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="Chef cooking" 
                    className="w-full h-[28rem] object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                {/* Secondary image - smaller and offset */}
                <div className="absolute bottom-0 right-0 w-72 h-72 overflow-hidden rounded-lg shadow-xl transform translate-x-8 translate-y-8">
                  <img 
                    src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="Food preparation" 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="md:w-1/2 md:pl-12">
              <h5 className="text-[#e17055] font-medium text-lg mb-3">{RESTAURANT_INFO.about.heading}</h5>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-8 leading-tight">Passion for Culinary Excellence</h2>
              <div className="space-y-6">
                {RESTAURANT_INFO.about.description.map((paragraph, index) => (
                  <p key={index} className="text-gray-600 text-lg leading-relaxed">{paragraph}</p>
                ))}
              </div>
              <div className="w-16 h-1 bg-[#e17055] my-8"></div>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <div className="text-3xl font-bold text-[#e17055]">{RESTAURANT_INFO.stats.experience.value}+</div>
                  <div className="text-gray-600">{RESTAURANT_INFO.stats.experience.label}</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#e17055]">{RESTAURANT_INFO.stats.menuItems.value}+</div>
                  <div className="text-gray-600">{RESTAURANT_INFO.stats.menuItems.label}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                <button
                  onClick={() => onNavigate && onNavigate('menu')}
                  className="px-8 py-4 rounded-md font-medium transition-colors duration-300 bg-[#e17055] text-white hover:bg-[#d16045] shadow-md"
                >
                  Explore Our Menu
                </button>
                <button
                  onClick={() => onNavigate && onNavigate('home')}
                  className="px-8 py-4 rounded-md font-medium transition-colors duration-300 border border-gray-300 text-gray-700 hover:bg-gray-100"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer - Added to replace stats section */}
      <Footer />
    </>
  );
};