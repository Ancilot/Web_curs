<?php
session_start();
require_once '../cors.php';
require_once '../db.php';

$data = json_decode(file_get_contents('php://input'), true);
$login = trim($data['login'] ?? '');
$password = trim($data['password'] ?? '');

// Проверка в базе
$stmt = $pdo->prepare("SELECT * FROM admin WHERE login = ?");
$stmt->execute([$login]);
$admin = $stmt->fetch();

if ($admin && password_verify($password, $admin['password'])) {
    $_SESSION['admin'] = true;
    echo json_encode(['success' => true]);
} else {
    http_response_code(401);
    echo json_encode(['error' => 'Неверные данные']);
}

