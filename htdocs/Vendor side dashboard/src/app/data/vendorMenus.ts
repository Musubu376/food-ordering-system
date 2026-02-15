import { MenuItem } from '../components/StockManagement';

// Stall 1 - ☕ Binhí Coffee
export const binhiCoffeeMenu: MenuItem[] = [
  // Coffee
  { id: '1', name: 'Americano', price: 95, available: true, category: 'Coffee' },
  { id: '2', name: 'Muscovado Americano', price: 130, available: true, category: 'Coffee' },
  { id: '3', name: 'Orange Americano', price: 115, available: true, category: 'Coffee' },
  { id: '4', name: 'Latte', price: 120, available: true, category: 'Coffee' },
  { id: '5', name: 'Spanish Latte', price: 115, available: true, category: 'Coffee' },
  { id: '6', name: 'Salted Caramel Macchiato', price: 115, available: true, category: 'Coffee' },
  { id: '7', name: 'French Vanilla', price: 115, available: true, category: 'Coffee' },
  { id: '8', name: 'Hazelnut', price: 115, available: true, category: 'Coffee' },
  { id: '9', name: 'Butterscotch', price: 115, available: true, category: 'Coffee' },
  { id: '10', name: 'Dark Mocha', price: 130, available: true, category: 'Coffee' },
  { id: '11', name: 'Biscoff Latte', price: 135, available: true, category: 'Coffee' },
  { id: '12', name: 'White Choco Latte', price: 135, available: true, category: 'Coffee' },
  { id: '13', name: 'White Choco Almond', price: 135, available: true, category: 'Coffee' },
  { id: '14', name: 'White Choco Macadamia', price: 135, available: true, category: 'Coffee' },
  { id: '15', name: 'Cheese Cake Latte', price: 115, available: true, category: 'Coffee' },
  { id: '16', name: 'Strawberry Espresso', price: 130, available: true, category: 'Coffee' },

  // Non-Coffee
  { id: '17', name: 'Choco Lava', price: 105, available: true, category: 'Non-Coffee' },
  { id: '18', name: 'Blue Lava', price: 105, available: true, category: 'Non-Coffee' },
  { id: '19', name: 'Strawberry Latte', price: 105, available: true, category: 'Non-Coffee' },
  { id: '20', name: 'Strawberry Choco', price: 105, available: true, category: 'Non-Coffee' },

  // Soda Series
  { id: '21', name: 'Green Apple Lemon Soda', price: 80, available: true, category: 'Soda Series' },
  { id: '22', name: 'Strawberry Lemon Soda', price: 80, available: true, category: 'Soda Series' },
  { id: '23', name: 'Blueberry Lemon Soda', price: 80, available: true, category: 'Soda Series' },
  { id: '24', name: 'Passion Fruit Lemon Soda', price: 80, available: true, category: 'Soda Series' },
  { id: '25', name: 'Kiwi Lemon Soda', price: 80, available: true, category: 'Soda Series' },

  // Matcha Series
  { id: '26', name: 'Matcha Latte', price: 160, available: true, category: 'Matcha Series' },
  { id: '27', name: 'Dirty Matcha', price: 140, available: true, category: 'Matcha Series' },
  { id: '28', name: 'Matcha Strawberry', price: 170, available: true, category: 'Matcha Series' },
  { id: '29', name: 'Matcha Strawberry Espresso', price: 170, available: true, category: 'Matcha Series' },
  { id: '30', name: 'Matcha Choco', price: 130, available: true, category: 'Matcha Series' },
  { id: '31', name: 'Matcha Ube', price: 130, available: true, category: 'Matcha Series' },

  // Tonic Series
  { id: '32', name: 'Lemon Tonic Espresso', price: 145, available: true, category: 'Tonic Series' },
  { id: '33', name: 'Strawberry Tonic Espresso', price: 145, available: true, category: 'Tonic Series' },
  { id: '34', name: 'Green Apple Tonic Espresso', price: 145, available: true, category: 'Tonic Series' },
  { id: '35', name: 'Passion Fruit Tonic Espresso', price: 145, available: true, category: 'Tonic Series' },

  // Churros
  { id: '36', name: 'Churros Cinnamon Rolls', price: 80, available: true, category: 'Churros' },
  { id: '37', name: 'Churros w/ Nutella Dip', price: 130, available: true, category: 'Churros' },
  { id: '38', name: 'Churros w/ Caramel Dip', price: 120, available: true, category: 'Churros' },

  // Add-ons
  { id: '39', name: 'Add Nata', price: 20, available: true, category: 'Add-ons' },
  { id: '40', name: 'Add Yakult', price: 25, available: true, category: 'Add-ons' },
];

// Stall 4 - 🌭 Hungarian Supreme
export const hungarianSupremeMenu: MenuItem[] = [
  // Signature Sandwiches
  { id: '1', name: 'New Yorker Blast', price: 120, available: true, category: 'Signature Sandwiches' },
  { id: '2', name: 'Japanese Overload', price: 120, available: true, category: 'Signature Sandwiches' },
  { id: '3', name: 'Turkish Explosion', price: 120, available: true, category: 'Signature Sandwiches' },
  { id: '4', name: 'Korean Bomb', price: 120, available: true, category: 'Signature Sandwiches' },

  // Hungarian Classics
  { id: '5', name: 'Hungarian on Stick (Cheesy)', price: 75, available: true, category: 'Hungarian Classics' },
  { id: '6', name: 'Hungarian on Stick (Spicy)', price: 75, available: true, category: 'Hungarian Classics' },
  { id: '7', name: 'Hungarian w/ Bacon (Cheesy)', price: 95, available: true, category: 'Hungarian Classics' },
  { id: '8', name: 'Hungarian w/ Bacon (Spicy)', price: 95, available: true, category: 'Hungarian Classics' },
  { id: '9', name: 'Classic Hungarian Sandwich', price: 95, available: true, category: 'Hungarian Classics' },
  { id: '10', name: 'Classic Hungarian Sandwich w/ Bacon', price: 110, available: true, category: 'Hungarian Classics' },

  // Rice Meals
  { id: '11', name: 'New Yorker Blast Rice Meal', price: 120, available: true, category: 'Rice Meals' },
  { id: '12', name: 'Japanese Overload Rice Meal', price: 120, available: true, category: 'Rice Meals' },
  { id: '13', name: 'Turkish Explosion Rice Meal', price: 120, available: true, category: 'Rice Meals' },
  { id: '14', name: 'Korean Bomb Rice Meal', price: 120, available: true, category: 'Rice Meals' },

  // Crispy Enoki Fries
  { id: '15', name: 'Crispy Enoki Fries (Cheese)', price: 99, available: true, category: 'Crispy Enoki Fries' },
  { id: '16', name: 'Crispy Enoki Fries (BBQ)', price: 99, available: true, category: 'Crispy Enoki Fries' },
  { id: '17', name: 'Crispy Enoki Fries (Sour Cream)', price: 99, available: true, category: 'Crispy Enoki Fries' },
];

// Stall 5 - 🥙 Authentic Turkish Shawarma & Biryani
export const turkishShawarmaMenu: MenuItem[] = [
  // Shawarma Plates
  { id: '1', name: 'Beef Shawarma Plate', price: 220, available: true, category: 'Shawarma Plates' },
  { id: '2', name: 'Chicken Shawarma Plate', price: 190, available: true, category: 'Shawarma Plates' },
  { id: '3', name: 'Mixed Shawarma Plate', price: 220, available: true, category: 'Shawarma Plates' },

  // Regular Shawarma
  { id: '4', name: 'Chicken Shawarma (M)', price: 120, available: true, category: 'Regular Shawarma' },
  { id: '5', name: 'Chicken Shawarma (XL)', price: 170, available: true, category: 'Regular Shawarma' },
  { id: '6', name: 'Beef Shawarma (M)', price: 150, available: true, category: 'Regular Shawarma' },
  { id: '7', name: 'Beef Shawarma (XL)', price: 200, available: true, category: 'Regular Shawarma' },
  { id: '8', name: 'Mixed Shawarma (M)', price: 150, available: true, category: 'Regular Shawarma' },
  { id: '9', name: 'Mixed Shawarma (XL)', price: 200, available: true, category: 'Regular Shawarma' },

  // Special Shawarma
  { id: '10', name: 'Special Chicken Shawarma (12")', price: 260, available: true, category: 'Special Shawarma' },
  { id: '11', name: 'Special Beef Shawarma (12")', price: 310, available: true, category: 'Special Shawarma' },
  { id: '12', name: 'Special Mixed Shawarma (12")', price: 310, available: true, category: 'Special Shawarma' },

  // Biryani
  { id: '13', name: 'Chicken Biryani', price: 220, available: true, category: 'Biryani' },
  { id: '14', name: 'Beef Biryani', price: 280, available: true, category: 'Biryani' },

  // Sides
  { id: '15', name: 'Hot Chips (M)', price: 80, available: true, category: 'Sides' },
  { id: '16', name: 'Hot Chips (L)', price: 120, available: true, category: 'Sides' },

  // Buko Drinks
  { id: '17', name: 'Buko Juice (Small)', price: 60, available: true, category: 'Buko Drinks' },
  { id: '18', name: 'Buko Juice (Medium)', price: 100, available: true, category: 'Buko Drinks' },
  { id: '19', name: 'Buko Juice (Large)', price: 170, available: true, category: 'Buko Drinks' },
  { id: '20', name: 'Buko Juice (X-Large)', price: 220, available: true, category: 'Buko Drinks' },
  { id: '21', name: 'Buko Shake (Small)', price: 60, available: true, category: 'Buko Drinks' },
  { id: '22', name: 'Buko Shake (Medium)', price: 100, available: true, category: 'Buko Drinks' },
  { id: '23', name: 'Buko Shake (Large)', price: 170, available: true, category: 'Buko Drinks' },
  { id: '24', name: 'Buko Shake (X-Large)', price: 220, available: true, category: 'Buko Drinks' },
];

// Stall 6 - Ilocos Empanada
export const ilocosEmpanadaMenu: MenuItem[] = [
  // Classic Empanadas
  { id: '1', name: 'Special Empanada', price: 90, available: true, category: 'Classic Empanadas' },
  { id: '2', name: 'Cheesy Special Empanada', price: 100, available: true, category: 'Classic Empanadas' },
  { id: '3', name: 'Egg Meaty Empanada', price: 120, available: true, category: 'Classic Empanadas' },
  { id: '4', name: 'Cheesy Meaty Empanada', price: 130, available: true, category: 'Classic Empanadas' },
  { id: '5', name: 'Spicy Special Empanada', price: 100, available: true, category: 'Classic Empanadas' },
  { id: '6', name: 'Cheesy Spicy Special Empanada', price: 110, available: true, category: 'Classic Empanadas' },

  // Premium Options
  { id: '7', name: 'Double-Double Empanada', price: 150, available: true, category: 'Premium Empanadas' },
  { id: '8', name: 'Supreme Overload Empanada', price: 180, available: true, category: 'Premium Empanadas' },
];

// Stall 7 - Rice Meals (Side Menu)
export const riceMealsMenu: MenuItem[] = [
  { id: '1', name: 'Vigan Longga with Rice & Egg', price: 100, available: true, category: 'Rice Meals' },
  { id: '2', name: 'Jumbo Siomai (5 pcs)', price: 70, available: true, category: 'Side Menu' },
  { id: '3', name: 'Jumbo Siomai with Rice', price: 90, available: true, category: 'Rice Meals' },
  { id: '4', name: 'Hungarian on Stick', price: 70, available: true, category: 'Side Menu' },
  { id: '5', name: 'Hungarian on Stick with Rice & Egg', price: 110, available: true, category: 'Rice Meals' },
];

// Stall 8 - Korean Street Food (K-POP)
export const koreanStreetFoodMenu: MenuItem[] = [
  // Snacks & Street Food
  { id: '1', name: 'Corndog', price: 100, available: true, category: 'Street Food' },
  { id: '2', name: 'Tteokbokki', price: 100, available: true, category: 'Street Food' },
  { id: '3', name: 'Seafood Balls (per stick)', price: 60, available: true, category: 'Street Food' },
  { id: '4', name: 'Hungarian Sausage', price: 60, available: true, category: 'Street Food' },
  { id: '5', name: 'Fish Cake - Odeng (4 sticks)', price: 100, available: true, category: 'Street Food' },
  { id: '6', name: 'Mix Bowl (Fish Cake & Seafood Balls)', price: 100, available: true, category: 'Street Food' },

  // Rice & Rolls
  { id: '7', name: 'Kimbap (spam, kimchi, egg, Korean rice, wrapped in nori)', price: 120, available: true, category: 'Rice & Rolls' },
];

export interface VendorConfig {
  id: string;
  name: string;
  category: string;
  stallNumber: string;
  menu: MenuItem[];
}

export const vendors: VendorConfig[] = [
  {
    id: '3',
    name: 'Binhí Coffee',
    category: 'Coffee & Beverages',
    stallNumber: 'A-01',
    menu: binhiCoffeeMenu,
  },
  {
    id: '4',
    name: 'Hungarian Supreme',
    category: 'Hungarian Sausages & Sandwiches',
    stallNumber: 'A-02',
    menu: hungarianSupremeMenu,
  },
  {
    id: '5',
    name: 'Authentic Turkish Shawarma',
    category: 'Turkish Shawarma & Biryani',
    stallNumber: 'A-03',
    menu: turkishShawarmaMenu,
  },
  {
    id: '6',
    name: 'El Angelicious',
    category: 'Ilocos Empanada',
    stallNumber: 'A-04',
    menu: ilocosEmpanadaMenu,
  },
  {
    id: '8',
    name: 'Korean Street Food',
    category: 'Korean Street Food',
    stallNumber: 'B-02',
    menu: koreanStreetFoodMenu,
  },
];
