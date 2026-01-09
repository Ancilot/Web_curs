<?php
// === CORS ===
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$imagePath = $_POST['path'] ?? '';

if (!$imagePath) {
    http_response_code(400);
    echo json_encode(['error' => 'Путь к изображению не указан']);
    exit;
}

// Функция удаления
function deleteImageFile($imageUrl) {
    if (empty($imageUrl)) return false;

    $imagePath = $imageUrl;

    // Если это полный URL
    if (strpos($imageUrl, 'http://') === 0 || strpos($imageUrl, 'https://') === 0) {
        $parsed = parse_url($imageUrl);
        $imagePath = $parsed['path'] ?? '';
    }

    if (!empty($imagePath) && strpos($imagePath, '/') === 0) {
        $fullPath = $_SERVER['DOCUMENT_ROOT'] . $imagePath;

        if (file_exists($fullPath) && is_file($fullPath)) {
            return unlink($fullPath);
        }
    }

    return false;
}

$result = deleteImageFile($imagePath);

echo json_encode([
    'success' => $result,
    'path' => $imagePath
]);
