<?php
require_once '../cors.php';
require_once '../db.php';

// Получаем данные
$title = $_POST['title'] ?? '';
$content = $_POST['content'] ?? '';
$details = $_POST['details'] ?? ''; // Добавляем поле details
$image = $_POST['image'] ?? null;

// Проверки
if (trim($title) === '' && trim($content) === '' && !$image) {
    http_response_code(400);
    echo json_encode(['error' => 'Нельзя создать пустой блок']);
    exit;
}

// INSERT в базу с учетом details
$stmt = $pdo->prepare("
    INSERT INTO company_info (title, content, details, image)
    VALUES (?, ?, ?, ?)
");

$stmt->execute([
    $title,
    $content,
    $details, // Добавляем details
    $image
]);

// Возвращаем ID нового блока
$id = $pdo->lastInsertId();

echo json_encode([
    'success' => true,
    'id' => $id
]);
?>