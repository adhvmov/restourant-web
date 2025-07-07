import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { ICON_SIZES } from '../config/appConfig';

export const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <button
      onClick={scrollToTop}
      className={`
        fixed bottom-24 right-6 z-40
        bg-primary hover:bg-gray-800 text-white
        w-12 h-12 rounded-full shadow-lg
        flex items-center justify-center
        transform transition-all duration-300 ease-in-out
        ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}
        hover:scale-110
        focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50
        animate-pulse-slow
      `}
      aria-label="Scroll to top"
    >
      <ChevronUp size={ICON_SIZES.MEDIUM} strokeWidth={3} />
      <span className="absolute w-full h-full rounded-full animate-ping-slow opacity-30 bg-primary"></span>
    </button>
  );
}; 