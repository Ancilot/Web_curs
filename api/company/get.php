<?php
require_once '../cors.php';
require_once '../db.php';

$stmt = $pdo->query("SELECT * FROM company_info");
$data = $stmt->fetchAll();

// Исправляем пути к изображениям
$baseUrl = 'http://localhost'; // Для разработки
// Для продакшена: $baseUrl = 'https://ваш-домен.ru'

foreach ($data as &$item) {
    if (!empty($item['image']) && strpos($item['image'], 'http') !== 0) {
        $item['image'] = $baseUrl . $item['image'];
    }
}

echo json_encode($data);
?>