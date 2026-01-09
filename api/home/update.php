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

$id = $_POST['id'] ?? null;
$title = $_POST['title'] ?? '';
$content = $_POST['content'] ?? '';
$details = $_POST['details'] ?? ''; // Добавляем поле details
$newImage = $_POST['image'] ?? null;
$display_order = isset($_POST['display_order']) ? (int)$_POST['display_order'] : 0;

if (!$id) {
    http_response_code(400);
    echo json_encode(['error' => 'ID не указан']);
    exit;
}

try {
    // 1. Получаем текущее изображение перед обновлением
    $currentStmt = $pdo->prepare("SELECT image FROM home_content WHERE id = ?");
    $currentStmt->execute([$id]);
    $currentRecord = $currentStmt->fetch();
    
    $oldImageUrl = $currentRecord['image'] ?? null;
    
    // 2. Если передано новое изображение (и оно не пустая строка), удаляем старое
    if ($newImage !== null && $newImage !== '' && $oldImageUrl && $newImage !== $oldImageUrl) {
        deleteImageFile($oldImageUrl);
    }
    
    // 3. Если передана пустая строка как изображение - удаляем старое
    if ($newImage === '' && $oldImageUrl) {
        deleteImageFile($oldImageUrl);
        $newImage = null; // Устанавливаем NULL в БД
    }
    
    // 4. Обновляем запись в БД с учетом поля details
    $sql = "UPDATE home_content SET 
            title = :title, 
            content = :content, 
            details = :details, 
            image = :image, 
            display_order = :display_order 
            WHERE id = :id";
    
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':title' => $title,
        ':content' => $content,
        ':details' => $details, // Добавляем details
        ':image' => $newImage,
        ':display_order' => $display_order,
        ':id' => $id
    ]);
    
    echo json_encode([
        'success' => true,
        'message' => 'Запись обновлена',
        'id' => $id,
        'image_changed' => ($oldImageUrl !== $newImage)
    ]);
    
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Ошибка базы данных', 
        'message' => $e->getMessage()
    ]);
}

// Функция для удаления файла изображения
function deleteImageFile($imageUrl) {
    if (empty($imageUrl)) return;
    
    $imagePath = $imageUrl;
    
    // Если это полный URL
    if (strpos($imageUrl, 'http://') === 0) {
        $parsed = parse_url($imageUrl);
        $imagePath = $parsed['path'] ?? '';
    }
    
    // Если это относительный путь
    if (!empty($imagePath) && strpos($imagePath, '/') === 0) {
        $fullPath = $_SERVER['DOCUMENT_ROOT'] . $imagePath;
        
        if (file_exists($fullPath) && is_file($fullPath)) {
            // Проверяем, что это изображение
            $allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
            $fileExtension = strtolower(pathinfo($fullPath, PATHINFO_EXTENSION));
            
            if (in_array('.' . $fileExtension, $allowedExtensions)) {
                if (unlink($fullPath)) {
                    error_log("Файл удален при обновлении: " . basename($fullPath));
                }
            }
        }
    }
}
?>