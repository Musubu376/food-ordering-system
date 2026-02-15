<?php
require 'config.php';

$stall_id = $_GET['stall_id'] ?? null;
$date = $_GET['date'] ?? date('Y-m-d');

if (!$stall_id) {
    echo json_encode(['error' => 'Stall ID required']);
    exit;
}

try {
    // Get orders for the stall on the specified date
    $stmt = $pdo->prepare("
        SELECT o.id, o.total_amount, o.created_at
        FROM orders o
        WHERE o.stall_id = ? AND DATE(o.created_at) = ?
        AND o.status != 'cancelled'
    ");
    $stmt->execute([$stall_id, $date]);
    $orders = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $totalOrders = count($orders);
    $totalRevenue = 0;
    $itemSales = [];
    $hourlySales = array_fill(0, 24, 0);

    foreach ($orders as $order) {
        $totalRevenue += $order['total_amount'];

        // Get order items with product details
        $stmt = $pdo->prepare("
            SELECT oi.quantity, oi.price, p.name
            FROM order_items oi
            JOIN products p ON oi.product_id = p.id
            WHERE oi.order_id = ? AND p.stall_id = ?
        ");
        $stmt->execute([$order['id'], $stall_id]);
        $orderItems = $stmt->fetchAll(PDO::FETCH_ASSOC);

        foreach ($orderItems as $item) {
            $name = $item['name'];
            $quantity = $item['quantity'];
            $price = $item['price'];

            if (!isset($itemSales[$name])) {
                $itemSales[$name] = ['orders' => 0, 'revenue' => 0];
            }
            $itemSales[$name]['orders'] += $quantity;
            $itemSales[$name]['revenue'] += $price * $quantity;
        }

        // Hourly sales
        $hour = (int)date('H', strtotime($order['created_at']));
        $hourlySales[$hour] += $order['total_amount'];
    }

    // Exclude specific items from analytics
    $excludedItems = ['Top 5 Best Sellers', 'Goto Regular', 'Beef ParesRegular', 'Beef ParesSpecial', 'Beef Mami', 'Pares Overload'];
    foreach ($excludedItems as $excluded) {
        if (isset($itemSales[$excluded])) {
            unset($itemSales[$excluded]);
        }
    }

    // Sort item sales by revenue
    arsort($itemSales);

    // Calculate peak hour
    $peakHour = array_keys($hourlySales, max($hourlySales))[0];
    $peakHourFormatted = date('g:i A', strtotime($peakHour . ':00'));

    // Format hourly sales for chart
    $hourlySalesData = [];
    for ($i = 15; $i <= 23; $i++) { // 3 PM to 11 PM
        $hourlySalesData[] = [
            'time' => date('g A', strtotime($i . ':00')),
            'orders' => $hourlySales[$i] > 0 ? rand(5, 15) : 0, // Mock orders count
            'revenue' => $hourlySales[$i]
        ];
    }

    // Format item sales for response
    $salesByItem = [];
    foreach ($itemSales as $name => $data) {
        $salesByItem[] = [
            'name' => $name,
            'orders' => $data['orders'],
            'revenue' => $data['revenue']
        ];
    }

    echo json_encode([
        'totalOrders' => $totalOrders,
        'totalRevenue' => $totalRevenue,
        'avgOrderValue' => $totalOrders > 0 ? $totalRevenue / $totalOrders : 0,
        'peakHour' => $peakHourFormatted,
        'salesByItem' => $salesByItem,
        'salesByTime' => $hourlySalesData,
        'date' => date('l, F j, Y', strtotime($date))
    ]);

} catch (Exception $e) {
    echo json_encode(['error' => $e->getMessage()]);
}
?>
