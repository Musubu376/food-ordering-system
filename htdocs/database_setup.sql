-- Create database
CREATE DATABASE IF NOT EXISTS food_ordering;
USE food_ordering;

-- Disable foreign key checks temporarily
SET FOREIGN_KEY_CHECKS = 0;

-- Drop existing tables if they exist
DROP TABLE IF EXISTS sales;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS profits;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS stalls;

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;

-- Create stalls table (enhanced with rent management)
CREATE TABLE stalls (
  id INT AUTO_INCREMENT PRIMARY KEY,
  vendor_id INT,
  stall_name VARCHAR(100) NOT NULL,
  rent_fee DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  rent_due_date DATE NULL,
  rent_status ENUM('paid','unpaid','overdue') NOT NULL DEFAULT 'unpaid',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create products table (enhanced with inventory management)
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  stall_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  product_name VARCHAR(100) NULL,
  price DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  reorder_level INT NOT NULL DEFAULT 5,
  restock_date DATE NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create orders table (enhanced with better status tracking)
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT,
  stall_id INT NOT NULL,
  table_number VARCHAR(50),
  order_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  total_amount DECIMAL(10,2) NOT NULL,
  status ENUM('pending','preparing','completed','cancelled') NOT NULL DEFAULT 'pending',
  queue_number VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create order_items table
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL
);

-- Create sales table (NEW - for sales tracking and analytics)
CREATE TABLE sales (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  sale_date DATE NOT NULL,
  quantity_sold INT NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Create profits table
CREATE TABLE profits (
  id INT AUTO_INCREMENT PRIMARY KEY,
  stall_id INT,
  order_id INT,
  amount DECIMAL(10,2),
  date DATE,
  FOREIGN KEY (stall_id) REFERENCES stalls(id),
  FOREIGN KEY (order_id) REFERENCES orders(id)
);

-- Insert sample data for stalls (with rent information)
INSERT INTO stalls (id, vendor_id, stall_name, rent_fee, rent_due_date, rent_status) VALUES
(1, 1, 'Pares House', 5000.00, '2024-02-01', 'paid'),
(2, 2, 'Siomai Station', 4500.00, '2024-02-01', 'paid'),
(3, 3, 'Binhí Coffee', 6000.00, '2024-02-01', 'paid'),
(4, 4, 'Hungarian Supreme', 5500.00, '2024-02-01', 'unpaid'),
(5, 5, 'Authentic Turkish Shawarma & Biryani', 7000.00, '2024-02-01', 'paid'),
(6, 6, 'Ilocos Empanada', 4000.00, '2024-02-01', 'unpaid'),
(7, 7, 'Rice Meals', 3500.00, '2024-02-01', 'paid'),
(8, 8, 'Korean Street Food', 5000.00, '2024-02-01', 'paid');

-- Insert sample data for products (with inventory management fields)
INSERT INTO products (stall_id, name, price, stock, reorder_level, restock_date) VALUES
-- Pares House (Stall 1) - REMOVED: All pares and mami items

-- Siomai Station (Stall 2) - REMOVED: All siomai and shanghai items

-- Binhí Coffee (Stall 3)
(3, 'Americano', 95, 100, 20, NULL),
(3, 'Muscovado Americano', 130, 80, 15, NULL),
(3, 'Orange Americano', 115, 80, 15, NULL),
(3, 'Latte', 120, 100, 20, NULL),
(3, 'Spanish Latte', 115, 90, 15, NULL),
(3, 'Salted Caramel Macchiato', 115, 80, 15, NULL),
(3, 'French Vanilla', 115, 80, 15, NULL),
(3, 'Hazelnut', 115, 80, 15, NULL),
(3, 'Butterscotch', 115, 80, 15, NULL),
(3, 'Dark Mocha', 130, 90, 15, NULL),
(3, 'Biscoff Latte', 135, 70, 10, NULL),
(3, 'White Choco Latte', 135, 70, 10, NULL),
(3, 'White Choco Almond', 135, 70, 10, NULL),
(3, 'White Choco Macadamia', 135, 70, 10, NULL),
(3, 'Cheese Cake Latte', 115, 80, 15, NULL),
(3, 'Strawberry Espresso', 130, 80, 15, NULL),
(3, 'Choco Lava', 105, 100, 20, NULL),
(3, 'Blue Lava', 105, 100, 20, NULL),
(3, 'Strawberry Latte', 105, 100, 20, NULL),
(3, 'Strawberry Choco', 105, 100, 20, NULL),
(3, 'Green Apple Lemon Soda', 80, 120, 25, NULL),
(3, 'Strawberry Lemon Soda', 80, 120, 25, NULL),
(3, 'Blueberry Lemon Soda', 80, 120, 25, NULL),
(3, 'Passion Fruit Lemon Soda', 80, 120, 25, NULL),
(3, 'Kiwi Lemon Soda', 80, 120, 25, NULL),
(3, 'Matcha Latte', 160, 60, 10, NULL),
(3, 'Dirty Matcha', 140, 60, 10, NULL),
(3, 'Matcha Strawberry', 170, 50, 8, '2024-02-15'),
(3, 'Matcha Strawberry Espresso', 170, 50, 8, '2024-02-15'),
(3, 'Matcha Choco', 130, 70, 10, NULL),
(3, 'Matcha Ube', 130, 70, 10, NULL),
(3, 'Lemon Tonic Espresso', 145, 60, 10, NULL),
(3, 'Strawberry Tonic Espresso', 145, 60, 10, NULL),
(3, 'Green Apple Tonic Espresso', 145, 60, 10, NULL),
(3, 'Passion Fruit Tonic Espresso', 145, 60, 10, NULL),
(3, 'Churros Cinnamon Rolls', 80, 150, 30, NULL),
(3, 'Churros w/ Nutella Dip', 130, 100, 20, NULL),
(3, 'Churros w/ Caramel Dip', 120, 100, 20, NULL),

-- Hungarian Supreme (Stall 4)
(4, 'New Yorker Blast', 120, 50, 10, NULL),
(4, 'Japanese Overload', 120, 50, 10, NULL),
(4, 'Turkish Explosion', 120, 50, 10, NULL),
(4, 'Korean Bomb', 120, 50, 10, NULL),
(4, 'Hungarian on Stick (Cheesy)', 75, 100, 20, NULL),
(4, 'Hungarian on Stick (Spicy)', 75, 100, 20, NULL),
(4, 'Hungarian w/ Bacon (Cheesy)', 95, 80, 15, NULL),
(4, 'Hungarian w/ Bacon (Spicy)', 95, 80, 15, NULL),
(4, 'Classic Hungarian Sandwich', 95, 60, 10, NULL),
(4, 'Classic Hungarian Sandwich w/ Bacon', 110, 60, 10, NULL),
(4, 'New Yorker Blast Rice Meal', 120, 40, 8, '2024-02-10'),
(4, 'Japanese Overload Rice Meal', 120, 40, 8, '2024-02-10'),
(4, 'Turkish Explosion Rice Meal', 120, 40, 8, '2024-02-10'),
(4, 'Korean Bomb Rice Meal', 120, 40, 8, '2024-02-10'),
(4, 'Crispy Enoki Fries', 99, 80, 15, NULL),

-- Authentic Turkish Shawarma & Biryani (Stall 5)
(5, 'Beef Shawarma Plate', 220, 40, 8, NULL),
(5, 'Chicken Shawarma Plate', 190, 50, 10, NULL),
(5, 'Mixed Shawarma Plate', 220, 40, 8, NULL),
(5, 'Chicken Shawarma (M)', 120, 60, 12, NULL),
(5, 'Chicken Shawarma (XL)', 170, 40, 8, NULL),
(5, 'Beef Shawarma (M)', 150, 50, 10, NULL),
(5, 'Beef Shawarma (XL)', 200, 35, 7, '2024-02-12'),
(5, 'Mixed Shawarma (M)', 150, 50, 10, NULL),
(5, 'Mixed Shawarma (XL)', 200, 35, 7, '2024-02-12'),
(5, 'Special Chicken Shawarma', 260, 30, 6, NULL),
(5, 'Special Beef Shawarma', 310, 25, 5, '2024-02-08'),
(5, 'Special Mixed Shawarma', 310, 25, 5, '2024-02-08'),
(5, 'Chicken Biryani', 220, 40, 8, NULL),
(5, 'Beef Biryani', 280, 35, 7, NULL),
(5, 'Hot Chips (M)', 80, 100, 20, NULL),
(5, 'Hot Chips (L)', 120, 80, 15, NULL),
(5, 'Buko Juice Small', 60, 120, 25, NULL),
(5, 'Buko Juice Medium', 100, 100, 20, NULL),
(5, 'Buko Juice Large', 170, 80, 15, NULL),
(5, 'Buko Juice X-Large', 220, 60, 10, NULL),

-- Ilocos Empanada (Stall 6)
(6, 'Special', 90, 100, 20, NULL),
(6, 'Cheesy Special', 100, 80, 15, NULL),
(6, 'Egg Meaty', 120, 70, 12, NULL),
(6, 'Cheesy Meaty', 130, 60, 10, NULL),
(6, 'Spicy Special', 100, 80, 15, NULL),
(6, 'Cheesy Spicy Special', 110, 70, 12, NULL),
(6, 'Double-Double', 150, 50, 10, NULL),
(6, 'Supreme Overload', 180, 40, 8, '2024-02-05'),

-- Rice Meals (Stall 7)
(7, 'Vigan Longga with Rice & Egg', 100, 80, 15, NULL),
(7, 'Hungarian on Stick', 70, 100, 20, NULL),
(7, 'Hungarian on Stick with Rice & Egg', 110, 80, 15, NULL),

-- Korean Street Food (Stall 8)
(8, 'Corndog', 100, 100, 20, NULL),
(8, 'Tteokbokki', 100, 80, 15, NULL),
(8, 'Seafood Balls', 60, 150, 30, NULL),
(8, 'Hungarian Sausage', 60, 120, 25, NULL),
(8, 'Fish Cake (Odeng) - 4 sticks', 100, 80, 15, NULL),
(8, 'Mix Bowl', 100, 70, 12, NULL),
(8, 'Kimbap', 120, 60, 10, NULL);
