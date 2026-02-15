<?php
require 'config.php';

$stall_id = $_GET['stall_id'] ?? null;

if (!$stall_id) {
    echo json_encode(['error' => 'Stall ID required']);
    exit;
}

try {
    $stmt = $pdo->prepare("SELECT id, name, price, stock FROM products WHERE stall_id = ? AND stock > 0");
    $stmt->execute([$stall_id]);
    $menu = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($menu);
} catch (Exception $e) {
    echo json_encode(['error' => $e->getMessage()]);
}
?>