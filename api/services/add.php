<?php
require_once '../cors.php';
require_once '../db.php';

$title = $_POST['title'];
$description = $_POST['description'] ?? null;
$image = $_POST['image'] ?? null;

// Проверка обязательных полей
if (trim($title) === '' || trim($description) === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Не заполнены обязательные поля']);
    exit;
}

$stmt = $pdo->prepare("
  INSERT INTO services (title, description, image)
  VALUES (?, ?, ?)
");

$stmt->execute([$title, $description, $image]);

echo json_encode(['success' => true]);
