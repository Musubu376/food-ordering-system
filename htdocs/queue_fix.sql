-- Add queue_number column to orders table
ALTER TABLE orders ADD COLUMN queue_number VARCHAR(10) AFTER table_number;

-- Create a trigger to auto-generate queue numbers
DELIMITER //

CREATE TRIGGER generate_queue_number BEFORE INSERT ON orders
FOR EACH ROW
BEGIN
    DECLARE next_queue INT DEFAULT 1;

    -- Get the next queue number for today
    SELECT COALESCE(MAX(CAST(SUBSTRING(queue_number, 3) AS UNSIGNED)), 0) + 1
    INTO next_queue
    FROM orders
    WHERE DATE(created_at) = CURDATE();

    -- Format as Q-XXX (padded to 3 digits)
    SET NEW.queue_number = CONCAT('Q-', LPAD(next_queue, 3, '0'));
END//

DELIMITER ;
