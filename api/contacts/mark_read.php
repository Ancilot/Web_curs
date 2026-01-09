<?php
require_once '../cors.php';
require_once '../db.php';


$data = json_decode(file_get_contents('php://input'), true);
$id = $data['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['error' => 'ID не указан']);
    exit;
}

$stmt = $pdo->prepare("UPDATE contacts SET is_read = 1 WHERE id = ?");
$stmt->execute([$id]);

echo json_encode(['success' => true]);
?>