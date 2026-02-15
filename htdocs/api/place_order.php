<?php
require 'config.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['stall_id'], $data['table_number'], $data['items'])) {
    echo json_encode(['error' => 'Invalid data']);
    exit;
}

$stall_id = $data['stall_id'];
$table_number = $data['table_number'];
$items = $data['items'];

try {
    $pdo->beginTransaction();

    // Calculate total and check stock availability (don't deduct yet)
    $total = 0;
    foreach ($items as $item) {
        $stmt = $pdo->prepare("SELECT price, stock FROM products WHERE id = ? AND stall_id = ?");
        $stmt->execute([$item['product_id'], $stall_id]);
        $product = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$product || $product['stock'] < $item['quantity']) {
            throw new Exception('Insufficient stock for product ' . $item['product_id']);
        }
        $total += $product['price'] * $item['quantity'];
    }

    // Insert order
    $stmt = $pdo->prepare("INSERT INTO orders (customer_id, stall_id, table_number, total_amount, status, created_at) VALUES (NULL, ?, ?, ?, 'pending', NOW())");
    $stmt->execute([$stall_id, $table_number, $total]);
    $order_id = $pdo->lastInsertId();

    // Insert order items
    foreach ($items as $item) {
        $stmt = $pdo->prepare("INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, (SELECT price FROM products WHERE id = ?))");
        $stmt->execute([$order_id, $item['product_id'], $item['quantity'], $item['product_id']]);
    }

    $pdo->commit();

    // Get the generated queue number, or generate one if not set
    $stmt = $pdo->prepare("SELECT queue_number FROM orders WHERE id = ?");
    $stmt->execute([$order_id]);
    $order = $stmt->fetch(PDO::FETCH_ASSOC);

    $queue_number = $order['queue_number'];
    if (!$queue_number) {
        // Generate queue number if trigger didn't set it
        $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM orders WHERE DATE(created_at) = CURDATE()");
        $stmt->execute();
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        $queue_number = 'Q-' . str_pad($result['count'], 3, '0', STR_PAD_LEFT);

        // Update the order with the queue number
        $stmt = $pdo->prepare("UPDATE orders SET queue_number = ? WHERE id = ?");
        $stmt->execute([$queue_number, $order_id]);
    }

    echo json_encode(['success' => true, 'order_id' => $order_id, 'queue_number' => $queue_number]);
} catch (Exception $e) {
    $pdo->rollBack();
    echo json_encode(['error' => $e->getMessage()]);
}
?>