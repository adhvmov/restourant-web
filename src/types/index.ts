export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categories: string[];
  rating: number;
  prepTime: number;
  dietary?: 'Vegetarian' | 'Vegan' | 'Gluten-Free';
}

export interface Category {
  id: string;
  name: string;
}