<?php
require_once '../cors.php';
require_once '../db.php';

header('Content-Type: application/json');

$id = $_POST['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['error' => 'ID не указан']);
    exit;
}

try {
    $stmt = $pdo->prepare("
        SELECT id, title, content, details, image, display_order 
        FROM home_content 
        WHERE id = ?
    ");
    
    $stmt->execute([$id]);
    $item = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$item) {
        http_response_code(404);
        echo json_encode(['error' => 'Запись не найдена']);
        exit;
    }
    
    // Если details пустой, можно вернуть пустую строку
    if (!isset($item['details'])) {
        $item['details'] = '';
    }

    $baseUrl = 'http://localhost';

    // Исправляем путь основной картинки
    if (!empty($item['image']) && strpos($item['image'], 'http') !== 0) {
        $item['image'] = $baseUrl . $item['image'];
    }

    // Исправляем пути к картинкам внутри details
    if (!empty($item['details'])) {
        $item['details'] = preg_replace(
            '/src=["\']\/(.*?)["\']/i',
            'src="'.$baseUrl.'/$1"',
            $item['details']
        );
    }

    echo json_encode($item);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Ошибка базы данных: ' . $e->getMessage()]);
}
?>
