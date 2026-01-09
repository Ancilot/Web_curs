<?php
require_once '../cors.php';
require_once '../db.php';

// Получаем ID услуги
$id = $_POST['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['error' => 'ID не указан']);
    exit;
}

// Получаем текущее изображение
$stmt = $pdo->prepare("SELECT image FROM services WHERE id = ?");
$stmt->execute([$id]);
$service = $stmt->fetch();
$imageUrl = $service['image'] ?? null;

// Удаляем файл изображения с сервера
if ($imageUrl) {
    $imagePath = $_SERVER['DOCUMENT_ROOT'] . parse_url($imageUrl, PHP_URL_PATH);
    if (file_exists($imagePath) && is_file($imagePath)) {
        unlink($imagePath);
    }
}

// Удаляем запись из базы
$stmt = $pdo->prepare("DELETE FROM services WHERE id = ?");
$stmt->execute([$id]);

echo json_encode(['success' => true]);
