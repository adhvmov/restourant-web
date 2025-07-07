import { MenuItem, Category } from '../types';
import { CATEGORIES, API_CONFIG } from '../config/appConfig';
import { menu } from '../config/menu';

// Simulate API calls with delay
const simulateFetch = <T>(data: T): Promise<T> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data);
    }, API_CONFIG.MOCK_DELAY);
  });
};

// API functions
export const fetchCategories = async (): Promise<Category[]> => {
  return simulateFetch(CATEGORIES);
};

export const fetchMenuItems = async (): Promise<MenuItem[]> => {
  return simulateFetch(menu);
};

export const fetchFeaturedItems = async (): Promise<MenuItem[]> => {
  // Select 3 random items to feature
  const shuffled = [...menu].sort(() => 0.5 - Math.random());
  return simulateFetch(shuffled.slice(0, 3));
};

export const fetchPopularItems = async (): Promise<MenuItem[]> => {
  // Get items with highest ratings
  const popular = [...menu]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);
  return simulateFetch(popular);
};