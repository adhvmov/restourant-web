import { MenuItem } from '../types';

export const API_BASE_URL = 'https://sowsateilit/api/restaurant/';

export const DELIVERY_FEE = 2.50;



export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  READY: 'ready',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
} as const;

// Menu Items
export const menu: MenuItem[] = [
  {
    id: '1',
    name: 'Avocado Toast',
    description: 'Sourdough toast with smashed avocado, poached egg, and microgreens.',
    price: 12.50,
    image: 'https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg?auto=compress&cs=tinysrgb&w=800',
    categories: ['breakfast'],
    rating: 4.8,
    prepTime: 20,
    dietary: 'Vegetarian'
  },
  {
    id: '2',
    name: 'Berry Pancakes',
    description: 'Fluffy pancakes with fresh berries and pure maple syrup.',
    price: 14.00,
    image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=800',
    categories: ['breakfast'],
    rating: 4.6,
    prepTime: 15,
    dietary: 'Vegetarian'
  },
  {
    id: '3',
    name: 'Eggs Benedict',
    description: 'English muffin with poached eggs, Canadian bacon, and hollandaise sauce.',
    price: 16.50,
    image: 'https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg?auto=compress&cs=tinysrgb&w=800',
    categories: ['breakfast'],
    rating: 4.9,
    prepTime: 25
  },
  {
    id: '4',
    name: 'Chicken Caesar Salad',
    description: 'Grilled chicken with romaine lettuce, croutons, and Caesar dressing.',
    price: 15.75,
    image: 'https://images.pexels.com/photos/1211887/pexels-photo-1211887.jpeg?auto=compress&cs=tinysrgb&w=800',
    categories: ['lunch'],
    rating: 4.5,
    prepTime: 15
  },
  {
    id: '5',
    name: 'Classic Burger',
    description: 'Beef patty with lettuce, tomato, cheese, and special sauce.',
    price: 13.50,
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800',
    categories: ['lunch', 'dinner'],
    rating: 4.7,
    prepTime: 20
  },
  {
    id: '6',
    name: 'Vegetable Stir Fry',
    description: 'Fresh seasonal vegetables stir-fried with tofu and special sauce.',
    price: 11.25,
    image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=800',
    categories: ['lunch', 'dinner'],
    rating: 4.4,
    prepTime: 15,
    dietary: 'Vegan'
  },
  {
    id: '7',
    name: 'Grilled Salmon',
    description: 'Atlantic salmon with asparagus, lemon, and herb butter.',
    price: 22.50,
    image: 'https://images.pexels.com/photos/3763847/pexels-photo-3763847.jpeg?auto=compress&cs=tinysrgb&w=800',
    categories: ['dinner'],
    rating: 4.9,
    prepTime: 25
  },
  {
    id: '8',
    name: 'Ribeye Steak',
    description: 'Prime ribeye with roasted potatoes and grilled vegetables.',
    price: 28.00,
    image: 'https://images.pexels.com/photos/3535383/pexels-photo-3535383.jpeg?auto=compress&cs=tinysrgb&w=800',
    categories: ['dinner'],
    rating: 4.8,
    prepTime: 30
  },
  {
    id: '9',
    name: 'Mushroom Risotto',
    description: 'Creamy arborio rice with wild mushrooms and parmesan cheese.',
    price: 18.75,
    image: 'https://images.pexels.com/photos/6419736/pexels-photo-6419736.jpeg?auto=compress&cs=tinysrgb&w=800',
    categories: ['dinner'],
    rating: 4.6,
    prepTime: 25,
    dietary: 'Vegetarian'
  },
  {
    id: '10',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center and vanilla ice cream.',
    price: 9.50,
    image: 'https://images.pexels.com/photos/3992131/pexels-photo-3992131.jpeg?auto=compress&cs=tinysrgb&w=800',
    categories: ['desserts'],
    rating: 4.9,
    prepTime: 15,
    dietary: 'Vegetarian'
  },
  {
    id: '11',
    name: 'New York Cheesecake',
    description: 'Creamy New York style cheesecake with fresh strawberry topping.',
    price: 8.75,
    image: 'https://images.pexels.com/photos/2144112/pexels-photo-2144112.jpeg?auto=compress&cs=tinysrgb&w=800',
    categories: ['desserts'],
    rating: 4.7,
    prepTime: 10,
    dietary: 'Vegetarian'
  },
  {
    id: '12',
    name: 'Berry Smoothie',
    description: 'Fresh mixed berries blended with almond milk and honey.',
    price: 7.50,
    image: 'https://images.pexels.com/photos/1346382/pexels-photo-1346382.jpeg?auto=compress&cs=tinysrgb&w=800',
    categories: ['drinks'],
    rating: 4.6,
    prepTime: 5,
    dietary: 'Vegan'
  },
  {
    id: '13',
    name: 'Iced Latte',
    description: 'Espresso with cold milk over ice, available with alternative milks.',
    price: 5.25,
    image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800',
    categories: ['drinks'],
    rating: 4.5,
    prepTime: 5,
    dietary: 'Vegetarian'
  },
  {
    id: '14',
    name: 'Iced Tea',
    description: 'Refreshing iced tea with a hint of lemon.',
    price: 5.55,
    image: 'https://images.pexels.com/photos/1346382/pexels-photo-1346382.jpeg?auto=compress&cs=tinysrgb&w=800',
    categories: ['drinks'],
    rating: 3.6,
    prepTime: 10,
    dietary: 'Gluten-Free'
  },
];