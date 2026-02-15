<?php
require 'config.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['order_id'], $data['status'])) {
    echo json_encode(['error' => 'Invalid data']);
    exit;
}

$order_id = $data['order_id'];
$status = $data['status'];

try {
    $stmt = $pdo->prepare("UPDATE orders SET status = ? WHERE id = ?");
    $stmt->execute([$status, $order_id]);

    if ($stmt->rowCount() > 0) {
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['error' => 'Order not found or status unchanged']);
    }
} catch (Exception $e) {
    echo json_encode(['error' => $e->getMessage()]);
}
?>
