-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS food_ordering;
USE food_ordering;

-- Disable foreign key checks temporarily
SET FOREIGN_KEY_CHECKS = 0;

-- Drop existing tables if they exist (to avoid conflicts)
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
  product_name VARCHAR(100) NULL, -- Alternative name field for compatibility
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
