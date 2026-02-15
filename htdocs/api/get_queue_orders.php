<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');
header('Access-Control-Allow-Headers: Content-Type');

require_once 'config.php';

try {
    // Get all orders that are not completed (pending, preparing)
    $query = "
        SELECT 
            o.id,
            o.queue_number,
            o.table_number,
            o.status,
            o.total_amount as total,
            o.created_at,
            s.stall_name,
            GROUP_CONCAT(
                CONCAT(p.name, ' (x', oi.quantity, ')')
                SEPARATOR ', '
            ) as items
        FROM orders o
        JOIN stalls s ON o.stall_id = s.id
        LEFT JOIN order_items oi ON o.id = oi.order_id
        LEFT JOIN products p ON oi.product_id = p.id
        WHERE o.status IN ('pending', 'preparing')
        GROUP BY o.id, o.queue_number, o.table_number, o.status, o.total_amount, o.created_at, s.stall_name
        ORDER BY o.created_at DESC
    ";
    
    $stmt = $pdo->prepare($query);
    $stmt->execute();
    $orders = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode($orders);
    
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Database error: ' . $e->getMessage()
    ]);
}
?>
