<?php
require_once '../cors.php';
require_once '../db.php';

// Просто получаем все записи без фильтрации
$sql = "SELECT * FROM home_content ORDER BY display_order, id";
$stmt = $pdo->query($sql);

$data = $stmt->fetchAll();

$baseUrl = 'http://localhost';
foreach ($data as &$item) {
    if (!empty($item['image']) && strpos($item['image'], 'http') !== 0) {
        $item['image'] = $baseUrl . $item['image'];
    }
}

echo json_encode($data);
?>