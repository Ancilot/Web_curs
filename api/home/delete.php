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

if (!$id) {
    http_response_code(400);
    echo json_encode(['error' => 'ID не указан']);
    exit;
}

try {
    // 1. Сначала получаем информацию о записи, чтобы узнать путь к файлу
    $stmt = $pdo->prepare("SELECT image FROM home_content WHERE id = ?");
    $stmt->execute([$id]);
    $record = $stmt->fetch();
    
    if (!$record) {
        http_response_code(404);
        echo json_encode(['error' => 'Запись не найдена']);
        exit;
    }
    
    // 2. Удаляем файл изображения, если он существует
    if (!empty($record['image'])) {
        $imageUrl = $record['image'];
        
        // Извлекаем путь из URL (если это полный URL)
        $imagePath = $imageUrl;
        
        // Если это полный URL (http://localhost/images/home/...)
        if (strpos($imageUrl, 'http://') === 0) {
            // Извлекаем путь после домена
            $parsed = parse_url($imageUrl);
            $imagePath = $parsed['path']; // Получаем: /images/home/filename.jpg
        }
        
        // Если это относительный путь (/images/home/...)
        elseif (strpos($imageUrl, '/') === 0) {
            $imagePath = $imageUrl;
        }
        
        // Полный путь к файлу на сервере
        $fullPath = $_SERVER['DOCUMENT_ROOT'] . $imagePath;
        
        // Удаляем файл, если он существует и это изображение
        if (file_exists($fullPath) && is_file($fullPath)) {
            // Дополнительная проверка, что это файл изображения
            $allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
            $fileExtension = strtolower(pathinfo($fullPath, PATHINFO_EXTENSION));
            
            if (in_array('.' . $fileExtension, $allowedExtensions)) {
                if (unlink($fullPath)) {
                    error_log("Файл удален: " . basename($fullPath));
                } else {
                    error_log("Ошибка при удалении файла: " . $fullPath);
                }
            }
        }
    }
    
    // 3. Удаляем запись из базы данных
    $deleteStmt = $pdo->prepare("DELETE FROM home_content WHERE id = ?");
    $deleteStmt->execute([$id]);
    
    $affectedRows = $deleteStmt->rowCount();
    
    if ($affectedRows > 0) {
        echo json_encode([
            'success' => true, 
            'message' => 'Запись и файл изображения удалены',
            'deleted_id' => $id
        ]);
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'Запись не найдена или уже удалена']);
    }
    
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Ошибка базы данных', 
        'message' => $e->getMessage()
    ]);
}
?>