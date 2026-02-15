<?php
require 'config.php';

$stall_id = $_GET['stall_id'] ?? null;

if (!$stall_id) {
    echo json_encode(['error' => 'Stall ID required']);
    exit;
}

try {
    $stmt = $pdo->prepare("
        SELECT o.id, o.table_number, o.total_amount as total, o.status, o.created_at,
               GROUP_CONCAT(CONCAT(oi.quantity, 'x ', p.name, ' (₱', oi.price, ')')) as items
        FROM orders o
        JOIN order_items oi ON o.id = oi.order_id
        JOIN products p ON oi.product_id = p.id
        WHERE o.stall_id = ? AND o.status != 'completed'
        GROUP BY o.id
        ORDER BY o.created_at DESC
    ");
    $stmt->execute([$stall_id]);
    $orders = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($orders);
} catch (Exception $e) {
    echo json_encode(['error' => $e->getMessage()]);
}
?>