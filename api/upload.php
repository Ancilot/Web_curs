<?php
// cors.php
header("Access-Control-Allow-Origin: http://localhost:5173"); // React dev
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");

// Preflight-запрос (OPTIONS)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Получаем категорию из запроса
$category = $_POST['category'] ?? ''; // пустая строка если не передали
$uploadDir = $_SERVER['DOCUMENT_ROOT'] . "/images" . ($category ? "/$category" : "");
$allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

if (!is_dir($uploadDir)) mkdir($uploadDir, 0777, true);

if (!isset($_FILES['image'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Файл не найден']);
    exit;
}

$file = $_FILES['image'];

if (!in_array($file['type'], $allowedTypes)) {
    http_response_code(400);
    echo json_encode(['error' => 'Недопустимый тип файла']);
    exit;
}

// Берём оригинальное имя файла
$fileName = basename($file['name']);
$filePath = $uploadDir . '/' . $fileName;

// Если файл с таким именем уже есть, добавляем суффикс
$counter = 1;
while (file_exists($filePath)) {
    $fileName = pathinfo($file['name'], PATHINFO_FILENAME) . "_$counter." . pathinfo($file['name'], PATHINFO_EXTENSION);
    $filePath = $uploadDir . '/' . $fileName;
    $counter++;
}

if (!move_uploaded_file($file['tmp_name'], $filePath)) {
    http_response_code(500);
    echo json_encode(['error' => 'Ошибка загрузки']);
    exit;
}

// Путь для базы или фронта
$dbPath = "/images" . ($category ? "/$category" : "") . "/$fileName";

header('Content-Type: application/json');
echo json_encode([
    'success' => true,
    'path' => $dbPath
]);
