<?php
// === CORS ===
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once '../db.php';

// ДАННЫЕ ИЗ FormData
$title = $_POST['title'] ?? '';
$content = $_POST['content'] ?? '';
$details = $_POST['details'] ?? ''; // Добавляем поле details
$image = $_POST['image'] ?? '';
$display_order = $_POST['display_order'] ?? 0;

if (!$title || !$content) {
    http_response_code(400);
    echo json_encode(['error' => 'Не заполнены обязательные поля']);
    exit;
}

$stmt = $pdo->prepare("
    INSERT INTO home_content (title, content, details, image, display_order)
    VALUES (?, ?, ?, ?, ?)
");

$stmt->execute([$title, $content, $details, $image, $display_order]);

echo json_encode([
    'success' => true,
    'id' => $pdo->lastInsertId()
]);
?>