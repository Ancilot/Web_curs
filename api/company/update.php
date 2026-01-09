<?php
require_once '../cors.php';
require_once '../db.php';

$id = $_POST['id'] ?? null;
$title = $_POST['title'] ?? '';
$content = $_POST['content'] ?? '';
$details = $_POST['details'] ?? ''; // Добавляем поле details
$newImage = $_POST['image'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['error' => 'ID не указан']);
    exit;
}

// Проверка, чтобы не сохранить пустой блок
if (trim($title) === '' && trim($content) === '' && !$newImage) {
    http_response_code(400);
    echo json_encode(['error' => 'Нельзя сохранить пустой блок']);
    exit;
}

try {
    // 1. Получаем текущее изображение
    $stmt = $pdo->prepare("SELECT image FROM company_info WHERE id = ?");
    $stmt->execute([$id]);
    $record = $stmt->fetch();
    $oldImage = $record['image'] ?? null;

    // 2. Удаляем старое изображение, если передано новое или image = ''
    if (($newImage !== null && $newImage !== $oldImage) || $newImage === '') {
        if ($oldImage) deleteImageFile($oldImage);
        if ($newImage === '') $newImage = null; // устанавливаем NULL в БД
    }

    // 3. Обновляем запись с учетом details
    $stmt = $pdo->prepare("
        UPDATE company_info
        SET title = ?, content = ?, details = ?, image = ?
        WHERE id = ?
    ");
    $stmt->execute([$title, $content, $details, $newImage, $id]);

    echo json_encode(['success' => true, 'image_changed' => ($oldImage !== $newImage)]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Ошибка базы данных', 'message' => $e->getMessage()]);
}

// Функция удаления изображения
function deleteImageFile($imageUrl) {
    if (empty($imageUrl)) return;

    $imagePath = $imageUrl;
    if (strpos($imageUrl, 'http://') === 0 || strpos($imageUrl, 'https://') === 0) {
        $parsed = parse_url($imageUrl);
        $imagePath = $parsed['path'] ?? '';
    }

    $fullPath = $_SERVER['DOCUMENT_ROOT'] . $imagePath;
    if (file_exists($fullPath) && is_file($fullPath)) {
        unlink($fullPath);
    }
}
?>