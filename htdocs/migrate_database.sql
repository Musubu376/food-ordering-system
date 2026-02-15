-- ============================================
-- MIGRATION SCRIPT FOR EXISTING DATABASE
-- ============================================
-- This script adds new features to existing food_ordering database:
-- - Rent management for stalls
-- - Inventory management for products
-- - Enhanced order status tracking
-- - New sales tracking table
--
-- IMPORTANT: Backup your database before running this script!
-- Run: mysqldump -u root food_ordering > backup_food_ordering.sql
-- ============================================

USE food_ordering;

-- ============================================
-- 1. ADD NEW COLUMNS TO STALLS TABLE
-- ============================================

-- Add rent management columns to stalls
ALTER TABLE stalls 
  ADD COLUMN IF NOT EXISTS rent_fee DECIMAL(10,2) NOT NULL DEFAULT 0.00 AFTER stall_name,
  ADD COLUMN IF NOT EXISTS rent_due_date DATE NULL AFTER rent_fee,
  ADD COLUMN IF NOT EXISTS rent_status ENUM('paid','unpaid','overdue') NOT NULL DEFAULT 'unpaid' AFTER rent_due_date,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER created_at;

-- Make stall_name NOT NULL if it isn't already
ALTER TABLE stalls 
  MODIFY COLUMN stall_name VARCHAR(100) NOT NULL;

-- ============================================
-- 2. ADD NEW COLUMNS TO PRODUCTS TABLE
-- ============================================

-- Add inventory management columns to products
ALTER TABLE products 
  ADD COLUMN IF NOT EXISTS product_name VARCHAR(100) NULL AFTER name,
  ADD COLUMN IF NOT EXISTS reorder_level INT NOT NULL DEFAULT 5 AFTER stock,
  ADD COLUMN IF NOT EXISTS restock_date DATE NULL AFTER reorder_level,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER created_at;

-- Make required columns NOT NULL if they aren't already
ALTER TABLE products 
  MODIFY COLUMN stall_id INT NOT NULL,
  MODIFY COLUMN name VARCHAR(100) NOT NULL,
  MODIFY COLUMN price DECIMAL(10,2) NOT NULL,
  MODIFY COLUMN stock INT NOT NULL DEFAULT 0;

-- ============================================
-- 3. ENHANCE ORDERS TABLE
-- ============================================

-- Add order_date column
ALTER TABLE orders 
  ADD COLUMN IF NOT EXISTS order_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP AFTER table_number;

-- Make stall_id and total_amount NOT NULL
ALTER TABLE orders 
  MODIFY COLUMN stall_id INT NOT NULL,
  MODIFY COLUMN total_amount DECIMAL(10,2) NOT NULL;

-- Update existing status column to use ENUM (if it's currently VARCHAR)
-- First, update any invalid status values to 'pending'
UPDATE orders 
SET status = 'pending' 
WHERE status NOT IN ('pending', 'preparing', 'completed', 'cancelled');

-- Then change the column type to ENUM
ALTER TABLE orders 
  MODIFY COLUMN status ENUM('pending','preparing','completed','cancelled') NOT NULL DEFAULT 'pending';

-- ============================================
-- 4. ENHANCE ORDER_ITEMS TABLE
-- ============================================

-- Make columns NOT NULL if they aren't already
ALTER TABLE order_items 
  MODIFY COLUMN order_id INT NOT NULL,
  MODIFY COLUMN product_id INT NOT NULL,
  MODIFY COLUMN quantity INT NOT NULL,
  MODIFY COLUMN price DECIMAL(10,2) NOT NULL;

-- ============================================
-- 5. CREATE NEW SALES TABLE
-- ============================================

-- Create sales table if it doesn't exist
CREATE TABLE IF NOT EXISTS sales (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  sale_date DATE NOT NULL,
  quantity_sold INT NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  INDEX idx_sale_date (sale_date),
  INDEX idx_product_id (product_id)
);

-- ============================================
-- 6. POPULATE SALES TABLE FROM EXISTING ORDERS
-- ============================================

-- Insert historical sales data from completed orders
INSERT INTO sales (product_id, sale_date, quantity_sold, total_amount)
SELECT 
  oi.product_id,
  DATE(o.created_at) as sale_date,
  SUM(oi.quantity) as quantity_sold,
  SUM(oi.quantity * oi.price) as total_amount
FROM order_items oi
JOIN orders o ON oi.order_id = o.id
WHERE o.status = 'completed'
GROUP BY oi.product_id, DATE(o.created_at)
ON DUPLICATE KEY UPDATE 
  quantity_sold = quantity_sold + VALUES(quantity_sold),
  total_amount = total_amount + VALUES(total_amount);

-- ============================================
-- 7. UPDATE EXISTING DATA WITH DEFAULT VALUES
-- ============================================

-- Set default reorder levels based on current stock
UPDATE products 
SET reorder_level = CASE 
  WHEN stock >= 100 THEN 20
  WHEN stock >= 50 THEN 10
  WHEN stock >= 20 THEN 5
  ELSE 3
END
WHERE reorder_level = 5; -- Only update if still at default

-- Set restock_date for low stock items (stock below reorder level)
UPDATE products 
SET restock_date = DATE_ADD(CURDATE(), INTERVAL 7 DAY)
WHERE stock < reorder_level AND restock_date IS NULL;

-- Set default rent information for stalls (you can customize these values)
UPDATE stalls 
SET 
  rent_fee = CASE id
    WHEN 1 THEN 5000.00
    WHEN 2 THEN 4500.00
    WHEN 3 THEN 6000.00
    WHEN 4 THEN 5500.00
    WHEN 5 THEN 7000.00
    WHEN 6 THEN 4000.00
    WHEN 7 THEN 3500.00
    WHEN 8 THEN 5000.00
    ELSE 5000.00
  END,
  rent_due_date = DATE_ADD(CURDATE(), INTERVAL 1 MONTH),
  rent_status = 'unpaid'
WHERE rent_fee = 0.00; -- Only update if still at default

-- ============================================
-- 8. ADD USEFUL INDEXES FOR PERFORMANCE
-- ============================================

-- Add indexes to improve query performance
ALTER TABLE products ADD INDEX IF NOT EXISTS idx_stall_id (stall_id);
ALTER TABLE products ADD INDEX IF NOT EXISTS idx_stock_reorder (stock, reorder_level);
ALTER TABLE orders ADD INDEX IF NOT EXISTS idx_stall_status (stall_id, status);
ALTER TABLE orders ADD INDEX IF NOT EXISTS idx_order_date (order_date);
ALTER TABLE stalls ADD INDEX IF NOT EXISTS idx_rent_status (rent_status);

-- ============================================
-- MIGRATION COMPLETE!
-- ============================================

SELECT 'Migration completed successfully!' as Status;

-- Verify the changes
SELECT 'Stalls table structure:' as Info;
DESCRIBE stalls;

SELECT 'Products table structure:' as Info;
DESCRIBE products;

SELECT 'Orders table structure:' as Info;
DESCRIBE orders;

SELECT 'Sales table structure:' as Info;
DESCRIBE sales;

-- Show summary statistics
SELECT 
  'Database Summary' as Report,
  (SELECT COUNT(*) FROM stalls) as Total_Stalls,
  (SELECT COUNT(*) FROM products) as Total_Products,
  (SELECT COUNT(*) FROM orders) as Total_Orders,
  (SELECT COUNT(*) FROM sales) as Total_Sales_Records;
